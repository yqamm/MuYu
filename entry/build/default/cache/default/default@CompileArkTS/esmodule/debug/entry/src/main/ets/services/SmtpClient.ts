import { ByteQueue, findCrlfIn } from "@normalized:N&&&entry/src/main/ets/services/ByteQueue&";
import { MailSocket } from "@normalized:N&&&entry/src/main/ets/services/MailSocket&";
import { base64Encode, encodeRfc2047, latin1Decode, utf8Encode } from "@normalized:N&&&entry/src/main/ets/common/MailCodec&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { formatRfc2822Date } from "@normalized:N&&&entry/src/main/ets/common/MailFormat&";
import type { MailAccount, MailAddress } from '../model/MailModels';
function isAscii(text: string): boolean {
    for (let i = 0; i < text.length; i++) {
        if (text.charCodeAt(i) > 127) {
            return false;
        }
    }
    return true;
}
function formatFrom(name: string, email: string): string {
    const safeName: string = name.split('\r').join('').split('\n').join(' ').trim();
    if (safeName.length === 0) {
        return '<' + email + '>';
    }
    if (!isAscii(safeName)) {
        return encodeRfc2047(safeName) + ' <' + email + '>';
    }
    const specials: string = '<>()@,;:\\".[]';
    for (let i = 0; i < safeName.length; i++) {
        if (specials.indexOf(safeName.charAt(i)) >= 0) {
            const escaped: string = safeName.split('\\').join('\\\\').split('"').join('\\"');
            return '"' + escaped + '" <' + email + '>';
        }
    }
    return safeName + ' <' + email + '>';
}
/**
 * 极简 SMTP 客户端：支持 SSL（QQ 邮箱 465）与明文连接，AUTH LOGIN 认证，纯文本正文发送。
 */
export class SmtpClient {
    private sock: MailSocket = new MailSocket();
    private queue: ByteQueue = new ByteQueue();
    private wake: (() => void) | null = null;
    private failure: Error | null = null;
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
        const greeting: Array<string> = await this.readReply();
        const code: string = this.replyCode(greeting);
        if (code !== '220') {
            throw new Error('SMTP 服务未就绪：' + greeting.join(' '));
        }
        // 问候完成后先 EHLO：明文端口（如 587）若服务器支持 STARTTLS，则升级为加密连接再认证。
        const ehlo: Array<string> = await this.command('EHLO muyu.local', ['250']);
        if (!useTls) {
            let hasStartTls: boolean = false;
            for (const line of ehlo) {
                if (line.toUpperCase().indexOf('STARTTLS') >= 0) {
                    hasStartTls = true;
                }
            }
            if (hasStartTls) {
                await this.command('STARTTLS', ['220']);
                await this.sock.startTls(host, port);
                this.queue.clear();
                await this.command('EHLO muyu.local', ['250']);
            }
        }
    }
    async sendMail(account: MailAccount, username: string, password: string, fromName: string, toList: Array<MailAddress>, subject: string, body: string): Promise<void> {
        if (toList.length === 0) {
            throw new Error('请填写收件人');
        }
        try {
            await this.command('AUTH LOGIN', ['334']);
            await this.command(base64Encode(utf8Encode(username)), ['334']);
            await this.command(base64Encode(utf8Encode(password)), ['235']);
            await this.command('MAIL FROM:<' + account.email + '>', ['250']);
            for (const addr of toList) {
                await this.command('RCPT TO:<' + addr.address + '>', ['250', '251']);
            }
            await this.command('DATA', ['354']);
            const message: string = this.buildMessage(account, fromName, toList, subject, body);
            await this.sock.sendText(message + '\r\n.\r\n');
            const afterData: Array<string> = await this.readReply();
            const code: string = this.replyCode(afterData);
            if (code !== '250') {
                throw new Error('邮件发送被服务器拒绝：' + afterData.join(' '));
            }
        }
        catch (err) {
            throw new Error('发送失败：' + errorMessage(err));
        }
        try {
            await this.command('QUIT', ['221']);
        }
        catch (err) {
            // 退出失败忽略
        }
        this.sock.close();
    }
    close(): void {
        this.sock.close();
    }
    private buildMessage(account: MailAccount, fromName: string, toList: Array<MailAddress>, subject: string, body: string): string {
        const headers: Array<string> = [];
        headers.push('From: ' + formatFrom(fromName, account.email));
        const toParts: Array<string> = [];
        for (const addr of toList) {
            toParts.push(formatFrom(addr.name, addr.address));
        }
        headers.push('To: ' + toParts.join(', '));
        const safeSubject: string = subject.split('\r').join('').split('\n').join(' ').trim();
        if (safeSubject.length > 0) {
            headers.push('Subject: ' + encodeRfc2047(safeSubject));
        }
        const now: number = Date.now();
        headers.push('Date: ' + formatRfc2822Date(now));
        headers.push('Message-ID: <' + now + '.' + Math.floor(Math.random() * 100000000) + '@muyu.email>');
        headers.push('MIME-Version: 1.0');
        headers.push('Content-Type: text/plain; charset=UTF-8');
        headers.push('Content-Transfer-Encoding: base64');
        let normalizedBody: string = body.split('\r\n').join('\n').split('\r').join('\n');
        const b64: string = base64Encode(utf8Encode(normalizedBody));
        const bodyLines: Array<string> = [];
        for (let i = 0; i < b64.length; i += 76) {
            bodyLines.push(b64.substring(i, i + 76));
        }
        const full: string = headers.join('\r\n') + '\r\n\r\n' + bodyLines.join('\r\n');
        const rawLines: Array<string> = full.split('\r\n');
        for (let i = 0; i < rawLines.length; i++) {
            if (rawLines[i].startsWith('.')) {
                rawLines[i] = '.' + rawLines[i];
            }
        }
        return rawLines.join('\r\n');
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
                reject(new Error('等待 SMTP 服务器响应超时'));
            }, ms);
            this.wake = () => {
                clearTimeout(timer);
                resolve();
            };
        });
    }
    private async readLine(): Promise<string> {
        const deadline: number = Date.now() + this.timeoutMs;
        while (true) {
            const data: Uint8Array = this.queue.raw();
            const crlf: number = findCrlfIn(data, 0);
            if (crlf >= 0) {
                const line: string = latin1Decode(data, 0, crlf);
                this.queue.consume(crlf + 2);
                return line;
            }
            if (this.failure !== null) {
                throw this.failure;
            }
            const remaining: number = deadline - Date.now();
            if (remaining <= 0) {
                throw new Error('等待 SMTP 服务器响应超时');
            }
            await this.waitForData(remaining);
        }
    }
    private async readReply(): Promise<Array<string>> {
        const lines: Array<string> = [];
        while (true) {
            const line: string = await this.readLine();
            lines.push(line);
            if (line.length < 4 || line.charAt(3) !== '-') {
                return lines;
            }
        }
    }
    private replyCode(lines: Array<string>): string {
        if (lines.length === 0 || lines[0].length < 3) {
            return '';
        }
        return lines[lines.length - 1].substring(0, 3);
    }
    private async command(text: string, expected: Array<string>): Promise<Array<string>> {
        if (this.failure !== null) {
            throw this.failure;
        }
        await this.sock.sendText(text + '\r\n');
        const lines: Array<string> = await this.readReply();
        const code: string = this.replyCode(lines);
        if (expected.indexOf(code) < 0) {
            throw new Error('SMTP 错误 ' + code + '：' + lines.join(' '));
        }
        return lines;
    }
}
