import preferences from "@ohos:data.preferences";
import type common from "@ohos:app.ability.common";
const PREF_NAME: string = 'muyu_settings';
export class MailSettings {
    private static prefs: preferences.Preferences | undefined = undefined;
    static init(ctx: common.UIAbilityContext): void {
        try {
            const options: preferences.Options = { name: PREF_NAME };
            MailSettings.prefs = preferences.getPreferencesSync(ctx, options);
        }
        catch (err) {
            MailSettings.prefs = undefined;
        }
    }
    static pageSize(): number {
        if (MailSettings.prefs === undefined) {
            return 20;
        }
        try {
            const value = MailSettings.prefs.getSync('pageSize', 20);
            if (typeof value === 'number' && value >= 5 && value <= 100) {
                return value;
            }
        }
        catch (err) {
            // 忽略
        }
        return 20;
    }
    static setPageSize(size: number): void {
        if (MailSettings.prefs === undefined) {
            return;
        }
        try {
            MailSettings.prefs.putSync('pageSize', size);
            MailSettings.prefs.flush().catch((err: Error) => {
                // 忽略
            });
        }
        catch (err) {
            // 忽略
        }
    }
    static signature(): string {
        if (MailSettings.prefs === undefined) {
            return '';
        }
        try {
            const value = MailSettings.prefs.getSync('signature', '');
            if (typeof value === 'string') {
                return value;
            }
        }
        catch (err) {
            // 忽略
        }
        return '';
    }
    static setSignature(signature: string): void {
        if (MailSettings.prefs === undefined) {
            return;
        }
        try {
            MailSettings.prefs.putSync('signature', signature);
            MailSettings.prefs.flush().catch((err: Error) => {
                // 忽略
            });
        }
        catch (err) {
            // 忽略
        }
    }
}
