import asset from "@ohos:security.asset";
import preferences from "@ohos:data.preferences";
import type common from "@ohos:app.ability.common";
import { utf8Decode, utf8Encode } from "@normalized:N&&&entry/src/main/ets/common/MailCodec&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
/**
 * 密码 / 授权码安全存储：优先使用系统 Asset 安全存储，
 * 设备不支持时退回应用沙箱内的 preferences。
 */
export class SecretStore {
    private static prefs: preferences.Preferences | undefined = undefined;
    private static readonly AUTH_TAG: string = 'muyu_email_secret';
    static init(ctx: common.UIAbilityContext): void {
        try {
            const options: preferences.Options = { name: 'muyu_secret' };
            SecretStore.prefs = preferences.getPreferencesSync(ctx, options);
        }
        catch (err) {
            SecretStore.prefs = undefined;
        }
    }
    private static aliasOf(accountId: string): string {
        return 'muyu_pwd_' + accountId;
    }
    private static async removeAsset(alias: string): Promise<void> {
        try {
            const query: asset.AssetMap = new Map();
            query.set(asset.Tag.ALIAS, utf8Encode(alias));
            await asset.remove(query);
        }
        catch (err) {
            // 不存在或服务不可用时忽略
        }
    }
    static async savePassword(accountId: string, password: string): Promise<void> {
        const alias: string = SecretStore.aliasOf(accountId);
        await SecretStore.removeAsset(alias);
        let storedInAsset: boolean = false;
        try {
            const attributes: asset.AssetMap = new Map();
            attributes.set(asset.Tag.ALIAS, utf8Encode(alias));
            attributes.set(asset.Tag.SECRET, utf8Encode(password));
            attributes.set(asset.Tag.ACCESSIBILITY, asset.Accessibility.DEVICE_FIRST_UNLOCKED);
            attributes.set(asset.Tag.DATA_LABEL_NORMAL_1, utf8Encode(SecretStore.AUTH_TAG));
            await asset.add(attributes);
            storedInAsset = true;
        }
        catch (err) {
            storedInAsset = false;
        }
        if (SecretStore.prefs === undefined) {
            if (!storedInAsset) {
                throw new Error('密码保存失败：系统安全存储不可用');
            }
            return;
        }
        try {
            if (storedInAsset) {
                SecretStore.prefs.deleteSync(alias);
            }
            else {
                SecretStore.prefs.putSync(alias, password);
            }
            await SecretStore.prefs.flush();
        }
        catch (err) {
            // 兜底存储失败不影响 Asset 已成功的情况
        }
    }
    static async loadPassword(accountId: string): Promise<string> {
        const alias: string = SecretStore.aliasOf(accountId);
        try {
            const query: asset.AssetMap = new Map();
            query.set(asset.Tag.ALIAS, utf8Encode(alias));
            query.set(asset.Tag.RETURN_TYPE, asset.ReturnType.ALL);
            const result: Array<asset.AssetMap> = await asset.query(query);
            if (result.length > 0) {
                const secret = result[0].get(asset.Tag.SECRET);
                if (secret instanceof Uint8Array) {
                    return utf8Decode(secret);
                }
            }
        }
        catch (err) {
            // 未找到或服务不可用，尝试兜底存储
        }
        if (SecretStore.prefs !== undefined) {
            try {
                const value = SecretStore.prefs.getSync(alias, '');
                if (typeof value === 'string') {
                    return value;
                }
            }
            catch (err) {
                // 忽略
            }
        }
        return '';
    }
    static async deletePassword(accountId: string): Promise<void> {
        const alias: string = SecretStore.aliasOf(accountId);
        await SecretStore.removeAsset(alias);
        if (SecretStore.prefs !== undefined) {
            try {
                SecretStore.prefs.deleteSync(alias);
                await SecretStore.prefs.flush();
            }
            catch (err) {
                // 忽略
            }
        }
    }
    static describeError(err: Object): string {
        return errorMessage(err);
    }
}
