import type { UIContext } from "@ohos:arkui.UIContext";
import type common from "@ohos:app.ability.common";
import type { MailMessage } from '../model/MailModels';
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailService } from "@normalized:N&&&entry/src/main/ets/services/MailService&";
import { MailFilterStore } from "@normalized:N&&&entry/src/main/ets/services/MailFilterStore&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { shareMails } from "@normalized:N&&&entry/src/main/ets/common/MailShare&";
/**
 * 邮件卡片操作的公共逻辑：收藏 / 分享 / 删除确认，供首页、分类子页、收藏、搜索复用。
 * 删除时收藏（星标）或已归入分组的邮件受保护，不会真正删除。
 */
export class MailActions {
    static toast(ui: UIContext, message: string): void {
        try {
            ui.getPromptAction().showToast({ message: message, duration: 1800 });
        }
        catch (err) {
            // 忽略提示失败
        }
    }
    static async setStar(ui: UIContext, mails: Array<MailMessage>, target: boolean): Promise<void> {
        const changed: Array<MailMessage> = [];
        for (const mail of mails) {
            if (mail.starred !== target) {
                changed.push(mail);
            }
        }
        if (changed.length === 0) {
            MailActions.toast(ui, target ? '所选邮件已全部收藏' : '所选邮件均未收藏');
            return;
        }
        let done: number = 0;
        let failed: number = 0;
        for (const mail of changed) {
            const account = AccountStore.findById(mail.accountId);
            if (account === undefined) {
                failed++;
                continue;
            }
            try {
                await MailService.setFlag(account, mail.folder, mail.uid, '\\Flagged', target);
                done++;
            }
            catch (err) {
                failed++;
            }
        }
        const actionText: string = target ? '收藏' : '取消收藏';
        if (failed === 0) {
            MailActions.toast(ui, '已' + actionText + ' ' + done + ' 封邮件');
        }
        else if (done > 0) {
            MailActions.toast(ui, '已' + actionText + ' ' + done + ' 封，' + failed + ' 封操作失败');
        }
        else {
            MailActions.toast(ui, actionText + '失败，请检查网络后重试');
        }
    }
    static async share(ui: UIContext, mails: Array<MailMessage>): Promise<void> {
        if (mails.length === 0) {
            return;
        }
        try {
            const ctx = ui.getHostContext() as common.UIAbilityContext;
            await shareMails(ctx, mails);
        }
        catch (err) {
            MailActions.toast(ui, '分享失败：' + errorMessage(err));
        }
    }
    /** 弹确认框后删除；受保护的邮件由 MailService 跳过并提示 */
    static confirmDelete(ui: UIContext, mails: Array<MailMessage>, onDone: () => void): void {
        if (mails.length === 0) {
            return;
        }
        let protectedCount: number = 0;
        for (const mail of mails) {
            if (MailFilterStore.isProtected(mail)) {
                protectedCount++;
            }
        }
        const deletable: number = mails.length - protectedCount;
        if (deletable === 0) {
            MailActions.toast(ui, '收藏或已分组的邮件不可删除，请先取消收藏或移出分组');
            return;
        }
        const message: string = protectedCount > 0 ?
            '将永久删除 ' + deletable + ' 封邮件；其中 ' + protectedCount + ' 封为收藏或已分组邮件，将自动保留。此操作无法撤销。' :
            '将永久删除所选 ' + deletable + ' 封邮件，此操作无法撤销。';
        ui.showAlertDialog({
            title: '删除邮件',
            message: message,
            autoCancel: true,
            primaryButton: {
                value: '取消',
                action: () => {
                }
            },
            secondaryButton: {
                value: '删除',
                fontColor: { "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" },
                action: () => {
                    MailActions.doDelete(ui, mails, onDone);
                }
            }
        });
    }
    private static async doDelete(ui: UIContext, mails: Array<MailMessage>, onDone: () => void): Promise<void> {
        try {
            const outcome = await MailService.deleteMails(mails);
            if (outcome.deleted > 0 && outcome.skipped > 0) {
                MailActions.toast(ui, '已删除 ' + outcome.deleted + ' 封邮件，' + outcome.skipped + ' 封收藏或分组邮件已保留');
            }
            else if (outcome.deleted > 0) {
                MailActions.toast(ui, '已删除 ' + outcome.deleted + ' 封邮件');
            }
            else if (outcome.skipped > 0) {
                MailActions.toast(ui, '收藏或已分组的邮件不可删除');
            }
            else {
                MailActions.toast(ui, '没有可删除的邮件');
            }
            onDone();
        }
        catch (err) {
            MailActions.toast(ui, '删除失败：' + errorMessage(err));
        }
    }
}
