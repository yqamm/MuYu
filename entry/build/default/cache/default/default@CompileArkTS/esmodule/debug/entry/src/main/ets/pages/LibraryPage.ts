if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface LibraryPage_Params {
    pathStack?: NavPathStack | undefined;
    /** 'fav' | 'history' | 'toview' */
    kind?: string;
    statusBarH?: number;
    materialLevel?: hdsMaterial.MaterialLevel;
    items?: Array<LibraryItem>;
    folders?: Array<FavFolder>;
    folderId?: number;
    favTab?: string;
    coversLoading?: boolean;
    createVisible?: boolean;
    createTitle?: string;
    createPrivacy?: number;
    createBusy?: boolean;
    loading?: boolean;
    refreshing?: boolean;
    loadingMore?: boolean;
    errorText?: string;
    noteText?: string;
    hasMore?: boolean;
    loggedIn?: boolean;
    searchVisible?: boolean;
    searchDraft?: string;
    searchActive?: boolean;
    searching?: boolean;
    loginTick?: number;
    favPage?: number;
    nextMax?: number;
    nextViewAt?: number;
    hidden?: Array<string>;
    searchBackup?: Array<LibraryItem>;
    searchBackupPage?: number;
    searchBackupMore?: boolean;
    scroller?: Scroller;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { LengthMetrics } from "@ohos:arkui.node";
import type common from "@ohos:app.ability.common";
import systemShare from "@hms:collaboration.systemShare";
import uniformTypeDescriptor from "@ohos:data.uniformTypeDescriptor";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { PAGE_PADDING, TITLE_BAR_HEIGHT } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { durationText, pubDateText, pubTimeText } from "@normalized:N&&&entry/src/main/ets/common/Format&";
import { FavFolder, FavFolderOpenParam, VideoOpenParam } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { LibraryItem } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { LibraryService } from "@normalized:N&&&entry/src/main/ets/services/LibraryService&";
import { HistoryStore } from "@normalized:N&&&entry/src/main/ets/services/HistoryStore&";
import { AuthService } from "@normalized:N&&&entry/src/main/ets/services/AuthService&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { VideoStats } from "@normalized:N&&&entry/src/main/ets/components/VideoStats&";
/** 收藏 / 历史 / 稍后再看 三种列表 */
const KIND_FAV: string = 'fav';
const KIND_HISTORY: string = 'history';
const KIND_TOVIEW: string = 'toview';
/** 列表行封面尺寸（16:9） */
const ROW_COVER_W: number = 132;
const ROW_COVER_H: number = 74;
/** 行高（含上下内边距），左滑动作区要跟它对齐 */
const ROW_HEIGHT: number = 94;
/** 左滑动作区单个按钮的宽度（vp）：两个按钮 = 分享 + 移除 */
const SWIPE_ACTION_W: number = 68;
/** 版块内搜索输入框的组件 id：动态挂载的浮层里 defaultFocus 不生效，只能按 id 申请焦点 */
const SEARCH_INPUT_ID: string = 'muli_library_search_input';
/** 收藏一级页的两个分类：视频收藏夹 / 追番收藏（后者暂未接接口，只做占位） */
const FAV_TAB_VIDEO: string = 'video';
const FAV_TAB_BANGUMI: string = 'bangumi';
/** 收藏夹卡片尺寸（两列） */
const FOLDER_CARD_COVER_H: number = 84;
const FOLDER_CARD_GAP: number = 10;
export class LibraryPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.kind = KIND_FAV;
        this.__statusBarH = new SynchedPropertySimpleOneWayPU(params.statusBarH, this, "statusBarH");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.__items = new ObservedPropertyObjectPU([], this, "items");
        this.__folders = new ObservedPropertyObjectPU([], this, "folders");
        this.__folderId = new ObservedPropertySimplePU(0, this, "folderId");
        this.__favTab = new ObservedPropertySimplePU(FAV_TAB_VIDEO, this, "favTab");
        this.__coversLoading = new ObservedPropertySimplePU(false, this, "coversLoading");
        this.__createVisible = new ObservedPropertySimplePU(false, this, "createVisible");
        this.__createTitle = new ObservedPropertySimplePU('', this, "createTitle");
        this.__createPrivacy = new ObservedPropertySimplePU(0, this, "createPrivacy");
        this.__createBusy = new ObservedPropertySimplePU(false, this, "createBusy");
        this.__loading = new ObservedPropertySimplePU(false, this, "loading");
        this.__refreshing = new ObservedPropertySimplePU(false, this, "refreshing");
        this.__loadingMore = new ObservedPropertySimplePU(false, this, "loadingMore");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__noteText = new ObservedPropertySimplePU('', this, "noteText");
        this.__hasMore = new ObservedPropertySimplePU(false, this, "hasMore");
        this.__loggedIn = new ObservedPropertySimplePU(false, this, "loggedIn");
        this.__searchVisible = new ObservedPropertySimplePU(false, this, "searchVisible");
        this.__searchDraft = new ObservedPropertySimplePU('', this, "searchDraft");
        this.__searchActive = new ObservedPropertySimplePU(false, this, "searchActive");
        this.__searching = new ObservedPropertySimplePU(false, this, "searching");
        this.__loginTick = this.createStorageLink('loginTick', 0, "loginTick");
        this.favPage = 1;
        this.nextMax = 0;
        this.nextViewAt = 0;
        this.hidden = [];
        this.searchBackup = [];
        this.searchBackupPage = 1;
        this.searchBackupMore = false;
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.declareWatch("loginTick", this.onLoginTick);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: LibraryPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.kind !== undefined) {
            this.kind = params.kind;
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
        if (params.folders !== undefined) {
            this.folders = params.folders;
        }
        if (params.folderId !== undefined) {
            this.folderId = params.folderId;
        }
        if (params.favTab !== undefined) {
            this.favTab = params.favTab;
        }
        if (params.coversLoading !== undefined) {
            this.coversLoading = params.coversLoading;
        }
        if (params.createVisible !== undefined) {
            this.createVisible = params.createVisible;
        }
        if (params.createTitle !== undefined) {
            this.createTitle = params.createTitle;
        }
        if (params.createPrivacy !== undefined) {
            this.createPrivacy = params.createPrivacy;
        }
        if (params.createBusy !== undefined) {
            this.createBusy = params.createBusy;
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
        if (params.loggedIn !== undefined) {
            this.loggedIn = params.loggedIn;
        }
        if (params.searchVisible !== undefined) {
            this.searchVisible = params.searchVisible;
        }
        if (params.searchDraft !== undefined) {
            this.searchDraft = params.searchDraft;
        }
        if (params.searchActive !== undefined) {
            this.searchActive = params.searchActive;
        }
        if (params.searching !== undefined) {
            this.searching = params.searching;
        }
        if (params.favPage !== undefined) {
            this.favPage = params.favPage;
        }
        if (params.nextMax !== undefined) {
            this.nextMax = params.nextMax;
        }
        if (params.nextViewAt !== undefined) {
            this.nextViewAt = params.nextViewAt;
        }
        if (params.hidden !== undefined) {
            this.hidden = params.hidden;
        }
        if (params.searchBackup !== undefined) {
            this.searchBackup = params.searchBackup;
        }
        if (params.searchBackupPage !== undefined) {
            this.searchBackupPage = params.searchBackupPage;
        }
        if (params.searchBackupMore !== undefined) {
            this.searchBackupMore = params.searchBackupMore;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: LibraryPage_Params) {
        this.__statusBarH.reset(params.statusBarH);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__statusBarH.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__items.purgeDependencyOnElmtId(rmElmtId);
        this.__folders.purgeDependencyOnElmtId(rmElmtId);
        this.__folderId.purgeDependencyOnElmtId(rmElmtId);
        this.__favTab.purgeDependencyOnElmtId(rmElmtId);
        this.__coversLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__createVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__createTitle.purgeDependencyOnElmtId(rmElmtId);
        this.__createPrivacy.purgeDependencyOnElmtId(rmElmtId);
        this.__createBusy.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__loadingMore.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__noteText.purgeDependencyOnElmtId(rmElmtId);
        this.__hasMore.purgeDependencyOnElmtId(rmElmtId);
        this.__loggedIn.purgeDependencyOnElmtId(rmElmtId);
        this.__searchVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__searchDraft.purgeDependencyOnElmtId(rmElmtId);
        this.__searchActive.purgeDependencyOnElmtId(rmElmtId);
        this.__searching.purgeDependencyOnElmtId(rmElmtId);
        this.__loginTick.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__statusBarH.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        this.__items.aboutToBeDeleted();
        this.__folders.aboutToBeDeleted();
        this.__folderId.aboutToBeDeleted();
        this.__favTab.aboutToBeDeleted();
        this.__coversLoading.aboutToBeDeleted();
        this.__createVisible.aboutToBeDeleted();
        this.__createTitle.aboutToBeDeleted();
        this.__createPrivacy.aboutToBeDeleted();
        this.__createBusy.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__refreshing.aboutToBeDeleted();
        this.__loadingMore.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__noteText.aboutToBeDeleted();
        this.__hasMore.aboutToBeDeleted();
        this.__loggedIn.aboutToBeDeleted();
        this.__searchVisible.aboutToBeDeleted();
        this.__searchDraft.aboutToBeDeleted();
        this.__searchActive.aboutToBeDeleted();
        this.__searching.aboutToBeDeleted();
        this.__loginTick.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    /** 'fav' | 'history' | 'toview' */
    private kind: string;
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
    private __folders: ObservedPropertyObjectPU<Array<FavFolder>>;
    get folders() {
        return this.__folders.get();
    }
    set folders(newValue: Array<FavFolder>) {
        this.__folders.set(newValue);
    }
    private __folderId: ObservedPropertySimplePU<number>;
    get folderId() {
        return this.__folderId.get();
    }
    set folderId(newValue: number) {
        this.__folderId.set(newValue);
    }
    /** 收藏一级页的分类：'video'（收藏夹）/ 'bangumi'（追番，占位） */
    private __favTab: ObservedPropertySimplePU<string>;
    get favTab() {
        return this.__favTab.get();
    }
    set favTab(newValue: string) {
        this.__favTab.set(newValue);
    }
    /** 收藏夹封面补拉中（folderList 不返 cover，只能按夹逐个拿首图） */
    private __coversLoading: ObservedPropertySimplePU<boolean>;
    get coversLoading() {
        return this.__coversLoading.get();
    }
    set coversLoading(newValue: boolean) {
        this.__coversLoading.set(newValue);
    }
    /** 新建收藏夹弹层 */
    private __createVisible: ObservedPropertySimplePU<boolean>;
    get createVisible() {
        return this.__createVisible.get();
    }
    set createVisible(newValue: boolean) {
        this.__createVisible.set(newValue);
    }
    private __createTitle: ObservedPropertySimplePU<string>;
    get createTitle() {
        return this.__createTitle.get();
    }
    set createTitle(newValue: string) {
        this.__createTitle.set(newValue);
    }
    private __createPrivacy: ObservedPropertySimplePU<number>;
    get createPrivacy() {
        return this.__createPrivacy.get();
    }
    set createPrivacy(newValue: number) {
        this.__createPrivacy.set(newValue);
    }
    private __createBusy: ObservedPropertySimplePU<boolean>;
    get createBusy() {
        return this.__createBusy.get();
    }
    set createBusy(newValue: boolean) {
        this.__createBusy.set(newValue);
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
    /** 非阻塞提示：服务端历史拉取失败但本机记录还在时显示在列表底部 */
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
    private __loggedIn: ObservedPropertySimplePU<boolean>;
    get loggedIn() {
        return this.__loggedIn.get();
    }
    set loggedIn(newValue: boolean) {
        this.__loggedIn.set(newValue);
    }
    /** 搜索条是否展开（V2.1.4）：右上角放大镜打开，按关键词搜当前版块 */
    private __searchVisible: ObservedPropertySimplePU<boolean>;
    get searchVisible() {
        return this.__searchVisible.get();
    }
    set searchVisible(newValue: boolean) {
        this.__searchVisible.set(newValue);
    }
    /** 输入框里的关键词（点「搜索」或回车才提交，避免每敲一个字就发请求） */
    private __searchDraft: ObservedPropertySimplePU<string>;
    get searchDraft() {
        return this.__searchDraft.get();
    }
    set searchDraft(newValue: string) {
        this.__searchDraft.set(newValue);
    }
    /** 当前列表是不是搜索结果（决定底部提示与上拉加载是否可用） */
    private __searchActive: ObservedPropertySimplePU<boolean>;
    get searchActive() {
        return this.__searchActive.get();
    }
    set searchActive(newValue: boolean) {
        this.__searchActive.set(newValue);
    }
    private __searching: ObservedPropertySimplePU<boolean>;
    get searching() {
        return this.__searching.get();
    }
    set searching(newValue: boolean) {
        this.__searching.set(newValue);
    }
    private __loginTick: ObservedPropertyAbstractPU<number>;
    get loginTick() {
        return this.__loginTick.get();
    }
    set loginTick(newValue: number) {
        this.__loginTick.set(newValue);
    }
    /** 收藏夹分页页码（从 1 开始） */
    private favPage: number;
    /** 历史的下一页游标 */
    private nextMax: number;
    private nextViewAt: number;
    /** 本机记录被用户移除后本次会话内不再显示（服务端历史里可能还有同一条） */
    private hidden: Array<string>;
    /** 搜索前的列表与分页状态：结束搜索时原样恢复（不必重新请求） */
    private searchBackup: Array<LibraryItem>;
    private searchBackupPage: number;
    private searchBackupMore: boolean;
    private scroller: Scroller;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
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
    private titleText(): string {
        if (this.kind === KIND_HISTORY) {
            return '观看历史';
        }
        if (this.kind === KIND_TOVIEW) {
            return '稍后再看';
        }
        return '我的收藏';
    }
    /** 收藏 / 稍后再看需要登录；历史对本机记录开放 */
    private needLogin(): boolean {
        return this.kind !== KIND_HISTORY && !this.loggedIn;
    }
    // ---------------- 数据 ----------------
    private async loadFirst(): Promise<void> {
        if (this.loading) {
            return;
        }
        // 重新拉列表就退出搜索态：搜到一半下拉刷新，不该还停在那份旧快照上
        this.searchActive = false;
        this.searchBackup = [];
        this.loading = true;
        this.errorText = '';
        this.noteText = '';
        this.hidden = [];
        try {
            if (this.needLogin()) {
                this.items = [];
                this.folders = [];
                return;
            }
            if (this.kind === KIND_FAV) {
                await this.loadFavFirst();
            }
            else if (this.kind === KIND_TOVIEW) {
                this.items = await LibraryService.toView();
                this.hasMore = false;
            }
            else {
                await this.loadHistoryFirst();
            }
        }
        catch (err) {
            this.items = [];
            this.errorText = err instanceof Error ? err.message : '加载失败，请稍后重试';
        }
        finally {
            this.loading = false;
            this.refreshing = false;
        }
    }
    private async loadFavFirst(): Promise<void> {
        this.folders = await LibraryService.folders();
        if (this.folders.length === 0) {
            this.items = [];
            this.folderId = 0;
            this.hasMore = false;
            return;
        }
        // 一级页只列收藏夹卡片，不再默认展开第一个夹里的内容
        this.items = [];
        this.hasMore = false;
        this.fillFolderCovers();
    }
    /**
     * 收藏夹封面补拉。
     *
     * list-all 不返 cover，只能按夹各拉一条最新稿件的封面（LibraryService.folderCover 内部带缓存，
     * 二次进入几乎零请求）。故意串行 + 只处理还缺封面的夹，避免一次打十几个请求出去。
     */
    private async fillFolderCovers(): Promise<void> {
        if (this.coversLoading) {
            return;
        }
        this.coversLoading = true;
        try {
            const next: Array<FavFolder> = this.folders.slice();
            for (let i = 0; i < next.length; i++) {
                const folder: FavFolder = next[i];
                if (folder.cover.length > 0 || folder.count <= 0) {
                    continue;
                }
                try {
                    const cover: string = await LibraryService.folderCover(folder.id, folder.count);
                    if (cover.length > 0) {
                        const updated: FavFolder = new FavFolder();
                        updated.id = folder.id;
                        updated.title = folder.title;
                        updated.count = folder.count;
                        updated.contains = folder.contains;
                        updated.cover = cover;
                        next[i] = updated;
                        // 一张到手就先刷一次，别等全部拉完才出图
                        this.folders = next.slice();
                    }
                }
                catch (err) {
                    // 单夹封面失败不影响列表
                }
            }
        }
        finally {
            this.coversLoading = false;
        }
    }
    private async loadHistoryFirst(): Promise<void> {
        await HistoryStore.ensure(this.context());
        const local: Array<LibraryItem> = this.visibleLocal();
        this.items = local;
        this.nextMax = 0;
        this.nextViewAt = 0;
        this.hasMore = false;
        if (!this.loggedIn) {
            return;
        }
        try {
            const page = await LibraryService.history(0, 0);
            this.items = LibraryPage.merge(local, page.items, this.hidden);
            this.nextMax = page.max;
            this.nextViewAt = page.viewAt;
            this.hasMore = page.hasMore;
        }
        catch (err) {
            const message: string = err instanceof Error ? err.message : '观看历史同步失败';
            // 本机记录已经能看了，这里只做一行说明，不把整页打成错误态
            if (this.items.length > 0) {
                this.noteText = `${message}（当前只显示本机记录）`;
            }
            else {
                this.errorText = message;
            }
        }
    }
    /** 上拉加载下一页：收藏按页码、历史按游标，稍后再看一次给全量所以没有下一页 */
    private async loadMore(): Promise<void> {
        // 一级收藏页只列收藏夹，没有视频分页
        if (this.kind === KIND_FAV) {
            return;
        }
        // 搜索结果是一次性的全量命中，没有下一页
        if (this.searchActive) {
            return;
        }
        if (!this.hasMore || this.loadingMore || this.loading) {
            return;
        }
        this.loadingMore = true;
        try {
            if (this.kind === KIND_HISTORY) {
                const page = await LibraryService.history(this.nextMax, this.nextViewAt);
                this.items = LibraryPage.merge(this.items, page.items, this.hidden);
                this.nextMax = page.max;
                this.nextViewAt = page.viewAt;
                this.hasMore = page.hasMore;
            }
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '加载更多失败');
        }
        finally {
            this.loadingMore = false;
        }
    }
    /** 进收藏夹二级页（V2.1.8：一级页只列夹，内容都在二级页） */
    private openFolder(folder: FavFolder): void {
        if (this.pathStack === undefined) {
            this.toast('收藏夹暂不可用');
            return;
        }
        pushParamPage(this.pathStack, 'favFolder', new FavFolderOpenParam(folder.id, folder.title, folder.count));
    }
    /** 一级页的放大镜：复用全站搜索页（用户要求「复用现有搜索页」） */
    private openGlobalSearch(): void {
        if (this.pathStack === undefined) {
            return;
        }
        this.pathStack.pushPathByName('search', '');
    }
    private openCreateFolder(): void {
        if (!this.loggedIn) {
            this.toast('登录后才能新建收藏夹');
            return;
        }
        this.createTitle = '';
        this.createPrivacy = 0;
        this.createVisible = true;
    }
    private async saveCreateFolder(): Promise<void> {
        const name: string = this.createTitle.trim();
        if (name.length === 0) {
            this.toast('收藏夹名称不能为空');
            return;
        }
        if (this.createBusy) {
            return;
        }
        this.createBusy = true;
        try {
            await LibraryService.createFolder(name, this.createPrivacy);
            this.createVisible = false;
            this.toast('收藏夹已创建');
            await this.loadFirst();
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '新建失败');
        }
        finally {
            this.createBusy = false;
        }
    }
    // ---------------- 版块内搜索（V2.1.4） ----------------
    /** 打开搜索条：从放大镜那一头向左展开，输入框自动聚焦，直接就能打字搜 */
    private openSearch(): void {
        if (this.needLogin()) {
            this.toast('登录后才能搜索这个版块');
            return;
        }
        this.getUIContext().animateTo({ duration: 180, curve: Curve.FastOutSlowIn }, () => {
            this.searchVisible = true;
        });
        // 浮层是这一帧才建的：等挂载后把焦点送进去，键盘才会随之弹出（defaultFocus 动态浮层里不生效）
        setTimeout(() => {
            try {
                this.getUIContext().getFocusController().requestFocus(SEARCH_INPUT_ID);
            }
            catch (err) {
                // 申请不到焦点也能手点输入框
            }
        }, 80);
    }
    /** 收起搜索条：结束搜索并恢复完整列表（点搜索条以外任意位置也走这里） */
    private closeSearch(): void {
        this.getUIContext().animateTo({ duration: 160, curve: Curve.FastOutSlowIn }, () => {
            this.searchVisible = false;
        });
        this.clearSearch();
    }
    /**
     * 执行搜索。
     *
     * 收藏夹走服务端 keyword（网页端收藏夹搜索用的同一个接口 /x/v3/fav/resource/list），只匹配标题；
     * 观看历史与稍后再看的接口没有搜索参数，就在当前已加载的列表里按标题 / UP 名过滤，
     * 不偷偷把「只搜了已加载部分」说成「全量搜不到」—— 提示里写清是在本机列表里找。
     */
    private async runSearch(): Promise<void> {
        const word: string = this.searchDraft.trim();
        if (word.length === 0) {
            this.clearSearch();
            return;
        }
        if (!this.searchActive) {
            this.searchBackup = this.items.slice();
            this.searchBackupPage = this.favPage;
            this.searchBackupMore = this.hasMore;
        }
        this.searching = true;
        try {
            const lower: string = word.toLowerCase();
            const hits: Array<LibraryItem> = [];
            for (let i = 0; i < this.searchBackup.length; i++) {
                const item: LibraryItem = this.searchBackup[i];
                const title: string = item.card.title.toLowerCase();
                const author: string = item.card.author.toLowerCase();
                if (title.indexOf(lower) >= 0 || author.indexOf(lower) >= 0) {
                    hits.push(item);
                }
            }
            this.items = hits;
            this.hasMore = false;
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '搜索失败');
            return;
        }
        finally {
            this.searching = false;
        }
        this.searchActive = true;
        this.scroller.scrollEdge(Edge.Top);
        this.toast(this.items.length > 0
            ? `找到 ${this.items.length} 条`
            : `没有匹配「${word}」的${this.kind === KIND_FAV ? '收藏' : '记录'}`);
    }
    /** 结束搜索：恢复搜索前的列表与分页状态（不重新请求） */
    private clearSearch(): void {
        this.searchDraft = '';
        if (!this.searchActive) {
            return;
        }
        this.items = this.searchBackup;
        this.favPage = this.searchBackupPage;
        this.hasMore = this.searchBackupMore;
        this.searchActive = false;
        this.scroller.scrollEdge(Edge.Top);
    }
    /**
     * 版块内搜索条（V2.1.4）。
     *
     * 点标题栏的放大镜，从右侧那一头向左铺满一条搜索栏，输入框自动聚焦、直接就能搜；
     * 不再挂「取消」按钮 —— 点搜索条以外的任意位置就是取消（见 build 里的整屏透明层）。
     * 搜索期间标题栏的标题 / 放大镜 / 返回键都收起，这一条自己就是标题栏。
     */
    searchBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING, top: 8, bottom: 8 });
            Row.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.alignItems(VerticalAlign.Center);
            Row.transition(TransitionEffect.asymmetric(TransitionEffect.move(TransitionEdge.END).combine(TransitionEffect.OPACITY)
                .animation({ duration: 180, curve: Curve.FastOutSlowIn }), TransitionEffect.OPACITY.animation({ duration: 120, curve: Curve.FastOutSlowIn })));
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.layoutWeight(1);
            Row.height(40);
            Row.padding({ left: 12, right: 12 });
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(20);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831500, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({
                placeholder: this.kind === KIND_FAV ? '搜索收藏的视频标题' : '搜索标题或 UP 主',
                text: this.searchDraft
            });
            TextInput.id(SEARCH_INPUT_ID);
            TextInput.layoutWeight(1);
            TextInput.height(40);
            TextInput.fontSize(14);
            TextInput.padding(0);
            TextInput.backgroundColor(Color.Transparent);
            TextInput.placeholderColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            TextInput.enterKeyType(EnterKeyType.Search);
            TextInput.onChange((value: string) => {
                this.searchDraft = value;
            });
            TextInput.onSubmit(() => {
                this.runSearch();
            });
        }, TextInput);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(56);
            Row.height(40);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(20);
            Row.onClick(() => {
                if (!this.searching) {
                    this.runSearch();
                }
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.searching) {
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
                        Text.create('搜索');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                });
            }
        }, If);
        If.pop();
        Row.pop();
        Row.pop();
    }
    private openVideo(item: LibraryItem): void {
        if (this.pathStack === undefined) {
            this.toast('播放页暂不可用');
            return;
        }
        pushParamPage(this.pathStack, 'video', new VideoOpenParam(item.card.bvid, item.card.aid, item.card.cid));
    }
    /** 是否给这一行挂左滑删除：稍后再看都能删；历史只能删本机记录（服务端那条删不了） */
    private canRemove(item: LibraryItem): boolean {
        if (this.kind === KIND_TOVIEW) {
            return true;
        }
        return this.kind === KIND_HISTORY && item.local;
    }
    /** 分享这一条：系统分享面板，文案与播放页一致（标题 + 播放页链接） */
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
            console.warn(`MuLiLibrary share failed: ${String(err)}`);
            this.toast('分享未完成');
        }
    }
    /** 稍后再看 / 本机历史：移除 */
    private async removeFromView(item: LibraryItem): Promise<void> {
        try {
            if (this.kind === KIND_TOVIEW) {
                await LibraryService.removeFromView(item.card.aid);
            }
            else {
                await HistoryStore.remove(this.context(), item.card.bvid);
            }
            const kept: Array<LibraryItem> = [];
            for (let i = 0; i < this.items.length; i++) {
                if (this.items[i].card.bvid !== item.card.bvid) {
                    kept.push(this.items[i]);
                }
            }
            this.items = kept;
            if (this.kind === KIND_HISTORY) {
                this.hidden.push(item.card.bvid);
            }
            this.toast(this.kind === KIND_TOVIEW ? '已从稍后再看移除' : '已从本机记录移除');
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '移除失败');
        }
    }
    private openLogin(): void {
        if (this.pathStack !== undefined) {
            this.pathStack.pushPathByName('login', '');
        }
    }
    private visibleLocal(): Array<LibraryItem> {
        const all: Array<LibraryItem> = HistoryStore.list();
        if (this.hidden.length === 0) {
            return all;
        }
        const result: Array<LibraryItem> = [];
        for (let i = 0; i < all.length; i++) {
            if (this.hidden.indexOf(all[i].card.bvid) < 0) {
                result.push(all[i]);
            }
        }
        return result;
    }
    private static keyOf(item: LibraryItem): string {
        return item.card.bvid.length > 0 ? item.card.bvid : `${item.card.aid}`;
    }
    /** 合并两份列表：按时间倒序、同 bvid 只留一条（先出现的优先，即本机记录优先） */
    private static merge(base: Array<LibraryItem>, extra: Array<LibraryItem>, hidden: Array<string>): Array<LibraryItem> {
        const result: Array<LibraryItem> = [];
        const seen: Set<string> = new Set();
        for (let i = 0; i < base.length; i++) {
            const key: string = LibraryPage.keyOf(base[i]);
            if (seen.has(key) || hidden.indexOf(key) >= 0) {
                continue;
            }
            seen.add(key);
            result.push(base[i]);
        }
        for (let i = 0; i < extra.length; i++) {
            const key: string = LibraryPage.keyOf(extra[i]);
            if (seen.has(key) || hidden.indexOf(key) >= 0) {
                continue;
            }
            seen.add(key);
            result.push(extra[i]);
        }
        result.sort((a: LibraryItem, b: LibraryItem) => b.timeTs - a.timeTs);
        return result;
    }
    // ---------------- 行 ----------------
    /** 封面上的进度条：只在看过一段且知道总时长时画 */
    private hasProgress(item: LibraryItem): boolean {
        return item.progress > 0 && item.card.duration > 0;
    }
    private progressPercent(item: LibraryItem): number {
        if (item.card.duration <= 0) {
            return 0;
        }
        const pct: number = Math.floor(item.progress / item.card.duration * 100);
        return Math.max(1, Math.min(100, pct));
    }
    /** 行内第二行：UP 主 + 场景相关的时间 / 播放量 */
    private metaLine(item: LibraryItem): string {
        const author: string = item.card.author.length > 0 ? item.card.author : '未知 UP';
        if (this.kind === KIND_HISTORY) {
            const when: string = pubTimeText(item.timeTs);
            return when.length > 0 ? `${author} · ${when}观看` : author;
        }
        if (this.kind === KIND_TOVIEW) {
            // 播放量改由右侧图标行展示（V2.2.2），这里只留 UP 主
            return author;
        }
        const when: string = pubDateText(item.timeTs);
        return when.length > 0 ? `${author} · 收藏于 ${when}` : author;
    }
    /** 行内第三行：进度（历史 / 稍后再看）或时长（收藏） */
    private subLine(item: LibraryItem): string {
        if (this.kind === KIND_FAV) {
            return item.card.duration > 0 ? `时长 ${durationText(item.card.duration)}` : '';
        }
        if (this.hasProgress(item)) {
            return `看到 ${durationText(item.progress)} / ${durationText(item.card.duration)}`;
        }
        if (item.card.duration > 0) {
            return `时长 ${durationText(item.card.duration)}`;
        }
        return '';
    }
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
            if (this.hasProgress(item)) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.layoutWeight(this.progressPercent(item));
                        Row.height(2.5);
                        Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Row);
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.progressPercent(item) < 100) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create();
                                    Row.layoutWeight(100 - this.progressPercent(item));
                                    Row.height(2.5);
                                }, Row);
                                Row.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    Row.pop();
                });
            }
            // 右下角时长：与卡片列表口径一致
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 右下角时长：与卡片列表口径一致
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.kind === KIND_TOVIEW) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new VideoStats(this, {
                                    play: item.card.viewText,
                                    danmu: item.card.danmuText,
                                    coin: item.card.coinText ?? '',
                                    iconSize: 10,
                                    textSize: 11,
                                    tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                                    gap: 6
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 728, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        play: item.card.viewText,
                                        danmu: item.card.danmuText,
                                        coin: item.card.coinText ?? '',
                                        iconSize: 10,
                                        textSize: 11,
                                        tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                                        gap: 6
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    play: item.card.viewText,
                                    danmu: item.card.danmuText,
                                    coin: item.card.coinText ?? '',
                                    iconSize: 10,
                                    textSize: 11,
                                    tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                                    gap: 6
                                });
                            }
                        }, { name: "VideoStats" });
                    }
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
            if (this.subLine(item).length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.subLine(item));
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(1);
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
        Row.pop();
    }
    /**
     * 左滑动作区：分享（所有行）+ 移除（只有能删的行）。
     *
     * 动作区整块 hitTestBehavior(Block)，避免点击穿透到下面的 ListItem（以前点了只收起左滑，删不掉）。
     */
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
            If.create();
            if (this.canRemove(item)) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 4 });
                        Row.width(SWIPE_ACTION_W);
                        Row.height('100%');
                        Row.justifyContent(FlexAlign.Center);
                        Row.backgroundColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Row.onClick(() => {
                            this.removeFromView(item);
                        });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831487, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(16);
                        SymbolGlyph.fontColor([{ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.kind === KIND_TOVIEW ? '移除' : '删除');
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
        Row.pop();
    }
    // ---------------- 分类标签（视频 / 追番） ----------------
    favTabStrip(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.height(52);
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.favTabChip.bind(this)('视频', FAV_TAB_VIDEO);
        this.favTabChip.bind(this)('追番', FAV_TAB_BANGUMI);
        Row.pop();
    }
    favTabChip(label: string, tab: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 5 });
            Column.height(52);
            Column.justifyContent(FlexAlign.Center);
            Column.alignItems(HorizontalAlign.Center);
            Column.padding({ left: 4, right: 4 });
            Column.onClick(() => {
                if (this.favTab !== tab) {
                    this.favTab = tab;
                }
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.fontSize(15);
            Text.fontWeight(this.favTab === tab ? FontWeight.Medium : FontWeight.Normal);
            Text.fontColor(this.favTab === tab ? { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(this.favTab === tab ? 18 : 0);
            Row.height(3);
            Row.borderRadius(2);
            Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Row);
        Row.pop();
        Column.pop();
    }
    // ---------------- 收藏夹卡片（一级页） ----------------
    folderCard(folder: FavFolder, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(12);
            Column.clip(true);
            Column.padding({ bottom: 9 });
            Column.onClick(() => {
                this.openFolder(folder);
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.BottomEnd });
            Stack.width('100%');
            Stack.height(FOLDER_CARD_COVER_H);
            Stack.clip(true);
            Stack.borderRadius({ topLeft: 12, topRight: 12 });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (folder.cover.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(folder.cover);
                        Image.width('100%');
                        Image.height(FOLDER_CARD_COVER_H);
                        Image.objectFit(ImageFit.Cover);
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.height(FOLDER_CARD_COVER_H);
                        Row.justifyContent(FlexAlign.Center);
                        Row.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(folder.title.length > 0 ? folder.title.substring(0, 1) : '收');
                        Text.fontSize(26);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    Row.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 右下角总数：和 b 站收藏夹卡片一致，压在封面右下
            Row.create({ space: 3 });
            // 右下角总数：和 b 站收藏夹卡片一致，压在封面右下
            Row.padding({ left: 5, right: 5, top: 1, bottom: 1 });
            // 右下角总数：和 b 站收藏夹卡片一致，压在封面右下
            Row.margin({ right: 6, bottom: 6 });
            // 右下角总数：和 b 站收藏夹卡片一致，压在封面右下
            Row.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 右下角总数：和 b 站收藏夹卡片一致，压在封面右下
            Row.borderRadius(4);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831826, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(10);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${folder.count}`);
            Text.fontSize(10);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        // 右下角总数：和 b 站收藏夹卡片一致，压在封面右下
        Row.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(folder.title.length > 0 ? folder.title : '未命名收藏夹');
            Text.width('100%');
            Text.fontSize(13);
            Text.lineHeight(18);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.padding({ left: 9, right: 9, top: 8 });
        }, Text);
        Text.pop();
        Column.pop();
    }
    /**
     * 收藏夹两列网格。
     *
     * 注意别给卡片加右边距：48.5% + 48.5% + 两次 10vp 边距会超过 100%，
     * Flex 就会老老实实折成一列（V2.1.8 踩过）。列间距交给 SpaceBetween。
     */
    folderGrid(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Flex.create({ wrap: FlexWrap.Wrap, justifyContent: FlexAlign.SpaceBetween });
            Flex.width('100%');
            Flex.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
        }, Flex);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const folder = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.width('48.5%');
                    Column.margin({ bottom: FOLDER_CARD_GAP });
                }, Column);
                this.folderCard.bind(this)(folder);
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, this.folders, forEachItemGenFunction, (folder: FavFolder) => `foldercard_${folder.id}_${folder.cover.length > 0 ? 1 : 0}`, false, false);
        }, ForEach);
        ForEach.pop();
        Flex.pop();
    }
    createFolderSheet(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.width('100%');
            Column.padding({ left: PAGE_PADDING * 2, right: PAGE_PADDING * 2, top: 20, bottom: 24 });
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('新建收藏夹');
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ text: this.createTitle, placeholder: '给收藏夹起个名字' });
            TextInput.height(44);
            TextInput.fontSize(14);
            TextInput.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            TextInput.borderRadius(12);
            TextInput.maxLength(40);
            TextInput.onChange((value: string) => {
                this.createTitle = value;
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
            Toggle.create({ type: ToggleType.Switch, isOn: this.createPrivacy === 1 });
            Toggle.selectedColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Toggle.onChange((on: boolean) => {
                this.createPrivacy = on ? 1 : 0;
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
                this.createVisible = false;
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
                this.saveCreateFolder();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.createBusy) {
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
                        Text.create('创建');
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
    // ---------------- 未登录 ----------------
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
            Text.create(this.kind === KIND_FAV ? '登录后查看我的收藏' : '登录后查看稍后再看');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('收藏夹与稍后再看都存在账号上，登录即可同步');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.margin({ top: 4 });
            Row.onClick(() => {
                this.openLogin();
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
    // ---------------- 列表 ----------------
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
                    // 标题栏是透明浮层（HdsNavDestination），列表要自己让出这条高度，否则首条内容顶到状态栏；
                    // 搜索栏与标题栏同高同位，展开时不用再额外让地方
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
                // 标题栏是透明浮层（HdsNavDestination），列表要自己让出这条高度，否则首条内容顶到状态栏；
                // 搜索栏与标题栏同高同位，展开时不用再额外让地方
                // ignoreLayoutSafeArea(TOP) 后列表从屏幕顶端开始，这里要补上「状态栏 + 标题栏」整条高度
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            // 标题栏是透明浮层（HdsNavDestination），列表要自己让出这条高度，否则首条内容顶到状态栏；
            // 搜索栏与标题栏同高同位，展开时不用再额外让地方
            // ignoreLayoutSafeArea(TOP) 后列表从屏幕顶端开始，这里要补上「状态栏 + 标题栏」整条高度
            ListItem.pop();
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.kind === KIND_FAV) {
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
                            this.favTabStrip.bind(this)();
                            ListItem.pop();
                        };
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        ListItem.pop();
                    }
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.needLogin()) {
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
                        else if (this.favTab === FAV_TAB_BANGUMI) {
                            this.ifElseBranchUpdateFunction(1, () => {
                                {
                                    const itemCreation = (elmtId, isInitialRender) => {
                                        ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                        ListItem.create(deepRenderFunction, true);
                                        if (!isInitialRender) {
                                            // 追番收藏的接口还没接：明确写「待接入」，不拿视频收藏夹冒充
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
                                                        message: '追番收藏还没接入',
                                                        hint: '这一版先把视频收藏夹做成二级页，追番随后补上'
                                                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 1063, col: 13 });
                                                    ViewPU.create(componentCall);
                                                    let paramsLambda = () => {
                                                        return {
                                                            kind: 'empty',
                                                            message: '追番收藏还没接入',
                                                            hint: '这一版先把视频收藏夹做成二级页，追番随后补上'
                                                        };
                                                    };
                                                    componentCall.paramsGenerator_ = paramsLambda;
                                                }
                                                else {
                                                    this.updateStateVarsOfChildByElmtId(elmtId, {
                                                        kind: 'empty',
                                                        message: '追番收藏还没接入',
                                                        hint: '这一版先把视频收藏夹做成二级页，追番随后补上'
                                                    });
                                                }
                                            }, { name: "StateView" });
                                        }
                                        // 追番收藏的接口还没接：明确写「待接入」，不拿视频收藏夹冒充
                                        ListItem.pop();
                                    };
                                    this.observeComponentCreation2(itemCreation2, ListItem);
                                    // 追番收藏的接口还没接：明确写「待接入」，不拿视频收藏夹冒充
                                    ListItem.pop();
                                }
                            });
                        }
                        else if (this.loading && this.folders.length === 0) {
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
                                                    let componentCall = new StateView(this, { kind: 'loading', message: '正在加载收藏夹' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 1071, col: 13 });
                                                    ViewPU.create(componentCall);
                                                    let paramsLambda = () => {
                                                        return {
                                                            kind: 'loading',
                                                            message: '正在加载收藏夹'
                                                        };
                                                    };
                                                    componentCall.paramsGenerator_ = paramsLambda;
                                                }
                                                else {
                                                    this.updateStateVarsOfChildByElmtId(elmtId, {
                                                        kind: 'loading', message: '正在加载收藏夹'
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
                        else if (this.errorText.length > 0 && this.folders.length === 0) {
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
                                                        kind: 'error',
                                                        message: this.errorText,
                                                        hint: this.loggedIn ? '下拉或点重试再试一次' : '登录后即可查看',
                                                        onRetry: () => {
                                                            this.loadFirst();
                                                        }
                                                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 1075, col: 13 });
                                                    ViewPU.create(componentCall);
                                                    let paramsLambda = () => {
                                                        return {
                                                            kind: 'error',
                                                            message: this.errorText,
                                                            hint: this.loggedIn ? '下拉或点重试再试一次' : '登录后即可查看',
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
                                                        hint: this.loggedIn ? '下拉或点重试再试一次' : '登录后即可查看'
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
                        else if (this.folders.length === 0) {
                            this.ifElseBranchUpdateFunction(4, () => {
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
                                                        message: '还没有收藏夹',
                                                        hint: '点右上角的加号新建一个，或在播放页点「收藏」'
                                                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 1086, col: 13 });
                                                    ViewPU.create(componentCall);
                                                    let paramsLambda = () => {
                                                        return {
                                                            kind: 'empty',
                                                            message: '还没有收藏夹',
                                                            hint: '点右上角的加号新建一个，或在播放页点「收藏」'
                                                        };
                                                    };
                                                    componentCall.paramsGenerator_ = paramsLambda;
                                                }
                                                else {
                                                    this.updateStateVarsOfChildByElmtId(elmtId, {
                                                        kind: 'empty',
                                                        message: '还没有收藏夹',
                                                        hint: '点右上角的加号新建一个，或在播放页点「收藏」'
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
                            this.ifElseBranchUpdateFunction(5, () => {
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
                                        this.folderGrid.bind(this)();
                                        ListItem.pop();
                                    };
                                    this.observeComponentCreation2(itemCreation2, ListItem);
                                    ListItem.pop();
                                }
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
                                                        Text.padding({ left: PAGE_PADDING * 2, right: PAGE_PADDING * 2, top: 12 });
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
                            });
                        }
                    }, If);
                    If.pop();
                });
            }
            else if (this.needLogin()) {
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
                            this.loginBlock.bind(this)();
                            ListItem.pop();
                        };
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        ListItem.pop();
                    }
                });
            }
            else if (this.loading && this.items.length === 0) {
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
                                        let componentCall = new StateView(this, { kind: 'loading', message: `正在加载${this.titleText()}` }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 1116, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'loading',
                                                message: `正在加载${this.titleText()}`
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'loading', message: `正在加载${this.titleText()}`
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
                                            kind: 'error',
                                            message: this.errorText,
                                            hint: this.loggedIn ? '下拉或点重试再试一次' : '登录后即可查看',
                                            onRetry: () => {
                                                this.loadFirst();
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 1120, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'error',
                                                message: this.errorText,
                                                hint: this.loggedIn ? '下拉或点重试再试一次' : '登录后即可查看',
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
                                            hint: this.loggedIn ? '下拉或点重试再试一次' : '登录后即可查看'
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
                this.ifElseBranchUpdateFunction(4, () => {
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
                                            message: this.emptyText(),
                                            hint: this.emptyHint()
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/LibraryPage.ets", line: 1131, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'empty',
                                                message: this.emptyText(),
                                                hint: this.emptyHint()
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'empty',
                                            message: this.emptyText(),
                                            hint: this.emptyHint()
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
                this.ifElseBranchUpdateFunction(5, () => {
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
                                    ListItem.swipeAction({
                                        end: {
                                            builder: () => {
                                                this.rowActions(item);
                                            }
                                        },
                                        // 不给 onAction：整条滑到底就触发动作太容易误触（想看看按钮，结果直接分享/删了）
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
                        this.forEachUpdateFunction(elmtId, this.items, forEachItemGenFunction, (item: LibraryItem, index: number) => `${index}_${LibraryPage.keyOf(item)}`, false, true);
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
                        else {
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
                    Row.height(48);
                }, Row);
                Row.pop();
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            ListItem.pop();
        }
        List.pop();
    }
    private emptyText(): string {
        if (this.searchActive) {
            return '没有匹配的内容';
        }
        if (this.kind === KIND_FAV) {
            return '这个收藏夹还是空的';
        }
        if (this.kind === KIND_TOVIEW) {
            return '还没有稍后再看的视频';
        }
        return '还没有观看记录';
    }
    private emptyHint(): string {
        if (this.searchActive) {
            return '换个关键词试试，或结束搜索回到完整列表';
        }
        if (this.kind === KIND_FAV) {
            return '在播放页点「收藏」就能把视频放进来';
        }
        if (this.kind === KIND_TOVIEW) {
            return '在播放页点「再看」即可加入';
        }
        return '播放过的视频会出现在这里';
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create({ alignContent: Alignment.TopStart });
                    Stack.width('100%');
                    Stack.height('100%');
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
                    // 搜索栏铺在整页之上：点放大镜从右向左展开，点栏外任意位置即取消（不再有「取消」按钮）
                    if (this.searchVisible) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Stack.create({ alignContent: Alignment.TopStart });
                                Stack.width('100%');
                                Stack.height('100%');
                                Stack.transition(TransitionEffect.OPACITY.animation({ duration: 120 }));
                            }, Stack);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // 整屏透明层：接住搜索栏以外的所有点击 —— 点一下就退出搜索并恢复完整列表
                                Column.create();
                                // 整屏透明层：接住搜索栏以外的所有点击 —— 点一下就退出搜索并恢复完整列表
                                Column.width('100%');
                                // 整屏透明层：接住搜索栏以外的所有点击 —— 点一下就退出搜索并恢复完整列表
                                Column.height('100%');
                                // 整屏透明层：接住搜索栏以外的所有点击 —— 点一下就退出搜索并恢复完整列表
                                Column.backgroundColor(Color.Transparent);
                                // 整屏透明层：接住搜索栏以外的所有点击 —— 点一下就退出搜索并恢复完整列表
                                Column.onClick(() => {
                                    this.closeSearch();
                                });
                            }, Column);
                            // 整屏透明层：接住搜索栏以外的所有点击 —— 点一下就退出搜索并恢复完整列表
                            Column.pop();
                            this.searchBar.bind(this)();
                            Stack.pop();
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
                Stack.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/LibraryPage" });
            HdsNavDestination.titleBar({
                content: {
                    // 搜索态：标题与放大镜一起收起，这一条整条交给搜索栏，看起来就是标题栏向左展开成搜索框
                    title: { mainTitle: this.searchVisible ? '' : this.titleText() },
                    menu: {
                        value: this.searchVisible ? [] : (this.kind === KIND_FAV ? [
                            {
                                content: {
                                    icon: { "id": 125831500, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                                    label: '搜索',
                                    action: () => {
                                        this.openGlobalSearch();
                                    }
                                }
                            },
                            {
                                content: {
                                    icon: { "id": 125831482, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                                    label: '新建收藏夹',
                                    action: () => {
                                        this.openCreateFolder();
                                    }
                                }
                            }
                        ] : [
                            {
                                content: {
                                    icon: { "id": 125831500, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                                    label: '搜索本版块',
                                    action: () => {
                                        this.openSearch();
                                    }
                                }
                            }
                        ])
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
            HdsNavDestination.hideBackButton(this.searchVisible);
            HdsNavDestination.bindSheet({ value: this.createVisible, changeEvent: newValue => { this.createVisible = newValue; } }, { builder: () => {
                    this.createFolderSheet.call(this);
                } }, {
                height: 300,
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
