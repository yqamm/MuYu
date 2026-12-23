if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface FoldersPage_Params {
    pathStack?: NavPathStack | undefined;
    scroller?: Scroller;
    topInset?: number;
    breakpoint?: string;
    currentAccountId?: string;
    accountsTick?: number;
    refreshTick?: number;
    accounts?: Array<MailAccount>;
    folders?: Array<MailFolder>;
    loading?: boolean;
    syncing?: boolean;
    errorText?: string;
}
import { AccountEditParam, FolderOpenParam } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailAccount, MailFolder } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailService } from "@normalized:N&&&entry/src/main/ets/services/MailService&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, CARD_RADIUS, PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
export class FoldersPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.scroller = new Scroller();
        this.topInset = 56;
        this.breakpoint = 'sm';
        this.__currentAccountId = this.createStorageLink('muyu_currentAccount', '', "currentAccountId");
        this.__accountsTick = this.createStorageLink('muyu_accountsTick', 0, "accountsTick");
        this.__refreshTick = this.createStorageLink('muyu_refreshTick', 0, "refreshTick");
        this.__accounts = new ObservedPropertyObjectPU([], this, "accounts");
        this.__folders = new ObservedPropertyObjectPU([], this, "folders");
        this.__loading = new ObservedPropertySimplePU(false, this, "loading");
        this.__syncing = new ObservedPropertySimplePU(false, this, "syncing");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.setInitiallyProvidedValue(params);
        this.declareWatch("currentAccountId", this.onCurrentChanged);
        this.declareWatch("accountsTick", this.onAccountsChanged);
        this.declareWatch("refreshTick", this.onRefreshRequested);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: FoldersPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
        if (params.topInset !== undefined) {
            this.topInset = params.topInset;
        }
        if (params.breakpoint !== undefined) {
            this.breakpoint = params.breakpoint;
        }
        if (params.accounts !== undefined) {
            this.accounts = params.accounts;
        }
        if (params.folders !== undefined) {
            this.folders = params.folders;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.syncing !== undefined) {
            this.syncing = params.syncing;
        }
        if (params.errorText !== undefined) {
            this.errorText = params.errorText;
        }
    }
    updateStateVars(params: FoldersPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__currentAccountId.purgeDependencyOnElmtId(rmElmtId);
        this.__accountsTick.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshTick.purgeDependencyOnElmtId(rmElmtId);
        this.__accounts.purgeDependencyOnElmtId(rmElmtId);
        this.__folders.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__syncing.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__currentAccountId.aboutToBeDeleted();
        this.__accountsTick.aboutToBeDeleted();
        this.__refreshTick.aboutToBeDeleted();
        this.__accounts.aboutToBeDeleted();
        this.__folders.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__syncing.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private scroller: Scroller;
    private topInset: number;
    private breakpoint: string;
    private __currentAccountId: ObservedPropertyAbstractPU<string>;
    get currentAccountId() {
        return this.__currentAccountId.get();
    }
    set currentAccountId(newValue: string) {
        this.__currentAccountId.set(newValue);
    }
    private __accountsTick: ObservedPropertyAbstractPU<number>;
    get accountsTick() {
        return this.__accountsTick.get();
    }
    set accountsTick(newValue: number) {
        this.__accountsTick.set(newValue);
    }
    private __refreshTick: ObservedPropertyAbstractPU<number>;
    get refreshTick() {
        return this.__refreshTick.get();
    }
    set refreshTick(newValue: number) {
        this.__refreshTick.set(newValue);
    }
    private __accounts: ObservedPropertyObjectPU<Array<MailAccount>>;
    get accounts() {
        return this.__accounts.get();
    }
    set accounts(newValue: Array<MailAccount>) {
        this.__accounts.set(newValue);
    }
    private __folders: ObservedPropertyObjectPU<Array<MailFolder>>;
    get folders() {
        return this.__folders.get();
    }
    set folders(newValue: Array<MailFolder>) {
        this.__folders.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __syncing: ObservedPropertySimplePU<boolean>;
    get syncing() {
        return this.__syncing.get();
    }
    set syncing(newValue: boolean) {
        this.__syncing.set(newValue);
    }
    private __errorText: ObservedPropertySimplePU<string>;
    get errorText() {
        return this.__errorText.get();
    }
    set errorText(newValue: string) {
        this.__errorText.set(newValue);
    }
    aboutToAppear(): void {
        this.accounts = AccountStore.list();
        this.ensureCurrentAccount();
        this.loadFolders(false);
    }
    onCurrentChanged(propName: string): void {
        this.ensureCurrentAccount();
        this.loadFolders(true);
    }
    onAccountsChanged(propName: string): void {
        this.accounts = AccountStore.list();
        this.ensureCurrentAccount();
        this.loadFolders(true);
    }
    onRefreshRequested(propName: string): void {
        this.loadFolders(true);
    }
    private ensureCurrentAccount(): void {
        if (this.accounts.length === 0) {
            this.currentAccountId = '';
            return;
        }
        let exists: boolean = false;
        for (const acc of this.accounts) {
            if (acc.id === this.currentAccountId) {
                exists = true;
                break;
            }
        }
        if (!exists) {
            this.currentAccountId = this.accounts[0].id;
            AccountStore.setCurrent(this.currentAccountId);
        }
    }
    private async loadFolders(force: boolean): Promise<void> {
        if (this.syncing) {
            return;
        }
        const account: MailAccount | undefined = AccountStore.findById(this.currentAccountId);
        if (account === undefined) {
            this.folders = [];
            this.errorText = '';
            this.loading = false;
            return;
        }
        this.syncing = true;
        this.errorText = '';
        if (this.folders.length === 0) {
            this.loading = true;
        }
        try {
            const list: Array<MailFolder> = await MailService.listFolders(account, force);
            if (this.currentAccountId === account.id) {
                this.folders = list;
            }
        }
        catch (err) {
            this.errorText = errorMessage(err);
            if (this.folders.length === 0) {
                this.folders = [];
            }
        }
        finally {
            this.loading = false;
            this.syncing = false;
        }
    }
    private folderIcon(role: string): Resource {
        if (role === 'inbox') {
            return { "id": 125831746, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" };
        }
        if (role === 'sent') {
            return { "id": 125831535, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" };
        }
        if (role === 'drafts') {
            return { "id": 125831910, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" };
        }
        if (role === 'trash') {
            return { "id": 125831542, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" };
        }
        return { "id": 125831897, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" };
    }
    private unreadText(count: number): string {
        return count > 99 ? '99+' : '' + count;
    }
    folderRow(folder: MailFolder, accountId: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('100%');
            Row.padding({ left: 14, right: 12, top: 12, bottom: 12 });
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(CARD_RADIUS);
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                pushParamPage(this.pathStack, 'folderMail', new FolderOpenParam(accountId, folder.path, folder.displayName));
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(38);
            Row.height(38);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor(folder.role === 'inbox' ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(12);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(this.folderIcon(folder.role));
            SymbolGlyph.fontSize(19);
            SymbolGlyph.fontColor([folder.role === 'inbox' ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(folder.displayName);
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(folder.path);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (folder.unread > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.unreadText(folder.unread));
                        Text.fontSize(11);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Text.padding({ left: 7, right: 7, top: 2, bottom: 2 });
                        Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Text.borderRadius(10);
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
            SymbolGlyph.create({ "id": 125832664, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(14);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.TopStart });
            Stack.width('100%');
            Stack.height('100%');
            Stack.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.accounts.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.height(this.topInset);
                    }, Row);
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 12 });
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { kind: 'empty', message: '还没有邮箱账号', hint: '请先添加一个邮箱账号' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FoldersPage.ets", line: 179, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        kind: 'empty',
                                        message: '还没有邮箱账号',
                                        hint: '请先添加一个邮箱账号'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    kind: 'empty', message: '还没有邮箱账号', hint: '请先添加一个邮箱账号'
                                });
                            }
                        }, { name: "StateView" });
                    }
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.onClick(() => {
                            pushParamPage(this.pathStack, 'addAccount', new AccountEditParam(''));
                        });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('添加邮箱账号');
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Text.padding({ left: 22, right: 22, top: 9, bottom: 9 });
                        Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Text.borderRadius(20);
                    }, Text);
                    Text.pop();
                    Row.pop();
                    Column.pop();
                    Column.pop();
                });
            }
            else if (this.loading && this.folders.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.height(this.topInset);
                    }, Row);
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { kind: 'loading', message: '正在读取邮箱文件夹…' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FoldersPage.ets", line: 203, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        kind: 'loading',
                                        message: '正在读取邮箱文件夹…'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    kind: 'loading', message: '正在读取邮箱文件夹…'
                                });
                            }
                        }, { name: "StateView" });
                    }
                    Column.pop();
                    Column.pop();
                });
            }
            else if (this.folders.length === 0 && this.errorText.length > 0) {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.height(this.topInset);
                    }, Row);
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, {
                                    kind: 'error',
                                    message: '读取文件夹失败',
                                    hint: this.errorText,
                                    onRetry: () => {
                                        this.loadFolders(true);
                                    }
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FoldersPage.ets", line: 216, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        kind: 'error',
                                        message: '读取文件夹失败',
                                        hint: this.errorText,
                                        onRetry: () => {
                                            this.loadFolders(true);
                                        }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    kind: 'error',
                                    message: '读取文件夹失败',
                                    hint: this.errorText
                                });
                            }
                        }, { name: "StateView" });
                    }
                    Column.pop();
                    Column.pop();
                });
            }
            else if (this.folders.length === 0) {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.height(this.topInset);
                    }, Row);
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { kind: 'empty', message: '没有找到邮箱文件夹', hint: '稍后重试' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FoldersPage.ets", line: 236, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        kind: 'empty',
                                        message: '没有找到邮箱文件夹',
                                        hint: '稍后重试'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    kind: 'empty', message: '没有找到邮箱文件夹', hint: '稍后重试'
                                });
                            }
                        }, { name: "StateView" });
                    }
                    Column.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(4, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        List.create({ scroller: this.scroller, space: 8 });
                        List.width('100%');
                        List.height('100%');
                        List.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
                        List.scrollBar(BarState.Off);
                        List.edgeEffect(EdgeEffect.Spring, { alwaysEnabled: true });
                        List.contentEndOffset(this.breakpoint === 'lg' ? BOTTOM_PAD_LG : BOTTOM_PAD_PHONE);
                    }, List);
                    {
                        const itemCreation = (elmtId, isInitialRender) => {
                            ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                            ListItem.create(deepRenderFunction, true);
                            if (!isInitialRender) {
                                ListItem.pop();
                            }
                            ViewStackProcessor.StopGetAccessRecording();
                        };
                        const itemCreation2 = (elmtId, isInitialRender) => {
                            ListItem.create(deepRenderFunction, true);
                        };
                        const deepRenderFunction = (elmtId, isInitialRender) => {
                            itemCreation(elmtId, isInitialRender);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.width('100%');
                                Row.height(this.topInset + 8);
                            }, Row);
                            Row.pop();
                            ListItem.pop();
                        };
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        ListItem.pop();
                    }
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const folder = _item;
                            {
                                const itemCreation = (elmtId, isInitialRender) => {
                                    ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                    ListItem.create(deepRenderFunction, true);
                                    if (!isInitialRender) {
                                        ListItem.pop();
                                    }
                                    ViewStackProcessor.StopGetAccessRecording();
                                };
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    ListItem.create(deepRenderFunction, true);
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.folderRow.bind(this)(folder, this.currentAccountId);
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.folders, forEachItemGenFunction, (folder: MailFolder) => folder.path + '_' + folder.unread + '_' + folder.total, false, false);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                });
            }
        }, If);
        If.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
