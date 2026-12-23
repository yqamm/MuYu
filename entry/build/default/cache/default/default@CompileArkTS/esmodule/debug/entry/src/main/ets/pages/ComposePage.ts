if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface ComposePage_Params {
    pathStack?: NavPathStack | undefined;
    param?: ComposeParam;
    accounts?: Array<MailAccount>;
    accountId?: string;
    to?: string;
    cc?: string;
    subject?: string;
    body?: string;
    sending?: boolean;
    errorText?: string;
    materialLevel?: hdsMaterial.MaterialLevel;
    scroller?: Scroller;
}
import { LengthMetrics } from "@ohos:arkui.node";
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { CARD_RADIUS, PAGE_PADDING, SUBPAGE_TOP_SPACE } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { ComposeParam } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailAccount } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailService } from "@normalized:N&&&entry/src/main/ets/services/MailService&";
export class ComposePage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.param = new ComposeParam('', '', '', '');
        this.__accounts = new ObservedPropertyObjectPU([], this, "accounts");
        this.__accountId = new ObservedPropertySimplePU('', this, "accountId");
        this.__to = new ObservedPropertySimplePU('', this, "to");
        this.__cc = new ObservedPropertySimplePU('', this, "cc");
        this.__subject = new ObservedPropertySimplePU('', this, "subject");
        this.__body = new ObservedPropertySimplePU('', this, "body");
        this.__sending = new ObservedPropertySimplePU(false, this, "sending");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: ComposePage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.param !== undefined) {
            this.param = params.param;
        }
        if (params.accounts !== undefined) {
            this.accounts = params.accounts;
        }
        if (params.accountId !== undefined) {
            this.accountId = params.accountId;
        }
        if (params.to !== undefined) {
            this.to = params.to;
        }
        if (params.cc !== undefined) {
            this.cc = params.cc;
        }
        if (params.subject !== undefined) {
            this.subject = params.subject;
        }
        if (params.body !== undefined) {
            this.body = params.body;
        }
        if (params.sending !== undefined) {
            this.sending = params.sending;
        }
        if (params.errorText !== undefined) {
            this.errorText = params.errorText;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: ComposePage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__accounts.purgeDependencyOnElmtId(rmElmtId);
        this.__accountId.purgeDependencyOnElmtId(rmElmtId);
        this.__to.purgeDependencyOnElmtId(rmElmtId);
        this.__cc.purgeDependencyOnElmtId(rmElmtId);
        this.__subject.purgeDependencyOnElmtId(rmElmtId);
        this.__body.purgeDependencyOnElmtId(rmElmtId);
        this.__sending.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__accounts.aboutToBeDeleted();
        this.__accountId.aboutToBeDeleted();
        this.__to.aboutToBeDeleted();
        this.__cc.aboutToBeDeleted();
        this.__subject.aboutToBeDeleted();
        this.__body.aboutToBeDeleted();
        this.__sending.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private param: ComposeParam;
    private __accounts: ObservedPropertyObjectPU<Array<MailAccount>>;
    get accounts() {
        return this.__accounts.get();
    }
    set accounts(newValue: Array<MailAccount>) {
        this.__accounts.set(newValue);
    }
    private __accountId: ObservedPropertySimplePU<string>;
    get accountId() {
        return this.__accountId.get();
    }
    set accountId(newValue: string) {
        this.__accountId.set(newValue);
    }
    private __to: ObservedPropertySimplePU<string>;
    get to() {
        return this.__to.get();
    }
    set to(newValue: string) {
        this.__to.set(newValue);
    }
    private __cc: ObservedPropertySimplePU<string>;
    get cc() {
        return this.__cc.get();
    }
    set cc(newValue: string) {
        this.__cc.set(newValue);
    }
    private __subject: ObservedPropertySimplePU<string>;
    get subject() {
        return this.__subject.get();
    }
    set subject(newValue: string) {
        this.__subject.set(newValue);
    }
    private __body: ObservedPropertySimplePU<string>;
    get body() {
        return this.__body.get();
    }
    set body(newValue: string) {
        this.__body.set(newValue);
    }
    private __sending: ObservedPropertySimplePU<boolean>;
    get sending() {
        return this.__sending.get();
    }
    set sending(newValue: boolean) {
        this.__sending.set(newValue);
    }
    private __errorText: ObservedPropertySimplePU<string>;
    get errorText() {
        return this.__errorText.get();
    }
    set errorText(newValue: string) {
        this.__errorText.set(newValue);
    }
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private scroller: Scroller;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        this.accounts = AccountStore.list();
        this.to = this.param.to;
        this.cc = this.param.cc;
        this.subject = this.param.subject;
        this.body = this.param.body;
        let targetId: string = this.param.accountId.length > 0 ? this.param.accountId : AccountStore.currentId();
        let valid: boolean = false;
        for (const account of this.accounts) {
            if (account.id === targetId) {
                valid = true;
                break;
            }
        }
        if (!valid) {
            targetId = this.accounts.length > 0 ? this.accounts[0].id : '';
        }
        this.accountId = targetId;
    }
    private toast(message: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: message, duration: 1800 });
        }
        catch (err) {
            // 忽略提示失败
        }
    }
    private accountById(id: string): MailAccount | undefined {
        for (const account of this.accounts) {
            if (account.id === id) {
                return account;
            }
        }
        return undefined;
    }
    private async send(): Promise<void> {
        if (this.sending) {
            return;
        }
        const account: MailAccount | undefined = this.accountById(this.accountId);
        if (account === undefined) {
            this.toast('请先添加发件邮箱账号');
            return;
        }
        const toText: string = this.to.trim().length > 0 && this.cc.trim().length > 0 ?
            this.to.trim() + ', ' + this.cc.trim() : this.to.trim();
        if (toText.length === 0) {
            this.errorText = '请填写收件人邮箱地址';
            return;
        }
        this.sending = true;
        this.errorText = '';
        try {
            await MailService.sendMail(account, toText, this.subject.trim(), this.body);
            this.toast('邮件已发送');
            if (this.pathStack !== undefined) {
                this.pathStack.pop();
            }
        }
        catch (err) {
            this.errorText = errorMessage(err);
            this.toast('发送失败：' + this.errorText);
        }
        finally {
            this.sending = false;
        }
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
                    if (this.accounts.length === 0) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create({ space: 12 });
                                Column.width('100%');
                                Column.padding({ top: 80 });
                                Column.alignItems(HorizontalAlign.Center);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                SymbolGlyph.create({ "id": 125831624, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                SymbolGlyph.fontSize(34);
                                SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                            }, SymbolGlyph);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('还没有可用的发件账号');
                                Text.fontSize(15);
                                Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('请先在「我的」页添加邮箱账号');
                                Text.fontSize(12);
                                Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Text);
                            Text.pop();
                            Column.pop();
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                If.create();
                                // 发件账号
                                if (this.accounts.length > 1) {
                                    this.ifElseBranchUpdateFunction(0, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Scroll.create();
                                            Scroll.scrollable(ScrollDirection.Horizontal);
                                            Scroll.scrollBar(BarState.Off);
                                            Scroll.width('100%');
                                            Scroll.align(Alignment.Start);
                                        }, Scroll);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Row.create({ space: 8 });
                                        }, Row);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            ForEach.create();
                                            const forEachItemGenFunction = _item => {
                                                const account = _item;
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Text.create(account.email);
                                                    Text.fontSize(12);
                                                    Text.fontColor(account.id === this.accountId ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                                    Text.fontWeight(account.id === this.accountId ? FontWeight.Medium : FontWeight.Normal);
                                                    Text.padding({ left: 12, right: 12, top: 6, bottom: 6 });
                                                    Text.backgroundColor(account.id === this.accountId ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                                    Text.borderRadius(16);
                                                    Text.onClick(() => {
                                                        this.accountId = account.id;
                                                    });
                                                }, Text);
                                                Text.pop();
                                            };
                                            this.forEachUpdateFunction(elmtId, this.accounts, forEachItemGenFunction, (account: MailAccount) => account.id, false, false);
                                        }, ForEach);
                                        ForEach.pop();
                                        Row.pop();
                                        Scroll.pop();
                                    });
                                }
                                else {
                                    this.ifElseBranchUpdateFunction(1, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Row.create({ space: 6 });
                                            Row.width('100%');
                                            Row.padding({ left: 4, right: 4 });
                                        }, Row);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            SymbolGlyph.create({ "id": 125831746, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                            SymbolGlyph.fontSize(14);
                                            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                                        }, SymbolGlyph);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create('发件账号：' + this.accounts[0].email);
                                            Text.fontSize(12);
                                            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                            Text.maxLines(1);
                                            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                            Text.layoutWeight(1);
                                        }, Text);
                                        Text.pop();
                                        Row.pop();
                                    });
                                }
                            }, If);
                            If.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // 收件人 / 抄送 / 主题
                                Column.create();
                                // 收件人 / 抄送 / 主题
                                Column.width('100%');
                                // 收件人 / 抄送 / 主题
                                Column.padding({ left: 14, right: 14 });
                                // 收件人 / 抄送 / 主题
                                Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                // 收件人 / 抄送 / 主题
                                Column.borderRadius(CARD_RADIUS);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create({ space: 8 });
                                Row.width('100%');
                                Row.padding({ top: 12, bottom: 12 });
                                Row.alignItems(VerticalAlign.Center);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('收件人');
                                Text.fontSize(14);
                                Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Text.width(46);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                TextInput.create({ placeholder: '邮箱地址，多个用逗号分隔', text: this.to });
                                TextInput.type(InputType.Email);
                                TextInput.fontSize(14);
                                TextInput.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                TextInput.placeholderColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                TextInput.backgroundColor(Color.Transparent);
                                TextInput.padding(0);
                                TextInput.layoutWeight(1);
                                TextInput.onChange((value: string) => {
                                    this.to = value;
                                });
                            }, TextInput);
                            Row.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Divider.create();
                                Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Divider);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create({ space: 8 });
                                Row.width('100%');
                                Row.padding({ top: 12, bottom: 12 });
                                Row.alignItems(VerticalAlign.Center);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('抄送');
                                Text.fontSize(14);
                                Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Text.width(46);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                TextInput.create({ placeholder: '可选，多个用逗号分隔', text: this.cc });
                                TextInput.type(InputType.Email);
                                TextInput.fontSize(14);
                                TextInput.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                TextInput.placeholderColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                TextInput.backgroundColor(Color.Transparent);
                                TextInput.padding(0);
                                TextInput.layoutWeight(1);
                                TextInput.onChange((value: string) => {
                                    this.cc = value;
                                });
                            }, TextInput);
                            Row.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Divider.create();
                                Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Divider);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create({ space: 8 });
                                Row.width('100%');
                                Row.padding({ top: 12, bottom: 12 });
                                Row.alignItems(VerticalAlign.Center);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('主题');
                                Text.fontSize(14);
                                Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Text.width(46);
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                TextInput.create({ placeholder: '邮件主题', text: this.subject });
                                TextInput.fontSize(14);
                                TextInput.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                TextInput.placeholderColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                TextInput.backgroundColor(Color.Transparent);
                                TextInput.padding(0);
                                TextInput.layoutWeight(1);
                                TextInput.onChange((value: string) => {
                                    this.subject = value;
                                });
                            }, TextInput);
                            Row.pop();
                            // 收件人 / 抄送 / 主题
                            Column.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // 正文
                                TextArea.create({ placeholder: '写点什么…', text: this.body });
                                // 正文
                                TextArea.fontSize(15);
                                // 正文
                                TextArea.lineHeight(24);
                                // 正文
                                TextArea.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                // 正文
                                TextArea.placeholderColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                // 正文
                                TextArea.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                // 正文
                                TextArea.borderRadius(CARD_RADIUS);
                                // 正文
                                TextArea.padding(14);
                                // 正文
                                TextArea.height(260);
                                // 正文
                                TextArea.width('100%');
                                // 正文
                                TextArea.onChange((value: string) => {
                                    this.body = value;
                                });
                            }, TextArea);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                If.create();
                                if (this.errorText.length > 0) {
                                    this.ifElseBranchUpdateFunction(0, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create(this.errorText);
                                            Text.fontSize(12);
                                            Text.fontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                            Text.width('100%');
                                            Text.padding({ left: 6, right: 6 });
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
                                Row.create({ space: 8 });
                                Row.width('100%');
                                Row.height(48);
                                Row.justifyContent(FlexAlign.Center);
                                Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Row.borderRadius(24);
                                Row.opacity(this.sending ? 0.7 : 1);
                                Row.onClick(() => {
                                    this.send();
                                });
                                Row.margin({ top: 6, bottom: 32 });
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                If.create();
                                if (this.sending) {
                                    this.ifElseBranchUpdateFunction(0, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            LoadingProgress.create();
                                            LoadingProgress.width(20);
                                            LoadingProgress.height(20);
                                            LoadingProgress.color({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                        }, LoadingProgress);
                                    });
                                }
                                else {
                                    this.ifElseBranchUpdateFunction(1, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            SymbolGlyph.create({ "id": 125831536, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                            SymbolGlyph.fontSize(18);
                                            SymbolGlyph.fontColor([{ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                                        }, SymbolGlyph);
                                    });
                                }
                            }, If);
                            If.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(this.sending ? '正在发送…' : '发送邮件');
                                Text.fontSize(15);
                                Text.fontWeight(FontWeight.Medium);
                                Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Text);
                            Text.pop();
                            Row.pop();
                        });
                    }
                }, If);
                If.pop();
                Column.pop();
                Scroll.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/ComposePage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: '写邮件' }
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
