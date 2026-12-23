import preferences from "@ohos:data.preferences";
import type common from "@ohos:app.ability.common";
import { MailAccount } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { SecretStore } from "@normalized:N&&&entry/src/main/ets/services/SecretStore&";
const PREF_NAME: string = 'muyu_mail_accounts';
const KEY_ACCOUNTS: string = 'accounts';
const KEY_CURRENT: string = 'currentAccountId';
/**
 * 邮箱账号管理：账号公开信息存于 preferences，密码存于 SecretStore。
 */
export class AccountStore {
    private static prefs: preferences.Preferences | undefined = undefined;
    private static accounts: Array<MailAccount> = [];
    static init(ctx: common.UIAbilityContext): void {
        AccountStore.accounts = [];
        try {
            const options: preferences.Options = { name: PREF_NAME };
            AccountStore.prefs = preferences.getPreferencesSync(ctx, options);
            AccountStore.load();
        }
        catch (err) {
            AccountStore.prefs = undefined;
        }
    }
    private static load(): void {
        if (AccountStore.prefs === undefined) {
            return;
        }
        AccountStore.accounts = [];
        try {
            const raw = AccountStore.prefs.getSync(KEY_ACCOUNTS, '');
            if (typeof raw !== 'string' || raw.length === 0) {
                return;
            }
            const parsed: Array<Object> = JSON.parse(raw) as Array<Object>;
            for (const item of parsed) {
                const record: Record<string, Object> = item as Record<string, Object>;
                AccountStore.accounts.push(MailAccount.fromRecord(record));
            }
        }
        catch (err) {
            AccountStore.accounts = [];
        }
    }
    private static persist(): void {
        if (AccountStore.prefs === undefined) {
            return;
        }
        try {
            AccountStore.prefs.putSync(KEY_ACCOUNTS, JSON.stringify(AccountStore.accounts));
            AccountStore.prefs.flush().catch((err: Error) => {
                // 忽略持久化失败
            });
        }
        catch (err) {
            // 忽略
        }
    }
    private static notifyChanged(): void {
        AppStorage.setOrCreate('muyu_accountsTick', Date.now());
    }
    static list(): Array<MailAccount> {
        return AccountStore.accounts.slice();
    }
    static count(): number {
        return AccountStore.accounts.length;
    }
    static findById(id: string): MailAccount | undefined {
        for (const account of AccountStore.accounts) {
            if (account.id === id) {
                return account;
            }
        }
        return undefined;
    }
    static currentId(): string {
        let stored: string = '';
        if (AccountStore.prefs !== undefined) {
            try {
                const value = AccountStore.prefs.getSync(KEY_CURRENT, '');
                if (typeof value === 'string' && value.length > 0) {
                    stored = value;
                }
            }
            catch (err) {
                // 忽略
            }
        }
        // 存储的当前账号可能已被删除或数据不一致，仅在账号仍存在时才使用
        if (stored.length > 0 && AccountStore.findById(stored) !== undefined) {
            return stored;
        }
        return AccountStore.accounts.length > 0 ? AccountStore.accounts[0].id : '';
    }
    static currentAccount(): MailAccount | undefined {
        const id: string = AccountStore.currentId();
        const found: MailAccount | undefined = AccountStore.findById(id);
        if (found !== undefined) {
            return found;
        }
        return AccountStore.accounts.length > 0 ? AccountStore.accounts[0] : undefined;
    }
    static setCurrent(id: string): void {
        AppStorage.setOrCreate('muyu_currentAccount', id);
        if (AccountStore.prefs === undefined) {
            return;
        }
        try {
            AccountStore.prefs.putSync(KEY_CURRENT, id);
            AccountStore.prefs.flush().catch((err: Error) => {
                // 忽略
            });
        }
        catch (err) {
            // 忽略
        }
    }
    static async saveAccount(account: MailAccount, password: string, makeCurrent: boolean): Promise<void> {
        await SecretStore.savePassword(account.id, password);
        let replaced: boolean = false;
        for (let i = 0; i < AccountStore.accounts.length; i++) {
            if (AccountStore.accounts[i].id === account.id) {
                AccountStore.accounts[i] = account;
                replaced = true;
                break;
            }
        }
        if (!replaced) {
            AccountStore.accounts.push(account);
        }
        AccountStore.persist();
        if (makeCurrent || AccountStore.currentId().length === 0) {
            AccountStore.setCurrent(account.id);
        }
        AccountStore.notifyChanged();
    }
    static async removeAccount(id: string): Promise<void> {
        const remaining: Array<MailAccount> = [];
        for (const account of AccountStore.accounts) {
            if (account.id !== id) {
                remaining.push(account);
            }
        }
        AccountStore.accounts = remaining;
        AccountStore.persist();
        await SecretStore.deletePassword(id);
        if (AccountStore.currentId() === id) {
            AccountStore.setCurrent(remaining.length > 0 ? remaining[0].id : '');
        }
        AccountStore.notifyChanged();
    }
    static async passwordOf(account: MailAccount): Promise<string> {
        return SecretStore.loadPassword(account.id);
    }
    static notifyAccountsChanged(): void {
        AccountStore.notifyChanged();
    }
}
