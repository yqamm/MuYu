import preferences from "@ohos:data.preferences";
import type common from "@ohos:app.ability.common";
import type { MailMessage } from '../model/MailModels';
import { jStr } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
/** 首页分类筛选标签：全部（默认）在 store 中对应空串 key */
export const FILTER_ALL: string = '全部';
export const FILTER_READ: string = '已读';
export const FILTER_UNREAD: string = '未读';
export const SORT_NEWEST: string = 'newest';
export const SORT_OLDEST: string = 'oldest';
const DEFAULT_GROUPS: Array<string> = ['A分组', 'B分组'];
const PREFS_NAME: string = 'muyu_filter_store';
const KEY_GROUPS: string = 'groups';
const KEY_ASSIGNMENTS: string = 'assignments';
let store: preferences.Preferences | null = null;
let groups: Array<string> = DEFAULT_GROUPS.slice();
let filterKey: string = '';
let sortMode: string = SORT_NEWEST;
let assignments: Map<string, string> = new Map();
class GroupAssignment {
    key: string = '';
    group: string = '';
    constructor(key: string, group: string) {
        this.key = key;
        this.group = group;
    }
}
function cleanGroups(input: Array<string>): Array<string> {
    const result: Array<string> = [];
    for (let i = 0; i < input.length; i++) {
        const name: string = input[i].trim();
        if (name.length === 0 || name === FILTER_ALL || name === FILTER_READ || name === FILTER_UNREAD) {
            continue;
        }
        if (result.indexOf(name) < 0) {
            result.push(name);
        }
    }
    return result;
}
function buildLabels(): Array<string> {
    const labels: Array<string> = [FILTER_ALL, FILTER_READ, FILTER_UNREAD];
    for (let i = 0; i < groups.length; i++) {
        labels.push(groups[i]);
    }
    return labels;
}
function publish(): void {
    AppStorage.setOrCreate('muyu_filterRev', Date.now());
    AppStorage.setOrCreate('muyu_filterKey', filterKey);
    AppStorage.setOrCreate('muyu_mailSortMode', sortMode);
    AppStorage.setOrCreate('muyu_filterLabels', JSON.stringify(buildLabels()));
}
function persist(): void {
    if (store === null) {
        return;
    }
    try {
        store.putSync(KEY_GROUPS, JSON.stringify(groups));
        const list: Array<GroupAssignment> = [];
        for (const key of assignments.keys()) {
            const value: string | undefined = assignments.get(key);
            if (value !== undefined) {
                list.push(new GroupAssignment(key, value));
            }
        }
        store.putSync(KEY_ASSIGNMENTS, JSON.stringify(list));
        store.flush().catch((err: Error) => {
            // 忽略异步落盘失败
        });
    }
    catch (err) {
        // 持久化失败不影响本次会话内的分组与筛选
    }
}
/** 邮件的稳定标识（含账号与文件夹，避免不同文件夹同 uid 冲突） */
export function mailKey(mail: MailMessage): string {
    return mail.accountId + '|' + mail.folder + '|' + mail.uid;
}
/**
 * 首页分类筛选与分组归属：
 * 分类 = 全部（空 key）/ 已读 / 未读 / 自定义分组；分组是显式的本地归属，
 * 由「移动分组」写入，收藏（星标）与分组状态共同保护邮件不被删除。
 */
export class MailFilterStore {
    static init(ctx: common.UIAbilityContext): void {
        try {
            store = preferences.getPreferencesSync(ctx, { name: PREFS_NAME });
        }
        catch (err) {
            store = null;
        }
        groups = DEFAULT_GROUPS.slice();
        assignments = new Map();
        if (store !== null) {
            try {
                const raw: preferences.ValueType = store.getSync(KEY_GROUPS, '[]');
                if (typeof raw === 'string') {
                    const parsed: Array<string> = JSON.parse(raw as string) as Array<string>;
                    const cleaned: Array<string> = cleanGroups(parsed);
                    if (cleaned.length > 0) {
                        groups = cleaned;
                    }
                }
            }
            catch (err) {
                groups = DEFAULT_GROUPS.slice();
            }
            try {
                const rawAssign: preferences.ValueType = store.getSync(KEY_ASSIGNMENTS, '[]');
                if (typeof rawAssign === 'string') {
                    const parsed: Array<Record<string, Object>> = JSON.parse(rawAssign as string) as Array<Record<string, Object>>;
                    for (const item of parsed) {
                        const k: string = jStr(item, 'key');
                        const g: string = jStr(item, 'group');
                        if (k.length > 0 && groups.indexOf(g) >= 0) {
                            assignments.set(k, g);
                        }
                    }
                }
            }
            catch (err) {
                assignments = new Map();
            }
        }
        filterKey = '';
        sortMode = SORT_NEWEST;
        publish();
    }
    static mailKey(mail: MailMessage): string {
        return mailKey(mail);
    }
    static getFilters(): Array<string> {
        return buildLabels();
    }
    static getGroups(): Array<string> {
        return groups.slice();
    }
    static getFilterKey(): string {
        return filterKey;
    }
    static getSortMode(): string {
        return sortMode;
    }
    static selectFilter(key: string): void {
        filterKey = key === FILTER_ALL ? '' : key;
        publish();
    }
    static setSortMode(mode: string): void {
        sortMode = mode === SORT_OLDEST ? SORT_OLDEST : SORT_NEWEST;
        publish();
    }
    static addGroup(name: string): void {
        const target: string = name.trim();
        if (target.length === 0) {
            throw new Error('分组名称不能为空');
        }
        if (target === FILTER_ALL || target === FILTER_READ || target === FILTER_UNREAD) {
            throw new Error('该名称与内置分类重复');
        }
        if (groups.indexOf(target) >= 0) {
            throw new Error('已存在同名分组');
        }
        groups.push(target);
        persist();
        publish();
    }
    static renameGroup(oldName: string, newName: string): void {
        const target: string = newName.trim();
        if (target.length === 0) {
            throw new Error('分组名称不能为空');
        }
        if (target === FILTER_ALL || target === FILTER_READ || target === FILTER_UNREAD) {
            throw new Error('该名称与内置分类重复');
        }
        const index: number = groups.indexOf(oldName);
        if (index < 0) {
            throw new Error('分组不存在');
        }
        if (target !== oldName && groups.indexOf(target) >= 0) {
            throw new Error('已存在同名分组');
        }
        groups[index] = target;
        for (const key of assignments.keys()) {
            if (assignments.get(key) === oldName) {
                assignments.set(key, target);
            }
        }
        if (filterKey === oldName) {
            filterKey = target;
        }
        persist();
        publish();
    }
    static removeGroup(name: string): void {
        const index: number = groups.indexOf(name);
        if (index < 0) {
            return;
        }
        groups.splice(index, 1);
        for (const key of assignments.keys()) {
            if (assignments.get(key) === name) {
                assignments.delete(key);
            }
        }
        if (filterKey === name) {
            filterKey = '';
        }
        persist();
        publish();
    }
    /** 邮件所属分组，'' 表示未分组 */
    static groupOf(mail: MailMessage): string {
        const g: string | undefined = assignments.get(mailKey(mail));
        return g !== undefined ? g : '';
    }
    /** 收藏（星标）或已归入分组的邮件受保护，不可被删除 */
    static isProtected(mail: MailMessage): boolean {
        return mail.starred || MailFilterStore.groupOf(mail).length > 0;
    }
    /** 批量移动邮件到分组；group 传空串表示移出分组 */
    static moveToGroup(mails: Array<MailMessage>, group: string): void {
        const target: string = group.trim();
        if (target.length > 0 && groups.indexOf(target) < 0) {
            throw new Error('分组不存在');
        }
        for (const mail of mails) {
            const key: string = mailKey(mail);
            if (target.length === 0) {
                assignments.delete(key);
            }
            else {
                assignments.set(key, target);
            }
        }
        persist();
        publish();
    }
    /** 按当前筛选标签过滤邮件；空 key（全部）返回原列表副本 */
    static filterMessages(mails: Array<MailMessage>, key: string): Array<MailMessage> {
        if (key.length === 0 || key === FILTER_ALL) {
            return mails.slice();
        }
        const result: Array<MailMessage> = [];
        if (key === FILTER_READ) {
            for (let i = 0; i < mails.length; i++) {
                if (!mails[i].unread) {
                    result.push(mails[i]);
                }
            }
            return result;
        }
        if (key === FILTER_UNREAD) {
            for (let i = 0; i < mails.length; i++) {
                if (mails[i].unread) {
                    result.push(mails[i]);
                }
            }
            return result;
        }
        if (groups.indexOf(key) < 0) {
            return mails.slice();
        }
        for (let i = 0; i < mails.length; i++) {
            if (assignments.get(mailKey(mails[i])) === key) {
                result.push(mails[i]);
            }
        }
        return result;
    }
    /** 按时间排序（时新在前 / 时久在前） */
    static sortMessages(mails: Array<MailMessage>, mode: string): Array<MailMessage> {
        const result: Array<MailMessage> = mails.slice();
        const oldest: boolean = mode === SORT_OLDEST;
        result.sort((a: MailMessage, b: MailMessage): number => {
            if (a.dateMs !== b.dateMs) {
                return oldest ? a.dateMs - b.dateMs : b.dateMs - a.dateMs;
            }
            return oldest ? a.uid - b.uid : b.uid - a.uid;
        });
        return result;
    }
}
