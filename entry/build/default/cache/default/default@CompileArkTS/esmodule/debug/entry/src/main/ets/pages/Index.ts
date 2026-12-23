if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface Index_Params {
    pathStack?: NavPathStack;
    tabsController?: HdsTabsController;
    scrollers?: Array<Scroller>;
    currentTab?: number;
    sortMode?: string;
    breakpoint?: string;
    materialLevel?: hdsMaterial.MaterialLevel;
    materialType?: hdsMaterial.MaterialType;
    statusBarH?: number;
    topInset?: number;
    scrollersBound?: Array<Scroller>;
    intercepting?: boolean;
    groupSheetOpen?: boolean;
    groupSheetMode?: string;
    groupInput?: string;
    renameTarget?: string;
    groupError?: string;
    manageList?: Array<string>;
    actionBusy?: boolean;
    lastRealTab?: number;
    bpObserver?: BreakpointObserver | undefined;
}
import type common from "@ohos:app.ability.common";
import { LengthMetrics } from "@ohos:arkui.node";
import { SymbolGlyphModifier } from "@ohos:arkui.modifier";
import window from "@ohos:window";
import { HdsNavigation } from "@hms:hds.hdsBaseComponent";
import { HdsNavigationTitleMode } from "@hms:hds.hdsBaseComponent";
import { HdsTabs } from "@hms:hds.hdsBaseComponent";
import { HdsTabsController } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavigationAttribute } from "@hms:hds.hdsBaseComponent";
import type { HdsTabsAttribute } from "@hms:hds.hdsBaseComponent";
import { BreakpointObserver } from "@normalized:N&&&entry/src/main/ets/common/BreakpointObserver&";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { NAV_ID, pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { TAB_BAR_BOTTOM_MARGIN, TAB_BAR_HEIGHT, TITLE_ICON_HIT, TITLE_ICON_SIZE, TITLE_TEXT_SIZE } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { AccountEditParam, ComposeParam, FolderOpenParam, MailOpenParam, SearchParam } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailAccount } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailService } from "@normalized:N&&&entry/src/main/ets/services/MailService&";
import { MailFilterStore, SORT_NEWEST, SORT_OLDEST } from "@normalized:N&&&entry/src/main/ets/services/MailFilterStore&";
import { InboxPage } from "@normalized:N&&&entry/src/main/ets/pages/InboxPage&";
import { FoldersPage } from "@normalized:N&&&entry/src/main/ets/pages/FoldersPage&";
import { FavoritesPage } from "@normalized:N&&&entry/src/main/ets/pages/FavoritesPage&";
import { MinePage } from "@normalized:N&&&entry/src/main/ets/pages/MinePage&";
import { ComposePage } from "@normalized:N&&&entry/src/main/ets/pages/ComposePage&";
import { MailDetailPage } from "@normalized:N&&&entry/src/main/ets/pages/MailDetailPage&";
import { FolderMailPage } from "@normalized:N&&&entry/src/main/ets/pages/FolderMailPage&";
import { AccountsPage } from "@normalized:N&&&entry/src/main/ets/pages/AccountsPage&";
import { AddAccountPage } from "@normalized:N&&&entry/src/main/ets/pages/AddAccountPage&";
import { SettingsPage } from "@normalized:N&&&entry/src/main/ets/pages/SettingsPage&";
import { AboutPage } from "@normalized:N&&&entry/src/main/ets/pages/AboutPage&";
import { SearchPage } from "@normalized:N&&&entry/src/main/ets/pages/SearchPage&";
/** 页签定义。route 非空表示入口型页签：点击后压入二级页，页签自身不承载内容。 */
class MainTab {
    label: string = '';
    icon: Resource = { "id": 16777251, "type": 20000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" };
    useSymbol: boolean = false;
    normalSymbol: Resource = { "id": 125831746, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" };
    selectedSymbol: Resource = { "id": 125831747, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" };
    route: string = '';
    constructor(label: string, icon: Resource, useSymbol: boolean, normalSymbol: Resource, selectedSymbol: Resource, route: string = '') {
        this.label = label;
        this.icon = icon;
        this.useSymbol = useSymbol;
        this.normalSymbol = normalSymbol;
        this.selectedSymbol = selectedSymbol;
        this.route = route;
    }
}
const MAIN_TABS: Array<MainTab> = [
    new MainTab('首页', { "id": 16777256, "type": 20000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, true, { "id": 125831746, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, { "id": 125831747, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }),
    new MainTab('分类', { "id": 16777251, "type": 20000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, false, { "id": 125831897, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, { "id": 125831898, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }),
    new MainTab('收藏', { "id": 16777257, "type": 20000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, false, { "id": 125831520, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, { "id": 125831521, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }),
    new MainTab('编辑', { "id": 16777250, "type": 20000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, false, { "id": 125831624, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, { "id": 125831625, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, 'compose'),
    new MainTab('我的', { "id": 16777256, "type": 20000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, true, { "id": 125832135, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, { "id": 125832136, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" })
];
class Index extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = new NavPathStack();
        this.tabsController = new HdsTabsController();
        this.scrollers = [new Scroller(), new Scroller(), new Scroller(), new Scroller(),
            new Scroller()];
        this.__currentTab = this.createStorageLink('muyu_mainTab', 0, "currentTab");
        this.__sortMode = this.createStorageLink('muyu_mailSortMode', 'newest', "sortMode");
        this.__breakpoint = new ObservedPropertySimplePU('sm', this, "breakpoint");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.__materialType = new ObservedPropertySimplePU(hdsMaterial.MaterialType.ADAPTIVE, this, "materialType");
        this.__statusBarH = new ObservedPropertySimplePU(0, this, "statusBarH");
        this.__topInset = new ObservedPropertySimplePU(56, this, "topInset");
        this.__scrollersBound = new ObservedPropertyObjectPU([], this, "scrollersBound");
        this.__intercepting = new ObservedPropertySimplePU(false, this, "intercepting");
        this.__groupSheetOpen = new ObservedPropertySimplePU(false, this, "groupSheetOpen");
        this.__groupSheetMode = new ObservedPropertySimplePU('create', this, "groupSheetMode");
        this.__groupInput = new ObservedPropertySimplePU('', this, "groupInput");
        this.__renameTarget = new ObservedPropertySimplePU('', this, "renameTarget");
        this.__groupError = new ObservedPropertySimplePU('', this, "groupError");
        this.__manageList = new ObservedPropertyObjectPU([], this, "manageList");
        this.__actionBusy = new ObservedPropertySimplePU(false, this, "actionBusy");
        this.lastRealTab = 0;
        this.bpObserver = undefined;
        this.setInitiallyProvidedValue(params);
        this.declareWatch("currentTab", this.onTabStorageChanged);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: Index_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.tabsController !== undefined) {
            this.tabsController = params.tabsController;
        }
        if (params.scrollers !== undefined) {
            this.scrollers = params.scrollers;
        }
        if (params.breakpoint !== undefined) {
            this.breakpoint = params.breakpoint;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.materialType !== undefined) {
            this.materialType = params.materialType;
        }
        if (params.statusBarH !== undefined) {
            this.statusBarH = params.statusBarH;
        }
        if (params.topInset !== undefined) {
            this.topInset = params.topInset;
        }
        if (params.scrollersBound !== undefined) {
            this.scrollersBound = params.scrollersBound;
        }
        if (params.intercepting !== undefined) {
            this.intercepting = params.intercepting;
        }
        if (params.groupSheetOpen !== undefined) {
            this.groupSheetOpen = params.groupSheetOpen;
        }
        if (params.groupSheetMode !== undefined) {
            this.groupSheetMode = params.groupSheetMode;
        }
        if (params.groupInput !== undefined) {
            this.groupInput = params.groupInput;
        }
        if (params.renameTarget !== undefined) {
            this.renameTarget = params.renameTarget;
        }
        if (params.groupError !== undefined) {
            this.groupError = params.groupError;
        }
        if (params.manageList !== undefined) {
            this.manageList = params.manageList;
        }
        if (params.actionBusy !== undefined) {
            this.actionBusy = params.actionBusy;
        }
        if (params.lastRealTab !== undefined) {
            this.lastRealTab = params.lastRealTab;
        }
        if (params.bpObserver !== undefined) {
            this.bpObserver = params.bpObserver;
        }
    }
    updateStateVars(params: Index_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__currentTab.purgeDependencyOnElmtId(rmElmtId);
        this.__sortMode.purgeDependencyOnElmtId(rmElmtId);
        this.__breakpoint.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__materialType.purgeDependencyOnElmtId(rmElmtId);
        this.__statusBarH.purgeDependencyOnElmtId(rmElmtId);
        this.__topInset.purgeDependencyOnElmtId(rmElmtId);
        this.__scrollersBound.purgeDependencyOnElmtId(rmElmtId);
        this.__intercepting.purgeDependencyOnElmtId(rmElmtId);
        this.__groupSheetOpen.purgeDependencyOnElmtId(rmElmtId);
        this.__groupSheetMode.purgeDependencyOnElmtId(rmElmtId);
        this.__groupInput.purgeDependencyOnElmtId(rmElmtId);
        this.__renameTarget.purgeDependencyOnElmtId(rmElmtId);
        this.__groupError.purgeDependencyOnElmtId(rmElmtId);
        this.__manageList.purgeDependencyOnElmtId(rmElmtId);
        this.__actionBusy.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__currentTab.aboutToBeDeleted();
        this.__sortMode.aboutToBeDeleted();
        this.__breakpoint.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        this.__materialType.aboutToBeDeleted();
        this.__statusBarH.aboutToBeDeleted();
        this.__topInset.aboutToBeDeleted();
        this.__scrollersBound.aboutToBeDeleted();
        this.__intercepting.aboutToBeDeleted();
        this.__groupSheetOpen.aboutToBeDeleted();
        this.__groupSheetMode.aboutToBeDeleted();
        this.__groupInput.aboutToBeDeleted();
        this.__renameTarget.aboutToBeDeleted();
        this.__groupError.aboutToBeDeleted();
        this.__manageList.aboutToBeDeleted();
        this.__actionBusy.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack;
    private tabsController: HdsTabsController;
    private scrollers: Array<Scroller>;
    private __currentTab: ObservedPropertyAbstractPU<number>;
    get currentTab() {
        return this.__currentTab.get();
    }
    set currentTab(newValue: number) {
        this.__currentTab.set(newValue);
    }
    private __sortMode: ObservedPropertyAbstractPU<string>;
    get sortMode() {
        return this.__sortMode.get();
    }
    set sortMode(newValue: string) {
        this.__sortMode.set(newValue);
    }
    private __breakpoint: ObservedPropertySimplePU<string>;
    get breakpoint() {
        return this.__breakpoint.get();
    }
    set breakpoint(newValue: string) {
        this.__breakpoint.set(newValue);
    }
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private __materialType: ObservedPropertySimplePU<hdsMaterial.MaterialType>;
    get materialType() {
        return this.__materialType.get();
    }
    set materialType(newValue: hdsMaterial.MaterialType) {
        this.__materialType.set(newValue);
    }
    private __statusBarH: ObservedPropertySimplePU<number>;
    get statusBarH() {
        return this.__statusBarH.get();
    }
    set statusBarH(newValue: number) {
        this.__statusBarH.set(newValue);
    }
    private __topInset: ObservedPropertySimplePU<number>;
    get topInset() {
        return this.__topInset.get();
    }
    set topInset(newValue: number) {
        this.__topInset.set(newValue);
    }
    private __scrollersBound: ObservedPropertyObjectPU<Array<Scroller>>;
    get scrollersBound() {
        return this.__scrollersBound.get();
    }
    set scrollersBound(newValue: Array<Scroller>) {
        this.__scrollersBound.set(newValue);
    }
    private __intercepting: ObservedPropertySimplePU<boolean>;
    get intercepting() {
        return this.__intercepting.get();
    }
    set intercepting(newValue: boolean) {
        this.__intercepting.set(newValue);
    }
    private __groupSheetOpen: ObservedPropertySimplePU<boolean>;
    get groupSheetOpen() {
        return this.__groupSheetOpen.get();
    }
    set groupSheetOpen(newValue: boolean) {
        this.__groupSheetOpen.set(newValue);
    }
    private __groupSheetMode: ObservedPropertySimplePU<string>;
    get groupSheetMode() {
        return this.__groupSheetMode.get();
    }
    set groupSheetMode(newValue: string) {
        this.__groupSheetMode.set(newValue);
    }
    private __groupInput: ObservedPropertySimplePU<string>;
    get groupInput() {
        return this.__groupInput.get();
    }
    set groupInput(newValue: string) {
        this.__groupInput.set(newValue);
    }
    private __renameTarget: ObservedPropertySimplePU<string>;
    get renameTarget() {
        return this.__renameTarget.get();
    }
    set renameTarget(newValue: string) {
        this.__renameTarget.set(newValue);
    }
    private __groupError: ObservedPropertySimplePU<string>;
    get groupError() {
        return this.__groupError.get();
    }
    set groupError(newValue: string) {
        this.__groupError.set(newValue);
    }
    private __manageList: ObservedPropertyObjectPU<Array<string>>;
    get manageList() {
        return this.__manageList.get();
    }
    set manageList(newValue: Array<string>) {
        this.__manageList.set(newValue);
    }
    private __actionBusy: ObservedPropertySimplePU<boolean>;
    get actionBusy() {
        return this.__actionBusy.get();
    }
    set actionBusy(newValue: boolean) {
        this.__actionBusy.set(newValue);
    }
    private lastRealTab: number;
    private bpObserver: BreakpointObserver | undefined;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        this.materialType = MaterialScope.detectType();
        this.bpObserver = new BreakpointObserver(this.getUIContext().getMediaQuery(), (bp: string) => {
            this.breakpoint = bp;
        });
        this.bpObserver.register();
        this.syncAvoidArea();
        this.scrollersBound = this.scrollers.slice();
        if (this.currentTab < 0 || this.currentTab >= MAIN_TABS.length || MAIN_TABS[this.currentTab].route.length > 0) {
            this.currentTab = 0;
        }
        this.lastRealTab = this.currentTab;
    }
    aboutToDisappear(): void {
        if (this.bpObserver !== undefined) {
            this.bpObserver.unregister();
        }
    }
    /** 读取系统避让区，换算标题栏所需的顶部留白 */
    private syncAvoidArea(): void {
        try {
            const ctx = this.getUIContext().getHostContext() as common.UIAbilityContext;
            window.getLastWindow(ctx).then((win: window.Window) => {
                const area: window.AvoidArea = win.getWindowAvoidArea(window.AvoidAreaType.TYPE_SYSTEM);
                const sb: number = Math.round(this.getUIContext().px2vp(area.topRect.height));
                this.statusBarH = sb;
                this.topInset = sb + 56;
            }).catch(() => {
                // 取不到避让区时保留默认值
            });
        }
        catch (err) {
            // 保持默认顶部留白
        }
    }
    private rebindScrollable(): void {
        this.scrollersBound = this.scrollers.slice();
    }
    private handleTabChange(index: number): void {
        if (this.intercepting) {
            return;
        }
        if (index < 0 || index >= MAIN_TABS.length) {
            return;
        }
        const route: string = MAIN_TABS[index].route;
        if (route.length > 0) {
            const backIndex: number = this.lastRealTab;
            this.intercepting = true;
            this.pathStack.pushPathByName(route, '');
            this.currentTab = backIndex;
            try {
                this.tabsController.changeIndex(backIndex);
            }
            catch (err) {
                // 忽略：lg 布局下控制器可能不生效
            }
            setTimeout(() => {
                this.intercepting = false;
            }, 60);
            return;
        }
        this.lastRealTab = index;
        this.currentTab = index;
        this.rebindScrollable();
    }
    private onTabStorageChanged(propName: string): void {
        if (this.intercepting) {
            return;
        }
        const index: number = this.currentTab;
        if (index < 0 || index >= MAIN_TABS.length || MAIN_TABS[index].route.length > 0) {
            this.currentTab = this.lastRealTab;
            return;
        }
        if (index === this.lastRealTab) {
            return;
        }
        this.lastRealTab = index;
        try {
            this.tabsController.changeIndex(index);
        }
        catch (err) {
            // 忽略：lg 布局下控制器可能不生效
        }
        this.rebindScrollable();
    }
    private tabBarStyle(tab: MainTab): BottomTabBarStyle {
        let style: BottomTabBarStyle;
        if (tab.useSymbol) {
            style = new BottomTabBarStyle({
                normal: new SymbolGlyphModifier(tab.normalSymbol).fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]),
                selected: new SymbolGlyphModifier(tab.selectedSymbol).fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }])
            }, tab.label);
        }
        else {
            style = new BottomTabBarStyle(tab.icon, tab.label)
                .iconStyle({
                selectedColor: { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" },
                unselectedColor: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }
            });
        }
        return style.labelStyle({
            selectedColor: { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" },
            unselectedColor: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }
        });
    }
    private composeParamOf(param: Object): ComposeParam {
        if (param instanceof ComposeParam) {
            return param as ComposeParam;
        }
        return new ComposeParam('', '', '', '');
    }
    private mailParamOf(param: Object): MailOpenParam {
        if (param instanceof MailOpenParam) {
            return param as MailOpenParam;
        }
        return new MailOpenParam('', 'INBOX', 0);
    }
    private folderParamOf(param: Object): FolderOpenParam {
        if (param instanceof FolderOpenParam) {
            return param as FolderOpenParam;
        }
        return new FolderOpenParam('', 'INBOX', '收件箱');
    }
    private accountEditParamOf(param: Object): string {
        if (param instanceof AccountEditParam) {
            return (param as AccountEditParam).accountId;
        }
        if (typeof param === 'string') {
            return param as string;
        }
        return '';
    }
    private searchParamOf(param: Object): SearchParam {
        if (param instanceof SearchParam) {
            return param as SearchParam;
        }
        return new SearchParam('');
    }
    private toast(message: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: message, duration: 2000 });
        }
        catch (err) {
            // 忽略提示失败
        }
    }
    private async markAllRead(): Promise<void> {
        const account: MailAccount | undefined = AccountStore.currentAccount();
        if (account === undefined) {
            this.toast('请先添加邮箱账号');
            return;
        }
        if (this.actionBusy) {
            return;
        }
        this.actionBusy = true;
        try {
            const count: number = await MailService.markAllRead(account, 'INBOX');
            this.toast(count > 0 ? '已将 ' + count + ' 封邮件标为已读' : '没有未读邮件');
        }
        catch (err) {
            this.toast(errorMessage(err));
        }
        finally {
            this.actionBusy = false;
        }
    }
    private confirmDeleteAll(): void {
        const account: MailAccount | undefined = AccountStore.currentAccount();
        if (account === undefined) {
            this.toast('请先添加邮箱账号');
            return;
        }
        this.getUIContext().showAlertDialog({
            title: '全部删除',
            message: '将永久删除当前账号收件箱内未收藏且未分组的邮件；收藏或已分组的邮件会自动保留。此操作无法撤销。',
            autoCancel: true,
            primaryButton: {
                value: '取消',
                action: () => {
                }
            },
            secondaryButton: {
                value: '全部删除',
                fontColor: { "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" },
                action: () => {
                    this.deleteAll(account);
                }
            }
        });
    }
    private async deleteAll(account: MailAccount): Promise<void> {
        if (this.actionBusy) {
            return;
        }
        this.actionBusy = true;
        try {
            const outcome = await MailService.deleteAll(account, 'INBOX');
            if (outcome.deleted > 0) {
                this.toast('已删除 ' + outcome.deleted + ' 封邮件' +
                    (outcome.skipped > 0 ? '，已保留 ' + outcome.skipped + ' 封收藏/分组邮件' : ''));
            }
            else if (outcome.skipped > 0) {
                this.toast('收藏或分组的邮件不可删除，已保留 ' + outcome.skipped + ' 封');
            }
            else {
                this.toast('没有可删除的邮件');
            }
        }
        catch (err) {
            this.toast(errorMessage(err));
        }
        finally {
            this.actionBusy = false;
        }
    }
    private openGroupSheet(mode: string): void {
        this.groupSheetMode = mode;
        this.groupInput = '';
        this.groupError = '';
        this.renameTarget = '';
        this.manageList = MailFilterStore.getGroups();
        this.groupSheetOpen = true;
    }
    private closeGroupSheet(): void {
        this.groupSheetOpen = false;
        this.groupSheetMode = 'create';
        this.groupInput = '';
        this.renameTarget = '';
        this.groupError = '';
    }
    private startRename(group: string): void {
        this.renameTarget = group;
        this.groupInput = group;
        this.groupError = '';
        this.groupSheetMode = 'rename';
    }
    private submitGroupEdit(): void {
        try {
            if (this.groupSheetMode === 'rename') {
                MailFilterStore.renameGroup(this.renameTarget, this.groupInput);
                this.toast('分组已更新');
            }
            else {
                MailFilterStore.addGroup(this.groupInput);
                this.toast('已新建分组');
            }
            this.closeGroupSheet();
        }
        catch (err) {
            this.groupError = errorMessage(err);
        }
    }
    private removeGroup(group: string): void {
        MailFilterStore.removeGroup(group);
        this.manageList = MailFilterStore.getGroups();
        if (this.renameTarget === group) {
            this.renameTarget = '';
        }
        this.toast('已删除分组「' + group + '」');
    }
    imageIconButton(icon: Resource, label: string, action: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(TITLE_ICON_HIT);
            Row.height(TITLE_ICON_HIT);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777248, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.backgroundBlurStyle(BlurStyle.COMPONENT_ULTRA_THIN);
            Row.borderRadius(TITLE_ICON_HIT / 2);
            Row.onClick(() => {
                action();
            });
            Row.accessibilityText(label);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(icon);
            Image.width(TITLE_ICON_SIZE);
            Image.height(TITLE_ICON_SIZE);
            Image.objectFit(ImageFit.Contain);
            Image.fillColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        Row.pop();
    }
    moreIconButton(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(TITLE_ICON_HIT);
            Row.height(TITLE_ICON_HIT);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777248, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.backgroundBlurStyle(BlurStyle.COMPONENT_ULTRA_THIN);
            Row.borderRadius(TITLE_ICON_HIT / 2);
            Row.bindMenu({ builder: () => {
                    this.moreMenu.call(this);
                } });
            Row.accessibilityText('更多操作');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777253, "type": 20000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Image.width(TITLE_ICON_SIZE);
            Image.height(TITLE_ICON_SIZE);
            Image.objectFit(ImageFit.Contain);
            Image.fillColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        Row.pop();
    }
    moreMenu(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Menu.create();
            Menu.font({ size: 15, weight: FontWeight.Regular });
            Menu.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Menu);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '同步刷新' });
            MenuItem.onClick(() => {
                AppStorage.setOrCreate('muyu_refreshTick', Date.now());
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '快捷切换' });
            MenuItem.onClick(() => {
                pushParamPage(this.pathStack, 'accounts', new AccountEditParam(''));
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '一键已读' });
            MenuItem.onClick(() => {
                this.markAllRead();
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '新建分组' });
            MenuItem.onClick(() => {
                this.openGroupSheet('create');
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '编辑分组' });
            MenuItem.onClick(() => {
                this.openGroupSheet('manage');
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '时久在前' });
            MenuItem.selected(this.sortMode === SORT_OLDEST);
            MenuItem.selectIcon(true);
            MenuItem.onClick(() => {
                MailFilterStore.setSortMode(SORT_OLDEST);
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '时新在前' });
            MenuItem.selected(this.sortMode === SORT_NEWEST);
            MenuItem.selectIcon(true);
            MenuItem.onClick(() => {
                MailFilterStore.setSortMode(SORT_NEWEST);
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '全部删除' });
            MenuItem.contentFontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            MenuItem.onClick(() => {
                this.confirmDeleteAll();
            });
        }, MenuItem);
        MenuItem.pop();
        Menu.pop();
    }
    groupEditPanel(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.width('100%');
            Column.padding({ left: 20, right: 20, top: 18, bottom: 24 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.groupSheetMode === 'rename' ? '编辑分组' : '新建分组');
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(32);
            Row.height(32);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(16);
            Row.onClick(() => {
                this.closeGroupSheet();
            });
            Row.accessibilityText('关闭');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831487, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(18);
            SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.groupSheetMode === 'rename' ? '修改分组名称后，该分组下的筛选结果会同步更新。' : '新分组会出现在首页筛选条中，用于分类查看邮件。');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: '输入分组名称', text: this.groupInput });
            TextInput.height(42);
            TextInput.fontSize(14);
            TextInput.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            TextInput.placeholderColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            TextInput.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            TextInput.borderRadius(12);
            TextInput.padding({ left: 14, right: 14 });
            TextInput.maxLength(12);
            TextInput.onChange((value: string) => {
                this.groupInput = value;
                this.groupError = '';
            });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.groupError.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.groupError);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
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
            Row.create({ space: 12 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('取消');
            Button.type(ButtonType.Capsule);
            Button.height(40);
            Button.layoutWeight(1);
            Button.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Button.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Button.onClick(() => {
                this.closeGroupSheet();
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel(this.groupSheetMode === 'rename' ? '保存' : '新建');
            Button.type(ButtonType.Capsule);
            Button.height(40);
            Button.layoutWeight(1);
            Button.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Button.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Button.onClick(() => {
                this.submitGroupEdit();
            });
        }, Button);
        Button.pop();
        Row.pop();
        Column.pop();
    }
    groupManagePanel(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.width('100%');
            Column.padding({ left: 20, right: 20, top: 18, bottom: 24 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('编辑分组');
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(32);
            Row.height(32);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(16);
            Row.onClick(() => {
                this.closeGroupSheet();
            });
            Row.accessibilityText('关闭');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831487, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(18);
            SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.manageList.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('还没有分组，点击下方新建一个。');
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Text.width('100%');
                        Text.padding({ top: 8, bottom: 8 });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const group = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create({ space: 8 });
                                Row.width('100%');
                                Row.height(48);
                                Row.padding({ left: 4, right: 4 });
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(group);
                                Text.fontSize(14);
                                Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Text.layoutWeight(1);
                                Text.maxLines(1);
                                Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                Text.onClick(() => {
                                    this.startRename(group);
                                });
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.width(32);
                                Row.height(32);
                                Row.justifyContent(FlexAlign.Center);
                                Row.onClick(() => {
                                    this.startRename(group);
                                });
                                Row.accessibilityText('重命名分组');
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                SymbolGlyph.create({ "id": 125831649, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                SymbolGlyph.fontSize(16);
                                SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                            }, SymbolGlyph);
                            Row.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.width(32);
                                Row.height(32);
                                Row.justifyContent(FlexAlign.Center);
                                Row.onClick(() => {
                                    this.removeGroup(group);
                                });
                                Row.accessibilityText('删除分组');
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                SymbolGlyph.create({ "id": 125831542, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                SymbolGlyph.fontSize(16);
                                SymbolGlyph.fontColor([{ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                            }, SymbolGlyph);
                            Row.pop();
                            Row.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.manageList, forEachItemGenFunction, (group: string) => group, false, false);
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('新建分组');
            Button.type(ButtonType.Capsule);
            Button.height(40);
            Button.layoutWeight(1);
            Button.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Button.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Button.onClick(() => {
                this.openGroupSheet('create');
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('完成');
            Button.type(ButtonType.Capsule);
            Button.height(40);
            Button.layoutWeight(1);
            Button.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Button.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Button.onClick(() => {
                this.closeGroupSheet();
            });
        }, Button);
        Button.pop();
        Row.pop();
        Column.pop();
    }
    groupSheetContent(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.groupSheetMode === 'manage') {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.groupManagePanel.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.groupEditPanel.bind(this)();
                });
            }
        }, If);
        If.pop();
    }
    titleBarContent(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(TITLE_ICON_HIT);
            Row.padding({ left: 16, right: 8 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(MAIN_TABS[this.currentTab].label);
            Text.fontSize(TITLE_TEXT_SIZE);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.margin({ left: 2 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
        }, Row);
        this.moreIconButton.bind(this)();
        this.imageIconButton.bind(this)({ "id": 16777254, "type": 20000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, '搜索邮件', () => {
            pushParamPage(this.pathStack, 'search', new SearchParam(''));
        });
        Row.pop();
        Row.pop();
    }
    tabContents(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TabContent.create(() => {
                {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        if (isInitialRender) {
                            let componentCall = new InboxPage(this, {
                                pathStack: this.pathStack,
                                scroller: this.scrollers[0],
                                topInset: this.topInset,
                                breakpoint: this.breakpoint
                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 669, col: 7 });
                            ViewPU.create(componentCall);
                            let paramsLambda = () => {
                                return {
                                    pathStack: this.pathStack,
                                    scroller: this.scrollers[0],
                                    topInset: this.topInset,
                                    breakpoint: this.breakpoint
                                };
                            };
                            componentCall.paramsGenerator_ = paramsLambda;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(elmtId, {});
                        }
                    }, { name: "InboxPage" });
                }
            });
            TabContent.tabBar(this.tabBarStyle(MAIN_TABS[0]));
        }, TabContent);
        TabContent.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TabContent.create(() => {
                {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        if (isInitialRender) {
                            let componentCall = new FoldersPage(this, {
                                pathStack: this.pathStack,
                                scroller: this.scrollers[1],
                                topInset: this.topInset,
                                breakpoint: this.breakpoint
                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 679, col: 7 });
                            ViewPU.create(componentCall);
                            let paramsLambda = () => {
                                return {
                                    pathStack: this.pathStack,
                                    scroller: this.scrollers[1],
                                    topInset: this.topInset,
                                    breakpoint: this.breakpoint
                                };
                            };
                            componentCall.paramsGenerator_ = paramsLambda;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(elmtId, {});
                        }
                    }, { name: "FoldersPage" });
                }
            });
            TabContent.tabBar(this.tabBarStyle(MAIN_TABS[1]));
        }, TabContent);
        TabContent.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TabContent.create(() => {
                {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        if (isInitialRender) {
                            let componentCall = new FavoritesPage(this, {
                                pathStack: this.pathStack,
                                scroller: this.scrollers[2],
                                topInset: this.topInset,
                                breakpoint: this.breakpoint
                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 689, col: 7 });
                            ViewPU.create(componentCall);
                            let paramsLambda = () => {
                                return {
                                    pathStack: this.pathStack,
                                    scroller: this.scrollers[2],
                                    topInset: this.topInset,
                                    breakpoint: this.breakpoint
                                };
                            };
                            componentCall.paramsGenerator_ = paramsLambda;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(elmtId, {});
                        }
                    }, { name: "FavoritesPage" });
                }
            });
            TabContent.tabBar(this.tabBarStyle(MAIN_TABS[2]));
        }, TabContent);
        TabContent.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TabContent.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 入口型页签：内容恒为空，点击即压入二级写邮件页
                    Column.create();
                    // 入口型页签：内容恒为空，点击即压入二级写邮件页
                    Column.width('100%');
                    // 入口型页签：内容恒为空，点击即压入二级写邮件页
                    Column.height('100%');
                }, Column);
                // 入口型页签：内容恒为空，点击即压入二级写邮件页
                Column.pop();
            });
            TabContent.tabBar(this.tabBarStyle(MAIN_TABS[3]));
        }, TabContent);
        TabContent.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TabContent.create(() => {
                {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        if (isInitialRender) {
                            let componentCall = new MinePage(this, {
                                pathStack: this.pathStack,
                                scroller: this.scrollers[4],
                                topInset: this.topInset,
                                statusBarH: this.statusBarH,
                                breakpoint: this.breakpoint
                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 707, col: 7 });
                            ViewPU.create(componentCall);
                            let paramsLambda = () => {
                                return {
                                    pathStack: this.pathStack,
                                    scroller: this.scrollers[4],
                                    topInset: this.topInset,
                                    statusBarH: this.statusBarH,
                                    breakpoint: this.breakpoint
                                };
                            };
                            componentCall.paramsGenerator_ = paramsLambda;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(elmtId, {});
                        }
                    }, { name: "MinePage" });
                }
            });
            TabContent.tabBar(this.tabBarStyle(MAIN_TABS[4]));
        }, TabContent);
        TabContent.pop();
    }
    pageMap(name: string, param: Object, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (name === 'compose') {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new ComposePage(this, {
                                    pathStack: this.pathStack,
                                    param: this.composeParamOf(param)
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 721, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        pathStack: this.pathStack,
                                        param: this.composeParamOf(param)
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "ComposePage" });
                    }
                });
            }
            else if (name === 'mailDetail') {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new MailDetailPage(this, {
                                    pathStack: this.pathStack,
                                    param: this.mailParamOf(param)
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 726, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        pathStack: this.pathStack,
                                        param: this.mailParamOf(param)
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "MailDetailPage" });
                    }
                });
            }
            else if (name === 'folderMail') {
                this.ifElseBranchUpdateFunction(2, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new FolderMailPage(this, {
                                    pathStack: this.pathStack,
                                    param: this.folderParamOf(param),
                                    breakpoint: this.breakpoint,
                                    statusBarH: this.statusBarH
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 731, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        pathStack: this.pathStack,
                                        param: this.folderParamOf(param),
                                        breakpoint: this.breakpoint,
                                        statusBarH: this.statusBarH
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "FolderMailPage" });
                    }
                });
            }
            else if (name === 'search') {
                this.ifElseBranchUpdateFunction(3, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new SearchPage(this, {
                                    pathStack: this.pathStack,
                                    param: this.searchParamOf(param)
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 738, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        pathStack: this.pathStack,
                                        param: this.searchParamOf(param)
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "SearchPage" });
                    }
                });
            }
            else if (name === 'accounts') {
                this.ifElseBranchUpdateFunction(4, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new AccountsPage(this, {
                                    pathStack: this.pathStack
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 743, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        pathStack: this.pathStack
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "AccountsPage" });
                    }
                });
            }
            else if (name === 'addAccount') {
                this.ifElseBranchUpdateFunction(5, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new AddAccountPage(this, {
                                    pathStack: this.pathStack,
                                    accountId: this.accountEditParamOf(param)
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 747, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        pathStack: this.pathStack,
                                        accountId: this.accountEditParamOf(param)
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "AddAccountPage" });
                    }
                });
            }
            else if (name === 'settings') {
                this.ifElseBranchUpdateFunction(6, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new SettingsPage(this, {
                                    pathStack: this.pathStack
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 752, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        pathStack: this.pathStack
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "SettingsPage" });
                    }
                });
            }
            else if (name === 'about') {
                this.ifElseBranchUpdateFunction(7, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new AboutPage(this, {
                                    pathStack: this.pathStack
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/Index.ets", line: 756, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        pathStack: this.pathStack
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "AboutPage" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(8, () => {
                });
            }
        }, If);
        If.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.alignContent(Alignment.TopStart);
            Stack.width('100%');
            Stack.height('100%');
            Stack.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Stack.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
            Stack.bindSheet({ value: this.groupSheetOpen, changeEvent: newValue => { this.groupSheetOpen = newValue; } }, { builder: () => {
                    this.groupSheetContent.call(this);
                } }, {
                height: SheetSize.FIT_CONTENT,
                dragBar: false,
                backgroundColor: { "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" },
                onWillDismiss: () => {
                    this.closeGroupSheet();
                }
            });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavigation.create(this.pathStack, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/Index", isUserCreateStack: true });
            HdsNavigation.titleBar({
                content: {
                    title: { mainTitle: '' },
                    stackBuilder: () => {
                        this.titleBarContent();
                    }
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
                        materialType: this.materialType,
                        materialLevel: this.materialLevel
                    }
                },
                avoidLayoutSafeArea: false,
                enableComponentSafeArea: false
            });
            HdsNavigation.bindToScrollable(ObservedObject.GetRawObject(this.scrollersBound));
            HdsNavigation.id(NAV_ID);
            HdsNavigation.hideBackButton(true);
            HdsNavigation.titleMode(HdsNavigationTitleMode.MINI);
            HdsNavigation.mode(NavigationMode.Stack);
            HdsNavigation.navDestination({ builder: this.pageMap.bind(this) });
            HdsNavigation.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP]);
            HdsNavigation.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, HdsNavigation);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.breakpoint === 'lg') {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        HdsTabs.create({ controller: this.tabsController });
                        HdsTabs.vertical(true);
                        HdsTabs.barFloatingStyle({
                            systemMaterialEffect: {
                                materialType: this.materialType,
                                materialLevel: this.materialLevel
                            }
                        });
                        HdsTabs.onChange((index: number) => {
                            this.handleTabChange(index);
                        });
                    }, HdsTabs);
                    this.tabContents.bind(this)();
                    HdsTabs.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        HdsTabs.create({ controller: this.tabsController });
                        HdsTabs.barOverlap(true);
                        HdsTabs.vertical(false);
                        HdsTabs.barPosition(BarPosition.End);
                        HdsTabs.barHeight(TAB_BAR_HEIGHT);
                        HdsTabs.barFloatingStyle({
                            barBottomMargin: TAB_BAR_BOTTOM_MARGIN,
                            systemMaterialEffect: {
                                materialType: this.materialType,
                                materialLevel: this.materialLevel
                            }
                        });
                        HdsTabs.onChange((index: number) => {
                            this.handleTabChange(index);
                        });
                    }, HdsTabs);
                    this.tabContents.bind(this)();
                    HdsTabs.pop();
                });
            }
        }, If);
        If.pop();
        HdsNavigation.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
    static getEntryName(): string {
        return "Index";
    }
}
registerNamedRoute(() => new Index(undefined, {}), "", { bundleName: "com.muyu.email", moduleName: "entry", pagePath: "pages/Index", pageFullPath: "entry/src/main/ets/pages/Index", integratedHsp: "false", moduleType: "followWithHap" });
