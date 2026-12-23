import type common from "@ohos:app.ability.common";
import systemShare from "@hms:collaboration.systemShare";
import uniformTypeDescriptor from "@ohos:data.uniformTypeDescriptor";
import type { MailMessage } from '../model/MailModels';
import { formatFullTime } from "@normalized:N&&&entry/src/main/ets/common/MailFormat&";
function senderLine(mail: MailMessage): string {
    if (mail.fromName.length > 0 && mail.fromAddress.length > 0) {
        return mail.fromName + ' <' + mail.fromAddress + '>';
    }
    if (mail.fromName.length > 0) {
        return mail.fromName;
    }
    if (mail.fromAddress.length > 0) {
        return mail.fromAddress;
    }
    return '(未知发件人)';
}
function bodySnippet(mail: MailMessage): string {
    if (mail.textBody.length > 0) {
        const oneLine: string = mail.textBody.replace(/\r\n/g, '\n').trim();
        return oneLine.length > 1500 ? oneLine.substring(0, 1500) + '…' : oneLine;
    }
    if (mail.preview.length > 0) {
        return mail.preview.length > 1500 ? mail.preview.substring(0, 1500) + '…' : mail.preview;
    }
    return '（点开邮件详情后可加载正文）';
}
/** 把一封或多封邮件拼成可读的纯文本，供系统分享或导出文本使用 */
export function buildMailShareText(mails: Array<MailMessage>): string {
    const parts: Array<string> = [];
    for (let i = 0; i < mails.length; i++) {
        const mail: MailMessage = mails[i];
        const lines: Array<string> = [];
        lines.push('主题：' + (mail.subject.length > 0 ? mail.subject : '(无主题)'));
        lines.push('发件人：' + senderLine(mail));
        lines.push('时间：' + formatFullTime(mail.dateMs));
        if (mail.toLine.length > 0) {
            lines.push('收件人：' + mail.toLine);
        }
        lines.push('');
        lines.push(bodySnippet(mail));
        parts.push(lines.join('\n'));
    }
    return parts.join('\n\n──────────\n\n');
}
/** 调用系统分享面板分享邮件文本 */
export async function shareMails(ctx: common.UIAbilityContext, mails: Array<MailMessage>): Promise<void> {
    if (mails.length === 0) {
        return;
    }
    const title: string = mails.length === 1 ?
        (mails[0].subject.length > 0 ? mails[0].subject : '分享邮件') : '分享 ' + mails.length + ' 封邮件';
    const record: systemShare.SharedRecord = {
        utd: uniformTypeDescriptor.UniformDataType.PLAIN_TEXT,
        title: title,
        content: buildMailShareText(mails)
    };
    const data: systemShare.SharedData = new systemShare.SharedData(record);
    const controller: systemShare.ShareController = new systemShare.ShareController(data);
    await controller.show(ctx, {
        previewMode: systemShare.SharePreviewMode.DEFAULT,
        selectionMode: systemShare.SelectionMode.SINGLE
    });
}
