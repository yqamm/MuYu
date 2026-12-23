if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface FolderMailPage_Params {
    pathStack?: NavPathStack | undefined;
    param?: FolderOpenParam;
    breakpoint?: string;
    statusBarH?: number;
    mailTick?: number;
    accountsTick?: number;
    filterRev?: number;
    account?: MailAccount | undefined;
    mails?: Array<MailMessage>;
    loading?: boolean;
    refreshing?: boolean;
    syncing?: boolean;
    errorText?: string;
    materialLevel?: hdsMaterial.MaterialLevel;
    selectionMode?: boolean;
    selectedKeys?: Array<string>;
    groupSheetOpen?: boolean;
    groupList?: Array<string>;
    groupTargets?: Array<MailMessage>;
    scroller?: Scroller;
}
import { LengthMetrics } from "@ohos:arkui.node";
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, FILTER_STRIP_HEIGHT, PAGE_PADDING, TITLE_BAR_HEIGHT } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { FolderOpenParam, MailOpenParam } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailAccount, MailMessage } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailCacheStore } from "@normalized:N&&&entry/src/main/ets/services/MailCacheStore&";
import { MailService } from "@normalized:N&&&entry/src/main/ets/services/MailService&";
import { MailFilterStore } from "@normalized:N&&&entry/src/main/ets/services/MailFilterStore&";
import { MailActions } from "@normalized:N&&&entry/src/main/ets/services/MailActions&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { MailRow } from "@normalized:N&&&entry/src/main/ets/components/MailRow&";
import { GroupPickerPanel } from "@normalized:N&&&entry/src/main/ets/components/GroupPickerPanel&";
import { SelectionBar } from "@normalized:N&&&entry/src/main/ets/components/SelectionBar&";
const STALE_MS: number = 5 * 60 * 1000;
const ERROR_BANNER_HEIGHT: number = 36;
export class FolderMailPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.param = new FolderOpenParam('', 'INBOX', '收件箱');
        this.breakpoint = 'sm';
        this.statusBarH = 0;
        this.__mailTick = this.createStorageLink('muyu_mailTick', 0, "mailTick");
        this.__accountsTick = this.createStorageLink('muyu_accountsTick', 0, "accountsTick");
        this.__filterRev = this.createStorageLink('muyu_filterRev', 0, "filterRev");
        this.__account = new ObservedPropertyObjectPU(undefined, this, "account");
        this.__mails = new ObservedPropertyObjectPU([], this, "mails");
        this.__loading = new ObservedPropertySimplePU(true, this, "loading");
        this.__refreshing = new ObservedPropertySimplePU(false, this, "refreshing");
        this.__syncing = new ObservedPropertySimplePU(false, this, "syncing");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.__selectionMode = new ObservedPropertySimplePU(false, this, "selectionMode");
        this.__selectedKeys = new ObservedPropertyObjectPU([], this, "selectedKeys");
        this.__groupSheetOpen = new ObservedPropertySimplePU(false, this, "groupSheetOpen");
        this.__groupList = new ObservedPropertyObjectPU([], this, "groupList");
        this.__groupTargets = new ObservedPropertyObjectPU([], this, "groupTargets");
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.declareWatch("mailTick", this.onMailChanged);
        this.declareWatch("accountsTick", this.onAccountsChanged);
        this.declareWatch("filterRev", this.onFilterRevChanged);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: FolderMailPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.param !== undefined) {
            this.param = params.param;
        }
        if (params.breakpoint !== undefined) {
            this.breakpoint = params.breakpoint;
        }
        if (params.statusBarH !== undefined) {
            this.statusBarH = params.statusBarH;
        }
        if (params.account !== undefined) {
            this.account = params.account;
        }
        if (params.mails !== undefined) {
            this.mails = params.mails;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.refreshing !== undefined) {
            this.refreshing = params.refreshing;
        }
        if (params.syncing !== undefined) {
            this.syncing = params.syncing;
        }
        if (params.errorText !== undefined) {
            this.errorText = params.errorText;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.selectionMode !== undefined) {
            this.selectionMode = params.selectionMode;
        }
        if (params.selectedKeys !== undefined) {
            this.selectedKeys = params.selectedKeys;
        }
        if (params.groupSheetOpen !== undefined) {
            this.groupSheetOpen = params.groupSheetOpen;
        }
        if (params.groupList !== undefined) {
            this.groupList = params.groupList;
        }
        if (params.groupTargets !== undefined) {
            this.groupTargets = params.groupTargets;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: FolderMailPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__mailTick.purgeDependencyOnElmtId(rmElmtId);
        this.__accountsTick.purgeDependencyOnElmtId(rmElmtId);
        this.__filterRev.purgeDependencyOnElmtId(rmElmtId);
        this.__account.purgeDependencyOnElmtId(rmElmtId);
        this.__mails.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__syncing.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__selectionMode.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedKeys.purgeDependencyOnElmtId(rmElmtId);
        this.__groupSheetOpen.purgeDependencyOnElmtId(rmElmtId);
        this.__groupList.purgeDependencyOnElmtId(rmElmtId);
        this.__groupTargets.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__mailTick.aboutToBeDeleted();
        this.__accountsTick.aboutToBeDeleted();
        this.__filterRev.aboutToBeDeleted();
        this.__account.aboutToBeDeleted();
        this.__mails.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__refreshing.aboutToBeDeleted();
        this.__syncing.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        this.__selectionMode.aboutToBeDeleted();
        this.__selectedKeys.aboutToBeDeleted();
        this.__groupSheetOpen.aboutToBeDeleted();
        this.__groupList.aboutToBeDeleted();
        this.__groupTargets.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private param: FolderOpenParam;
    private breakpoint: string;
    private statusBarH: number;
    private __mailTick: ObservedPropertyAbstractPU<number>;
    get mailTick() {
        return this.__mailTick.get();
    }
    set mailTick(newValue: number) {
        this.__mailTick.set(newValue);
    }
    private __accountsTick: ObservedPropertyAbstractPU<number>;
    get accountsTick() {
        return this.__accountsTick.get();
    }
    set accountsTick(newValue: number) {
        this.__accountsTick.set(newValue);
    }
    private __filterRev: ObservedPropertyAbstractPU<number>;
    get filterRev() {
        return this.__filterRev.get();
    }
    set filterRev(newValue: number) {
        this.__filterRev.set(newValue);
    }
    private __account: ObservedPropertyObjectPU<MailAccount | undefined>;
    get account() {
        return this.__account.get();
    }
    set account(newValue: MailAccount | undefined) {
        this.__account.set(newValue);
    }
    private __mails: ObservedPropertyObjectPU<Array<MailMessage>>;
    get mails() {
        return this.__mails.get();
    }
    set mails(newValue: Array<MailMessage>) {
        this.__mails.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __refreshing: ObservedPropertySimplePU<boolean>;
    get refreshing() {
        return this.__refreshing.get();
    }
    set refreshing(newValue: boolean) {
        this.__refreshing.set(newValue);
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
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private __selectionMode: ObservedPropertySimplePU<boolean>;
    get selectionMode() {
        return this.__selectionMode.get();
    }
    set selectionMode(newValue: boolean) {
        this.__selectionMode.set(newValue);
    }
    private __selectedKeys: ObservedPropertyObjectPU<Array<string>>;
    get selectedKeys() {
        return this.__selectedKeys.get();
    }
    set selectedKeys(newValue: Array<string>) {
        this.__selectedKeys.set(newValue);
    }
    private __groupSheetOpen: ObservedPropertySimplePU<boolean>;
    get groupSheetOpen() {
        return this.__groupSheetOpen.get();
    }
    set groupSheetOpen(newValue: boolean) {
        this.__groupSheetOpen.set(newValue);
    }
    private __groupList: ObservedPropertyObjectPU<Array<string>>;
    get groupList() {
        return this.__groupList.get();
    }
    set groupList(newValue: Array<string>) {
        this.__groupList.set(newValue);
    }
    private __groupTargets: ObservedPropertyObjectPU<Array<MailMessage>>;
    get groupTargets() {
        return this.__groupTargets.get();
    }
    set groupTargets(newValue: Array<MailMessage>) {
        this.__groupTargets.set(newValue);
    }
    private scroller: Scroller;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        this.account = AccountStore.findById(this.param.accountId);
        this.reloadFromCache();
        this.autoSync();
    }
    onMailChanged(propName: string): void {
        this.reloadFromCache();
    }
    onAccountsChanged(propName: string): void {
        this.account = AccountStore.findById(this.param.accountId);
        this.reloadFromCache();
        if (this.account !== undefined) {
            this.sync(false);
        }
    }
    onFilterRevChanged(propName: string): void {
        // 分组重命名 / 删除后同步清理选中项；邮件本身不变
        if (this.selectionMode) {
            this.reloadFromCache();
        }
    }
    private reloadFromCache(): void {
        const list: Array<MailMessage> = MailCacheStore.getMails(this.param.accountId, this.param.folder);
        list.sort((a: MailMessage, b: MailMessage) => b.dateMs !== a.dateMs ? b.dateMs - a.dateMs : b.uid - a.uid);
        this.mails = list;
        if (this.selectionMode) {
            const visibleKeys: Array<string> = [];
            for (const mail of list) {
                visibleKeys.push(MailFilterStore.mailKey(mail));
            }
            this.selectedKeys = this.selectedKeys.filter((key: string): boolean => visibleKeys.indexOf(key) >= 0);
            if (this.selectedKeys.length === 0) {
                this.exitSelection();
            }
        }
    }
    private autoSync(): void {
        if (this.account === undefined) {
            this.loading = false;
            this.errorText = '账号不存在或已被删除';
            return;
        }
        const cacheLast: number = MailCacheStore.get(this.param.accountId, this.param.folder).lastSync;
        if (cacheLast === 0 || this.mails.length === 0 || Date.now() - cacheLast > STALE_MS) {
            this.sync(true);
        }
        else {
            this.loading = false;
        }
    }
    private onRefresh(): void {
        if (this.syncing) {
            this.refreshing = false;
            return;
        }
        this.errorText = '';
        this.sync(false);
    }
    private async sync(silent: boolean): Promise<void> {
        if (this.syncing) {
            this.refreshing = false;
            return;
        }
        const account: MailAccount | undefined = this.account;
        if (account === undefined) {
            this.refreshing = false;
            this.loading = false;
            return;
        }
        this.syncing = true;
        if (this.mails.length === 0) {
            this.loading = true;
        }
        try {
            const outcome = await MailService.syncFolder(account, this.param.folder);
            this.mails = outcome.mails.slice();
            this.errorText = '';
            if (!silent && outcome.added > 0) {
                this.toast('收到 ' + outcome.added + ' 封新邮件');
            }
        }
        catch (err) {
            this.errorText = errorMessage(err);
            if (!silent) {
                this.toast('同步失败：' + this.errorText);
            }
        }
        finally {
            this.loading = false;
            this.refreshing = false;
            this.syncing = false;
        }
    }
    private openMail(mail: MailMessage): void {
        pushParamPage(this.pathStack, 'mailDetail', new MailOpenParam(mail.accountId, mail.folder, mail.uid));
    }
    private enterMulti(mail: MailMessage): void {
        this.selectionMode = true;
        this.selectedKeys = [MailFilterStore.mailKey(mail)];
    }
    private toggleSelect(mail: MailMessage): void {
        const key: string = MailFilterStore.mailKey(mail);
        const next: Array<string> = this.selectedKeys.slice();
        const index: number = next.indexOf(key);
        if (index >= 0) {
            next.splice(index, 1);
        }
        else {
            next.push(key);
        }
        this.selectedKeys = next;
    }
    private exitSelection(): void {
        this.selectionMode = false;
        this.selectedKeys = [];
    }
    private allSelected(): boolean {
        return this.mails.length > 0 && this.selectedKeys.length >= this.mails.length;
    }
    private toggleSelectAll(): void {
        if (this.allSelected()) {
            this.selectedKeys = [];
            return;
        }
        const keys: Array<string> = [];
        for (const mail of this.mails) {
            keys.push(MailFilterStore.mailKey(mail));
        }
        this.selectedKeys = keys;
    }
    private currentSelectedMails(): Array<MailMessage> {
        const result: Array<MailMessage> = [];
        for (const mail of this.mails) {
            if (this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0) {
                result.push(mail);
            }
        }
        return result;
    }
    private openGroupSheet(mails: Array<MailMessage>): void {
        if (mails.length === 0) {
            this.toast('请先选择邮件');
            return;
        }
        this.groupTargets = mails;
        this.groupList = MailFilterStore.getGroups();
        this.groupSheetOpen = true;
    }
    private pickGroup(group: string): void {
        try {
            MailFilterStore.moveToGroup(this.groupTargets, group);
            this.toast(group.length > 0 ? '已移动到「' + group + '」' : '已移出分组');
            this.groupSheetOpen = false;
            this.groupTargets = [];
            this.exitSelection();
        }
        catch (err) {
            this.toast(errorMessage(err));
        }
    }
    private onDeleteMails(mails: Array<MailMessage>): void {
        MailActions.confirmDelete(this.getUIContext(), mails, () => {
            this.exitSelection();
            this.reloadFromCache();
        });
    }
    private toast(message: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: message, duration: 1800 });
        }
        catch (err) {
            // 忽略提示失败
        }
    }
    private rowKey(mail: MailMessage): string {
        return mail.uid + '_' + mail.folder + '_' + (mail.unread ? 'u' : 'r') + '_' +
            (mail.starred ? 's' : 'n') + '_' + (mail.bodyLoaded ? 'b' : 'h') + '_' +
            (this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0 ? '1' : '0');
    }
    private topInset(): number {
        return this.statusBarH + TITLE_BAR_HEIGHT;
    }
    private errorBannerVisible(): boolean {
        return this.mails.length > 0 && this.errorText.length > 0;
    }
    private headerSpace(): number {
        return this.topInset() + 8 + (this.selectionMode ? FILTER_STRIP_HEIGHT : 0) +
            (this.errorBannerVisible() ? ERROR_BANNER_HEIGHT : 0);
    }
    errorBanner(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.height(ERROR_BANNER_HEIGHT);
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Row.backgroundColor({ "id": 16777248, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.backgroundBlurStyle(BlurStyle.COMPONENT_THIN);
            Row.onClick(() => {
                this.errorText = '';
                this.sync(false);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832650, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(15);
            SymbolGlyph.fontColor([{ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('同步失败：' + this.errorText);
            Text.fontSize(12);
            Text.fontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('重试');
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
    }
    overlayHeader(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(this.topInset());
        }, Row);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.selectionMode) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new SelectionBar(this, {
                                    count: this.selectedKeys.length,
                                    allSelected: this.allSelected(),
                                    onToggleAll: () => {
                                        this.toggleSelectAll();
                                    },
                                    onCancel: () => {
                                        this.exitSelection();
                                    }
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FolderMailPage.ets", line: 293, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        count: this.selectedKeys.length,
                                        allSelected: this.allSelected(),
                                        onToggleAll: () => {
                                            this.toggleSelectAll();
                                        },
                                        onCancel: () => {
                                            this.exitSelection();
                                        }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    count: this.selectedKeys.length,
                                    allSelected: this.allSelected()
                                });
                            }
                        }, { name: "SelectionBar" });
                    }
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
            if (this.errorBannerVisible()) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.errorBanner.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    groupSheetContent(parent = null) {
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new GroupPickerPanel(this, {
                        groups: this.groupList,
                        onPick: (group: string) => {
                            this.pickGroup(group);
                        },
                        onClose: () => {
                            this.groupSheetOpen = false;
                        }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FolderMailPage.ets", line: 313, col: 5 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            groups: this.groupList,
                            onPick: (group: string) => {
                                this.pickGroup(group);
                            },
                            onClose: () => {
                                this.groupSheetOpen = false;
                            }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        groups: this.groupList
                    });
                }
            }, { name: "GroupPickerPanel" });
        }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create({ alignContent: Alignment.TopStart });
                    Stack.width('100%');
                    Stack.height('100%');
                    Stack.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Stack);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.loading && this.mails.length === 0) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.width('100%');
                                Column.height('100%');
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.width('100%');
                                Row.height(this.headerSpace());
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
                                        let componentCall = new StateView(this, { kind: 'loading', message: '正在读取邮件…' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FolderMailPage.ets", line: 333, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'loading',
                                                message: '正在读取邮件…'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'loading', message: '正在读取邮件…'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                            Column.pop();
                            Column.pop();
                        });
                    }
                    else if (this.mails.length === 0 && this.errorText.length > 0) {
                        this.ifElseBranchUpdateFunction(1, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.width('100%');
                                Column.height('100%');
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.width('100%');
                                Row.height(this.headerSpace());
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
                                            message: '读取邮件失败',
                                            hint: this.errorText,
                                            onRetry: () => {
                                                this.errorText = '';
                                                this.sync(false);
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FolderMailPage.ets", line: 346, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'error',
                                                message: '读取邮件失败',
                                                hint: this.errorText,
                                                onRetry: () => {
                                                    this.errorText = '';
                                                    this.sync(false);
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'error',
                                            message: '读取邮件失败',
                                            hint: this.errorText
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                            Column.pop();
                            Column.pop();
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(2, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Refresh.create({ refreshing: { value: this.refreshing, changeEvent: newValue => { this.refreshing = newValue; } } });
                                Refresh.onRefreshing(() => {
                                    this.onRefresh();
                                });
                                Refresh.width('100%');
                                Refresh.height('100%');
                            }, Refresh);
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
                                        Row.height(this.headerSpace());
                                    }, Row);
                                    Row.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                If.create();
                                if (this.mails.length === 0) {
                                    this.ifElseBranchUpdateFunction(0, () => {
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
                                                {
                                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                        if (isInitialRender) {
                                                            let componentCall = new StateView(this, { kind: 'empty', message: '这个文件夹里没有邮件', hint: '下拉刷新试试' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FolderMailPage.ets", line: 371, col: 19 });
                                                            ViewPU.create(componentCall);
                                                            let paramsLambda = () => {
                                                                return {
                                                                    kind: 'empty',
                                                                    message: '这个文件夹里没有邮件',
                                                                    hint: '下拉刷新试试'
                                                                };
                                                            };
                                                            componentCall.paramsGenerator_ = paramsLambda;
                                                        }
                                                        else {
                                                            this.updateStateVarsOfChildByElmtId(elmtId, {
                                                                kind: 'empty', message: '这个文件夹里没有邮件', hint: '下拉刷新试试'
                                                            });
                                                        }
                                                    }, { name: "StateView" });
                                                }
                                                ListItem.pop();
                                            };
                                            this.observeComponentCreation2(itemCreation2, ListItem);
                                            ListItem.pop();
                                        }
                                    });
                                }
                                else {
                                    this.ifElseBranchUpdateFunction(1, () => {
                                    });
                                }
                            }, If);
                            If.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                ForEach.create();
                                const forEachItemGenFunction = _item => {
                                    const mail = _item;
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
                                            {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    if (isInitialRender) {
                                                        let componentCall = new MailRow(this, {
                                                            mail: mail,
                                                            selectionMode: this.selectionMode,
                                                            selected: this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0,
                                                            onOpen: (m: MailMessage) => {
                                                                this.openMail(m);
                                                            },
                                                            onToggleSelect: (m: MailMessage) => {
                                                                this.toggleSelect(m);
                                                            },
                                                            onEnterMulti: (m: MailMessage) => {
                                                                this.enterMulti(m);
                                                            },
                                                            getSelectedMails: () => {
                                                                return this.currentSelectedMails();
                                                            },
                                                            onSetStar: (list: Array<MailMessage>, starred: boolean) => {
                                                                MailActions.setStar(this.getUIContext(), list, starred);
                                                            },
                                                            onMoveGroup: (list: Array<MailMessage>) => {
                                                                this.openGroupSheet(list);
                                                            },
                                                            onShare: (list: Array<MailMessage>) => {
                                                                MailActions.share(this.getUIContext(), list);
                                                            },
                                                            onExport: (list: Array<MailMessage>) => {
                                                                this.toast('导出文本功能开发中，敬请期待');
                                                            },
                                                            onDelete: (list: Array<MailMessage>) => {
                                                                this.onDeleteMails(list);
                                                            }
                                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FolderMailPage.ets", line: 376, col: 19 });
                                                        ViewPU.create(componentCall);
                                                        let paramsLambda = () => {
                                                            return {
                                                                mail: mail,
                                                                selectionMode: this.selectionMode,
                                                                selected: this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0,
                                                                onOpen: (m: MailMessage) => {
                                                                    this.openMail(m);
                                                                },
                                                                onToggleSelect: (m: MailMessage) => {
                                                                    this.toggleSelect(m);
                                                                },
                                                                onEnterMulti: (m: MailMessage) => {
                                                                    this.enterMulti(m);
                                                                },
                                                                getSelectedMails: () => {
                                                                    return this.currentSelectedMails();
                                                                },
                                                                onSetStar: (list: Array<MailMessage>, starred: boolean) => {
                                                                    MailActions.setStar(this.getUIContext(), list, starred);
                                                                },
                                                                onMoveGroup: (list: Array<MailMessage>) => {
                                                                    this.openGroupSheet(list);
                                                                },
                                                                onShare: (list: Array<MailMessage>) => {
                                                                    MailActions.share(this.getUIContext(), list);
                                                                },
                                                                onExport: (list: Array<MailMessage>) => {
                                                                    this.toast('导出文本功能开发中，敬请期待');
                                                                },
                                                                onDelete: (list: Array<MailMessage>) => {
                                                                    this.onDeleteMails(list);
                                                                }
                                                            };
                                                        };
                                                        componentCall.paramsGenerator_ = paramsLambda;
                                                    }
                                                    else {
                                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                                            mail: mail,
                                                            selectionMode: this.selectionMode,
                                                            selected: this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0
                                                        });
                                                    }
                                                }, { name: "MailRow" });
                                            }
                                            ListItem.pop();
                                        };
                                        this.observeComponentCreation2(itemCreation2, ListItem);
                                        ListItem.pop();
                                    }
                                };
                                this.forEachUpdateFunction(elmtId, this.mails, forEachItemGenFunction, (mail: MailMessage) => this.rowKey(mail), false, false);
                            }, ForEach);
                            ForEach.pop();
                            List.pop();
                            Refresh.pop();
                            this.overlayHeader.bind(this)();
                        });
                    }
                }, If);
                If.pop();
                Stack.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/FolderMailPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: this.param.title.length > 0 ? this.param.title : '邮件列表' }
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
            HdsNavDestination.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM]);
            HdsNavDestination.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            HdsNavDestination.bindSheet({ value: this.groupSheetOpen, changeEvent: newValue => { this.groupSheetOpen = newValue; } }, { builder: () => {
                    this.groupSheetContent.call(this);
                } }, {
                height: SheetSize.FIT_CONTENT,
                dragBar: false,
                backgroundColor: { "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" },
                onWillDismiss: () => {
                    this.groupSheetOpen = false;
                    this.groupTargets = [];
                }
            });
        }, HdsNavDestination);
        HdsNavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
