if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface FavFolderPage_Params {
    pathStack?: NavPathStack | undefined;
    folderId?: number;
    folderTitle?: string;
    folderCount?: number;
    statusBarH?: number;
    materialLevel?: hdsMaterial.MaterialLevel;
    items?: Array<LibraryItem>;
    loading?: boolean;
    refreshing?: boolean;
    loadingMore?: boolean;
    errorText?: string;
    noteText?: string;
    hasMore?: boolean;
    sortMode?: string;
    title?: string;
    total?: number;
    selectMode?: boolean;
    selectedKeys?: Array<string>;
    editVisible?: boolean;
    editTitle?: string;
    editPrivacy?: number;
    editBusy?: boolean;
    loggedIn?: boolean;
    loginTick?: number;
    menuKey?: string;
    menuTop?: number;
    pageH?: number;
    pickVisible?: boolean;
    pickMode?: string;
    pickAids?: Array<number>;
    pickFolders?: Array<FavFolder>;
    pickBusy?: boolean;
    page?: number;
    scroller?: Scroller;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import componentUtils from "@ohos:arkui.componentUtils";
import { LengthMetrics } from "@ohos:arkui.node";
import type common from "@ohos:app.ability.common";
import pasteboard from "@ohos:pasteboard";
import fileIo from "@ohos:file.fs";
import picker from "@ohos:file.picker";
import http from "@ohos:net.http";
import systemShare from "@hms:collaboration.systemShare";
import uniformTypeDescriptor from "@ohos:data.uniformTypeDescriptor";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { PAGE_PADDING, TITLE_BAR_HEIGHT, TITLE_ICON_HIT, TITLE_ICON_SIZE } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { durationText, pubDateText } from "@normalized:N&&&entry/src/main/ets/common/Format&";
import { FavFolderOpenParam, UserOpenParam, VideoOpenParam } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { FavFolder, LibraryItem } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { LibraryService } from "@normalized:N&&&entry/src/main/ets/services/LibraryService&";
import { InteractiveService } from "@normalized:N&&&entry/src/main/ets/services/InteractiveService&";
import { BiliHttp } from "@normalized:N&&&entry/src/main/ets/services/BiliHttp&";
import { AuthService } from "@normalized:N&&&entry/src/main/ets/services/AuthService&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { MenuActionItem, MenuTextRow } from "@normalized:N&&&entry/src/main/ets/components/VideoActionMenu&";
import { CardMenuBus, CardMenuSpec } from "@normalized:N&&&entry/src/main/ets/common/CardMenuBus&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
/** 列表行封面尺寸（16:9） */
const ROW_COVER_W: number = 132;
const ROW_COVER_H: number = 74;
const ROW_HEIGHT: number = 94;
const SWIPE_ACTION_W: number = 68;
/** 浮起菜单整块估算高度（vp）：夹在屏幕内用 */
const MENU_EST_HEIGHT: number = 440;
/** 排序：最近收藏 / 最早收藏 / 播放量从高到低 */
const SORT_RECENT: string = 'recent';
const SORT_OLDEST: string = 'oldest';
const SORT_VIEW: string = 'view';
export class FavFolderPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__folderId = new SynchedPropertySimpleOneWayPU(params.folderId, this, "folderId");
        this.__folderTitle = new SynchedPropertySimpleOneWayPU(params.folderTitle, this, "folderTitle");
        this.__folderCount = new SynchedPropertySimpleOneWayPU(params.folderCount, this, "folderCount");
        this.__statusBarH = new SynchedPropertySimpleOneWayPU(params.statusBarH, this, "statusBarH");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.__items = new ObservedPropertyObjectPU([], this, "items");
        this.__loading = new ObservedPropertySimplePU(false, this, "loading");
        this.__refreshing = new ObservedPropertySimplePU(false, this, "refreshing");
        this.__loadingMore = new ObservedPropertySimplePU(false, this, "loadingMore");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__noteText = new ObservedPropertySimplePU('', this, "noteText");
        this.__hasMore = new ObservedPropertySimplePU(false, this, "hasMore");
        this.__sortMode = new ObservedPropertySimplePU(SORT_RECENT, this, "sortMode");
        this.__title = new ObservedPropertySimplePU('', this, "title");
        this.__total = new ObservedPropertySimplePU(0, this, "total");
        this.__selectMode = new ObservedPropertySimplePU(false, this, "selectMode");
        this.__selectedKeys = new ObservedPropertyObjectPU([], this, "selectedKeys");
        this.__editVisible = new ObservedPropertySimplePU(false, this, "editVisible");
        this.__editTitle = new ObservedPropertySimplePU('', this, "editTitle");
        this.__editPrivacy = new ObservedPropertySimplePU(0, this, "editPrivacy");
        this.__editBusy = new ObservedPropertySimplePU(false, this, "editBusy");
        this.__loggedIn = new ObservedPropertySimplePU(false, this, "loggedIn");
        this.__loginTick = this.createStorageLink('loginTick', 0, "loginTick");
        this.menuKey = '';
        this.menuTop = 130;
        this.__pageH = new ObservedPropertySimplePU(0, this, "pageH");
        this.__pickVisible = new ObservedPropertySimplePU(false, this, "pickVisible");
        this.__pickMode = new ObservedPropertySimplePU('copy', this, "pickMode");
        this.__pickAids = new ObservedPropertyObjectPU([], this, "pickAids");
        this.__pickFolders = new ObservedPropertyObjectPU([], this, "pickFolders");
        this.__pickBusy = new ObservedPropertySimplePU(false, this, "pickBusy");
        this.page = 1;
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.declareWatch("loginTick", this.onLoginTick);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: FavFolderPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.folderId === undefined) {
            this.__folderId.set(0);
        }
        if (params.folderTitle === undefined) {
            this.__folderTitle.set('');
        }
        if (params.folderCount === undefined) {
            this.__folderCount.set(0);
        }
        if (params.statusBarH === undefined) {
            this.__statusBarH.set(32);
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.items !== undefined) {
            this.items = params.items;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.refreshing !== undefined) {
            this.refreshing = params.refreshing;
        }
        if (params.loadingMore !== undefined) {
            this.loadingMore = params.loadingMore;
        }
        if (params.errorText !== undefined) {
            this.errorText = params.errorText;
        }
        if (params.noteText !== undefined) {
            this.noteText = params.noteText;
        }
        if (params.hasMore !== undefined) {
            this.hasMore = params.hasMore;
        }
        if (params.sortMode !== undefined) {
            this.sortMode = params.sortMode;
        }
        if (params.title !== undefined) {
            this.title = params.title;
        }
        if (params.total !== undefined) {
            this.total = params.total;
        }
        if (params.selectMode !== undefined) {
            this.selectMode = params.selectMode;
        }
        if (params.selectedKeys !== undefined) {
            this.selectedKeys = params.selectedKeys;
        }
        if (params.editVisible !== undefined) {
            this.editVisible = params.editVisible;
        }
        if (params.editTitle !== undefined) {
            this.editTitle = params.editTitle;
        }
        if (params.editPrivacy !== undefined) {
            this.editPrivacy = params.editPrivacy;
        }
        if (params.editBusy !== undefined) {
            this.editBusy = params.editBusy;
        }
        if (params.loggedIn !== undefined) {
            this.loggedIn = params.loggedIn;
        }
        if (params.menuKey !== undefined) {
            this.menuKey = params.menuKey;
        }
        if (params.menuTop !== undefined) {
            this.menuTop = params.menuTop;
        }
        if (params.pageH !== undefined) {
            this.pageH = params.pageH;
        }
        if (params.pickVisible !== undefined) {
            this.pickVisible = params.pickVisible;
        }
        if (params.pickMode !== undefined) {
            this.pickMode = params.pickMode;
        }
        if (params.pickAids !== undefined) {
            this.pickAids = params.pickAids;
        }
        if (params.pickFolders !== undefined) {
            this.pickFolders = params.pickFolders;
        }
        if (params.pickBusy !== undefined) {
            this.pickBusy = params.pickBusy;
        }
        if (params.page !== undefined) {
            this.page = params.page;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: FavFolderPage_Params) {
        this.__folderId.reset(params.folderId);
        this.__folderTitle.reset(params.folderTitle);
        this.__folderCount.reset(params.folderCount);
        this.__statusBarH.reset(params.statusBarH);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__folderId.purgeDependencyOnElmtId(rmElmtId);
        this.__folderTitle.purgeDependencyOnElmtId(rmElmtId);
        this.__folderCount.purgeDependencyOnElmtId(rmElmtId);
        this.__statusBarH.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__items.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__loadingMore.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__noteText.purgeDependencyOnElmtId(rmElmtId);
        this.__hasMore.purgeDependencyOnElmtId(rmElmtId);
        this.__sortMode.purgeDependencyOnElmtId(rmElmtId);
        this.__title.purgeDependencyOnElmtId(rmElmtId);
        this.__total.purgeDependencyOnElmtId(rmElmtId);
        this.__selectMode.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedKeys.purgeDependencyOnElmtId(rmElmtId);
        this.__editVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__editTitle.purgeDependencyOnElmtId(rmElmtId);
        this.__editPrivacy.purgeDependencyOnElmtId(rmElmtId);
        this.__editBusy.purgeDependencyOnElmtId(rmElmtId);
        this.__loggedIn.purgeDependencyOnElmtId(rmElmtId);
        this.__loginTick.purgeDependencyOnElmtId(rmElmtId);
        this.__pageH.purgeDependencyOnElmtId(rmElmtId);
        this.__pickVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__pickMode.purgeDependencyOnElmtId(rmElmtId);
        this.__pickAids.purgeDependencyOnElmtId(rmElmtId);
        this.__pickFolders.purgeDependencyOnElmtId(rmElmtId);
        this.__pickBusy.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__folderId.aboutToBeDeleted();
        this.__folderTitle.aboutToBeDeleted();
        this.__folderCount.aboutToBeDeleted();
        this.__statusBarH.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        this.__items.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__refreshing.aboutToBeDeleted();
        this.__loadingMore.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__noteText.aboutToBeDeleted();
        this.__hasMore.aboutToBeDeleted();
        this.__sortMode.aboutToBeDeleted();
        this.__title.aboutToBeDeleted();
        this.__total.aboutToBeDeleted();
        this.__selectMode.aboutToBeDeleted();
        this.__selectedKeys.aboutToBeDeleted();
        this.__editVisible.aboutToBeDeleted();
        this.__editTitle.aboutToBeDeleted();
        this.__editPrivacy.aboutToBeDeleted();
        this.__editBusy.aboutToBeDeleted();
        this.__loggedIn.aboutToBeDeleted();
        this.__loginTick.aboutToBeDeleted();
        this.__pageH.aboutToBeDeleted();
        this.__pickVisible.aboutToBeDeleted();
        this.__pickMode.aboutToBeDeleted();
        this.__pickAids.aboutToBeDeleted();
        this.__pickFolders.aboutToBeDeleted();
        this.__pickBusy.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    /** 入参：夹 id / 标题 / 夹内数量（数量只用来在加载完成前先显示，避免标题闪 0） */
    private __folderId: SynchedPropertySimpleOneWayPU<number>;
    get folderId() {
        return this.__folderId.get();
    }
    set folderId(newValue: number) {
        this.__folderId.set(newValue);
    }
    private __folderTitle: SynchedPropertySimpleOneWayPU<string>;
    get folderTitle() {
        return this.__folderTitle.get();
    }
    set folderTitle(newValue: string) {
        this.__folderTitle.set(newValue);
    }
    private __folderCount: SynchedPropertySimpleOneWayPU<number>;
    get folderCount() {
        return this.__folderCount.get();
    }
    set folderCount(newValue: number) {
        this.__folderCount.set(newValue);
    }
    /** 状态栏高度（vp）：ignoreLayoutSafeArea 后列表顶部要让出「状态栏 + 标题栏」这条高度 */
    private __statusBarH: SynchedPropertySimpleOneWayPU<number>;
    get statusBarH() {
        return this.__statusBarH.get();
    }
    set statusBarH(newValue: number) {
        this.__statusBarH.set(newValue);
    }
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private __items: ObservedPropertyObjectPU<Array<LibraryItem>>;
    get items() {
        return this.__items.get();
    }
    set items(newValue: Array<LibraryItem>) {
        this.__items.set(newValue);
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
    private __loadingMore: ObservedPropertySimplePU<boolean>;
    get loadingMore() {
        return this.__loadingMore.get();
    }
    set loadingMore(newValue: boolean) {
        this.__loadingMore.set(newValue);
    }
    private __errorText: ObservedPropertySimplePU<string>;
    get errorText() {
        return this.__errorText.get();
    }
    set errorText(newValue: string) {
        this.__errorText.set(newValue);
    }
    private __noteText: ObservedPropertySimplePU<string>;
    get noteText() {
        return this.__noteText.get();
    }
    set noteText(newValue: string) {
        this.__noteText.set(newValue);
    }
    private __hasMore: ObservedPropertySimplePU<boolean>;
    get hasMore() {
        return this.__hasMore.get();
    }
    set hasMore(newValue: boolean) {
        this.__hasMore.set(newValue);
    }
    /** 当前排序：见 SORT_* */
    private __sortMode: ObservedPropertySimplePU<string>;
    get sortMode() {
        return this.__sortMode.get();
    }
    set sortMode(newValue: string) {
        this.__sortMode.set(newValue);
    }
    /** 夹标题（编辑后即时更新，不必回一级页刷新） */
    private __title: ObservedPropertySimplePU<string>;
    get title() {
        return this.__title.get();
    }
    set title(newValue: string) {
        this.__title.set(newValue);
    }
    /** 夹内数量（列表加载完成后按条数刷新） */
    private __total: ObservedPropertySimplePU<number>;
    get total() {
        return this.__total.get();
    }
    set total(newValue: number) {
        this.__total.set(newValue);
    }
    /** 多选态：标题栏标题变成「已选 N 项」，底部出现操作条 */
    private __selectMode: ObservedPropertySimplePU<boolean>;
    get selectMode() {
        return this.__selectMode.get();
    }
    set selectMode(newValue: boolean) {
        this.__selectMode.set(newValue);
    }
    private __selectedKeys: ObservedPropertyObjectPU<Array<string>>;
    get selectedKeys() {
        return this.__selectedKeys.get();
    }
    set selectedKeys(newValue: Array<string>) {
        this.__selectedKeys.set(newValue);
    }
    /** 编辑收藏夹（改名 / 公开性）弹层 */
    private __editVisible: ObservedPropertySimplePU<boolean>;
    get editVisible() {
        return this.__editVisible.get();
    }
    set editVisible(newValue: boolean) {
        this.__editVisible.set(newValue);
    }
    private __editTitle: ObservedPropertySimplePU<string>;
    get editTitle() {
        return this.__editTitle.get();
    }
    set editTitle(newValue: string) {
        this.__editTitle.set(newValue);
    }
    private __editPrivacy: ObservedPropertySimplePU<number>;
    get editPrivacy() {
        return this.__editPrivacy.get();
    }
    set editPrivacy(newValue: number) {
        this.__editPrivacy.set(newValue);
    }
    private __editBusy: ObservedPropertySimplePU<boolean>;
    get editBusy() {
        return this.__editBusy.get();
    }
    set editBusy(newValue: boolean) {
        this.__editBusy.set(newValue);
    }
    private __loggedIn: ObservedPropertySimplePU<boolean>;
    get loggedIn() {
        return this.__loggedIn.get();
    }
    set loggedIn(newValue: boolean) {
        this.__loggedIn.set(newValue);
    }
    private __loginTick: ObservedPropertyAbstractPU<number>;
    get loginTick() {
        return this.__loginTick.get();
    }
    set loginTick(newValue: number) {
        this.__loginTick.set(newValue);
    }
    /** 长按浮起菜单：当前挂着的行 key（空 = 没有菜单） */
    private menuKey: string;
    private menuTop: number;
    /** 页面可视高度（vp）：算菜单锚点时夹在屏幕内用 */
    private __pageH: ObservedPropertySimplePU<number>;
    get pageH() {
        return this.__pageH.get();
    }
    set pageH(newValue: number) {
        this.__pageH.set(newValue);
    }
    /** 复制 / 移动收藏夹的目标选择弹层 */
    private __pickVisible: ObservedPropertySimplePU<boolean>;
    get pickVisible() {
        return this.__pickVisible.get();
    }
    set pickVisible(newValue: boolean) {
        this.__pickVisible.set(newValue);
    }
    /** 'copy' | 'move' */
    private __pickMode: ObservedPropertySimplePU<string>;
    get pickMode() {
        return this.__pickMode.get();
    }
    set pickMode(newValue: string) {
        this.__pickMode.set(newValue);
    }
    private __pickAids: ObservedPropertyObjectPU<Array<number>>;
    get pickAids() {
        return this.__pickAids.get();
    }
    set pickAids(newValue: Array<number>) {
        this.__pickAids.set(newValue);
    }
    private __pickFolders: ObservedPropertyObjectPU<Array<FavFolder>>;
    get pickFolders() {
        return this.__pickFolders.get();
    }
    set pickFolders(newValue: Array<FavFolder>) {
        this.__pickFolders.set(newValue);
    }
    private __pickBusy: ObservedPropertySimplePU<boolean>;
    get pickBusy() {
        return this.__pickBusy.get();
    }
    set pickBusy(newValue: boolean) {
        this.__pickBusy.set(newValue);
    }
    private page: number;
    private scroller: Scroller;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        this.title = this.folderTitle;
        this.total = this.folderCount;
        this.loggedIn = AuthService.isLogin();
        this.loadFirst();
    }
    private onLoginTick(): void {
        this.loggedIn = AuthService.isLogin();
        this.loadFirst();
    }
    private context(): common.UIAbilityContext {
        return this.getUIContext().getHostContext() as common.UIAbilityContext;
    }
    private toast(text: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: text, duration: 1800 });
        }
        catch (err) {
            // 无 UI 上下文时忽略
        }
    }
    /** 标题栏文案：多选态优先显示已选数量 */
    private titleText(): string {
        if (this.selectMode) {
            return this.selectedKeys.length > 0 ? `已选 ${this.selectedKeys.length} 项` : '选择视频';
        }
        const name: string = this.title.length > 0 ? this.title : '收藏夹';
        return this.total > 0 ? `${name}（${this.total}）` : name;
    }
    /** 服务端排序参数：最早收藏走 mtime + 本地升序，其余直接交给接口 */
    private serverOrder(): string {
        return this.sortMode === SORT_VIEW ? 'view' : 'mtime';
    }
    // ---------------- 数据 ----------------
    private async loadFirst(): Promise<void> {
        if (this.folderId <= 0) {
            this.errorText = '收藏夹信息不完整';
            return;
        }
        if (!AuthService.isLogin()) {
            this.loggedIn = false;
            this.items = [];
            return;
        }
        this.loggedIn = true;
        this.loading = true;
        this.errorText = '';
        this.noteText = '';
        try {
            if (this.sortMode === SORT_OLDEST) {
                await this.loadOldest();
            }
            else {
                const page = await LibraryService.favMedias(this.folderId, 1, '', this.serverOrder());
                this.items = page.items;
                this.page = 1;
                this.hasMore = page.hasMore;
            }
        }
        catch (err) {
            this.items = [];
            this.hasMore = false;
            this.errorText = err instanceof Error ? err.message : '收藏内容加载失败';
        }
        finally {
            this.loading = false;
            this.refreshing = false;
        }
    }
    /**
     * 最早收藏：接口只能按 mtime 倒序给，所以把夹内所有页都拉下来再本地按时间升序排。
     *
     * 收藏夹通常不大（几十到几百条），这里硬封顶 20 页（400 条）：真到封顶时给一行说明，
     * 不假装「整夹已按时间排好」。
     */
    private async loadOldest(): Promise<void> {
        const all: Array<LibraryItem> = [];
        let pn: number = 1;
        let more: boolean = true;
        let capped: boolean = false;
        while (more) {
            if (pn > 20) {
                capped = true;
                break;
            }
            const page = await LibraryService.favMedias(this.folderId, pn, '', 'mtime');
            for (let i = 0; i < page.items.length; i++) {
                all.push(page.items[i]);
            }
            more = page.hasMore;
            pn = pn + 1;
        }
        all.sort((a: LibraryItem, b: LibraryItem) => a.timeTs - b.timeTs);
        this.items = all;
        this.page = 1;
        this.hasMore = false;
        this.noteText = capped
            ? `只排到前 ${all.length} 条（收藏夹条目过多）`
            : `按收藏时间从早到晚排列，共 ${all.length} 条`;
    }
    private async loadMore(): Promise<void> {
        if (this.selectMode || this.sortMode === SORT_OLDEST) {
            return;
        }
        if (!this.hasMore || this.loadingMore || this.loading) {
            return;
        }
        this.loadingMore = true;
        try {
            const page = await LibraryService.favMedias(this.folderId, this.page + 1, '', this.serverOrder());
            this.page = this.page + 1;
            const merged: Array<LibraryItem> = this.items.slice();
            const seen: Set<string> = new Set();
            for (let i = 0; i < merged.length; i++) {
                seen.add(FavFolderPage.keyOf(merged[i]));
            }
            for (let i = 0; i < page.items.length; i++) {
                const key: string = FavFolderPage.keyOf(page.items[i]);
                if (!seen.has(key)) {
                    seen.add(key);
                    merged.push(page.items[i]);
                }
            }
            this.items = merged;
            this.hasMore = page.hasMore;
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '加载更多失败');
        }
        finally {
            this.loadingMore = false;
        }
    }
    // ---------------- 搜索 ----------------
    private openSearch(): void {
        if (!this.loggedIn) {
            this.toast('登录后才能搜索收藏夹');
            return;
        }
        if (this.pathStack === undefined) {
            return;
        }
        pushParamPage(this.pathStack, 'favSearch', new FavFolderOpenParam(this.folderId, this.title, this.total));
    }
    // ---------------- 更多菜单 ----------------
    private async pickSort(mode: string): Promise<void> {
        if (this.sortMode === mode) {
            return;
        }
        this.sortMode = mode;
        this.selectMode = false;
        this.selectedKeys = [];
        this.scroller.scrollEdge(Edge.Top);
        await this.loadFirst();
    }
    private enterSelect(): void {
        if (this.items.length === 0) {
            this.toast('这个收藏夹还没有可选的视频');
            return;
        }
        this.selectMode = true;
        this.selectedKeys = [];
    }
    private exitSelect(): void {
        this.selectMode = false;
        this.selectedKeys = [];
    }
    private toggleSelect(item: LibraryItem): void {
        const key: string = FavFolderPage.keyOf(item);
        const index: number = this.selectedKeys.indexOf(key);
        if (index >= 0) {
            const next: Array<string> = this.selectedKeys.slice();
            next.splice(index, 1);
            this.selectedKeys = next;
            return;
        }
        const next: Array<string> = this.selectedKeys.slice();
        next.push(key);
        this.selectedKeys = next;
    }
    private allSelected(): boolean {
        return this.items.length > 0 && this.selectedKeys.length >= this.items.length;
    }
    private toggleSelectAll(): void {
        if (this.allSelected()) {
            this.selectedKeys = [];
            return;
        }
        const keys: Array<string> = [];
        for (let i = 0; i < this.items.length; i++) {
            keys.push(FavFolderPage.keyOf(this.items[i]));
        }
        this.selectedKeys = keys;
    }
    /** 批量移出收藏夹（网页端多选删除同一个接口） */
    private confirmBatchRemove(): void {
        if (this.selectedKeys.length === 0) {
            return;
        }
        const aids: Array<number> = [];
        for (let i = 0; i < this.items.length; i++) {
            const item: LibraryItem = this.items[i];
            if (this.selectedKeys.indexOf(FavFolderPage.keyOf(item)) >= 0 && item.card.aid > 0) {
                aids.push(item.card.aid);
            }
        }
        if (aids.length === 0) {
            return;
        }
        this.getUIContext().showAlertDialog({
            title: '移出收藏夹',
            message: `把选中的 ${aids.length} 个视频从这个收藏夹移出？`,
            autoCancel: true,
            primaryButton: {
                value: '取消',
                action: () => {
                }
            },
            secondaryButton: {
                value: '移出',
                fontColor: { "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                action: () => {
                    this.batchRemove(aids);
                }
            }
        });
    }
    private async batchRemove(aids: Array<number>): Promise<void> {
        try {
            await LibraryService.batchRemove(this.folderId, aids);
            const kept: Array<LibraryItem> = [];
            const drop: Set<number> = new Set();
            for (let i = 0; i < aids.length; i++) {
                drop.add(aids[i]);
            }
            for (let i = 0; i < this.items.length; i++) {
                if (!drop.has(this.items[i].card.aid)) {
                    kept.push(this.items[i]);
                }
            }
            this.items = kept;
            this.total = kept.length > 0 ? kept.length : this.total;
            this.selectMode = false;
            this.selectedKeys = [];
            this.toast(`已移出 ${aids.length} 个视频`);
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '移出失败');
        }
    }
    /** 一键清空失效视频（pilinara 同款，服务端摘掉已删除 / 私密的稿件） */
    private confirmCleanInvalid(): void {
        this.getUIContext().showAlertDialog({
            title: '清空无效内容',
            message: '把这个收藏夹里已失效（被删除 / 转为私密）的视频一次性摘掉？',
            autoCancel: true,
            primaryButton: {
                value: '取消',
                action: () => {
                }
            },
            secondaryButton: {
                value: '清空',
                fontColor: { "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                action: () => {
                    this.cleanInvalid();
                }
            }
        });
    }
    private async cleanInvalid(): Promise<void> {
        try {
            await LibraryService.cleanInvalid(this.folderId);
            this.toast('已清空失效内容');
            await this.loadFirst();
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '清空失败');
        }
    }
    private openEdit(): void {
        this.editTitle = this.title;
        this.editPrivacy = 0;
        this.editVisible = true;
    }
    private async saveEdit(): Promise<void> {
        const name: string = this.editTitle.trim();
        if (name.length === 0) {
            this.toast('收藏夹名称不能为空');
            return;
        }
        if (this.editBusy) {
            return;
        }
        this.editBusy = true;
        try {
            await LibraryService.editFolder(this.folderId, name, this.editPrivacy);
            this.title = name;
            this.editVisible = false;
            this.toast('已保存');
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '保存失败');
        }
        finally {
            this.editBusy = false;
        }
    }
    // ---------------- 行操作 ----------------
    private static keyOf(item: LibraryItem): string {
        return item.card.bvid.length > 0 ? item.card.bvid : `${item.card.aid}`;
    }
    private isSelected(item: LibraryItem): boolean {
        return this.selectedKeys.indexOf(FavFolderPage.keyOf(item)) >= 0;
    }
    private openVideo(item: LibraryItem): void {
        if (this.selectMode) {
            this.toggleSelect(item);
            return;
        }
        if (this.pathStack === undefined) {
            this.toast('播放页暂不可用');
            return;
        }
        pushParamPage(this.pathStack, 'video', new VideoOpenParam(item.card.bvid, item.card.aid, item.card.cid));
    }
    private async shareItem(item: LibraryItem): Promise<void> {
        try {
            const title: string = item.card.title.length > 0 ? item.card.title : '沐哩视频';
            const bvid: string = item.card.bvid;
            const content: string = bvid.length > 0
                ? `${title} https://www.bilibili.com/video/${bvid}` : title;
            const record: systemShare.SharedRecord = {
                utd: uniformTypeDescriptor.UniformDataType.PLAIN_TEXT,
                title: title,
                content: content
            };
            const data: systemShare.SharedData = new systemShare.SharedData(record);
            const controller: systemShare.ShareController = new systemShare.ShareController(data);
            await controller.show(this.context(), {
                previewMode: systemShare.SharePreviewMode.DEFAULT,
                selectionMode: systemShare.SelectionMode.SINGLE
            });
        }
        catch (err) {
            console.warn(`MuLiFavFolder share failed: ${String(err)}`);
            this.toast('分享未完成');
        }
    }
    private metaLine(item: LibraryItem): string {
        const author: string = item.card.author.length > 0 ? item.card.author : '未知 UP';
        const when: string = pubDateText(item.timeTs);
        return when.length > 0 ? `${author} · 收藏于 ${when}` : author;
    }
    // ---------------- 长按浮起菜单（V2.2.2） ----------------
    /** 行节点的稳定 id（量锚点位置用） */
    private rowNodeId(item: LibraryItem): string {
        return `muli_fav_row_${FavFolderPage.keyOf(item)}`;
    }
    private windowHeight(): number {
        return this.pageH > 0 ? this.pageH : 800;
    }
    /** 浮起卡顶端：贴着被长按的那一行，并夹在屏幕内 */
    private clampMenuTop(anchorY: number): number {
        const cardTop: number = anchorY > 0 ? anchorY - 8 : 120;
        const bottomLimit: number = this.windowHeight() - MENU_EST_HEIGHT - 12;
        const minTop: number = 12;
        if (bottomLimit <= minTop) {
            return minTop;
        }
        return Math.max(minTop, Math.min(cardTop, bottomLimit));
    }
    private measureRowTop(item: LibraryItem): number {
        try {
            const rect = componentUtils.getRectangleById(this.rowNodeId(item));
            const y: number = this.getUIContext().px2vp(rect.windowOffset.y);
            if (y >= 0) {
                return y;
            }
        }
        catch (err) {
            console.warn(`MuLiFavFolder measure row failed: ${String(err)}`);
        }
        return -1;
    }
    /** 当前挂着菜单的那一行（被长按的视频） */
    private menuItem(): LibraryItem | null {
        if (this.menuKey.length === 0) {
            return null;
        }
        for (let i = 0; i < this.items.length; i++) {
            if (FavFolderPage.keyOf(this.items[i]) === this.menuKey) {
                return this.items[i];
            }
        }
        return null;
    }
    /** 当前选中的视频（按 selectedKeys 顺序取实际行） */
    private selectedItems(): Array<LibraryItem> {
        const picked: Array<LibraryItem> = [];
        for (let i = 0; i < this.items.length; i++) {
            if (this.selectedKeys.indexOf(FavFolderPage.keyOf(this.items[i])) >= 0) {
                picked.push(this.items[i]);
            }
        }
        return picked;
    }
    private closeMenuSilently(): void {
        if (this.menuKey.length === 0) {
            return;
        }
        this.menuKey = '';
        CardMenuBus.hide();
    }
    /** 长按一行：普通态弹单视频菜单；多选态长按已选中的视频弹批量菜单 */
    private openMenu(item: LibraryItem): void {
        if (this.selectMode) {
            if (!this.isSelected(item)) {
                return;
            }
            const picked: Array<LibraryItem> = this.selectedItems();
            if (picked.length === 0) {
                return;
            }
            this.menuKey = FavFolderPage.keyOf(item);
            this.menuTop = this.clampMenuTop(this.measureRowTop(item));
            CardMenuBus.show(new CardMenuSpec(picked[0].card.title, picked.length > 1 ? `已选 ${picked.length} 个视频` : this.menuSubtitle(picked[0]), picked[0].card.cover, this.menuTop, this.batchActions(picked), this.batchRows(picked)), () => {
                this.menuKey = '';
            });
            return;
        }
        this.menuKey = FavFolderPage.keyOf(item);
        this.menuTop = this.clampMenuTop(this.measureRowTop(item));
        CardMenuBus.show(new CardMenuSpec(item.card.title.length > 0 ? item.card.title : '已失效的视频', this.menuSubtitle(item), item.card.cover, this.menuTop, this.singleActions(item), this.singleRows(item)), () => {
            this.menuKey = '';
        });
    }
    private menuSubtitle(item: LibraryItem): string {
        const author: string = item.card.author.length > 0 ? item.card.author : '未知 UP';
        const when: string = pubDateText(item.timeTs);
        return when.length > 0 ? `${author} · 收藏于 ${when}` : author;
    }
    /** 单视频：上排 分享 / 多选 */
    private singleActions(item: LibraryItem): Array<MenuActionItem> {
        const actions: Array<MenuActionItem> = [];
        actions.push(new MenuActionItem('分享', { "id": 125831499, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.shareItem(item);
        }));
        actions.push(new MenuActionItem('多选', { "id": 125831133, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.enterSelectWith(item);
        }));
        return actions;
    }
    /** 单视频：下排 复制到 / 移动到（无「减推此视频」） */
    private singleRows(item: LibraryItem): Array<MenuTextRow> {
        const rows: Array<MenuTextRow> = [];
        rows.push(new MenuTextRow('视频复制到', { "id": 125831617, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.openPicker('copy', [item.card.aid]);
        }));
        rows.push(new MenuTextRow('视频移动到', { "id": 125831900, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.openPicker('move', [item.card.aid]);
        }));
        rows.push(new MenuTextRow('下载封面', { "id": 125832430, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.saveCover(item);
        }, false, true));
        rows.push(new MenuTextRow('复制BV号', { "id": 125831976, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.copyText(item.card.bvid, 'BV 号已复制');
        }));
        rows.push(new MenuTextRow('访问UP主', { "id": 125831250, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.openAuthor(item);
        }, false, true));
        rows.push(new MenuTextRow('举报此视频', { "id": 125832650, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.reportVideo(item);
        }));
        rows.push(new MenuTextRow('拉黑此UP主', { "id": 125832252, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.confirmBlock(item);
        }, true, true));
        return rows;
    }
    /** 多选态长按已选视频：上排 分享 / 多选（退出多选） */
    private batchActions(picked: Array<LibraryItem>): Array<MenuActionItem> {
        const actions: Array<MenuActionItem> = [];
        actions.push(new MenuActionItem('分享', { "id": 125831499, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.shareMany(picked);
        }));
        actions.push(new MenuActionItem('多选', { "id": 125831133, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.exitSelect();
        }));
        return actions;
    }
    /** 多选态长按已选视频：下排 视频复制 / 视频移动 / 视频删除 */
    private batchRows(picked: Array<LibraryItem>): Array<MenuTextRow> {
        const aids: Array<number> = [];
        for (let i = 0; i < picked.length; i++) {
            if (picked[i].card.aid > 0) {
                aids.push(picked[i].card.aid);
            }
        }
        const rows: Array<MenuTextRow> = [];
        rows.push(new MenuTextRow('视频复制', { "id": 125831617, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.openPicker('copy', aids);
        }));
        rows.push(new MenuTextRow('视频移动', { "id": 125831900, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.openPicker('move', aids);
        }));
        rows.push(new MenuTextRow('视频删除', { "id": 125831542, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.confirmBatchRemove();
        }, true, true));
        return rows;
    }
    /** 多选：进入多选态并预选被长按的那条 */
    private enterSelectWith(item: LibraryItem): void {
        this.selectMode = true;
        this.selectedKeys = [FavFolderPage.keyOf(item)];
    }
    // ---------------- 行操作：分享 / 复制 / 封面 / UP 主 / 举报 / 拉黑 ----------------
    private copyText(text: string, okTip: string): void {
        if (text.length === 0) {
            this.toast('没有可复制的内容');
            return;
        }
        try {
            const data: pasteboard.PasteData = pasteboard.createData(pasteboard.MIMETYPE_TEXT_PLAIN, text);
            pasteboard.getSystemPasteboard().setData(data).then(() => {
                this.toast(okTip);
            }).catch(() => {
                this.toast('复制失败');
            });
        }
        catch (err) {
            this.toast('复制失败');
        }
    }
    /** 多选分享：把所有选中视频的标题 + 链接拼成一段文本 */
    private async shareMany(picked: Array<LibraryItem>): Promise<void> {
        const lines: Array<string> = [];
        for (let i = 0; i < picked.length; i++) {
            const card = picked[i].card;
            const url: string = card.bvid.length > 0 ? ` https://www.bilibili.com/video/${card.bvid}` : '';
            lines.push(`${card.title.length > 0 ? card.title : '沐哩视频'}${url}`);
        }
        try {
            const record: systemShare.SharedRecord = {
                utd: uniformTypeDescriptor.UniformDataType.PLAIN_TEXT,
                title: `分享 ${picked.length} 个视频`,
                content: lines.join('\n')
            };
            const data: systemShare.SharedData = new systemShare.SharedData(record);
            const controller: systemShare.ShareController = new systemShare.ShareController(data);
            await controller.show(this.context(), {
                previewMode: systemShare.SharePreviewMode.DEFAULT,
                selectionMode: systemShare.SelectionMode.SINGLE
            });
        }
        catch (err) {
            console.warn(`MuLiFavFolder shareMany failed: ${String(err)}`);
            this.toast('分享未完成');
        }
    }
    private openAuthor(item: LibraryItem): void {
        const mid: number = item.card.authorMid;
        if (mid <= 0) {
            this.toast('UP 主信息缺失');
            return;
        }
        if (this.pathStack === undefined) {
            this.toast('用户主页暂不可用');
            return;
        }
        pushParamPage(this.pathStack, 'user', new UserOpenParam(mid));
    }
    private async saveCover(item: LibraryItem): Promise<void> {
        const cover: string = item.card.cover;
        if (cover.length === 0) {
            this.toast('没有可下载的封面');
            return;
        }
        const tempPath: string = `${this.context().cacheDir}/muli_cover_${Date.now()}.jpg`;
        try {
            const request: http.HttpRequest = http.createHttp();
            try {
                const response: http.HttpResponse = await request.request(cover, {
                    method: http.RequestMethod.GET,
                    header: {
                        'User-Agent': BiliHttp.UA,
                        'Referer': 'https://www.bilibili.com/'
                    },
                    connectTimeout: 10000,
                    readTimeout: 20000,
                    expectDataType: http.HttpDataType.ARRAY_BUFFER
                });
                if (response.responseCode !== 200) {
                    throw new Error(`封面下载失败（HTTP ${response.responseCode}）`);
                }
                const bytes: ArrayBuffer = response.result as ArrayBuffer;
                if (bytes === undefined || bytes.byteLength === 0) {
                    throw new Error('封面内容为空');
                }
                const temp: fileIo.File = fileIo.openSync(tempPath, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE | fileIo.OpenMode.TRUNC);
                try {
                    fileIo.writeSync(temp.fd, bytes);
                }
                finally {
                    fileIo.closeSync(temp);
                }
            }
            finally {
                request.destroy();
            }
            const viewPicker: picker.DocumentViewPicker = new picker.DocumentViewPicker(this.context());
            const options: picker.DocumentSaveOptions = new picker.DocumentSaveOptions();
            options.newFileNames = [`muli_cover_${item.card.aid > 0 ? item.card.aid : Date.now()}.jpg`];
            const uris: Array<string> = await viewPicker.save(options);
            if (uris.length === 0) {
                return;
            }
            const source: fileIo.File = fileIo.openSync(tempPath, fileIo.OpenMode.READ_ONLY);
            const target: fileIo.File = fileIo.openSync(uris[0], fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.TRUNC);
            try {
                fileIo.copyFileSync(source.fd, target.fd);
            }
            finally {
                fileIo.closeSync(source);
                fileIo.closeSync(target);
            }
            this.toast('封面已保存');
        }
        catch (err) {
            console.warn(`MuLiFavFolder saveCover failed: ${String(err)}`);
            this.toast(err instanceof Error ? err.message : '封面保存失败');
        }
        finally {
            try {
                if (fileIo.accessSync(tempPath)) {
                    fileIo.unlinkSync(tempPath);
                }
            }
            catch (err) {
                console.warn(`MuLiFavFolder saveCover cleanup skipped: ${String(err)}`);
            }
        }
    }
    private reportVideo(item: LibraryItem): void {
        if (item.card.aid <= 0) {
            this.toast('视频信息还没就绪');
            return;
        }
        const url: string = `https://www.bilibili.com/blackboard/report.html?aid=${item.card.aid}`;
        try {
            this.context().openLink(url, { appLinkingOnly: false }).catch((err: Object) => {
                console.warn(`MuLiFavFolder report failed: ${String(err)}`);
                this.toast('打开举报页失败');
            });
        }
        catch (err) {
            this.toast('打开举报页失败');
        }
    }
    private confirmBlock(item: LibraryItem): void {
        const mid: number = item.card.authorMid;
        if (mid <= 0) {
            this.toast('UP 主信息缺失');
            return;
        }
        const author: string = item.card.author.length > 0 ? item.card.author : `UID ${mid}`;
        this.getUIContext().showAlertDialog({
            title: '拉黑此 UP 主',
            message: `拉黑后，${author} 的视频将不再出现在推荐里。`,
            autoCancel: true,
            primaryButton: {
                value: '取消',
                action: () => {
                }
            },
            secondaryButton: {
                value: '拉黑',
                fontColor: { "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                action: () => {
                    this.doBlockUser(mid);
                }
            }
        });
    }
    private async doBlockUser(mid: number): Promise<void> {
        try {
            await InteractiveService.blockUser(mid);
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '拉黑失败');
            return;
        }
        const rest: Array<LibraryItem> = [];
        for (let i = 0; i < this.items.length; i++) {
            if (this.items[i].card.authorMid !== mid) {
                rest.push(this.items[i]);
            }
        }
        this.items = rest;
        this.toast('已拉黑');
    }
    // ---------------- 复制到 / 移动到（目标收藏夹选择） ----------------
    private async openPicker(mode: string, aids: Array<number>): Promise<void> {
        const valid: Array<number> = [];
        for (let i = 0; i < aids.length; i++) {
            if (aids[i] > 0) {
                valid.push(aids[i]);
            }
        }
        if (valid.length === 0) {
            this.toast('视频信息还没就绪');
            return;
        }
        this.pickMode = mode;
        this.pickAids = valid;
        this.pickFolders = [];
        this.pickVisible = true;
        try {
            const all: Array<FavFolder> = await LibraryService.folders();
            this.pickFolders = all;
        }
        catch (err) {
            this.pickVisible = false;
            this.toast(err instanceof Error ? err.message : '获取收藏夹失败');
        }
    }
    /** 目标夹是否可选：复制可到任意夹；移动只能到本夹以外的夹 */
    private pickTargets(): Array<FavFolder> {
        const list: Array<FavFolder> = [];
        for (let i = 0; i < this.pickFolders.length; i++) {
            const folder: FavFolder = this.pickFolders[i];
            if (this.pickMode === 'move' && folder.id === this.folderId) {
                continue;
            }
            list.push(folder);
        }
        return list;
    }
    private pickTitle(): string {
        const count: number = this.pickAids.length;
        const prefix: string = this.pickMode === 'move' ? '移动' : '复制';
        return count > 1 ? `${prefix} ${count} 个视频到` : `${prefix}视频到`;
    }
    private async doPick(target: FavFolder): Promise<void> {
        if (this.pickBusy) {
            return;
        }
        this.pickBusy = true;
        const mode: string = this.pickMode;
        const aids: Array<number> = this.pickAids.slice();
        try {
            if (mode === 'move') {
                // 移动到：一个请求里同时收进目标夹、从本夹移出（与收藏面板「确定」同一条接口）
                for (let i = 0; i < aids.length; i++) {
                    await LibraryService.favDealMany(aids[i], [target.id], [this.folderId]);
                }
                const drop: Set<number> = new Set();
                for (let i = 0; i < aids.length; i++) {
                    drop.add(aids[i]);
                }
                const kept: Array<LibraryItem> = [];
                for (let i = 0; i < this.items.length; i++) {
                    if (!drop.has(this.items[i].card.aid)) {
                        kept.push(this.items[i]);
                    }
                }
                this.items = kept;
                this.total = kept.length > 0 ? kept.length : this.total;
                this.selectMode = false;
                this.selectedKeys = [];
                this.toast(`已移动到「${target.title}」`);
            }
            else {
                for (let i = 0; i < aids.length; i++) {
                    await LibraryService.favDealMany(aids[i], [target.id], []);
                }
                this.toast(`已复制 ${aids.length} 个视频到「${target.title}」`);
            }
            this.pickVisible = false;
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : (mode === 'move' ? '移动失败' : '复制失败'));
        }
        finally {
            this.pickBusy = false;
        }
    }
    pickSheet(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 10 });
            Column.width('100%');
            Column.padding({ left: PAGE_PADDING * 2, right: PAGE_PADDING * 2, top: 20, bottom: 24 });
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.pickTitle());
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.pickBusy) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.width(16);
                        LoadingProgress.height(16);
                        LoadingProgress.color({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, LoadingProgress);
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
            If.create();
            if (this.pickFolders.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.pickMode === 'move' ? '没有其他收藏夹可移动' : '还没有可选的收藏夹');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ top: 24, bottom: 24 });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        List.create({ space: 8 });
                        List.width('100%');
                        List.constraintSize({ maxHeight: 320 });
                        List.scrollBar(BarState.Off);
                    }, List);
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
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Row.create({ space: 10 });
                                        Row.width('100%');
                                        Row.height(62);
                                        Row.padding({ left: 10, right: 10 });
                                        Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                        Row.borderRadius(14);
                                        Row.alignItems(VerticalAlign.Center);
                                        Row.onClick(() => {
                                            this.doPick(folder);
                                        });
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        If.create();
                                        if (folder.cover.length > 0) {
                                            this.ifElseBranchUpdateFunction(0, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Image.create(folder.cover);
                                                    Image.width(72);
                                                    Image.height(42);
                                                    Image.objectFit(ImageFit.Cover);
                                                    Image.borderRadius(8);
                                                    Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                                }, Image);
                                            });
                                        }
                                        else {
                                            this.ifElseBranchUpdateFunction(1, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Row.create();
                                                    Row.width(72);
                                                    Row.height(42);
                                                    Row.justifyContent(FlexAlign.Center);
                                                    Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                                    Row.borderRadius(8);
                                                }, Row);
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    SymbolGlyph.create({ "id": 125831897, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                                    SymbolGlyph.fontSize(18);
                                                    SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                                                }, SymbolGlyph);
                                                Row.pop();
                                            });
                                        }
                                    }, If);
                                    If.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create({ space: 2 });
                                        Column.layoutWeight(1);
                                        Column.alignItems(HorizontalAlign.Start);
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(folder.title);
                                        Text.fontSize(14);
                                        Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                        Text.maxLines(1);
                                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(`${folder.count} 个视频${folder.contains ? ' · 已收藏' : ''}`);
                                        Text.fontSize(11);
                                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    }, Text);
                                    Text.pop();
                                    Column.pop();
                                    Row.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.pickTargets(), forEachItemGenFunction, (folder: FavFolder) => `${this.pickMode}_${folder.id}`, false, false);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    // ---------------- 视图 ----------------
    itemRow(item: LibraryItem, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.height(ROW_HEIGHT);
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.openVideo(item);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.selectMode) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Stack.create({ alignContent: Alignment.Center });
                        Stack.width(28);
                        Stack.height(28);
                    }, Stack);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Circle.create();
                        Circle.width(22);
                        Circle.height(22);
                        Circle.fill(this.isSelected(item) ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
                        Circle.stroke(this.isSelected(item) ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Circle.strokeWidth(1.5);
                    }, Circle);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.isSelected(item)) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    SymbolGlyph.create({ "id": 125831490, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    SymbolGlyph.fontSize(13);
                                    SymbolGlyph.fontColor([{ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                                }, SymbolGlyph);
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    Stack.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Bottom });
            Stack.width(ROW_COVER_W);
            Stack.height(ROW_COVER_H);
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(item.card.cover);
            Image.width(ROW_COVER_W);
            Image.height(ROW_COVER_H);
            Image.objectFit(ImageFit.Cover);
            Image.borderRadius(7);
            Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.card.duration > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.padding({ right: 4, bottom: 4 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(durationText(item.card.duration));
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 4, right: 4, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(3);
                    }, Text);
                    Text.pop();
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.card.title.length > 0 ? item.card.title : '已失效的视频');
            Text.width('100%');
            Text.fontSize(14);
            Text.lineHeight(19);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.card.vertical) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('竖屏');
                        Text.fontSize(9);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 4, right: 4, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(3);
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
            Text.create(this.metaLine(item));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
        Row.pop();
    }
    rowActions(item: LibraryItem, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.height('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.width(SWIPE_ACTION_W);
            Row.height('100%');
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.onClick(() => {
                this.shareItem(item);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831499, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('分享');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.width(SWIPE_ACTION_W);
            Row.height('100%');
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.onClick(() => {
                if (item.card.aid > 0) {
                    this.batchRemove([item.card.aid]);
                }
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831487, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([{ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('移出');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        Row.pop();
    }
    loginBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 10 });
            Column.width('100%');
            Column.padding({ left: PAGE_PADDING * 3, right: PAGE_PADDING * 3, top: 96, bottom: 60 });
            Column.alignItems(HorizontalAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831250, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(34);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('登录后查看这个收藏夹');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.margin({ top: 4 });
            Row.onClick(() => {
                if (this.pathStack !== undefined) {
                    this.pathStack.pushPathByName('login', '');
                }
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('去登录');
            Text.fontSize(14);
            Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ left: 26, right: 26, top: 8, bottom: 8 });
            Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.borderRadius(18);
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
    }
    listBody(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create({ scroller: this.scroller });
            List.width('100%');
            List.height('100%');
            List.scrollBar(BarState.Off);
            List.edgeEffect(EdgeEffect.Spring);
            List.onReachEnd(() => {
                this.loadMore();
            });
        }, List);
        {
            const itemCreation = (elmtId, isInitialRender) => {
                ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                ListItem.create(deepRenderFunction, true);
                if (!isInitialRender) {
                    // 标题栏是透明浮层（HdsNavDestination），列表要自己让出这条高度；
                    // ignoreLayoutSafeArea(TOP) 后列表从屏幕顶端开始，这里要补上「状态栏 + 标题栏」整条高度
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
                    Row.height(this.statusBarH + TITLE_BAR_HEIGHT + 8);
                }, Row);
                Row.pop();
                // 标题栏是透明浮层（HdsNavDestination），列表要自己让出这条高度；
                // ignoreLayoutSafeArea(TOP) 后列表从屏幕顶端开始，这里要补上「状态栏 + 标题栏」整条高度
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            // 标题栏是透明浮层（HdsNavDestination），列表要自己让出这条高度；
            // ignoreLayoutSafeArea(TOP) 后列表从屏幕顶端开始，这里要补上「状态栏 + 标题栏」整条高度
            ListItem.pop();
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (!this.loggedIn) {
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
                            this.loginBlock.bind(this)();
                            ListItem.pop();
                        };
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        ListItem.pop();
                    }
                });
            }
            else if (this.loading && this.items.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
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
                                        let componentCall = new StateView(this, { kind: 'loading', message: '正在加载收藏内容' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FavFolderPage.ets", line: 1179, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'loading',
                                                message: '正在加载收藏内容'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'loading', message: '正在加载收藏内容'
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
            else if (this.errorText.length > 0 && this.items.length === 0) {
                this.ifElseBranchUpdateFunction(2, () => {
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
                                        let componentCall = new StateView(this, {
                                            kind: 'error',
                                            message: this.errorText,
                                            hint: '下拉或点重试再试一次',
                                            onRetry: () => {
                                                this.loadFirst();
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FavFolderPage.ets", line: 1183, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'error',
                                                message: this.errorText,
                                                hint: '下拉或点重试再试一次',
                                                onRetry: () => {
                                                    this.loadFirst();
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'error',
                                            message: this.errorText,
                                            hint: '下拉或点重试再试一次'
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
            else if (this.items.length === 0) {
                this.ifElseBranchUpdateFunction(3, () => {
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
                                        let componentCall = new StateView(this, {
                                            kind: 'empty',
                                            message: '这个收藏夹还是空的',
                                            hint: '在播放页点「收藏」就能把视频放进来'
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FavFolderPage.ets", line: 1194, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'empty',
                                                message: '这个收藏夹还是空的',
                                                hint: '在播放页点「收藏」就能把视频放进来'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'empty',
                                            message: '这个收藏夹还是空的',
                                            hint: '在播放页点「收藏」就能把视频放进来'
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
                this.ifElseBranchUpdateFunction(4, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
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
                                    ListItem.id(this.rowNodeId(item));
                                    globalThis.Gesture.create(GesturePriority.Low);
                                    LongPressGesture.create({ repeat: false, duration: 450 });
                                    LongPressGesture.onAction(() => {
                                        this.openMenu(item);
                                    });
                                    LongPressGesture.pop();
                                    globalThis.Gesture.pop();
                                    ListItem.swipeAction({
                                        end: {
                                            builder: () => {
                                                this.rowActions(item);
                                            }
                                        },
                                        edgeEffect: SwipeEdgeEffect.Spring
                                    });
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.itemRow.bind(this)(item);
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.items, forEachItemGenFunction, (item: LibraryItem, index: number) => `${index}_${FavFolderPage.keyOf(item)}`, false, true);
                    }, ForEach);
                    ForEach.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.noteText.length > 0) {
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
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create(this.noteText);
                                            Text.width('100%');
                                            Text.fontSize(11);
                                            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                            Text.textAlign(TextAlign.Center);
                                            Text.padding({ left: PAGE_PADDING * 2, right: PAGE_PADDING * 2, top: 16 });
                                        }, Text);
                                        Text.pop();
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
                        If.create();
                        if (this.loadingMore) {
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
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Row.create({ space: 8 });
                                            Row.width('100%');
                                            Row.height(52);
                                            Row.justifyContent(FlexAlign.Center);
                                        }, Row);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            LoadingProgress.create();
                                            LoadingProgress.width(16);
                                            LoadingProgress.height(16);
                                            LoadingProgress.color({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                        }, LoadingProgress);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create('加载中');
                                            Text.fontSize(12);
                                            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                        }, Text);
                                        Text.pop();
                                        Row.pop();
                                        ListItem.pop();
                                    };
                                    this.observeComponentCreation2(itemCreation2, ListItem);
                                    ListItem.pop();
                                }
                            });
                        }
                        else if (!this.hasMore && this.items.length >= 8) {
                            this.ifElseBranchUpdateFunction(1, () => {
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
                                            Text.create('没有更多了');
                                            Text.width('100%');
                                            Text.fontSize(11);
                                            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                            Text.textAlign(TextAlign.Center);
                                            Text.padding({ top: 18 });
                                        }, Text);
                                        Text.pop();
                                        ListItem.pop();
                                    };
                                    this.observeComponentCreation2(itemCreation2, ListItem);
                                    ListItem.pop();
                                }
                            });
                        }
                        else // 多选态时给底部操作条让位
                         {
                            this.ifElseBranchUpdateFunction(2, () => {
                            });
                        }
                    }, If);
                    If.pop();
                });
            }
        }, If);
        If.pop();
        {
            const itemCreation = (elmtId, isInitialRender) => {
                ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                ListItem.create(deepRenderFunction, true);
                if (!isInitialRender) {
                    // 多选态时给底部操作条让位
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
                    Row.height(this.selectMode ? 108 : 48);
                }, Row);
                Row.pop();
                // 多选态时给底部操作条让位
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            // 多选态时给底部操作条让位
            ListItem.pop();
        }
        List.pop();
    }
    /** 多选态底部操作条：全选 / 移出 */
    selectBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING, top: 8, bottom: 8 });
            Row.alignItems(VerticalAlign.Center);
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.transition(TransitionEffect.move(TransitionEdge.BOTTOM).combine(TransitionEffect.OPACITY)
                .animation({ duration: 180, curve: Curve.FastOutSlowIn }));
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.height(40);
            Row.padding({ left: 12, right: 14 });
            Row.borderRadius(20);
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.onClick(() => {
                this.toggleSelectAll();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.width(22);
            Stack.height(22);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Circle.create();
            Circle.width(20);
            Circle.height(20);
            Circle.fill(this.allSelected() ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            Circle.stroke(this.allSelected() ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Circle.strokeWidth(1.5);
        }, Circle);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.allSelected()) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831490, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(12);
                        SymbolGlyph.fontColor([{ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.allSelected() ? '取消全选' : '全选');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('取消');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.height(40);
            Text.padding({ left: 16, right: 16 });
            Text.borderRadius(20);
            Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.textAlign(TextAlign.Center);
            Text.onClick(() => {
                this.exitSelect();
            });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.selectedKeys.length > 0 ? `移出（${this.selectedKeys.length}）` : '移出');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.height(40);
            Text.padding({ left: 16, right: 16 });
            Text.borderRadius(20);
            Text.backgroundColor(this.selectedKeys.length > 0 ? { "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.textAlign(TextAlign.Center);
            Text.onClick(() => {
                this.confirmBatchRemove();
            });
        }, Text);
        Text.pop();
        Row.pop();
    }
    // ---------------- 标题栏（自绘） ----------------
    titleRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.height(TITLE_BAR_HEIGHT);
            Row.padding({ left: 12, right: 12 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 返回键
            Row.create();
            // 返回键
            Row.width(TITLE_ICON_HIT);
            // 返回键
            Row.height(TITLE_ICON_HIT);
            // 返回键
            Row.justifyContent(FlexAlign.Center);
            // 返回键
            Row.borderRadius(TITLE_ICON_HIT / 2);
            // 返回键
            Row.onClick(() => {
                if (this.pathStack !== undefined) {
                    this.pathStack.pop();
                }
            });
            // 返回键
            Row.accessibilityText('返回');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125833534, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(TITLE_ICON_SIZE - 3);
            SymbolGlyph.fontColor([{ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 返回键
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 标题
            Text.create(this.titleText());
            // 标题
            Text.fontSize(18);
            // 标题
            Text.fontWeight(FontWeight.Medium);
            // 标题
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 标题
            Text.maxLines(1);
            // 标题
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            // 标题
            Text.layoutWeight(1);
        }, Text);
        // 标题
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 搜索这个收藏夹
            Row.create();
            // 搜索这个收藏夹
            Row.width(TITLE_ICON_HIT);
            // 搜索这个收藏夹
            Row.height(TITLE_ICON_HIT);
            // 搜索这个收藏夹
            Row.justifyContent(FlexAlign.Center);
            // 搜索这个收藏夹
            Row.borderRadius(TITLE_ICON_HIT / 2);
            // 搜索这个收藏夹
            Row.onClick(() => {
                this.openSearch();
            });
            // 搜索这个收藏夹
            Row.accessibilityText('搜索这个收藏夹');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831500, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(TITLE_ICON_SIZE - 3);
            SymbolGlyph.fontColor([{ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 搜索这个收藏夹
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 更多
            Row.create();
            // 更多
            Row.width(TITLE_ICON_HIT);
            // 更多
            Row.height(TITLE_ICON_HIT);
            // 更多
            Row.justifyContent(FlexAlign.Center);
            // 更多
            Row.borderRadius(TITLE_ICON_HIT / 2);
            // 更多
            Row.bindMenu({ builder: () => {
                    this.moreMenu.call(this);
                } });
            // 更多
            Row.accessibilityText('更多');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777259, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.width(TITLE_ICON_SIZE);
            Image.height(TITLE_ICON_SIZE);
            Image.objectFit(ImageFit.Contain);
            Image.draggable(false);
            Image.fillColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Image);
        // 更多
        Row.pop();
        Row.pop();
    }
    // ---------------- 更多菜单（系统 bindMenu，浮在右上角） ----------------
    sortSubMenu(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Menu.create();
        }, Menu);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '最近收藏' });
            MenuItem.selected(this.sortMode === SORT_RECENT);
            MenuItem.onClick(() => {
                this.pickSort(SORT_RECENT);
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '最早收藏' });
            MenuItem.selected(this.sortMode === SORT_OLDEST);
            MenuItem.onClick(() => {
                this.pickSort(SORT_OLDEST);
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '播放量从高到低' });
            MenuItem.selected(this.sortMode === SORT_VIEW);
            MenuItem.onClick(() => {
                this.pickSort(SORT_VIEW);
            });
        }, MenuItem);
        MenuItem.pop();
        Menu.pop();
    }
    moreMenu(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Menu.create();
        }, Menu);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '多选视频' });
            MenuItem.onClick(() => {
                this.enterSelect();
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '排序视频' });
            MenuItem.subMenuBuilder(() => {
                this.sortSubMenu();
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '清空无效内容' });
            MenuItem.onClick(() => {
                this.confirmCleanInvalid();
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '编辑收藏夹' });
            MenuItem.onClick(() => {
                this.openEdit();
            });
        }, MenuItem);
        MenuItem.pop();
        Menu.pop();
    }
    editSheet(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.width('100%');
            Column.padding({ left: PAGE_PADDING * 2, right: PAGE_PADDING * 2, top: 20, bottom: 24 });
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('编辑收藏夹');
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ text: this.editTitle, placeholder: '收藏夹名称' });
            TextInput.height(44);
            TextInput.fontSize(14);
            TextInput.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            TextInput.borderRadius(12);
            TextInput.maxLength(40);
            TextInput.onChange((value: string) => {
                this.editTitle = value;
            });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.height(44);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('私密收藏夹');
            Text.fontSize(14);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Toggle.create({ type: ToggleType.Switch, isOn: this.editPrivacy === 1 });
            Toggle.selectedColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Toggle.onChange((on: boolean) => {
                this.editPrivacy = on ? 1 : 0;
            });
        }, Toggle);
        Toggle.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('取消');
            Text.fontSize(14);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.layoutWeight(1);
            Text.height(42);
            Text.textAlign(TextAlign.Center);
            Text.borderRadius(21);
            Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.onClick(() => {
                this.editVisible = false;
            });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.layoutWeight(1);
            Row.height(42);
            Row.justifyContent(FlexAlign.Center);
            Row.borderRadius(21);
            Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.onClick(() => {
                this.saveEdit();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.editBusy) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.width(18);
                        LoadingProgress.height(18);
                        LoadingProgress.color({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, LoadingProgress);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('保存');
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                });
            }
        }, If);
        If.pop();
        Row.pop();
        Row.pop();
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create({ alignContent: Alignment.TopStart });
                    Stack.width('100%');
                    Stack.height('100%');
                    Stack.onAreaChange((_oldValue: Area, newValue: Area) => {
                        const h: number = Number(newValue.height);
                        if (h > 0) {
                            this.pageH = h;
                        }
                    });
                }, Stack);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Refresh.create({ refreshing: { value: this.refreshing, changeEvent: newValue => { this.refreshing = newValue; } } });
                    Refresh.width('100%');
                    Refresh.height('100%');
                    Refresh.onRefreshing(() => {
                        this.refreshing = true;
                        this.loadFirst();
                    });
                }, Refresh);
                this.listBody.bind(this)();
                Refresh.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.selectMode) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.width('100%');
                                Column.height('100%');
                                Column.hitTestBehavior(HitTestMode.Transparent);
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Blank.create();
                            }, Blank);
                            Blank.pop();
                            this.selectBar.bind(this)();
                            Column.pop();
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
                Stack.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/FavFolderPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: '' },
                    stackBuilder: () => {
                        this.titleRow();
                    }
                },
                style: {
                    originalStyle: {
                        contentStyle: {
                            titleStyle: { mainTitleColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } },
                            menuStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } },
                            backIconStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } }
                        }
                    },
                    scrollEffectStyle: {
                        contentStyle: {
                            titleStyle: { mainTitleColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } },
                            menuStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } },
                            backIconStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } }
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
            HdsNavDestination.onBackPressed(() => {
                if (this.menuKey.length > 0) {
                    CardMenuBus.dismiss();
                    return true;
                }
                if (this.selectMode) {
                    this.exitSelect();
                    return true;
                }
                return false;
            });
            HdsNavDestination.hideBackButton(true);
            HdsNavDestination.bindSheet({ value: this.editVisible, changeEvent: newValue => { this.editVisible = newValue; } }, { builder: () => {
                    this.editSheet.call(this);
                } }, {
                height: 300,
                dragBar: true,
                showClose: false,
                backgroundColor: { "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }
            });
            HdsNavDestination.bindSheet({ value: this.pickVisible, changeEvent: newValue => { this.pickVisible = newValue; } }, { builder: () => {
                    this.pickSheet.call(this);
                } }, {
                height: 440,
                dragBar: true,
                showClose: false,
                backgroundColor: { "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }
            });
            HdsNavDestination.bindToScrollable([this.scroller]);
            HdsNavDestination.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            HdsNavDestination.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM]);
        }, HdsNavDestination);
        HdsNavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
