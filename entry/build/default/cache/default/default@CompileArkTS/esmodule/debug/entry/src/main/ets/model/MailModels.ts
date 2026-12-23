import { jArr, jBool, jNum, jStr } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
/** 邮箱账号（不包含密码；授权码单独存入安全存储） */
export class MailAccount {
    id: string = '';
    email: string = '';
    name: string = '';
    provider: string = 'custom';
    imapHost: string = '';
    imapPort: number = 993;
    imapTls: boolean = true;
    smtpHost: string = '';
    smtpPort: number = 465;
    smtpTls: boolean = true;
    username: string = '';
    createdAt: number = 0;
    constructor(email: string = '', name: string = '') {
        this.email = email;
        this.name = name;
    }
    static fromRecord(raw: Record<string, Object>): MailAccount {
        const account: MailAccount = new MailAccount();
        account.id = jStr(raw, 'id');
        account.email = jStr(raw, 'email');
        account.name = jStr(raw, 'name');
        account.provider = jStr(raw, 'provider', 'custom');
        account.imapHost = jStr(raw, 'imapHost');
        account.imapPort = jNum(raw, 'imapPort', 993);
        account.imapTls = jBool(raw, 'imapTls', true);
        account.smtpHost = jStr(raw, 'smtpHost');
        account.smtpPort = jNum(raw, 'smtpPort', 465);
        account.smtpTls = jBool(raw, 'smtpTls', true);
        account.username = jStr(raw, 'username');
        account.createdAt = jNum(raw, 'createdAt', 0);
        return account;
    }
}
/** 邮箱服务商预设 */
export class MailProvider {
    id: string = '';
    label: string = '';
    hint: string = '';
    domains: Array<string> = [];
    imapHost: string = '';
    imapPort: number = 993;
    imapTls: boolean = true;
    smtpHost: string = '';
    smtpPort: number = 465;
    smtpTls: boolean = true;
    constructor(id: string, label: string, hint: string, domains: Array<string>, imapHost: string, imapPort: number, smtpHost: string, smtpPort: number) {
        this.id = id;
        this.label = label;
        this.hint = hint;
        this.domains = domains;
        this.imapHost = imapHost;
        this.imapPort = imapPort;
        this.imapTls = true;
        this.smtpHost = smtpHost;
        this.smtpPort = smtpPort;
        this.smtpTls = true;
    }
}
export const PROVIDERS: Array<MailProvider> = [
    new MailProvider('qq', 'QQ 邮箱', 'QQ 邮箱请填写「设置 → 账号 → POP3/IMAP/SMTP 服务」中生成的授权码，而不是 QQ 密码。', ['qq.com', 'foxmail.com'], 'imap.qq.com', 993, 'smtp.qq.com', 465),
    new MailProvider('163', '网易 163 邮箱', '请在网易邮箱网页版「设置 → POP3/SMTP/IMAP」中开启 IMAP 服务并获取授权码。', ['163.com'], 'imap.163.com', 993, 'smtp.163.com', 465),
    new MailProvider('126', '网易 126 邮箱', '请在网易邮箱网页版「设置 → POP3/SMTP/IMAP」中开启 IMAP 服务并获取授权码。', ['126.com'], 'imap.126.com', 993, 'smtp.126.com', 465),
    new MailProvider('gmail', 'Gmail', 'Gmail 需开启两步验证并使用「应用专用密码」，国内网络可能无法直接连接。', ['gmail.com', 'googlemail.com'], 'imap.gmail.com', 993, 'smtp.gmail.com', 465),
    new MailProvider('custom', '自定义 IMAP / SMTP', '手动填写邮箱服务商提供的 IMAP 与 SMTP 服务器地址和端口。', [], '', 993, '', 465)
];
export function findProviderById(id: string): MailProvider {
    for (let i = 0; i < PROVIDERS.length; i++) {
        if (PROVIDERS[i].id === id) {
            return PROVIDERS[i];
        }
    }
    return PROVIDERS[PROVIDERS.length - 1];
}
export function findProviderByEmail(email: string): MailProvider | null {
    const at: number = email.indexOf('@');
    if (at < 0) {
        return null;
    }
    const domain: string = email.substring(at + 1).trim().toLowerCase();
    for (let i = 0; i < PROVIDERS.length; i++) {
        if (PROVIDERS[i].domains.indexOf(domain) >= 0) {
            return PROVIDERS[i];
        }
    }
    return null;
}
/** 文件夹 */
export class MailFolder {
    path: string = '';
    displayName: string = '';
    role: string = 'other';
    unread: number = 0;
    total: number = 0;
    delimiter: string = '/';
    constructor(path: string = '', displayName: string = '', role: string = 'other') {
        this.path = path;
        this.displayName = displayName;
        this.role = role;
    }
}
/** 地址 */
export class MailAddress {
    name: string = '';
    address: string = '';
    constructor(name: string = '', address: string = '') {
        this.name = name;
        this.address = address;
    }
}
/** 附件元信息 */
export class MailAttachment {
    name: string = '';
    mimeType: string = '';
    size: number = 0;
    cid: string = '';
    inline: boolean = false;
    constructor(name: string = '', mimeType: string = '', size: number = 0) {
        this.name = name;
        this.mimeType = mimeType;
        this.size = size;
    }
    static fromRecord(raw: Record<string, Object>): MailAttachment {
        const att: MailAttachment = new MailAttachment();
        att.name = jStr(raw, 'name');
        att.mimeType = jStr(raw, 'mimeType');
        att.size = jNum(raw, 'size', 0);
        att.cid = jStr(raw, 'cid');
        att.inline = jBool(raw, 'inline', false);
        return att;
    }
}
/** 邮件（列表摘要 + 已加载正文） */
export class MailMessage {
    uid: number = 0;
    accountId: string = '';
    folder: string = 'INBOX';
    subject: string = '';
    fromName: string = '';
    fromAddress: string = '';
    toLine: string = '';
    ccLine: string = '';
    replyTo: string = '';
    dateMs: number = 0;
    preview: string = '';
    textBody: string = '';
    htmlBody: string = '';
    bodyLoaded: boolean = false;
    attachments: Array<MailAttachment> = [];
    unread: boolean = false;
    starred: boolean = false;
    messageId: string = '';
    size: number = 0;
    hasAttachment: boolean = false;
    static fromRecord(raw: Record<string, Object>): MailMessage {
        const mail: MailMessage = new MailMessage();
        mail.uid = jNum(raw, 'uid', 0);
        mail.accountId = jStr(raw, 'accountId');
        mail.folder = jStr(raw, 'folder', 'INBOX');
        mail.subject = jStr(raw, 'subject');
        mail.fromName = jStr(raw, 'fromName');
        mail.fromAddress = jStr(raw, 'fromAddress');
        mail.toLine = jStr(raw, 'toLine');
        mail.ccLine = jStr(raw, 'ccLine');
        mail.replyTo = jStr(raw, 'replyTo');
        mail.dateMs = jNum(raw, 'dateMs', 0);
        mail.preview = jStr(raw, 'preview');
        mail.textBody = jStr(raw, 'textBody');
        mail.htmlBody = jStr(raw, 'htmlBody');
        mail.bodyLoaded = jBool(raw, 'bodyLoaded', false);
        mail.unread = jBool(raw, 'unread', false);
        mail.starred = jBool(raw, 'starred', false);
        mail.messageId = jStr(raw, 'messageId');
        mail.size = jNum(raw, 'size', 0);
        mail.hasAttachment = jBool(raw, 'hasAttachment', false);
        const list: Array<Object> = jArr(raw, 'attachments');
        for (let i = 0; i < list.length; i++) {
            mail.attachments.push(MailAttachment.fromRecord(list[i] as Record<string, Object>));
        }
        return mail;
    }
}
/** 缓存中的单个文件夹数据 */
export class MailCache {
    accountId: string = '';
    folder: string = 'INBOX';
    uidValidity: number = 0;
    maxUid: number = 0;
    lastSync: number = 0;
    mails: Array<MailMessage> = [];
    constructor(accountId: string = '', folder: string = 'INBOX') {
        this.accountId = accountId;
        this.folder = folder;
    }
}
/** 邮件详情页路由参数 */
export class MailOpenParam {
    accountId: string = '';
    folder: string = 'INBOX';
    uid: number = 0;
    constructor(accountId: string, folder: string, uid: number) {
        this.accountId = accountId;
        this.folder = folder;
        this.uid = uid;
    }
}
/** 写邮件页路由参数（也用于回复预填） */
export class ComposeParam {
    to: string = '';
    cc: string = '';
    subject: string = '';
    body: string = '';
    accountId: string = '';
    quotedFrom: string = '';
    constructor(to: string = '', subject: string = '', body: string = '', accountId: string = '') {
        this.to = to;
        this.subject = subject;
        this.body = body;
        this.accountId = accountId;
    }
}
/** 文件夹邮件列表页路由参数 */
export class FolderOpenParam {
    accountId: string = '';
    folder: string = 'INBOX';
    title: string = '';
    constructor(accountId: string, folder: string, title: string) {
        this.accountId = accountId;
        this.folder = folder;
        this.title = title;
    }
}
/** 账号编辑页路由参数；accountId 为空表示新增 */
export class AccountEditParam {
    accountId: string = '';
    constructor(accountId: string = '') {
        this.accountId = accountId;
    }
}
/** 搜索页路由参数 */
export class SearchParam {
    keyword: string = '';
    constructor(keyword: string = '') {
        this.keyword = keyword;
    }
}
