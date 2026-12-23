import hilog from "@ohos:hilog";
import { ByteQueue, findCrlfIn } from "@normalized:N&&&entry/src/main/ets/services/ByteQueue&";
import { MailSocket } from "@normalized:N&&&entry/src/main/ets/services/MailSocket&";
import { latin1Decode } from "@normalized:N&&&entry/src/main/ets/common/MailCodec&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { parseInternalDate } from "@normalized:N&&&entry/src/main/ets/common/MailFormat&";
export class ImapRaw {
    text: string = '';
    literals: Array<Uint8Array> = [];
}
export class ImapResult {
    responses: Array<ImapRaw> = [];
    tagged: string = '';
}
export class ImapSelectResult {
    exists: number = 0;
    uidValidity: number = 0;
}
export class ImapFetched {
    uid: number = 0;
    flags: string = '';
    size: number = 0;
    internalDate: number = 0;
    raw: Uint8Array = new Uint8Array(0);
}
export class ImapStatus {
    messages: number = 0;
    unseen: number = 0;
}
export class ImapFolder {
    path: string = '';
    flags: string = '';
    delimiter: string = '/';
}
function quoteImap(value: string): string {
    const escaped: string = value.split('\\').join('\\\\').split('"').join('\\"');
    return '"' + escaped + '"';
}
function unescapeQuoted(value: string): string {
    return value.split('\\"').join('"').split('\\\\').join('\\');
}
function extractLiteral(line: string): number {
    if (!line.endsWith('}')) {
        return -1;
    }
    const start: number = line.lastIndexOf('{');
    if (start < 0) {
        return -1;
    }
    const digits: string = line.substring(start + 1, line.length - 1);
    if (digits.length === 0) {
        return -1;
    }
    for (let i = 0; i < digits.length; i++) {
        const c: number = digits.charCodeAt(i);
        if (c < 48 || c > 57) {
            return -1;
        }
    }
    return parseInt(digits, 10);
}
/**
 * 极简 IMAP4rev1 客户端：只实现收信需要的命令。
 * 使用 TLS（QQ 邮箱 993 端口），也兼容明文连接以便调试本地服务器。
 */
export class ImapClient {
    private sock: MailSocket = new MailSocket();
    private queue: ByteQueue = new ByteQueue();
    private wake: (() => void) | null = null;
    private failure: Error | null = null;
    private tagSeq: number = 0;
    private timeoutMs: number = 30000;
    async connect(host: string, port: number, useTls: boolean): Promise<void> {
        this.failure = null;
        this.queue = new ByteQueue();
        this.wake = null;
        this.sock.setCallbacks((chunk: Uint8Array) => {
            this.queue.append(chunk);
            this.notify();
        }, (err: Error) => {
            this.failure = err;
            this.notify();
        }, () => {
            if (this.failure === null) {
                this.failure = new Error('服务器已断开连接');
            }
            this.notify();
        });
        await this.sock.connect(host, port, useTls);
        // 清除建连试错阶段可能残留的错误；保留连接期间已到达的服务器问候数据
        this.failure = null;
        const greeting: ImapRaw = await this.readResponse(20000);
        const text: string = greeting.text.trim();
        if (!text.startsWith('* OK') && !text.startsWith('* PREAUTH')) {
            throw new Error('服务器拒绝连接：' + text);
        }
    }
    async login(user: string, password: string): Promise<void> {
        try {
            await this.command('LOGIN ' + quoteImap(user) + ' ' + quoteImap(password));
        }
        catch (err) {
            throw new Error('登录失败：账号或授权码不正确（' + errorMessage(err) + '）');
        }
    }
    /**
     * QQ / 163 等国内邮箱要求客户端在登录后发送 ID，否则 SELECT 会报 Unsafe Login。
     * 不支持 ID 的服务器会返回 BAD，这里直接忽略。
     */
    async sendClientId(): Promise<void> {
        try {
            await this.command('ID ("name" "MuYu" "version" "1.0.0" "vendor" "MuYu")');
        }
        catch (err) {
            // 部分服务器不支持 ID，忽略
        }
    }
    async select(folder: string, readonly: boolean = false): Promise<ImapSelectResult> {
        const result: ImapResult = await this.command((readonly ? 'EXAMINE ' : 'SELECT ') + quoteImap(folder));
        const info: ImapSelectResult = new ImapSelectResult();
        for (const raw of result.responses) {
            const existsMatch: RegExpExecArray | null = /^\* (\d+) EXISTS/.exec(raw.text);
            if (existsMatch !== null) {
                info.exists = parseInt(existsMatch[1], 10);
            }
            const validityMatch: RegExpExecArray | null = /UIDVALIDITY (\d+)/i.exec(raw.text);
            if (validityMatch !== null) {
                info.uidValidity = parseInt(validityMatch[1], 10);
            }
        }
        return info;
    }
    async listFolders(): Promise<Array<ImapFolder>> {
        const result: ImapResult = await this.command('LIST "" "*"');
        const folders: Array<ImapFolder> = [];
        for (const raw of result.responses) {
            const match: RegExpExecArray | null = /^\* LIST \(([^)]*)\) (?:"(?:[^"\\]|\\.)*"|NIL) (.+)$/.exec(raw.text);
            if (match === null) {
                continue;
            }
            const folder: ImapFolder = new ImapFolder();
            folder.flags = match[1];
            const token: string = match[2].trim();
            if (token.startsWith('"')) {
                const end: number = token.lastIndexOf('"');
                folder.path = end > 0 ? unescapeQuoted(token.substring(1, end)) : token;
            }
            else if (token.startsWith('\u0000')) {
                const endIdx: number = token.indexOf('\u0000', 1);
                const litIndex: number = endIdx > 0 ? parseInt(token.substring(1, endIdx), 10) : -1;
                if (litIndex >= 0 && litIndex < raw.literals.length) {
                    folder.path = latin1Decode(raw.literals[litIndex], 0, raw.literals[litIndex].length);
                }
            }
            else {
                folder.path = token;
            }
            if (folder.path.length > 0) {
                folders.push(folder);
            }
        }
        return folders;
    }
    async status(mailbox: string): Promise<ImapStatus> {
        const result: ImapResult = await this.command('STATUS ' + quoteImap(mailbox) + ' (MESSAGES UNSEEN)');
        const status: ImapStatus = new ImapStatus();
        for (const raw of result.responses) {
            const m: RegExpExecArray | null = /MESSAGES (\d+)/.exec(raw.text);
            if (m !== null) {
                status.messages = parseInt(m[1], 10);
            }
            const u: RegExpExecArray | null = /UNSEEN (\d+)/.exec(raw.text);
            if (u !== null) {
                status.unseen = parseInt(u[1], 10);
            }
        }
        return status;
    }
    async searchUids(criteria: string): Promise<Array<number>> {
        const result: ImapResult = await this.command('UID SEARCH ' + criteria);
        const uids: Array<number> = [];
        for (const raw of result.responses) {
            if (!raw.text.startsWith('* SEARCH')) {
                continue;
            }
            const parts: Array<string> = raw.text.substring(8).trim().split(' ');
            for (const part of parts) {
                if (part.length === 0) {
                    continue;
                }
                const uid: number = parseInt(part, 10);
                if (!isNaN(uid) && uid > 0) {
                    uids.push(uid);
                }
            }
        }
        return uids;
    }
    private async fetchByUids(uids: Array<number>, items: string): Promise<Array<ImapFetched>> {
        if (uids.length === 0) {
            return [];
        }
        const joined: string = uids.join(',');
        const itemsPart: string = items.length > 0 ? ' ' + items : '';
        const result: ImapResult = await this.command('UID FETCH ' + joined + ' (UID FLAGS INTERNALDATE RFC822.SIZE' + itemsPart + ')');
        const out: Array<ImapFetched> = [];
        for (const raw of result.responses) {
            if (!/^\* \d+ FETCH /.test(raw.text)) {
                continue;
            }
            const item: ImapFetched = new ImapFetched();
            const uidMatch: RegExpExecArray | null = /UID (\d+)/.exec(raw.text);
            if (uidMatch !== null) {
                item.uid = parseInt(uidMatch[1], 10);
            }
            const flagsMatch: RegExpExecArray | null = /FLAGS \(([^)]*)\)/.exec(raw.text);
            if (flagsMatch !== null) {
                item.flags = flagsMatch[1];
            }
            const sizeMatch: RegExpExecArray | null = /RFC822\.SIZE (\d+)/.exec(raw.text);
            if (sizeMatch !== null) {
                item.size = parseInt(sizeMatch[1], 10);
            }
            const dateMatch: RegExpExecArray | null = /INTERNALDATE "([^"]+)"/.exec(raw.text);
            if (dateMatch !== null) {
                item.internalDate = parseInternalDate(dateMatch[1]);
            }
            if (raw.literals.length > 0) {
                item.raw = raw.literals[0];
            }
            if (item.uid > 0) {
                out.push(item);
            }
        }
        // 个别服务器把 UID 放在字面量之后，按请求顺序兜底
        if (out.length < uids.length && out.length > 0) {
            for (let i = 0; i < out.length; i++) {
                if (out[i].uid === 0 && i < uids.length) {
                    out[i].uid = uids[i];
                }
            }
        }
        return out;
    }
    async fetchHeaders(uids: Array<number>): Promise<Array<ImapFetched>> {
        const headerFields: string = 'BODY.PEEK[HEADER.FIELDS (FROM TO CC SUBJECT DATE MESSAGE-ID REPLY-TO)]';
        return this.fetchByUids(uids, headerFields);
    }
    async fetchFull(uids: Array<number>): Promise<Array<ImapFetched>> {
        return this.fetchByUids(uids, 'BODY.PEEK[]');
    }
    async fetchFlags(uids: Array<number>): Promise<Array<ImapFetched>> {
        return this.fetchByUids(uids, '');
    }
    async storeFlag(uid: number, flag: string, enable: boolean): Promise<void> {
        const op: string = enable ? '+FLAGS.SILENT' : '-FLAGS.SILENT';
        await this.command('UID STORE ' + uid + ' ' + op + ' (' + flag + ')');
    }
    /** 批量给一组 UID 加/去标记，自动分段避免单条命令过长 */
    async storeFlags(uids: Array<number>, flag: string, enable: boolean): Promise<void> {
        if (uids.length === 0) {
            return;
        }
        const op: string = enable ? '+FLAGS.SILENT' : '-FLAGS.SILENT';
        for (let start = 0; start < uids.length; start += 200) {
            const chunk: Array<number> = uids.slice(start, start + 200);
            const seq: string = chunk.map((u: number): string => u.toString()).join(',');
            await this.command('UID STORE ' + seq + ' ' + op + ' (' + flag + ')');
        }
    }
    /** 彻底移除已标记 \Deleted 的邮件 */
    async expunge(): Promise<void> {
        await this.command('EXPUNGE');
    }
    async logout(): Promise<void> {
        try {
            await this.command('LOGOUT');
        }
        catch (err) {
            // 退出失败直接断开
        }
        this.sock.close();
    }
    close(): void {
        this.sock.close();
    }
    private describeFailure(status: string): string {
        const lower: string = status.toLowerCase();
        if (lower.indexOf('authenticationfailed') >= 0 || lower.indexOf('loginfailed') >= 0 ||
            (lower.indexOf('auth') >= 0 && lower.indexOf('fail') >= 0)) {
            return '账号或授权码不正确（' + status + '）';
        }
        if (lower.indexOf('unsafe login') >= 0) {
            return '服务器要求客户端 ID 校验失败（' + status + '）';
        }
        if (lower.indexOf('imap') >= 0 && (lower.indexOf('disabled') >= 0 || lower.indexOf('not enabled') >= 0)) {
            return '邮箱未开启 IMAP 服务，请先在网页版邮箱设置中开启（' + status + '）';
        }
        return '服务器返回错误：' + status;
    }
    private async command(cmd: string): Promise<ImapResult> {
        if (this.failure !== null) {
            throw this.failure;
        }
        this.tagSeq += 1;
        const tag: string = 'M' + this.tagSeq;
        await this.sock.sendText(tag + ' ' + cmd + '\r\n');
        const result: ImapResult = new ImapResult();
        while (true) {
            const raw: ImapRaw = await this.readResponse(this.timeoutMs);
            const text: string = raw.text;
            if (text.startsWith(tag + ' ')) {
                result.tagged = text;
                const statusText: string = text.substring(tag.length + 1).trim();
                if (!statusText.toUpperCase().startsWith('OK')) {
                    throw new Error(this.describeFailure(statusText));
                }
                return result;
            }
            if (text.startsWith('* BYE')) {
                this.failure = new Error('服务器关闭了连接：' + text);
                throw this.failure;
            }
            if (text.startsWith('+')) {
                throw new Error('服务器要求额外认证步骤：' + text);
            }
            result.responses.push(raw);
        }
    }
    private notify(): void {
        const wake: (() => void) | null = this.wake;
        if (wake !== null) {
            this.wake = null;
            wake();
        }
    }
    private waitForData(ms: number): Promise<void> {
        return new Promise<void>((resolve, reject) => {
            const timer: number = setTimeout(() => {
                this.wake = null;
                hilog.warn(0x0000, 'MuYuMail', 'imap wait timeout, queue=%{public}d', this.queue.size());
                reject(new Error('等待服务器响应超时，请检查网络或服务器设置'));
            }, ms);
            this.wake = () => {
                clearTimeout(timer);
                resolve();
            };
        });
    }
    private async readResponse(timeoutMs: number): Promise<ImapRaw> {
        const deadline: number = Date.now() + timeoutMs;
        while (true) {
            const parsed: ImapRaw | null = this.tryParseResponse();
            if (parsed !== null) {
                return parsed;
            }
            if (this.failure !== null) {
                throw this.failure;
            }
            const remaining: number = deadline - Date.now();
            if (remaining <= 0) {
                throw new Error('等待服务器响应超时，请检查网络或服务器设置');
            }
            await this.waitForData(remaining);
        }
    }
    private tryParseResponse(): ImapRaw | null {
        const data: Uint8Array = this.queue.raw();
        let pos: number = 0;
        let text: string = '';
        const literals: Array<Uint8Array> = [];
        while (true) {
            const crlf: number = findCrlfIn(data, pos);
            if (crlf < 0) {
                return null;
            }
            const line: string = latin1Decode(data, pos, crlf);
            const literalSize: number = extractLiteral(line);
            if (literalSize >= 0) {
                const litStart: number = crlf + 2;
                if (litStart + literalSize > data.length) {
                    return null;
                }
                text += line.substring(0, line.length - (line.length - line.lastIndexOf('{'))) +
                    '\u0000' + literals.length + '\u0000';
                literals.push(data.slice(litStart, litStart + literalSize));
                pos = litStart + literalSize;
            }
            else {
                text += line;
                pos = crlf + 2;
                const raw: ImapRaw = new ImapRaw();
                raw.text = text;
                raw.literals = literals;
                this.queue.consume(pos);
                return raw;
            }
        }
    }
}
