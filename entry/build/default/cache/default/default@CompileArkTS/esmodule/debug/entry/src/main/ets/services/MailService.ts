import { ImapClient } from "@normalized:N&&&entry/src/main/ets/services/ImapClient&";
import type { ImapFetched, ImapFolder, ImapSelectResult, ImapStatus } from "@normalized:N&&&entry/src/main/ets/services/ImapClient&";
import { SmtpClient } from "@normalized:N&&&entry/src/main/ets/services/SmtpClient&";
import { parseAddressList, parseHeaderSummary, parseMessageBody } from "@normalized:N&&&entry/src/main/ets/services/MimeParser&";
import type { BodyData, HeaderSummary } from "@normalized:N&&&entry/src/main/ets/services/MimeParser&";
import { MailFolder, MailMessage } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailAccount, MailAddress, MailCache } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailCacheStore } from "@normalized:N&&&entry/src/main/ets/services/MailCacheStore&";
import { MailFilterStore } from "@normalized:N&&&entry/src/main/ets/services/MailFilterStore&";
import { MailSettings } from "@normalized:N&&&entry/src/main/ets/services/MailSettings&";
import { decodeModifiedUtf7 } from "@normalized:N&&&entry/src/main/ets/common/MailCodec&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
export class SyncOutcome {
    mails: Array<MailMessage> = [];
    added: number = 0;
    total: number = 0;
}
/** 删除结果：deleted 实际删除数量，skipped 因收藏 / 分组保护而保留的数量 */
export class DeleteOutcome {
    deleted: number = 0;
    skipped: number = 0;
}
const folderCache: Map<string, Array<MailFolder>> = new Map();
const folderStamp: Map<string, number> = new Map();
function flagPresent(flags: string, flag: string): boolean {
    const parts: Array<string> = flags.split(' ');
    for (const part of parts) {
        if (part === flag) {
            return true;
        }
    }
    return false;
}
function roleOrder(role: string): number {
    if (role === 'inbox') {
        return 0;
    }
    if (role === 'sent') {
        return 1;
    }
    if (role === 'drafts') {
        return 2;
    }
    if (role === 'archive') {
        return 3;
    }
    if (role === 'junk') {
        return 4;
    }
    if (role === 'trash') {
        return 5;
    }
    return 6;
}
function compareFolders(a: MailFolder, b: MailFolder): number {
    const ra: number = roleOrder(a.role);
    const rb: number = roleOrder(b.role);
    if (ra !== rb) {
        return ra - rb;
    }
    return a.displayName.localeCompare(b.displayName);
}
function mapFolder(raw: ImapFolder): MailFolder {
    const folder: MailFolder = new MailFolder();
    folder.path = raw.path;
    folder.delimiter = raw.delimiter;
    const lowerPath: string = raw.path.toLowerCase();
    const flagText: string = raw.flags.toLowerCase();
    let display: string = decodeModifiedUtf7(raw.path);
    let role: string = 'other';
    if (lowerPath === 'inbox') {
        role = 'inbox';
        display = '收件箱';
    }
    else if (flagText.indexOf('\\sent') >= 0 || lowerPath === 'sent messages' ||
        lowerPath === 'sent' || lowerPath.indexOf('sent mail') >= 0) {
        role = 'sent';
        display = '已发送';
    }
    else if (flagText.indexOf('\\drafts') >= 0 || lowerPath === 'drafts' || lowerPath === '草稿箱') {
        role = 'drafts';
        display = '草稿箱';
    }
    else if (flagText.indexOf('\\trash') >= 0 || lowerPath === 'trash' ||
        lowerPath === 'deleted messages' || lowerPath === '已删除') {
        role = 'trash';
        display = '已删除';
    }
    else if (flagText.indexOf('\\junk') >= 0 || lowerPath === 'junk' ||
        lowerPath === 'spam' || lowerPath === '垃圾邮件') {
        role = 'junk';
        display = '垃圾邮件';
    }
    else if (flagText.indexOf('\\archive') >= 0 || lowerPath === 'archive' || lowerPath === 'archives') {
        role = 'archive';
        display = '归档';
    }
    folder.displayName = display;
    folder.role = role;
    return folder;
}
/**
 * 邮件核心服务：收件箱同步、读取正文、标记已读/星标、列目录、发信。
 */
export class MailService {
    static notifyChange(): void {
        AppStorage.setOrCreate('muyu_mailTick', Date.now());
    }
    private static find(cache: MailCache, uid: number): MailMessage | undefined {
        for (const mail of cache.mails) {
            if (mail.uid === uid) {
                return mail;
            }
        }
        return undefined;
    }
    private static upsert(cache: MailCache, msg: MailMessage): void {
        for (let i = 0; i < cache.mails.length; i++) {
            if (cache.mails[i].uid === msg.uid) {
                const old: MailMessage = cache.mails[i];
                if (old.bodyLoaded && !msg.bodyLoaded) {
                    msg.bodyLoaded = true;
                    msg.textBody = old.textBody;
                    msg.htmlBody = old.htmlBody;
                    msg.preview = old.preview.length > 0 ? old.preview : msg.preview;
                    msg.attachments = old.attachments;
                    msg.hasAttachment = old.hasAttachment;
                }
                cache.mails[i] = msg;
                return;
            }
        }
        cache.mails.push(msg);
    }
    private static buildMessage(accountId: string, folder: string, fetched: ImapFetched): MailMessage {
        const msg: MailMessage = new MailMessage();
        msg.accountId = accountId;
        msg.folder = folder;
        msg.uid = fetched.uid;
        msg.size = fetched.size;
        if (fetched.raw.length > 0) {
            const summary: HeaderSummary = parseHeaderSummary(fetched.raw);
            msg.subject = summary.subject.length > 0 ? summary.subject : '(无主题)';
            msg.fromName = summary.fromName;
            msg.fromAddress = summary.fromAddress;
            msg.toLine = summary.toLine;
            msg.ccLine = summary.ccLine;
            msg.replyTo = summary.replyTo;
            msg.messageId = summary.messageId;
            msg.dateMs = summary.dateMs > 0 ? summary.dateMs : fetched.internalDate;
        }
        else {
            msg.subject = '(无主题)';
            msg.dateMs = fetched.internalDate;
        }
        msg.unread = !flagPresent(fetched.flags, '\\Seen');
        msg.starred = flagPresent(fetched.flags, '\\Flagged');
        return msg;
    }
    /**
     * 同步指定文件夹：首次拉取最近 N 封邮件头，之后按 UID 增量拉取。
     */
    static async syncFolder(account: MailAccount, folder: string): Promise<SyncOutcome> {
        const limitCount: number = MailSettings.pageSize();
        const password: string = await AccountStore.passwordOf(account);
        if (password.length === 0) {
            throw new Error('未找到账号的密码/授权码，请编辑账号后重新填写');
        }
        const cache: MailCache = MailCacheStore.get(account.id, folder);
        const client: ImapClient = new ImapClient();
        try {
            await client.connect(account.imapHost, account.imapPort, account.imapTls);
            await client.login(account.username.length > 0 ? account.username : account.email, password);
            await client.sendClientId();
            const selected: ImapSelectResult = await client.select(folder);
            if (cache.uidValidity > 0 && selected.uidValidity > 0 && cache.uidValidity !== selected.uidValidity) {
                cache.mails = [];
                cache.maxUid = 0;
            }
            if (selected.uidValidity > 0) {
                cache.uidValidity = selected.uidValidity;
            }
            let newUids: Array<number> = [];
            if (cache.mails.length === 0 || cache.maxUid === 0) {
                cache.maxUid = 0;
                const all: Array<number> = await client.searchUids('ALL');
                if (all.length > limitCount) {
                    newUids = all.slice(all.length - limitCount);
                }
                else {
                    newUids = all;
                }
            }
            else {
                const searched: Array<number> = await client.searchUids('UID ' + (cache.maxUid + 1) + ':*');
                for (const uid of searched) {
                    if (uid > cache.maxUid) {
                        newUids.push(uid);
                    }
                }
                if (newUids.length > limitCount) {
                    newUids = newUids.slice(newUids.length - limitCount);
                }
            }
            let added: number = 0;
            if (newUids.length > 0) {
                const fetched: Array<ImapFetched> = await client.fetchHeaders(newUids);
                for (const item of fetched) {
                    if (item.uid <= 0) {
                        continue;
                    }
                    const msg: MailMessage = MailService.buildMessage(account.id, folder, item);
                    MailService.upsert(cache, msg);
                    if (item.uid > cache.maxUid) {
                        cache.maxUid = item.uid;
                    }
                    added += 1;
                }
            }
            // 刷新最近邮件的已读 / 星标状态
            const snapshot: Array<MailMessage> = cache.mails.slice();
            snapshot.sort((a: MailMessage, b: MailMessage) => b.uid - a.uid);
            const recentUids: Array<number> = [];
            const recentCount: number = Math.min(snapshot.length, limitCount);
            for (let i = 0; i < recentCount; i++) {
                recentUids.push(snapshot[i].uid);
            }
            if (recentUids.length > 0) {
                try {
                    const flagsList: Array<ImapFetched> = await client.fetchFlags(recentUids);
                    for (const item of flagsList) {
                        const target: MailMessage | undefined = MailService.find(cache, item.uid);
                        if (target !== undefined) {
                            target.unread = !flagPresent(item.flags, '\\Seen');
                            target.starred = flagPresent(item.flags, '\\Flagged');
                        }
                    }
                }
                catch (err) {
                    // 状态刷新失败不影响列表
                }
            }
            cache.mails.sort((a: MailMessage, b: MailMessage) => b.dateMs !== a.dateMs ? b.dateMs - a.dateMs : b.uid - a.uid);
            if (cache.mails.length > 200) {
                const starredList: Array<MailMessage> = [];
                const normalList: Array<MailMessage> = [];
                for (const item of cache.mails) {
                    if (item.starred) {
                        starredList.push(item);
                    }
                    else {
                        normalList.push(item);
                    }
                }
                const kept: Array<MailMessage> = [];
                for (const item of starredList) {
                    if (kept.length < 200) {
                        kept.push(item);
                    }
                }
                for (const item of normalList) {
                    if (kept.length < 200) {
                        kept.push(item);
                    }
                }
                kept.sort((a: MailMessage, b: MailMessage) => b.dateMs !== a.dateMs ? b.dateMs - a.dateMs : b.uid - a.uid);
                cache.mails = kept;
            }
            cache.lastSync = Date.now();
            MailCacheStore.save(account.id);
            MailService.notifyChange();
            const out: SyncOutcome = new SyncOutcome();
            out.mails = cache.mails.slice();
            out.added = added;
            out.total = selected.exists;
            return out;
        }
        catch (err) {
            throw new Error(errorMessage(err));
        }
        finally {
            try {
                await client.logout();
            }
            catch (err) {
                client.close();
            }
        }
    }
    /**
     * 拉取邮件完整正文（首次打开时），并标记为已读。
     */
    static async loadFullMessage(account: MailAccount, folder: string, uid: number): Promise<MailMessage> {
        const cache: MailCache = MailCacheStore.get(account.id, folder);
        const existing: MailMessage | undefined = MailService.find(cache, uid);
        if (existing !== undefined && existing.bodyLoaded) {
            return existing;
        }
        const password: string = await AccountStore.passwordOf(account);
        if (password.length === 0) {
            throw new Error('未找到账号的密码/授权码，请编辑账号后重新填写');
        }
        const client: ImapClient = new ImapClient();
        try {
            await client.connect(account.imapHost, account.imapPort, account.imapTls);
            await client.login(account.username.length > 0 ? account.username : account.email, password);
            await client.sendClientId();
            await client.select(folder);
            const fetched: Array<ImapFetched> = await client.fetchFull([uid]);
            if (fetched.length === 0 || fetched[0].raw.length === 0) {
                throw new Error('邮件不存在或已被删除');
            }
            const full: ImapFetched = fetched[0];
            let target: MailMessage;
            if (existing === undefined) {
                target = MailService.buildMessage(account.id, folder, full);
                MailService.upsert(cache, target);
            }
            else {
                target = existing;
                const summary: HeaderSummary = parseHeaderSummary(full.raw);
                target.subject = summary.subject.length > 0 ? summary.subject : '(无主题)';
                target.fromName = summary.fromName;
                target.fromAddress = summary.fromAddress;
                target.toLine = summary.toLine;
                target.ccLine = summary.ccLine;
                target.replyTo = summary.replyTo;
                target.messageId = summary.messageId;
                if (summary.dateMs > 0) {
                    target.dateMs = summary.dateMs;
                }
                if (full.size > 0) {
                    target.size = full.size;
                }
            }
            const body: BodyData = parseMessageBody(full.raw);
            target.textBody = body.textBody;
            target.htmlBody = body.htmlBody;
            target.preview = body.preview;
            target.attachments = body.attachments;
            target.hasAttachment = body.hasAttachment;
            target.bodyLoaded = true;
            target.unread = false;
            MailCacheStore.save(account.id);
            MailService.notifyChange();
            try {
                await client.storeFlag(uid, '\\Seen', true);
            }
            catch (err) {
                // 回写已读失败可忽略，本地已标记
            }
            return target;
        }
        catch (err) {
            throw new Error(errorMessage(err));
        }
        finally {
            try {
                await client.logout();
            }
            catch (err) {
                client.close();
            }
        }
    }
    /**
     * 设置邮件标记（\Seen 已读 / \Flagged 星标），失败时回滚本地状态。
     */
    static async setFlag(account: MailAccount, folder: string, uid: number, flag: string, enable: boolean): Promise<void> {
        const cache: MailCache = MailCacheStore.get(account.id, folder);
        const msg: MailMessage | undefined = MailService.find(cache, uid);
        if (msg === undefined) {
            throw new Error('邮件不在本地缓存中');
        }
        const oldUnread: boolean = msg.unread;
        const oldStarred: boolean = msg.starred;
        if (flag === '\\Seen') {
            msg.unread = !enable;
        }
        else if (flag === '\\Flagged') {
            msg.starred = enable;
        }
        MailCacheStore.save(account.id);
        MailService.notifyChange();
        const password: string = await AccountStore.passwordOf(account);
        if (password.length === 0) {
            msg.unread = oldUnread;
            msg.starred = oldStarred;
            MailCacheStore.save(account.id);
            MailService.notifyChange();
            throw new Error('未找到账号的密码/授权码');
        }
        const client: ImapClient = new ImapClient();
        try {
            await client.connect(account.imapHost, account.imapPort, account.imapTls);
            await client.login(account.username.length > 0 ? account.username : account.email, password);
            await client.sendClientId();
            await client.select(folder);
            await client.storeFlag(uid, flag, enable);
        }
        catch (err) {
            msg.unread = oldUnread;
            msg.starred = oldStarred;
            MailCacheStore.save(account.id);
            MailService.notifyChange();
            throw new Error('操作失败：' + errorMessage(err));
        }
        finally {
            try {
                await client.logout();
            }
            catch (err) {
                client.close();
            }
        }
    }
    /**
     * 一键已读：把收件箱里所有未读邮件标记为已读（先改服务器，成功后同步本地缓存）。
     */
    static async markAllRead(account: MailAccount, folder: string = 'INBOX'): Promise<number> {
        const password: string = await AccountStore.passwordOf(account);
        if (password.length === 0) {
            throw new Error('未找到账号的密码/授权码，请编辑账号后重新填写');
        }
        const client: ImapClient = new ImapClient();
        let marked: number = 0;
        try {
            await client.connect(account.imapHost, account.imapPort, account.imapTls);
            await client.login(account.username.length > 0 ? account.username : account.email, password);
            await client.sendClientId();
            await client.select(folder);
            const uids: Array<number> = await client.searchUids('UNSEEN');
            marked = uids.length;
            if (uids.length > 0) {
                await client.storeFlags(uids, '\\Seen', true);
            }
        }
        catch (err) {
            throw new Error('一键已读失败：' + errorMessage(err));
        }
        finally {
            try {
                await client.logout();
            }
            catch (err) {
                client.close();
            }
        }
        const cache: MailCache = MailCacheStore.get(account.id, folder);
        let changed: number = 0;
        for (const mail of cache.mails) {
            if (mail.unread) {
                mail.unread = false;
                changed++;
            }
        }
        MailCacheStore.save(account.id);
        MailService.notifyChange();
        return marked > 0 ? marked : changed;
    }
    /**
     * 全部删除：永久删除该文件夹（默认收件箱）内除收藏 / 分组外的全部邮件；受保护邮件既不在服务端删除，也保留在本地缓存。
     */
    static async deleteAll(account: MailAccount, folder: string = 'INBOX'): Promise<DeleteOutcome> {
        const password: string = await AccountStore.passwordOf(account);
        if (password.length === 0) {
            throw new Error('未找到账号的密码/授权码，请编辑账号后重新填写');
        }
        const before: MailCache = MailCacheStore.get(account.id, folder);
        const keepUids: Array<number> = [];
        for (const mail of before.mails) {
            if (MailFilterStore.isProtected(mail)) {
                keepUids.push(mail.uid);
            }
        }
        const result: DeleteOutcome = new DeleteOutcome();
        const client: ImapClient = new ImapClient();
        let deleted: number = 0;
        let serverTotal: number = 0;
        try {
            await client.connect(account.imapHost, account.imapPort, account.imapTls);
            await client.login(account.username.length > 0 ? account.username : account.email, password);
            await client.sendClientId();
            await client.select(folder);
            const allUids: Array<number> = await client.searchUids('ALL');
            serverTotal = allUids.length;
            const toDelete: Array<number> = [];
            for (const uid of allUids) {
                if (keepUids.indexOf(uid) < 0) {
                    toDelete.push(uid);
                }
            }
            deleted = toDelete.length;
            result.deleted = toDelete.length;
            result.skipped = allUids.length - toDelete.length;
            if (toDelete.length > 0) {
                await client.storeFlags(toDelete, '\\Deleted', true);
                await client.expunge();
            }
        }
        catch (err) {
            throw new Error('全部删除失败：' + errorMessage(err));
        }
        finally {
            try {
                await client.logout();
            }
            catch (err) {
                client.close();
            }
        }
        const cache: MailCache = MailCacheStore.get(account.id, folder);
        const kept: Array<MailMessage> = [];
        for (const mail of cache.mails) {
            if (keepUids.indexOf(mail.uid) >= 0) {
                kept.push(mail);
            }
        }
        cache.mails = kept;
        if (kept.length === 0) {
            cache.maxUid = 0;
            cache.uidValidity = 0;
            cache.lastSync = 0;
        }
        MailCacheStore.save(account.id);
        MailService.notifyChange();
        result.skipped = serverTotal - result.deleted;
        return result;
    }
    /**
     * 删除指定邮件：按 账号 + 文件夹 分组后一次性标记 \Deleted 并 expunge。
     * 收藏（星标）或已归入分组的邮件受保护：不连接服务器删除，保留在缓存中并计入 skipped。
     */
    static async deleteMails(mails: Array<MailMessage>): Promise<DeleteOutcome> {
        const outcome: DeleteOutcome = new DeleteOutcome();
        const groups: Map<string, Array<MailMessage>> = new Map();
        for (const mail of mails) {
            if (MailFilterStore.isProtected(mail)) {
                outcome.skipped++;
                continue;
            }
            const key: string = mail.accountId + '|' + mail.folder;
            const existing: Array<MailMessage> | undefined = groups.get(key);
            if (existing === undefined) {
                groups.set(key, [mail]);
            }
            else {
                existing.push(mail);
            }
        }
        let firstError: string = '';
        for (const key of groups.keys()) {
            const list: Array<MailMessage> | undefined = groups.get(key);
            if (list === undefined || list.length === 0) {
                continue;
            }
            const account: MailAccount | undefined = AccountStore.findById(list[0].accountId);
            if (account === undefined) {
                outcome.skipped += list.length;
                continue;
            }
            try {
                await MailService.deleteFromFolder(account, list[0].folder, list);
                outcome.deleted += list.length;
            }
            catch (err) {
                if (firstError.length === 0) {
                    firstError = errorMessage(err);
                }
            }
        }
        if (outcome.deleted > 0) {
            MailService.notifyChange();
        }
        if (outcome.deleted === 0 && firstError.length > 0) {
            throw new Error('删除邮件失败：' + firstError);
        }
        return outcome;
    }
    private static async deleteFromFolder(account: MailAccount, folder: string, list: Array<MailMessage>): Promise<void> {
        const password: string = await AccountStore.passwordOf(account);
        if (password.length === 0) {
            throw new Error('未找到账号的密码/授权码，请编辑账号后重新填写');
        }
        const uids: Array<number> = [];
        for (const mail of list) {
            uids.push(mail.uid);
        }
        const client: ImapClient = new ImapClient();
        try {
            await client.connect(account.imapHost, account.imapPort, account.imapTls);
            await client.login(account.username.length > 0 ? account.username : account.email, password);
            await client.sendClientId();
            await client.select(folder);
            await client.storeFlags(uids, '\\Deleted', true);
            await client.expunge();
        }
        catch (err) {
            throw new Error(errorMessage(err));
        }
        finally {
            try {
                await client.logout();
            }
            catch (err) {
                client.close();
            }
        }
        const cache: MailCache = MailCacheStore.get(account.id, folder);
        const kept: Array<MailMessage> = [];
        for (const mail of cache.mails) {
            if (uids.indexOf(mail.uid) < 0) {
                kept.push(mail);
            }
        }
        cache.mails = kept;
        MailCacheStore.save(account.id);
    }
    /**
     * 列出账号的邮箱文件夹并附带未读数。
     */
    static async listFolders(account: MailAccount, force: boolean = false): Promise<Array<MailFolder>> {
        if (!force) {
            const cached: Array<MailFolder> | undefined = folderCache.get(account.id);
            const stamp: number = folderStamp.get(account.id) ?? 0;
            if (cached !== undefined && cached.length > 0 && Date.now() - stamp < 300000) {
                return cached.slice();
            }
        }
        const password: string = await AccountStore.passwordOf(account);
        if (password.length === 0) {
            throw new Error('未找到账号的密码/授权码，请编辑账号后重新填写');
        }
        const client: ImapClient = new ImapClient();
        try {
            await client.connect(account.imapHost, account.imapPort, account.imapTls);
            await client.login(account.username.length > 0 ? account.username : account.email, password);
            await client.sendClientId();
            const rawFolders: Array<ImapFolder> = await client.listFolders();
            const folders: Array<MailFolder> = [];
            for (const raw of rawFolders) {
                const folder: MailFolder = mapFolder(raw);
                try {
                    const status: ImapStatus = await client.status(raw.path);
                    folder.unread = status.unseen;
                    folder.total = status.messages;
                }
                catch (err) {
                    // 某些邮箱不允许查询部分文件夹状态
                }
                folders.push(folder);
            }
            folders.sort(compareFolders);
            folderCache.set(account.id, folders);
            folderStamp.set(account.id, Date.now());
            return folders.slice();
        }
        catch (err) {
            throw new Error(errorMessage(err));
        }
        finally {
            try {
                await client.logout();
            }
            catch (err) {
                client.close();
            }
        }
    }
    static invalidateFolders(accountId: string): void {
        folderCache.delete(accountId);
        folderStamp.delete(accountId);
    }
    /**
     * 测试 IMAP 登录并读取收件箱数量（用于添加账号时的连通性检查）。
     */
    static async testAccount(account: MailAccount, password: string): Promise<string> {
        const client: ImapClient = new ImapClient();
        try {
            await client.connect(account.imapHost, account.imapPort, account.imapTls);
            await client.login(account.username.length > 0 ? account.username : account.email, password);
            await client.sendClientId();
            const selected: ImapSelectResult = await client.select('INBOX');
            return 'IMAP 连接成功，收件箱共 ' + selected.exists + ' 封邮件';
        }
        finally {
            try {
                await client.logout();
            }
            catch (err) {
                client.close();
            }
        }
    }
    /**
     * 通过 SMTP 发送纯文本邮件。
     */
    static async sendMail(account: MailAccount, toText: string, subject: string, body: string): Promise<void> {
        const recipients: Array<MailAddress> = parseAddressList(toText);
        if (recipients.length === 0) {
            throw new Error('请填写有效的收件人邮箱地址');
        }
        const password: string = await AccountStore.passwordOf(account);
        if (password.length === 0) {
            throw new Error('未找到账号的密码/授权码，请编辑账号后重新填写');
        }
        const smtp: SmtpClient = new SmtpClient();
        try {
            await smtp.connect(account.smtpHost, account.smtpPort, account.smtpTls);
            const signature: string = MailSettings.signature();
            const fullBody: string = signature.length > 0 ? body + '\n\n' + signature : body;
            await smtp.sendMail(account, account.username.length > 0 ? account.username : account.email, password, account.name, recipients, subject, fullBody);
        }
        catch (err) {
            smtp.close();
            throw new Error(errorMessage(err));
        }
    }
}
