import fs from "@ohos:file.fs";
import type common from "@ohos:app.ability.common";
import { MailCache, MailMessage } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { jArr, jNum, jStr } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
class CacheFile {
    caches: Array<MailCache> = [];
}
const caches: Map<string, Array<MailCache>> = new Map();
let filesDir: string = '';
function cachePath(accountId: string): string {
    return filesDir + '/mail_cache_' + accountId + '.json';
}
function parseMessage(raw: Object): MailMessage {
    const record: Record<string, Object> = raw as Record<string, Object>;
    return MailMessage.fromRecord(record);
}
function parseCache(raw: Object): MailCache {
    const record: Record<string, Object> = raw as Record<string, Object>;
    const cache: MailCache = new MailCache(jStr(record, 'accountId'), jStr(record, 'folder', 'INBOX'));
    cache.uidValidity = jNum(record, 'uidValidity', 0);
    cache.maxUid = jNum(record, 'maxUid', 0);
    cache.lastSync = jNum(record, 'lastSync', 0);
    const rawMails: Array<Object> = jArr(record, 'mails');
    for (const item of rawMails) {
        cache.mails.push(parseMessage(item));
    }
    return cache;
}
function loadAccountCaches(accountId: string): Array<MailCache> {
    const result: Array<MailCache> = [];
    if (filesDir.length === 0) {
        return result;
    }
    try {
        const path: string = cachePath(accountId);
        if (!fs.accessSync(path)) {
            return result;
        }
        const text: string = fs.readTextSync(path);
        if (text.length === 0) {
            return result;
        }
        const root: Record<string, Object> = JSON.parse(text) as Record<string, Object>;
        const rawCaches: Array<Object> = jArr(root, 'caches');
        for (const item of rawCaches) {
            result.push(parseCache(item));
        }
    }
    catch (err) {
        return [];
    }
    return result;
}
function writeAccountCaches(accountId: string, list: Array<MailCache>): void {
    if (filesDir.length === 0) {
        return;
    }
    try {
        const file: CacheFile = new CacheFile();
        file.caches = list;
        const path: string = cachePath(accountId);
        const opened = fs.openSync(path, fs.OpenMode.READ_WRITE | fs.OpenMode.CREATE | fs.OpenMode.TRUNC);
        try {
            fs.writeSync(opened.fd, JSON.stringify(file));
        }
        finally {
            fs.closeSync(opened);
        }
    }
    catch (err) {
        // 缓存写入失败不影响主流程
    }
}
/**
 * 邮件列表缓存：按账号存到应用沙箱 filesDir 下的 JSON 文件。
 */
export class MailCacheStore {
    static init(ctx: common.UIAbilityContext): void {
        filesDir = ctx.filesDir;
        caches.clear();
    }
    static ensure(accountId: string): Array<MailCache> {
        const existing: Array<MailCache> | undefined = caches.get(accountId);
        if (existing !== undefined) {
            return existing;
        }
        const loaded: Array<MailCache> = loadAccountCaches(accountId);
        caches.set(accountId, loaded);
        return loaded;
    }
    static get(accountId: string, folder: string): MailCache {
        const list: Array<MailCache> = MailCacheStore.ensure(accountId);
        for (const cache of list) {
            if (cache.folder === folder) {
                return cache;
            }
        }
        const created: MailCache = new MailCache(accountId, folder);
        list.push(created);
        return created;
    }
    static getMails(accountId: string, folder: string): Array<MailMessage> {
        const cache: MailCache = MailCacheStore.get(accountId, folder);
        return cache.mails.slice();
    }
    static findMessage(accountId: string, folder: string, uid: number): MailMessage | undefined {
        const cache: MailCache = MailCacheStore.get(accountId, folder);
        for (const mail of cache.mails) {
            if (mail.uid === uid) {
                return mail;
            }
        }
        return undefined;
    }
    /** 汇总某账号所有文件夹里已收藏（星标）的邮件 */
    static getStarredMails(accountId: string): Array<MailMessage> {
        const result: Array<MailMessage> = [];
        const list: Array<MailCache> = MailCacheStore.ensure(accountId);
        for (const cache of list) {
            for (const mail of cache.mails) {
                if (mail.starred) {
                    result.push(mail);
                }
            }
        }
        return result;
    }
    /** 汇总所有文件夹里的全部邮件（用于搜索） */
    static getAllMails(accountId: string): Array<MailMessage> {
        const result: Array<MailMessage> = [];
        const list: Array<MailCache> = MailCacheStore.ensure(accountId);
        for (const cache of list) {
            for (const mail of cache.mails) {
                result.push(mail);
            }
        }
        return result;
    }
    /** 清空某账号各文件夹缓存的邮件列表（保留文件夹缓存记录） */
    static clearMails(accountId: string): void {
        const list: Array<MailCache> = MailCacheStore.ensure(accountId);
        for (const cache of list) {
            cache.mails = [];
            cache.maxUid = 0;
            cache.uidValidity = 0;
            cache.lastSync = 0;
        }
        MailCacheStore.save(accountId);
    }
    static save(accountId: string): void {
        const list: Array<MailCache> | undefined = caches.get(accountId);
        if (list !== undefined) {
            writeAccountCaches(accountId, list);
        }
    }
    static removeAccount(accountId: string): void {
        caches.delete(accountId);
        if (filesDir.length === 0) {
            return;
        }
        try {
            const path: string = cachePath(accountId);
            if (fs.accessSync(path)) {
                fs.unlinkSync(path);
            }
        }
        catch (err) {
            // 忽略
        }
    }
    static clearAll(): void {
        const ids: Array<string> = [];
        for (const key of caches.keys()) {
            ids.push(key);
        }
        for (const id of ids) {
            MailCacheStore.removeAccount(id);
        }
    }
}
