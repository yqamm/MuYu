if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface AccountsPage_Params {
    pathStack?: NavPathStack | undefined;
    accountsTick?: number;
    currentAccountId?: string;
    accounts?: Array<MailAccount>;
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
import { initialOf, toneColor } from "@normalized:N&&&entry/src/main/ets/common/MailFormat&";
import { AccountEditParam } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailAccount } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailCacheStore } from "@normalized:N&&&entry/src/main/ets/services/MailCacheStore&";
import { MailService } from "@normalized:N&&&entry/src/main/ets/services/MailService&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
export class AccountsPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__accountsTick = this.createStorageLink('muyu_accountsTick', 0, "accountsTick");
        this.__currentAccountId = this.createStorageLink('muyu_currentAccount', '', "currentAccountId");
        this.__accounts = new ObservedPropertyObjectPU([], this, "accounts");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: AccountsPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.accounts !== undefined) {
            this.accounts = params.accounts;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: AccountsPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__accountsTick.purgeDependencyOnElmtId(rmElmtId);
        this.__currentAccountId.purgeDependencyOnElmtId(rmElmtId);
        this.__accounts.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__accountsTick.aboutToBeDeleted();
        this.__currentAccountId.aboutToBeDeleted();
        this.__accounts.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private __accountsTick: ObservedPropertyAbstractPU<number>;
    get accountsTick() {
        return this.__accountsTick.get();
    }
    set accountsTick(newValue: number) {
        this.__accountsTick.set(newValue);
    }
    private __currentAccountId: ObservedPropertyAbstractPU<string>;
    get currentAccountId() {
        return this.__currentAccountId.get();
    }
    set currentAccountId(newValue: string) {
        this.__currentAccountId.set(newValue);
    }
    private __accounts: ObservedPropertyObjectPU<Array<MailAccount>>;
    get accounts() {
        return this.__accounts.get();
    }
    set accounts(newValue: Array<MailAccount>) {
        this.__accounts.set(newValue);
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
    }
    private toast(message: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: message, duration: 1600 });
        }
        catch (err) {
            // 忽略提示失败
        }
    }
    private makeCurrent(account: MailAccount): void {
        AccountStore.setCurrent(account.id);
        AppStorage.setOrCreate('muyu_refreshTick', Date.now());
        this.toast('当前账号：' + account.email);
    }
    private confirmRemove(account: MailAccount): void {
        this.getUIContext().showAlertDialog({
            title: '删除邮箱账号',
            message: '确定删除「' + account.email + '」吗？本地缓存的邮件列表与授权码也会一并删除。',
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
                    this.remove(account);
                }
            }
        });
    }
    private async remove(account: MailAccount): Promise<void> {
        try {
            await AccountStore.removeAccount(account.id);
            MailService.invalidateFolders(account.id);
            MailCacheStore.removeAccount(account.id);
            MailService.notifyChange();
            AppStorage.setOrCreate('muyu_refreshTick', Date.now());
            this.accounts = AccountStore.list();
            this.toast('已删除 ' + account.email);
        }
        catch (err) {
            this.toast('删除失败');
        }
    }
    accountCard(account: MailAccount, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 10 });
            Column.width('100%');
            Column.padding(14);
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(42);
            Row.height(42);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor(toneColor(account.email));
            Row.borderRadius(21);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(initialOf(account.name, account.email));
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
            Row.create({ space: 6 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(account.name.length > 0 ? account.name : account.email);
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (account.id === this.currentAccountId) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('当前账号');
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Text.padding({ left: 6, right: 6, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Text.borderRadius(8);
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
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(account.email);
            Text.fontSize(12);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('IMAP ' + account.imapHost + ':' + account.imapPort +
                (account.imapTls ? ' · SSL' : ' · 明文'));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (account.id !== this.currentAccountId) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('设为当前');
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Text.padding({ left: 12, right: 12, top: 6, bottom: 6 });
                        Text.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Text.borderRadius(15);
                        Text.onClick(() => {
                            this.makeCurrent(account);
                        });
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
            Text.create('编辑');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.padding({ left: 12, right: 12, top: 6, bottom: 6 });
            Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.borderRadius(15);
            Text.onClick(() => {
                pushParamPage(this.pathStack, 'addAccount', new AccountEditParam(account.id));
            });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('删除');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.padding({ left: 12, right: 12, top: 6, bottom: 6 });
            Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.borderRadius(15);
            Text.onClick(() => {
                this.confirmRemove(account);
            });
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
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
                    Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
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
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, {
                                            kind: 'empty',
                                            message: '还没有邮箱账号',
                                            hint: '点击下方按钮添加 QQ 邮箱等账号'
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AccountsPage.ets", line: 180, col: 13 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'empty',
                                                message: '还没有邮箱账号',
                                                hint: '点击下方按钮添加 QQ 邮箱等账号'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'empty',
                                            message: '还没有邮箱账号',
                                            hint: '点击下方按钮添加 QQ 邮箱等账号'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                ForEach.create();
                                const forEachItemGenFunction = _item => {
                                    const account = _item;
                                    this.accountCard.bind(this)(account);
                                };
                                this.forEachUpdateFunction(elmtId, this.accounts, forEachItemGenFunction, (account: MailAccount) => account.id + '_' + account.email + '_' + account.name + '_' +
                                    (account.id === this.currentAccountId ? 'cur' : '') + '_' + account.imapHost + '_' +
                                    account.imapPort + '_' + (account.imapTls ? 'tls' : 'plain'), false, false);
                            }, ForEach);
                            ForEach.pop();
                        });
                    }
                }, If);
                If.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create({ space: 6 });
                    Row.width('100%');
                    Row.height(48);
                    Row.justifyContent(FlexAlign.Center);
                    Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Row.borderRadius(24);
                    Row.margin({ top: 4, bottom: 24 });
                    Row.onClick(() => {
                        pushParamPage(this.pathStack, 'addAccount', new AccountEditParam(''));
                    });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    SymbolGlyph.create({ "id": 125831481, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    SymbolGlyph.fontSize(17);
                    SymbolGlyph.fontColor([{ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                }, SymbolGlyph);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('添加邮箱账号');
                    Text.fontSize(15);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Row.pop();
                Column.pop();
                Scroll.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/AccountsPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: '邮箱账号' }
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
