if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface MailDetailPage_Params {
    pathStack?: NavPathStack | undefined;
    param?: MailOpenParam;
    accountsTick?: number;
    mail?: MailMessage | undefined;
    loading?: boolean;
    errorText?: string;
    flagBusy?: boolean;
    materialLevel?: hdsMaterial.MaterialLevel;
    scroller?: Scroller;
    account?: MailAccount | undefined;
}
import { LengthMetrics } from "@ohos:arkui.node";
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { CARD_RADIUS, PAGE_PADDING, SUBPAGE_TOP_SPACE } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { formatFileSize, formatFullTime, initialOf, toneColor } from "@normalized:N&&&entry/src/main/ets/common/MailFormat&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { ComposeParam, MailMessage, MailOpenParam } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailAccount, MailAttachment } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailCacheStore } from "@normalized:N&&&entry/src/main/ets/services/MailCacheStore&";
import { MailService } from "@normalized:N&&&entry/src/main/ets/services/MailService&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
function cloneMessage(src: MailMessage): MailMessage {
    const dst: MailMessage = new MailMessage();
    dst.uid = src.uid;
    dst.accountId = src.accountId;
    dst.folder = src.folder;
    dst.subject = src.subject;
    dst.fromName = src.fromName;
    dst.fromAddress = src.fromAddress;
    dst.toLine = src.toLine;
    dst.ccLine = src.ccLine;
    dst.replyTo = src.replyTo;
    dst.dateMs = src.dateMs;
    dst.preview = src.preview;
    dst.textBody = src.textBody;
    dst.htmlBody = src.htmlBody;
    dst.bodyLoaded = src.bodyLoaded;
    dst.unread = src.unread;
    dst.starred = src.starred;
    dst.messageId = src.messageId;
    dst.size = src.size;
    dst.hasAttachment = src.hasAttachment;
    for (const att of src.attachments) {
        dst.attachments.push(att);
    }
    return dst;
}
export class MailDetailPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.param = new MailOpenParam('', 'INBOX', 0);
        this.__accountsTick = this.createStorageLink('muyu_accountsTick', 0, "accountsTick");
        this.__mail = new ObservedPropertyObjectPU(undefined, this, "mail");
        this.__loading = new ObservedPropertySimplePU(true, this, "loading");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__flagBusy = new ObservedPropertySimplePU(false, this, "flagBusy");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.scroller = new Scroller();
        this.account = undefined;
        this.setInitiallyProvidedValue(params);
        this.declareWatch("accountsTick", this.onAccountsChanged);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: MailDetailPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.param !== undefined) {
            this.param = params.param;
        }
        if (params.mail !== undefined) {
            this.mail = params.mail;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.errorText !== undefined) {
            this.errorText = params.errorText;
        }
        if (params.flagBusy !== undefined) {
            this.flagBusy = params.flagBusy;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
        if (params.account !== undefined) {
            this.account = params.account;
        }
    }
    updateStateVars(params: MailDetailPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__accountsTick.purgeDependencyOnElmtId(rmElmtId);
        this.__mail.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__flagBusy.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__accountsTick.aboutToBeDeleted();
        this.__mail.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__flagBusy.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private param: MailOpenParam;
    private __accountsTick: ObservedPropertyAbstractPU<number>;
    get accountsTick() {
        return this.__accountsTick.get();
    }
    set accountsTick(newValue: number) {
        this.__accountsTick.set(newValue);
    }
    private __mail: ObservedPropertyObjectPU<MailMessage | undefined>;
    get mail() {
        return this.__mail.get();
    }
    set mail(newValue: MailMessage | undefined) {
        this.__mail.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __errorText: ObservedPropertySimplePU<string>;
    get errorText() {
        return this.__errorText.get();
    }
    set errorText(newValue: string) {
        this.__errorText.set(newValue);
    }
    private __flagBusy: ObservedPropertySimplePU<boolean>;
    get flagBusy() {
        return this.__flagBusy.get();
    }
    set flagBusy(newValue: boolean) {
        this.__flagBusy.set(newValue);
    }
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private scroller: Scroller;
    private account: MailAccount | undefined;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        this.account = AccountStore.findById(this.param.accountId);
        const cached: MailMessage | undefined = MailCacheStore.findMessage(this.param.accountId, this.param.folder, this.param.uid);
        if (cached !== undefined) {
            this.mail = cloneMessage(cached);
        }
        if (this.account === undefined) {
            this.loading = false;
            this.errorText = '邮箱账号不存在或已被删除';
            return;
        }
        if (this.mail !== undefined && this.mail.bodyLoaded) {
            this.loading = false;
            return;
        }
        this.fetchBody();
    }
    onAccountsChanged(propName: string): void {
        this.account = AccountStore.findById(this.param.accountId);
    }
    private async fetchBody(): Promise<void> {
        const account: MailAccount | undefined = this.account;
        if (account === undefined) {
            this.loading = false;
            this.errorText = '邮箱账号不存在或已被删除';
            return;
        }
        this.loading = true;
        this.errorText = '';
        try {
            const loaded: MailMessage = await MailService.loadFullMessage(account, this.param.folder, this.param.uid);
            this.mail = cloneMessage(loaded);
        }
        catch (err) {
            this.errorText = errorMessage(err);
        }
        finally {
            this.loading = false;
        }
    }
    private toast(message: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: message, duration: 1800 });
        }
        catch (err) {
            // 忽略提示失败
        }
    }
    private toggleStar(): void {
        const account: MailAccount | undefined = this.account;
        const mail: MailMessage | undefined = this.mail;
        if (account === undefined || mail === undefined || this.flagBusy) {
            return;
        }
        const target: boolean = !mail.starred;
        this.flagBusy = true;
        mail.starred = target;
        this.mail = cloneMessage(mail);
        MailService.setFlag(account, mail.folder, mail.uid, '\\Flagged', target).then(() => {
            this.flagBusy = false;
            this.toast(target ? '已加星标' : '已取消星标');
        }).catch((err: Object) => {
            this.flagBusy = false;
            this.toast(errorMessage(err));
            const cached: MailMessage | undefined = MailCacheStore.findMessage(this.param.accountId, this.param.folder, this.param.uid);
            if (cached !== undefined) {
                this.mail = cloneMessage(cached);
            }
        });
    }
    private markUnread(): void {
        const account: MailAccount | undefined = this.account;
        const mail: MailMessage | undefined = this.mail;
        if (account === undefined || mail === undefined || this.flagBusy) {
            return;
        }
        this.flagBusy = true;
        MailService.setFlag(account, mail.folder, mail.uid, '\\Seen', false).then(() => {
            this.flagBusy = false;
            this.toast('已标记为未读');
            if (this.pathStack !== undefined) {
                this.pathStack.pop();
            }
        }).catch((err: Object) => {
            this.flagBusy = false;
            this.toast(errorMessage(err));
        });
    }
    private reply(): void {
        const mail: MailMessage | undefined = this.mail;
        if (mail === undefined) {
            return;
        }
        const target: string = mail.replyTo.length > 0 ? mail.replyTo : mail.fromAddress;
        const subject: string = mail.subject.startsWith('Re:') || mail.subject.startsWith('RE:') ?
            mail.subject : 'Re: ' + mail.subject;
        const bodyText: string = this.mail !== undefined && this.mail.textBody.length > 0 ?
            this.mail.textBody.substring(0, 4000) : '';
        const quoted: string = '\n\n-------- 原始邮件 --------\n发件人: ' +
            (mail.fromName.length > 0 ? mail.fromName + ' <' + mail.fromAddress + '>' : mail.fromAddress) +
            '\n时间: ' + formatFullTime(mail.dateMs) + '\n\n' + bodyText;
        pushParamPage(this.pathStack, 'compose', new ComposeParam(target, subject, quoted, mail.accountId));
    }
    private displayFrom(): string {
        const mail: MailMessage | undefined = this.mail;
        if (mail === undefined) {
            return '';
        }
        if (mail.fromName.length > 0) {
            return mail.fromName + ' <' + mail.fromAddress + '>';
        }
        return mail.fromAddress;
    }
    private senderName(mail: MailMessage): string {
        return mail.fromName.length > 0 ? mail.fromName : mail.fromAddress;
    }
    actionButton(icon: Resource, label: string, active: boolean, action: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.height(38);
            Row.padding({ left: 16, right: 16 });
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(19);
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                action();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(icon);
            SymbolGlyph.fontSize(18);
            SymbolGlyph.fontColor([active ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.fontSize(13);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(active ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
    }
    attachmentRow(att: MailAttachment, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.padding({ left: 12, right: 12, top: 9, bottom: 9 });
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(12);
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.toast('当前版本仅展示附件信息');
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(34);
            Row.height(34);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(10);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831934, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(att.name.length > 0 ? att.name : '未命名附件');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(formatFileSize(att.size) + (att.mimeType.length > 0 ? ' · ' + att.mimeType : ''));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Scroll.create(this.scroller);
                    Scroll.width('100%');
                    Scroll.height('100%');
                    Scroll.align(Alignment.Top);
                    Scroll.scrollBar(BarState.Off);
                    Scroll.edgeEffect(EdgeEffect.Spring, { alwaysEnabled: true });
                    Scroll.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Scroll);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 10 });
                    Column.width('100%');
                    Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING, bottom: 24 });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(SUBPAGE_TOP_SPACE);
                }, Row);
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.loading && this.mail === undefined) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, { kind: 'loading', message: '正在加载邮件…' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/MailDetailPage.ets", line: 254, col: 13 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'loading',
                                                message: '正在加载邮件…'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'loading', message: '正在加载邮件…'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                        });
                    }
                    else if (this.mail === undefined) {
                        this.ifElseBranchUpdateFunction(1, () => {
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, {
                                            kind: 'error',
                                            message: '无法读取邮件',
                                            hint: this.errorText,
                                            onRetry: () => {
                                                this.fetchBody();
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/MailDetailPage.ets", line: 256, col: 13 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'error',
                                                message: '无法读取邮件',
                                                hint: this.errorText,
                                                onRetry: () => {
                                                    this.fetchBody();
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'error',
                                            message: '无法读取邮件',
                                            hint: this.errorText
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(2, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // 主题与发件人
                                Column.create({ space: 12 });
                                // 主题与发件人
                                Column.width('100%');
                                // 主题与发件人
                                Column.padding(14);
                                // 主题与发件人
                                Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                // 主题与发件人
                                Column.borderRadius(CARD_RADIUS);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(this.mail.subject.length > 0 ? this.mail.subject : '(无主题)');
                                Text.fontSize(20);
                                Text.fontWeight(FontWeight.Bold);
                                Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Text.width('100%');
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create({ space: 10 });
                                Row.width('100%');
                                Row.alignItems(VerticalAlign.Center);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.width(40);
                                Row.height(40);
                                Row.justifyContent(FlexAlign.Center);
                                Row.backgroundColor(toneColor(this.mail.fromAddress));
                                Row.borderRadius(20);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(initialOf(this.mail.fromName, this.mail.fromAddress));
                                Text.fontSize(16);
                                Text.fontWeight(FontWeight.Medium);
                                Text.fontColor(Color.White);
                            }, Text);
                            Text.pop();
                            Row.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create({ space: 2 });
                                Column.layoutWeight(1);
                                Column.alignItems(HorizontalAlign.Start);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(this.senderName(ObservedObject.GetRawObject(this.mail)));
                                Text.fontSize(15);
                                Text.fontWeight(FontWeight.Medium);
                                Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Text.maxLines(1);
                                Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(formatFullTime(this.mail.dateMs));
                                Text.fontSize(11);
                                Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Text);
                            Text.pop();
                            Column.pop();
                            Row.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create({ space: 3 });
                                Column.width('100%');
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('发件人：' + this.displayFrom());
                                Text.fontSize(12);
                                Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Text.width('100%');
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                If.create();
                                if (this.mail.toLine.length > 0) {
                                    this.ifElseBranchUpdateFunction(0, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create('收件人：' + this.mail.toLine);
                                            Text.fontSize(12);
                                            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                            Text.width('100%');
                                        }, Text);
                                        Text.pop();
                                    });
                                }
                                else {
                                    this.ifElseBranchUpdateFunction(1, () => {
                                    });
                                }
                            }, If);
                            If.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                If.create();
                                if (this.mail.ccLine.length > 0) {
                                    this.ifElseBranchUpdateFunction(0, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create('抄送：' + this.mail.ccLine);
                                            Text.fontSize(12);
                                            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                            Text.width('100%');
                                        }, Text);
                                        Text.pop();
                                    });
                                }
                                else {
                                    this.ifElseBranchUpdateFunction(1, () => {
                                    });
                                }
                            }, If);
                            If.pop();
                            Column.pop();
                            // 主题与发件人
                            Column.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // 正文
                                Column.create({ space: 8 });
                                // 正文
                                Column.width('100%');
                                // 正文
                                Column.padding(14);
                                // 正文
                                Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                // 正文
                                Column.borderRadius(CARD_RADIUS);
                                // 正文
                                Column.alignItems(HorizontalAlign.Start);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                If.create();
                                if (this.loading) {
                                    this.ifElseBranchUpdateFunction(0, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Row.create({ space: 8 });
                                        }, Row);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            LoadingProgress.create();
                                            LoadingProgress.width(18);
                                            LoadingProgress.height(18);
                                            LoadingProgress.color({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                        }, LoadingProgress);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create('正在加载邮件正文…');
                                            Text.fontSize(13);
                                            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                        }, Text);
                                        Text.pop();
                                        Row.pop();
                                    });
                                }
                                else if (this.errorText.length > 0 && !this.mail.bodyLoaded) {
                                    this.ifElseBranchUpdateFunction(1, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Column.create({ space: 8 });
                                            Column.width('100%');
                                            Column.alignItems(HorizontalAlign.Start);
                                        }, Column);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create('正文加载失败：' + this.errorText);
                                            Text.fontSize(13);
                                            Text.fontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                            Text.width('100%');
                                        }, Text);
                                        Text.pop();
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Row.create();
                                            Row.onClick(() => {
                                                this.fetchBody();
                                            });
                                        }, Row);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create('重新加载');
                                            Text.fontSize(13);
                                            Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                            Text.padding({ left: 16, right: 16, top: 7, bottom: 7 });
                                            Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                            Text.borderRadius(16);
                                        }, Text);
                                        Text.pop();
                                        Row.pop();
                                        Column.pop();
                                    });
                                }
                                else {
                                    this.ifElseBranchUpdateFunction(2, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create(this.mail.textBody.length > 0 ? this.mail.textBody : '（这封邮件没有可显示的正文内容）');
                                            Text.fontSize(15);
                                            Text.lineHeight(25);
                                            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                            Text.width('100%');
                                            Text.copyOption(CopyOptions.LocalDevice);
                                        }, Text);
                                        Text.pop();
                                    });
                                }
                            }, If);
                            If.pop();
                            // 正文
                            Column.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                If.create();
                                // 附件
                                if (this.mail.attachments.length > 0) {
                                    this.ifElseBranchUpdateFunction(0, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Column.create({ space: 6 });
                                            Column.width('100%');
                                        }, Column);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create('附件（' + this.mail.attachments.length + '）');
                                            Text.fontSize(13);
                                            Text.fontWeight(FontWeight.Medium);
                                            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                            Text.width('100%');
                                        }, Text);
                                        Text.pop();
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            ForEach.create();
                                            const forEachItemGenFunction = _item => {
                                                const att = _item;
                                                this.attachmentRow.bind(this)(att);
                                            };
                                            this.forEachUpdateFunction(elmtId, this.mail.attachments, forEachItemGenFunction, (att: MailAttachment, index: number) => index + '_' + att.name + '_' + att.size, false, true);
                                        }, ForEach);
                                        ForEach.pop();
                                        Column.pop();
                                    });
                                }
                                // 操作区
                                else {
                                    this.ifElseBranchUpdateFunction(1, () => {
                                    });
                                }
                            }, If);
                            If.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // 操作区
                                Row.create({ space: 8 });
                                // 操作区
                                Row.width('100%');
                                // 操作区
                                Row.justifyContent(FlexAlign.Center);
                                // 操作区
                                Row.margin({ top: 4, bottom: 24 });
                            }, Row);
                            this.actionButton.bind(this)({ "id": 125832698, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, '回复', false, () => {
                                this.reply();
                            });
                            this.actionButton.bind(this)(this.mail.starred ? { "id": 125831521, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 125831520, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, this.mail.starred ? '已星标' : '星标', this.mail.starred, () => {
                                this.toggleStar();
                            });
                            this.actionButton.bind(this)({ "id": 125831746, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, '标为未读', false, () => {
                                this.markUnread();
                            });
                            // 操作区
                            Row.pop();
                        });
                    }
                }, If);
                If.pop();
                Column.pop();
                Scroll.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/MailDetailPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: '邮件详情' }
                },
                style: {
                    originalStyle: {
                        contentStyle: {
                            titleStyle: { mainTitleColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            menuStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            backIconStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } }
                        }
                    },
                    scrollEffectStyle: {
                        contentStyle: {
                            titleStyle: { mainTitleColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            menuStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            backIconStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } }
                        }
                    },
                    scrollEffectOpts: {
                        enableScrollEffect: true,
                        scrollEffectType: ScrollEffectType.GRADIENT_BLUR,
                        blurEffectiveStartOffset: LengthMetrics.vp(0),
                        blurEffectiveEndOffset: LengthMetrics.vp(64)
                    },
                    systemMaterialEffect: {
                        materialType: hdsMaterial.MaterialType.ADAPTIVE,
                        materialLevel: this.materialLevel
                    }
                }
            });
            HdsNavDestination.hideBackButton(false);
            HdsNavDestination.bindToScrollable([this.scroller]);
            HdsNavDestination.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, HdsNavDestination);
        HdsNavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
