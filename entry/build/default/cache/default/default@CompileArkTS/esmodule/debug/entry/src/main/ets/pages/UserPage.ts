if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface UserPage_Params {
    pathStack?: NavPathStack | undefined;
    scroller?: Scroller;
    topInset?: number;
    breakpoint?: string;
    mid?: number;
    /** 资料加载完成后回传昵称，供路由壳改标题 */
    onLoaded?: (name: string) => void;
    scrolled?: boolean;
    showIpLocation?: boolean;
    space?: UserSpace;
    followedUi?: boolean;
    dynamics?: Array<DynamicCard>;
    archives?: Array<VideoCard>;
    bangumi?: Array<SpaceBangumi>;
    activeTab?: number;
    loading?: boolean;
    errorText?: string;
    archiveLoading?: boolean;
    archiveHasMore?: boolean;
    bangumiLoading?: boolean;
    bangumiHasMore?: boolean;
    bangumiRestricted?: boolean;
    followBusy?: boolean;
    tagSheetVisible?: boolean;
    tags?: Array<FollowTag>;
    tagLoading?: boolean;
    tagError?: string;
    currentTagId?: number;
    sheetMaterialOn?: boolean;
    profileHeight?: number;
    sheetMaterial?: uiMaterial.ImmersiveMaterial | undefined;
    archivePage?: number;
    bangumiPage?: number;
}
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, CARD_RADIUS, MINE_AVATAR_SIZE, MINE_COVER_HEIGHT, PAGE_PADDING, TITLE_BAR_HEIGHT } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { UserSpace, VideoOpenParam } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { DynamicCard, FollowTag, SpaceArchivePage, SpaceBangumi, SpaceBangumiPage, VideoCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { SpaceService } from "@normalized:N&&&entry/src/main/ets/services/SpaceService&";
import { DynamicService } from "@normalized:N&&&entry/src/main/ets/services/DynamicService&";
import { AuthService } from "@normalized:N&&&entry/src/main/ets/services/AuthService&";
import { AppPrefs } from "@normalized:N&&&entry/src/main/ets/services/AppPrefs&";
import { LevelBadge } from "@normalized:N&&&entry/src/main/ets/components/LevelBadge&";
import { DynamicCardView } from "@normalized:N&&&entry/src/main/ets/components/DynamicCardView&";
import { VideoCardView } from "@normalized:N&&&entry/src/main/ets/components/VideoCardView&";
import { shortCount } from "@normalized:N&&&entry/src/main/ets/common/Format&";
import pasteboard from "@ohos:pasteboard";
import systemShare from "@hms:collaboration.systemShare";
import uniformTypeDescriptor from "@ohos:data.uniformTypeDescriptor";
import type common from "@ohos:app.ability.common";
import uiMaterial from "@ohos:arkui.uiMaterial";
/** 资料卡上沿相对背景底边的上移量：让头像压住背景下沿 */
const CARD_LIFT: number = 56;
/** 投稿列表每页条数（与 space/arc/search 的 ps 一致） */
const ARCHIVE_PAGE_SIZE: number = 20;
/** 追番列表每页条数 */
const BANGUMI_PAGE_SIZE: number = 20;
/** 番剧网格列数 */
const BANGUMI_COLUMNS: number = 3;
/** 分组面板内列表最大高度（vp；固定值，不用百分比 —— FIT_CONTENT + 百分比会让内容塌成一行） */
const TAG_SHEET_MAX_HEIGHT: number = 420;
export class UserPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.scroller = new Scroller();
        this.__topInset = new SynchedPropertySimpleOneWayPU(params.topInset, this, "topInset");
        this.__breakpoint = new SynchedPropertySimpleOneWayPU(params.breakpoint, this, "breakpoint");
        this.__mid = new SynchedPropertySimpleOneWayPU(params.mid, this, "mid");
        this.onLoaded = () => {
        };
        this.__scrolled = new SynchedPropertySimpleTwoWayPU(params.scrolled, this, "scrolled");
        this.__showIpLocation = this.createStorageLink(AppPrefs.KEY_SHOW_IP, true, "showIpLocation");
        this.__space = new ObservedPropertyObjectPU(new UserSpace(), this, "space");
        this.__followedUi = new ObservedPropertySimplePU(false, this, "followedUi");
        this.__dynamics = new ObservedPropertyObjectPU([], this, "dynamics");
        this.__archives = new ObservedPropertyObjectPU([], this, "archives");
        this.__bangumi = new ObservedPropertyObjectPU([], this, "bangumi");
        this.__activeTab = new ObservedPropertySimplePU(0, this, "activeTab");
        this.__loading = new ObservedPropertySimplePU(true, this, "loading");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__archiveLoading = new ObservedPropertySimplePU(false, this, "archiveLoading");
        this.__archiveHasMore = new ObservedPropertySimplePU(true, this, "archiveHasMore");
        this.__bangumiLoading = new ObservedPropertySimplePU(false, this, "bangumiLoading");
        this.__bangumiHasMore = new ObservedPropertySimplePU(true, this, "bangumiHasMore");
        this.__bangumiRestricted = new ObservedPropertySimplePU(false, this, "bangumiRestricted");
        this.__followBusy = new ObservedPropertySimplePU(false, this, "followBusy");
        this.__tagSheetVisible = new ObservedPropertySimplePU(false, this, "tagSheetVisible");
        this.__tags = new ObservedPropertyObjectPU([], this, "tags");
        this.__tagLoading = new ObservedPropertySimplePU(false, this, "tagLoading");
        this.__tagError = new ObservedPropertySimplePU('', this, "tagError");
        this.__currentTagId = new ObservedPropertySimplePU(0, this, "currentTagId");
        this.__sheetMaterialOn = new ObservedPropertySimplePU(false, this, "sheetMaterialOn");
        this.__profileHeight = new ObservedPropertySimplePU(MINE_AVATAR_SIZE + 24, this, "profileHeight");
        this.sheetMaterial = undefined;
        this.archivePage = 0;
        this.bangumiPage = 0;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: UserPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
        if (params.topInset === undefined) {
            this.__topInset.set(32);
        }
        if (params.breakpoint === undefined) {
            this.__breakpoint.set('sm');
        }
        if (params.mid === undefined) {
            this.__mid.set(0);
        }
        if (params.onLoaded !== undefined) {
            this.onLoaded = params.onLoaded;
        }
        if (params.space !== undefined) {
            this.space = params.space;
        }
        if (params.followedUi !== undefined) {
            this.followedUi = params.followedUi;
        }
        if (params.dynamics !== undefined) {
            this.dynamics = params.dynamics;
        }
        if (params.archives !== undefined) {
            this.archives = params.archives;
        }
        if (params.bangumi !== undefined) {
            this.bangumi = params.bangumi;
        }
        if (params.activeTab !== undefined) {
            this.activeTab = params.activeTab;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.errorText !== undefined) {
            this.errorText = params.errorText;
        }
        if (params.archiveLoading !== undefined) {
            this.archiveLoading = params.archiveLoading;
        }
        if (params.archiveHasMore !== undefined) {
            this.archiveHasMore = params.archiveHasMore;
        }
        if (params.bangumiLoading !== undefined) {
            this.bangumiLoading = params.bangumiLoading;
        }
        if (params.bangumiHasMore !== undefined) {
            this.bangumiHasMore = params.bangumiHasMore;
        }
        if (params.bangumiRestricted !== undefined) {
            this.bangumiRestricted = params.bangumiRestricted;
        }
        if (params.followBusy !== undefined) {
            this.followBusy = params.followBusy;
        }
        if (params.tagSheetVisible !== undefined) {
            this.tagSheetVisible = params.tagSheetVisible;
        }
        if (params.tags !== undefined) {
            this.tags = params.tags;
        }
        if (params.tagLoading !== undefined) {
            this.tagLoading = params.tagLoading;
        }
        if (params.tagError !== undefined) {
            this.tagError = params.tagError;
        }
        if (params.currentTagId !== undefined) {
            this.currentTagId = params.currentTagId;
        }
        if (params.sheetMaterialOn !== undefined) {
            this.sheetMaterialOn = params.sheetMaterialOn;
        }
        if (params.profileHeight !== undefined) {
            this.profileHeight = params.profileHeight;
        }
        if (params.sheetMaterial !== undefined) {
            this.sheetMaterial = params.sheetMaterial;
        }
        if (params.archivePage !== undefined) {
            this.archivePage = params.archivePage;
        }
        if (params.bangumiPage !== undefined) {
            this.bangumiPage = params.bangumiPage;
        }
    }
    updateStateVars(params: UserPage_Params) {
        this.__topInset.reset(params.topInset);
        this.__breakpoint.reset(params.breakpoint);
        this.__mid.reset(params.mid);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__topInset.purgeDependencyOnElmtId(rmElmtId);
        this.__breakpoint.purgeDependencyOnElmtId(rmElmtId);
        this.__mid.purgeDependencyOnElmtId(rmElmtId);
        this.__scrolled.purgeDependencyOnElmtId(rmElmtId);
        this.__showIpLocation.purgeDependencyOnElmtId(rmElmtId);
        this.__space.purgeDependencyOnElmtId(rmElmtId);
        this.__followedUi.purgeDependencyOnElmtId(rmElmtId);
        this.__dynamics.purgeDependencyOnElmtId(rmElmtId);
        this.__archives.purgeDependencyOnElmtId(rmElmtId);
        this.__bangumi.purgeDependencyOnElmtId(rmElmtId);
        this.__activeTab.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__archiveLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__archiveHasMore.purgeDependencyOnElmtId(rmElmtId);
        this.__bangumiLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__bangumiHasMore.purgeDependencyOnElmtId(rmElmtId);
        this.__bangumiRestricted.purgeDependencyOnElmtId(rmElmtId);
        this.__followBusy.purgeDependencyOnElmtId(rmElmtId);
        this.__tagSheetVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__tags.purgeDependencyOnElmtId(rmElmtId);
        this.__tagLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__tagError.purgeDependencyOnElmtId(rmElmtId);
        this.__currentTagId.purgeDependencyOnElmtId(rmElmtId);
        this.__sheetMaterialOn.purgeDependencyOnElmtId(rmElmtId);
        this.__profileHeight.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__topInset.aboutToBeDeleted();
        this.__breakpoint.aboutToBeDeleted();
        this.__mid.aboutToBeDeleted();
        this.__scrolled.aboutToBeDeleted();
        this.__showIpLocation.aboutToBeDeleted();
        this.__space.aboutToBeDeleted();
        this.__followedUi.aboutToBeDeleted();
        this.__dynamics.aboutToBeDeleted();
        this.__archives.aboutToBeDeleted();
        this.__bangumi.aboutToBeDeleted();
        this.__activeTab.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__archiveLoading.aboutToBeDeleted();
        this.__archiveHasMore.aboutToBeDeleted();
        this.__bangumiLoading.aboutToBeDeleted();
        this.__bangumiHasMore.aboutToBeDeleted();
        this.__bangumiRestricted.aboutToBeDeleted();
        this.__followBusy.aboutToBeDeleted();
        this.__tagSheetVisible.aboutToBeDeleted();
        this.__tags.aboutToBeDeleted();
        this.__tagLoading.aboutToBeDeleted();
        this.__tagError.aboutToBeDeleted();
        this.__currentTagId.aboutToBeDeleted();
        this.__sheetMaterialOn.aboutToBeDeleted();
        this.__profileHeight.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private scroller: Scroller;
    /** 状态栏高度（vp） */
    private __topInset: SynchedPropertySimpleOneWayPU<number>;
    get topInset() {
        return this.__topInset.get();
    }
    set topInset(newValue: number) {
        this.__topInset.set(newValue);
    }
    private __breakpoint: SynchedPropertySimpleOneWayPU<string>;
    get breakpoint() {
        return this.__breakpoint.get();
    }
    set breakpoint(newValue: string) {
        this.__breakpoint.set(newValue);
    }
    /** 目标用户 mid（路由参数） */
    private __mid: SynchedPropertySimpleOneWayPU<number>;
    get mid() {
        return this.__mid.get();
    }
    set mid(newValue: number) {
        this.__mid.set(newValue);
    }
    /** 资料加载完成后回传昵称，供路由壳改标题 */
    private onLoaded: (name: string) => void;
    /** 内容是否已滚离顶部：路由壳据此切换标题行底色 */
    private __scrolled: SynchedPropertySimpleTwoWayPU<boolean>;
    get scrolled() {
        return this.__scrolled.get();
    }
    set scrolled(newValue: boolean) {
        this.__scrolled.set(newValue);
    }
    /** 全局显示 IP 属地（默认开） */
    private __showIpLocation: ObservedPropertyAbstractPU<boolean>;
    get showIpLocation() {
        return this.__showIpLocation.get();
    }
    set showIpLocation(newValue: boolean) {
        this.__showIpLocation.set(newValue);
    }
    private __space: ObservedPropertyObjectPU<UserSpace>;
    get space() {
        return this.__space.get();
    }
    set space(newValue: UserSpace) {
        this.__space.set(newValue);
    }
    /** 关注态的 UI 镜像：@State 类对象内部字段的更新不可靠，单独用布尔量驱动按钮 */
    private __followedUi: ObservedPropertySimplePU<boolean>;
    get followedUi() {
        return this.__followedUi.get();
    }
    set followedUi(newValue: boolean) {
        this.__followedUi.set(newValue);
    }
    private __dynamics: ObservedPropertyObjectPU<Array<DynamicCard>>;
    get dynamics() {
        return this.__dynamics.get();
    }
    set dynamics(newValue: Array<DynamicCard>) {
        this.__dynamics.set(newValue);
    }
    private __archives: ObservedPropertyObjectPU<Array<VideoCard>>;
    get archives() {
        return this.__archives.get();
    }
    set archives(newValue: Array<VideoCard>) {
        this.__archives.set(newValue);
    }
    private __bangumi: ObservedPropertyObjectPU<Array<SpaceBangumi>>;
    get bangumi() {
        return this.__bangumi.get();
    }
    set bangumi(newValue: Array<SpaceBangumi>) {
        this.__bangumi.set(newValue);
    }
    /** 0 = 动态，1 = 投稿，2 = 番剧 */
    private __activeTab: ObservedPropertySimplePU<number>;
    get activeTab() {
        return this.__activeTab.get();
    }
    set activeTab(newValue: number) {
        this.__activeTab.set(newValue);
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
    private __archiveLoading: ObservedPropertySimplePU<boolean>;
    get archiveLoading() {
        return this.__archiveLoading.get();
    }
    set archiveLoading(newValue: boolean) {
        this.__archiveLoading.set(newValue);
    }
    private __archiveHasMore: ObservedPropertySimplePU<boolean>;
    get archiveHasMore() {
        return this.__archiveHasMore.get();
    }
    set archiveHasMore(newValue: boolean) {
        this.__archiveHasMore.set(newValue);
    }
    private __bangumiLoading: ObservedPropertySimplePU<boolean>;
    get bangumiLoading() {
        return this.__bangumiLoading.get();
    }
    set bangumiLoading(newValue: boolean) {
        this.__bangumiLoading.set(newValue);
    }
    private __bangumiHasMore: ObservedPropertySimplePU<boolean>;
    get bangumiHasMore() {
        return this.__bangumiHasMore.get();
    }
    set bangumiHasMore(newValue: boolean) {
        this.__bangumiHasMore.set(newValue);
    }
    /** 目标用户把追番列表设成了隐私（接口 code 53013） */
    private __bangumiRestricted: ObservedPropertySimplePU<boolean>;
    get bangumiRestricted() {
        return this.__bangumiRestricted.get();
    }
    set bangumiRestricted(newValue: boolean) {
        this.__bangumiRestricted.set(newValue);
    }
    /** 关注操作进行中：避免连点重复提交 */
    private __followBusy: ObservedPropertySimplePU<boolean>;
    get followBusy() {
        return this.__followBusy.get();
    }
    set followBusy(newValue: boolean) {
        this.__followBusy.set(newValue);
    }
    /** 分组底部面板 */
    private __tagSheetVisible: ObservedPropertySimplePU<boolean>;
    get tagSheetVisible() {
        return this.__tagSheetVisible.get();
    }
    set tagSheetVisible(newValue: boolean) {
        this.__tagSheetVisible.set(newValue);
    }
    private __tags: ObservedPropertyObjectPU<Array<FollowTag>>;
    get tags() {
        return this.__tags.get();
    }
    set tags(newValue: Array<FollowTag>) {
        this.__tags.set(newValue);
    }
    private __tagLoading: ObservedPropertySimplePU<boolean>;
    get tagLoading() {
        return this.__tagLoading.get();
    }
    set tagLoading(newValue: boolean) {
        this.__tagLoading.set(newValue);
    }
    private __tagError: ObservedPropertySimplePU<string>;
    get tagError() {
        return this.__tagError.get();
    }
    set tagError(newValue: string) {
        this.__tagError.set(newValue);
    }
    /** 当前所在分组 tagid（0 = 默认分组） */
    private __currentTagId: ObservedPropertySimplePU<number>;
    get currentTagId() {
        return this.__currentTagId.get();
    }
    set currentTagId(newValue: number) {
        this.__currentTagId.set(newValue);
    }
    private __sheetMaterialOn: ObservedPropertySimplePU<boolean>;
    get sheetMaterialOn() {
        return this.__sheetMaterialOn.get();
    }
    set sheetMaterialOn(newValue: boolean) {
        this.__sheetMaterialOn.set(newValue);
    }
    /** 资料卡实测高度：签名最多三行，卡高不再等于头像高度，容器要跟着长 */
    private __profileHeight: ObservedPropertySimplePU<number>;
    get profileHeight() {
        return this.__profileHeight.get();
    }
    set profileHeight(newValue: number) {
        this.__profileHeight.set(newValue);
    }
    private sheetMaterial: uiMaterial.ImmersiveMaterial | undefined;
    private archivePage: number;
    private bangumiPage: number;
    aboutToAppear(): void {
        this.initSheetMaterial();
        this.loadSpace();
    }
    private initSheetMaterial(): void {
        try {
            this.sheetMaterialOn = uiMaterial.isImmersiveMaterialSupported();
            if (this.sheetMaterialOn) {
                this.sheetMaterial = new uiMaterial.ImmersiveMaterial({
                    style: uiMaterial.ImmersiveStyle.REGULAR
                });
            }
        }
        catch (err) {
            this.sheetMaterialOn = false;
            this.sheetMaterial = undefined;
        }
    }
    /** 重新加载（失败重试共用） */
    private async loadSpace(): Promise<void> {
        this.loading = true;
        this.errorText = '';
        try {
            const bundle = await SpaceService.bundle(this.mid);
            this.space = bundle.space;
            this.followedUi = bundle.space.followed;
            this.dynamics = bundle.dynamics;
            this.onLoaded(this.space.name);
        }
        catch (err) {
            this.errorText = `主页加载失败：${String(err)}`;
        }
        finally {
            this.loading = false;
        }
    }
    /** 切到投稿页时懒加载第一页 */
    private async ensureArchives(): Promise<void> {
        if (this.archives.length > 0 || this.archiveLoading) {
            return;
        }
        await this.loadArchives(false);
    }
    private async loadArchives(append: boolean): Promise<void> {
        if (this.archiveLoading) {
            return;
        }
        if (append && !this.archiveHasMore) {
            return;
        }
        this.archiveLoading = true;
        const nextPage: number = append ? this.archivePage + 1 : 1;
        try {
            const page: SpaceArchivePage = await SpaceService.archives(this.mid, nextPage, ARCHIVE_PAGE_SIZE);
            this.archivePage = nextPage;
            this.archiveHasMore = page.hasMore;
            this.archives = append ? this.archives.concat(page.cards) : page.cards;
        }
        catch (err) {
            this.notify(`投稿加载失败：${String(err)}`);
        }
        finally {
            this.archiveLoading = false;
        }
    }
    /** 切到番剧页时懒加载第一页 */
    private async ensureBangumi(): Promise<void> {
        if (this.bangumi.length > 0 || this.bangumiLoading || this.bangumiRestricted) {
            return;
        }
        await this.loadBangumi(false);
    }
    private async loadBangumi(append: boolean): Promise<void> {
        if (this.bangumiLoading) {
            return;
        }
        if (append && !this.bangumiHasMore) {
            return;
        }
        this.bangumiLoading = true;
        const nextPage: number = append ? this.bangumiPage + 1 : 1;
        try {
            const page: SpaceBangumiPage = await SpaceService.bangumi(this.mid, nextPage, BANGUMI_PAGE_SIZE);
            this.bangumiPage = nextPage;
            this.bangumiRestricted = page.restricted;
            this.bangumiHasMore = page.hasMore;
            this.bangumi = append ? this.bangumi.concat(page.items) : page.items;
        }
        catch (err) {
            this.notify(`追番加载失败：${String(err)}`);
        }
        finally {
            this.bangumiLoading = false;
        }
    }
    private notify(message: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: message, duration: 1600 });
        }
        catch (err) {
            // 无 UI 上下文时忽略
        }
    }
    private context(): common.UIAbilityContext {
        return this.getUIContext().getHostContext() as common.UIAbilityContext;
    }
    // ---------- 背景 ----------
    private coverHeight(): number {
        return MINE_COVER_HEIGHT + this.topInset;
    }
    coverLayer(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.TopStart });
            Stack.width('100%');
            Stack.height(this.coverHeight());
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.space.cover.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 空间背景原图大多是 1280x200 这种超宽横幅（6:1）。
                        // 只铺 Cover 会把左右两侧裁掉大半（用户反馈的「背景图显示不完全」），
                        // 所以这里用同一张图做两层：底层放大模糊铺满（氛围底色），
                        // 上层 Contain 按原比例完整显示，保证整张横幅都能看到。
                        Image.create(this.space.cover);
                        // 空间背景原图大多是 1280x200 这种超宽横幅（6:1）。
                        // 只铺 Cover 会把左右两侧裁掉大半（用户反馈的「背景图显示不完全」），
                        // 所以这里用同一张图做两层：底层放大模糊铺满（氛围底色），
                        // 上层 Contain 按原比例完整显示，保证整张横幅都能看到。
                        Image.width('100%');
                        // 空间背景原图大多是 1280x200 这种超宽横幅（6:1）。
                        // 只铺 Cover 会把左右两侧裁掉大半（用户反馈的「背景图显示不完全」），
                        // 所以这里用同一张图做两层：底层放大模糊铺满（氛围底色），
                        // 上层 Contain 按原比例完整显示，保证整张横幅都能看到。
                        Image.height('100%');
                        // 空间背景原图大多是 1280x200 这种超宽横幅（6:1）。
                        // 只铺 Cover 会把左右两侧裁掉大半（用户反馈的「背景图显示不完全」），
                        // 所以这里用同一张图做两层：底层放大模糊铺满（氛围底色），
                        // 上层 Contain 按原比例完整显示，保证整张横幅都能看到。
                        Image.objectFit(ImageFit.Cover);
                        // 空间背景原图大多是 1280x200 这种超宽横幅（6:1）。
                        // 只铺 Cover 会把左右两侧裁掉大半（用户反馈的「背景图显示不完全」），
                        // 所以这里用同一张图做两层：底层放大模糊铺满（氛围底色），
                        // 上层 Contain 按原比例完整显示，保证整张横幅都能看到。
                        Image.blur(28);
                        // 空间背景原图大多是 1280x200 这种超宽横幅（6:1）。
                        // 只铺 Cover 会把左右两侧裁掉大半（用户反馈的「背景图显示不完全」），
                        // 所以这里用同一张图做两层：底层放大模糊铺满（氛围底色），
                        // 上层 Contain 按原比例完整显示，保证整张横幅都能看到。
                        Image.opacity(0.55);
                        // 空间背景原图大多是 1280x200 这种超宽横幅（6:1）。
                        // 只铺 Cover 会把左右两侧裁掉大半（用户反馈的「背景图显示不完全」），
                        // 所以这里用同一张图做两层：底层放大模糊铺满（氛围底色），
                        // 上层 Contain 按原比例完整显示，保证整张横幅都能看到。
                        Image.alt({ "id": 16777228, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        // 空间背景原图大多是 1280x200 这种超宽横幅（6:1）。
                        // 只铺 Cover 会把左右两侧裁掉大半（用户反馈的「背景图显示不完全」），
                        // 所以这里用同一张图做两层：底层放大模糊铺满（氛围底色），
                        // 上层 Contain 按原比例完整显示，保证整张横幅都能看到。
                        Image.draggable(false);
                    }, Image);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.space.cover);
                        Image.width('100%');
                        Image.height('100%');
                        Image.objectFit(ImageFit.Contain);
                        Image.alt({ "id": 16777228, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            else if (this.space.face.length > 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 没有空间背景图时用用户头像大图铺满；头像像素不够，加模糊避免放大后发糊
                        Image.create(this.space.face);
                        // 没有空间背景图时用用户头像大图铺满；头像像素不够，加模糊避免放大后发糊
                        Image.width('100%');
                        // 没有空间背景图时用用户头像大图铺满；头像像素不够，加模糊避免放大后发糊
                        Image.height('100%');
                        // 没有空间背景图时用用户头像大图铺满；头像像素不够，加模糊避免放大后发糊
                        Image.objectFit(ImageFit.Cover);
                        // 没有空间背景图时用用户头像大图铺满；头像像素不够，加模糊避免放大后发糊
                        Image.blur(18);
                        // 没有空间背景图时用用户头像大图铺满；头像像素不够，加模糊避免放大后发糊
                        Image.alt({ "id": 16777228, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        // 没有空间背景图时用用户头像大图铺满；头像像素不够，加模糊避免放大后发糊
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                        Column.linearGradient({
                            angle: 135,
                            colors: [
                                [{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, 0.0],
                                [{ "id": 16777228, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, 0.55],
                                [{ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, 1.0]
                            ]
                        });
                    }, Column);
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 顶部压暗：标题栏与状态栏图标压在图上时依然可读
            Column.create();
            // 顶部压暗：标题栏与状态栏图标压在图上时依然可读
            Column.width('100%');
            // 顶部压暗：标题栏与状态栏图标压在图上时依然可读
            Column.height(96);
            // 顶部压暗：标题栏与状态栏图标压在图上时依然可读
            Column.linearGradient({
                angle: 180,
                colors: [['#33000000', 0.0], ['#00000000', 1.0]]
            });
        }, Column);
        // 顶部压暗：标题栏与状态栏图标压在图上时依然可读
        Column.pop();
        Stack.pop();
    }
    // ---------- 资料卡 ----------
    private displayName(): string {
        if (this.space.name.length > 0) {
            return this.space.name;
        }
        return this.loading ? '加载中' : '未知用户';
    }
    /** UID 行：IP 属地受全局开关控制，关闭时整段不出现 */
    private uidLine(): string {
        const base: string = `UID: ${this.mid}`;
        if (!this.showIpLocation) {
            return base;
        }
        const ip: string = this.space.ipLocation.length > 0 ? this.space.ipLocation : '未知';
        return `${base} · IP属地：${ip}`;
    }
    private hasSign(): boolean {
        return this.space.sign.length > 0;
    }
    profileCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('100%');
            Row.padding(12);
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.backgroundBlurStyle(BlurStyle.COMPONENT_THICK);
            Row.borderRadius(CARD_RADIUS);
            Row.alignItems(VerticalAlign.Top);
            Row.onAreaChange((_oldArea: Area, newArea: Area) => {
                // 签名撑高资料卡后，下方内容要跟着让位（卡高不再恒等于 CARD_LIFT + 头像高度）
                const cardHeight: number = Number(newArea.height);
                if (cardHeight > 0) {
                    this.profileHeight = cardHeight;
                }
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.width(MINE_AVATAR_SIZE);
            Stack.height(MINE_AVATAR_SIZE);
            Stack.borderRadius(MINE_AVATAR_SIZE / 2);
            Stack.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.space.face.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.space.face);
                        Image.width(MINE_AVATAR_SIZE);
                        Image.height(MINE_AVATAR_SIZE);
                        Image.objectFit(ImageFit.Cover);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831250, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(44);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height('100%');
            Row.borderRadius(MINE_AVATAR_SIZE / 2);
            Row.border({ width: 2, color: { "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } });
        }, Row);
        Row.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.layoutWeight(1);
            Column.constraintSize({ minHeight: MINE_AVATAR_SIZE });
            Column.alignItems(HorizontalAlign.Start);
            Column.justifyContent(FlexAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 第一行：昵称 + 等级徽章
            Row.create({ space: 5 });
            // 第一行：昵称 + 等级徽章
            Row.width('100%');
            // 第一行：昵称 + 等级徽章
            Row.height(24);
            // 第一行：昵称 + 等级徽章
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.displayName());
            Text.fontSize(19);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.constraintSize({ maxWidth: '76%' });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.space.level > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new LevelBadge(this, { level: this.space.level, badgeHeight: 22 }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/UserPage.ets", line: 339, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        level: this.space.level,
                                        badgeHeight: 22
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "LevelBadge" });
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        // 第一行：昵称 + 等级徽章
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 第二行：粉丝 / 关注 / 投稿
            Row.create({ space: 14 });
            // 第二行：粉丝 / 关注 / 投稿
            Row.width('100%');
            // 第二行：粉丝 / 关注 / 投稿
            Row.height(18);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`粉丝 ${this.follower()}`);
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`关注 ${this.following()}`);
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`投稿 ${this.archiveCount()}`);
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        // 第二行：粉丝 / 关注 / 投稿
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 第三行：个性签名（最多三行，超出省略）
            // 头像与关注按钮之间的区间就是这块：签名长的 UP 主靠它撑开资料卡高度。
            Text.create(this.hasSign() ? this.space.sign : '这个人很懒，什么都没写');
            // 第三行：个性签名（最多三行，超出省略）
            // 头像与关注按钮之间的区间就是这块：签名长的 UP 主靠它撑开资料卡高度。
            Text.fontSize(12);
            // 第三行：个性签名（最多三行，超出省略）
            // 头像与关注按钮之间的区间就是这块：签名长的 UP 主靠它撑开资料卡高度。
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 第三行：个性签名（最多三行，超出省略）
            // 头像与关注按钮之间的区间就是这块：签名长的 UP 主靠它撑开资料卡高度。
            Text.lineHeight(17);
            // 第三行：个性签名（最多三行，超出省略）
            // 头像与关注按钮之间的区间就是这块：签名长的 UP 主靠它撑开资料卡高度。
            Text.maxLines(3);
            // 第三行：个性签名（最多三行，超出省略）
            // 头像与关注按钮之间的区间就是这块：签名长的 UP 主靠它撑开资料卡高度。
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            // 第三行：个性签名（最多三行，超出省略）
            // 头像与关注按钮之间的区间就是这块：签名长的 UP 主靠它撑开资料卡高度。
            Text.width('100%');
        }, Text);
        // 第三行：个性签名（最多三行，超出省略）
        // 头像与关注按钮之间的区间就是这块：签名长的 UP 主靠它撑开资料卡高度。
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 第四行：UID（+ IP 属地）
            Text.create(this.uidLine());
            // 第四行：UID（+ IP 属地）
            Text.fontSize(11);
            // 第四行：UID（+ IP 属地）
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 第四行：UID（+ IP 属地）
            Text.maxLines(1);
            // 第四行：UID（+ IP 属地）
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            // 第四行：UID（+ IP 属地）
            Text.width('100%');
        }, Text);
        // 第四行：UID（+ IP 属地）
        Text.pop();
        Column.pop();
        Row.pop();
    }
    private follower(): string {
        return this.space.followerText.length > 0 ? this.space.followerText : '—';
    }
    private following(): string {
        return this.space.followingText.length > 0 ? this.space.followingText : '—';
    }
    private archiveCount(): string {
        return this.space.archiveText.length > 0 ? this.space.archiveText : '—';
    }
    // ---------- 操作卡 ----------
    /** 关注 / 取消关注：真实调用 /x/relation/modify，失败给出服务端文案 */
    private async toggleFollow(): Promise<void> {
        if (this.followBusy) {
            return;
        }
        if (!AuthService.isLogin()) {
            this.notify('请先登录后再关注');
            return;
        }
        const next: boolean = !this.space.followed;
        this.followBusy = true;
        // 乐观更新，失败回滚
        this.space.followed = next;
        this.followedUi = next;
        try {
            await SpaceService.setFollow(this.mid, next);
            this.notify(next ? '已关注' : '已取消关注');
        }
        catch (err) {
            this.space.followed = !next;
            this.followedUi = !next;
            this.notify(err instanceof Error ? err.message : '关注操作失败');
        }
        finally {
            this.followBusy = false;
        }
    }
    /** 打开分组面板：先拉一次分组列表（未登录 / 未关注直接拒绝） */
    private async openTagSheet(): Promise<void> {
        if (!this.space.followed) {
            this.notify('关注后才能设置分组');
            return;
        }
        if (!AuthService.isLogin()) {
            this.notify('请先登录后再设置分组');
            return;
        }
        this.tagSheetVisible = true;
        if (this.tags.length > 0 || this.tagLoading) {
            return;
        }
        this.tagLoading = true;
        this.tagError = '';
        try {
            this.tags = await SpaceService.followTags();
        }
        catch (err) {
            this.tagError = err instanceof Error ? err.message : '分组加载失败';
        }
        finally {
            this.tagLoading = false;
        }
    }
    private async pickTag(tag: FollowTag): Promise<void> {
        if (this.tagLoading) {
            return;
        }
        this.tagLoading = true;
        try {
            await SpaceService.addToTag(this.mid, tag.tagid);
            this.currentTagId = tag.tagid;
            this.tagSheetVisible = false;
            this.notify(`已移到「${tag.name.length > 0 ? tag.name : '默认分组'}」`);
        }
        catch (err) {
            this.notify(err instanceof Error ? err.message : '分组操作失败');
        }
        finally {
            this.tagLoading = false;
        }
    }
    /** 未关注时把「分组」「私信」标灰：底与字都退到三级色 */
    private actionColor(enabled: boolean, primary: boolean): Resource {
        if (!enabled) {
            return { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
        }
        return primary ? { "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
    }
    private actionBg(enabled: boolean, primary: boolean): Resource {
        if (!enabled) {
            return { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
        }
        return primary ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
    }
    // ---------- 内容切换 ----------
    private tabLabel(index: number): string {
        if (index === 1) {
            return `投稿 ${this.archiveCount()}`;
        }
        if (index === 2) {
            return '番剧';
        }
        return '动态';
    }
    private pickTab(index: number): void {
        if (this.activeTab === index) {
            return;
        }
        this.activeTab = index;
        if (index === 1) {
            this.ensureArchives();
        }
        else if (index === 2) {
            this.ensureBangumi();
        }
    }
    /** 三等分页签：每个占 1/3 宽，选中态用品牌色下划线 + 加粗 */
    tabItem(index: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.layoutWeight(1);
            Column.height(44);
            Column.justifyContent(FlexAlign.Center);
            Column.onClick(() => {
                this.pickTab(index);
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.tabLabel(index));
            Text.fontSize(14);
            Text.fontWeight(this.activeTab === index ? FontWeight.Medium : FontWeight.Normal);
            Text.fontColor(this.activeTab === index ? { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(this.activeTab === index ? 20 : 0);
            Row.height(3);
            Row.borderRadius(2);
            Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Row);
        Row.pop();
        Column.pop();
    }
    tabStrip(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ top: 4 });
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(CARD_RADIUS);
        }, Row);
        this.tabItem.bind(this)(0);
        this.tabItem.bind(this)(1);
        this.tabItem.bind(this)(2);
        Row.pop();
    }
    // ---------- 动态 ----------
    dynamicSection(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.loading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.loadingRow.bind(this)('正在加载主页');
                });
            }
            else if (this.errorText.length > 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 10 });
                        Column.width('100%');
                        Column.padding({ top: 32, bottom: 32 });
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.errorText);
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.textAlign(TextAlign.Center);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('点击重试');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 16, right: 16, top: 7, bottom: 7 });
                        Text.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(15);
                        Text.onClick(() => {
                            this.loadSpace();
                        });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else if (this.dynamics.length === 0) {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 6 });
                        Column.width('100%');
                        Column.padding({ top: 36, bottom: 36 });
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831535, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(30);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('TA 还没有发布动态');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const card = _item;
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new DynamicCardView(this, {
                                            card: card,
                                            onCardTap: (tapped: DynamicCard) => {
                                                this.openDynamic(tapped);
                                            },
                                            onComment: (tapped: DynamicCard) => {
                                                this.openDynamicComments(tapped);
                                            },
                                            onLike: (tapped: DynamicCard) => {
                                                this.toggleLike(tapped);
                                            },
                                            onForward: (tapped: DynamicCard) => {
                                                this.notify('转发到我的动态：发布页尚未接入，先占位');
                                            },
                                            onShare: (tapped: DynamicCard) => {
                                                this.shareDynamic(tapped);
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/UserPage.ets", line: 597, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                card: card,
                                                onCardTap: (tapped: DynamicCard) => {
                                                    this.openDynamic(tapped);
                                                },
                                                onComment: (tapped: DynamicCard) => {
                                                    this.openDynamicComments(tapped);
                                                },
                                                onLike: (tapped: DynamicCard) => {
                                                    this.toggleLike(tapped);
                                                },
                                                onForward: (tapped: DynamicCard) => {
                                                    this.notify('转发到我的动态：发布页尚未接入，先占位');
                                                },
                                                onShare: (tapped: DynamicCard) => {
                                                    this.shareDynamic(tapped);
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            card: card
                                        });
                                    }
                                }, { name: "DynamicCardView" });
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.dynamics, forEachItemGenFunction, (card: DynamicCard) => `${card.id}_${card.liked ? 1 : 0}`, false, false);
                    }, ForEach);
                    ForEach.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('更多动态：待接入该用户动态分页');
                        Text.width('100%');
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.textAlign(TextAlign.Center);
                        Text.padding({ top: 6, bottom: 6 });
                    }, Text);
                    Text.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    loadingRow(label: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.height(120);
            Row.justifyContent(FlexAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            LoadingProgress.create();
            LoadingProgress.width(22);
            LoadingProgress.height(22);
            LoadingProgress.color({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, LoadingProgress);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.fontSize(13);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
    }
    // ---------- 投稿 ----------
    archiveSection(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.archives.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 8 });
                        Row.width('100%');
                        Row.padding({ top: 32, bottom: 32 });
                        Row.justifyContent(FlexAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.archiveLoading) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    LoadingProgress.create();
                                    LoadingProgress.width(22);
                                    LoadingProgress.height(22);
                                    LoadingProgress.color({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                }, LoadingProgress);
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.archiveLoading ? '正在加载投稿' : 'TA 还没有投稿');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const card = _item;
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new VideoCardView(this, {
                                            card: card,
                                            onCardTap: (tapped: VideoCard) => {
                                                this.openVideo(tapped);
                                            },
                                            onMoreTap: (tapped: VideoCard) => {
                                                this.openVideo(tapped);
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/UserPage.ets", line: 667, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                card: card,
                                                onCardTap: (tapped: VideoCard) => {
                                                    this.openVideo(tapped);
                                                },
                                                onMoreTap: (tapped: VideoCard) => {
                                                    this.openVideo(tapped);
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            card: card
                                        });
                                    }
                                }, { name: "VideoCardView" });
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.archives, forEachItemGenFunction, (card: VideoCard) => `${card.bvid}_${card.aid}`, false, false);
                    }, ForEach);
                    ForEach.pop();
                    this.sectionFooter.bind(this)(this.archiveLoading, this.archiveHasMore, '投稿', () => {
                        this.loadArchives(true);
                    });
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    // ---------- 番剧 ----------
    bangumiSection(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.bangumiRestricted) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 6 });
                        Column.width('100%');
                        Column.padding({ top: 36, bottom: 36 });
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125832252, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(30);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('该用户的追番 / 追剧列表未公开');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else if (this.bangumi.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 8 });
                        Row.width('100%');
                        Row.padding({ top: 32, bottom: 32 });
                        Row.justifyContent(FlexAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.bangumiLoading) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    LoadingProgress.create();
                                    LoadingProgress.width(22);
                                    LoadingProgress.height(22);
                                    LoadingProgress.color({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                }, LoadingProgress);
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.bangumiLoading ? '正在加载番剧' : 'TA 还没有追番');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 番剧封面比较竖，按三列网格排；每格是封面 + 标题 + 进度
                        // 用「先切行再排 Row」而不是 Flex wrap + 百分比宽度：
                        // 百分比宽度带百分比右边距时三者相加会超过 100%，实测会退化成两列。
                        Column.create({ space: 0 });
                        // 番剧封面比较竖，按三列网格排；每格是封面 + 标题 + 进度
                        // 用「先切行再排 Row」而不是 Flex wrap + 百分比宽度：
                        // 百分比宽度带百分比右边距时三者相加会超过 100%，实测会退化成两列。
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const row = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create({ space: 0 });
                                Row.width('100%');
                                Row.alignItems(VerticalAlign.Top);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                ForEach.create();
                                const forEachItemGenFunction = _item => {
                                    const item = _item;
                                    this.bangumiCell.bind(this)(item);
                                };
                                this.forEachUpdateFunction(elmtId, row, forEachItemGenFunction, (item: SpaceBangumi) => `c-${item.seasonId}_${item.title}`, false, false);
                            }, ForEach);
                            ForEach.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                If.create();
                                // 末行不足三列时补空位，保证列宽恒等于 1/3
                                if (row.length < BANGUMI_COLUMNS) {
                                    this.ifElseBranchUpdateFunction(0, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            ForEach.create();
                                            const forEachItemGenFunction = _item => {
                                                const index = _item;
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Row.create();
                                                    Row.layoutWeight(1);
                                                }, Row);
                                                Row.pop();
                                            };
                                            this.forEachUpdateFunction(elmtId, this.fillers(row.length), forEachItemGenFunction, (index: number) => `f-${index}`, false, false);
                                        }, ForEach);
                                        ForEach.pop();
                                    });
                                }
                                else {
                                    this.ifElseBranchUpdateFunction(1, () => {
                                    });
                                }
                            }, If);
                            If.pop();
                            Row.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.bangumiRows(), forEachItemGenFunction, (row: Array<SpaceBangumi>, index: number) => `r-${index}-${row.length}`, false, true);
                    }, ForEach);
                    ForEach.pop();
                    // 番剧封面比较竖，按三列网格排；每格是封面 + 标题 + 进度
                    // 用「先切行再排 Row」而不是 Flex wrap + 百分比宽度：
                    // 百分比宽度带百分比右边距时三者相加会超过 100%，实测会退化成两列。
                    Column.pop();
                    this.sectionFooter.bind(this)(this.bangumiLoading, this.bangumiHasMore, '番剧', () => {
                        this.loadBangumi(true);
                    });
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    /** 番剧分页切成每行三列 */
    private bangumiRows(): Array<Array<SpaceBangumi>> {
        const rows: Array<Array<SpaceBangumi>> = [];
        let current: Array<SpaceBangumi> = [];
        for (let i = 0; i < this.bangumi.length; i++) {
            current.push(this.bangumi[i]);
            if (current.length === BANGUMI_COLUMNS) {
                rows.push(current);
                current = [];
            }
        }
        if (current.length > 0) {
            rows.push(current);
        }
        return rows;
    }
    /** 末行补位用的占位索引 */
    private fillers(filled: number): Array<number> {
        const result: Array<number> = [];
        for (let i = filled; i < BANGUMI_COLUMNS; i++) {
            result.push(i);
        }
        return result;
    }
    bangumiCell(item: SpaceBangumi, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 5 });
            Column.width('100%');
            Column.layoutWeight(1);
            Column.margin({ right: 8, bottom: 12 });
            Column.onClick(() => {
                this.notify('番剧详情页：待接入');
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.BottomStart });
            Stack.width('100%');
            Stack.aspectRatio(3 / 4);
            Stack.borderRadius(10);
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 封面容器自身定死比例：比例给 Image 会与百分比子层互相等待
            Image.create(item.cover);
            // 封面容器自身定死比例：比例给 Image 会与百分比子层互相等待
            Image.width('100%');
            // 封面容器自身定死比例：比例给 Image 会与百分比子层互相等待
            Image.height('100%');
            // 封面容器自身定死比例：比例给 Image 会与百分比子层互相等待
            Image.objectFit(ImageFit.Cover);
            // 封面容器自身定死比例：比例给 Image 会与百分比子层互相等待
            Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 封面容器自身定死比例：比例给 Image 会与百分比子层互相等待
            Image.draggable(false);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.badge.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(item.badge);
                        Text.fontSize(9);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 5, right: 5, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(4);
                        Text.margin({ left: 6, bottom: 6 });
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
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.title);
            Text.width('100%');
            Text.fontSize(13);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
            Text.lineHeight(18);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 5 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.progressText.length > 0 ? item.progressText : item.typeName);
            Text.fontSize(10);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.viewCount > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${shortCount(item.viewCount)}播放`);
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
        Column.pop();
    }
    sectionFooter(loading: boolean, hasMore: boolean, label: string, tap: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.height(44);
            Row.justifyContent(FlexAlign.Center);
            Row.onClick(() => {
                tap();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (loading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.width(18);
                        LoadingProgress.height(18);
                        LoadingProgress.color({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, LoadingProgress);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('正在加载');
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                });
            }
            else if (hasMore) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`加载更多${label}`);
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`没有更多${label}了`);
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                });
            }
        }, If);
        If.pop();
        Row.pop();
    }
    // ---------- 分组底部面板 ----------
    tagSheet(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding({ left: 16, right: 16, top: 10, bottom: 24 });
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ bottom: 6 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('移动到分组');
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(32);
            Row.height(32);
            Row.justifyContent(FlexAlign.Center);
            Row.onClick(() => {
                this.tagSheetVisible = false;
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831487, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('选一个分组，把这名 UP 主移过去');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.margin({ bottom: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.width('100%');
            Scroll.scrollBar(BarState.Off);
            Scroll.constraintSize({ maxHeight: TAG_SHEET_MAX_HEIGHT });
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.tagLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 8 });
                        Row.width('100%');
                        Row.height(80);
                        Row.justifyContent(FlexAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.width(20);
                        LoadingProgress.height(20);
                        LoadingProgress.color({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, LoadingProgress);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('正在加载分组');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    Row.pop();
                });
            }
            else if (this.tagError.length > 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.tagError);
                        Text.width('100%');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.textAlign(TextAlign.Center);
                        Text.padding({ top: 24, bottom: 24 });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const tag = _item;
                            this.tagRow.bind(this)(tag);
                        };
                        this.forEachUpdateFunction(elmtId, this.tags, forEachItemGenFunction, (tag: FollowTag) => `${tag.tagid}`, false, false);
                    }, ForEach);
                    ForEach.pop();
                    // 默认分组永远在最后：tagid=0 表示移回默认分组
                    this.tagRow.bind(this)(makeBuilderParameterProxy("tagRow", { tagid: () => 0, name: () => '默认分组', count: () => 0 }));
                });
            }
        }, If);
        If.pop();
        Column.pop();
        Scroll.pop();
        Column.pop();
    }
    tagRow(tag: FollowTag, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.height(52);
            Row.padding({ left: 4, right: 4 });
            Row.borderRadius(10);
            Row.onClick(() => {
                this.pickTag(tag);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(this.currentTagId === tag.tagid && tag.tagid !== 0
                ? { "id": 125831490, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 125831558, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([this.currentTagId === tag.tagid && tag.tagid !== 0
                    ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(tag.name.length > 0 ? tag.name : '默认分组');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (tag.count > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${tag.count} 人`);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.currentTagId === tag.tagid && tag.tagid !== 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('当前');
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
    }
    // ---------- 交互 ----------
    private openDynamic(card: DynamicCard): void {
        if (card.kind === 'video' && card.video !== null) {
            this.openVideo(card.video as VideoCard);
            return;
        }
        this.notify('图片 / 文字动态：详情页待建设');
    }
    /** 点评论：视频动态进播放页评论区并展开输入框 */
    private openDynamicComments(card: DynamicCard): void {
        if (card.kind !== 'video' || card.video === null) {
            this.notify('这条动态还没有接入评论区');
            return;
        }
        const video: VideoCard = card.video as VideoCard;
        if (this.pathStack === undefined || video.bvid.length === 0) {
            return;
        }
        const param: VideoOpenParam = new VideoOpenParam(video.bvid, video.aid, video.cid);
        param.focusComment = true;
        pushParamPage(this.pathStack, 'video', param);
    }
    /** 点赞：先乐观更新，失败回滚（未登录直接提示） */
    private async toggleLike(card: DynamicCard): Promise<void> {
        if (!AuthService.isLogin()) {
            this.notify('请先登录后再点赞');
            return;
        }
        const next: boolean = !card.liked;
        this.setLiked(card.id, next);
        try {
            await DynamicService.setLike(card.id, next);
        }
        catch (err) {
            this.setLiked(card.id, !next);
            this.notify(err instanceof Error ? err.message : '点赞失败');
        }
    }
    private setLiked(id: string, liked: boolean): void {
        const next: Array<DynamicCard> = this.dynamics.slice();
        for (let i = 0; i < next.length; i++) {
            if (next[i].id === id) {
                next[i].liked = liked;
                break;
            }
        }
        this.dynamics = next;
    }
    /** 分享：优先系统面板，失败退化为复制链接 */
    private async shareDynamic(card: DynamicCard): Promise<void> {
        if (card.kind === 'video' && card.video !== null) {
            const video: VideoCard = card.video as VideoCard;
            await this.share(video.title.length > 0 ? video.title : `${card.authorName}的投稿`, video.bvid.length > 0 ? `https://www.bilibili.com/video/${video.bvid}` : '');
            return;
        }
        await this.share(`${card.authorName}的动态`, `https://t.bilibili.com/${card.id}`);
    }
    private async share(title: string, url: string): Promise<void> {
        const content: string = url.length > 0 ? `${title} ${url}` : title;
        try {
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
            console.warn(`MuLiSpace share failed: ${String(err)}`);
            this.copyLink(url.length > 0 ? url : title);
        }
    }
    private copyLink(text: string): void {
        try {
            const data: pasteboard.PasteData = pasteboard.createData(pasteboard.MIMETYPE_TEXT_PLAIN, text);
            pasteboard.getSystemPasteboard().setData(data).then(() => {
                this.notify('链接已复制，可粘贴分享');
            }).catch(() => {
                this.notify('复制失败，请手动分享');
            });
        }
        catch (err) {
            this.notify('复制失败，请手动分享');
        }
    }
    private openVideo(card: VideoCard): void {
        if (this.pathStack === undefined || card.bvid.length === 0) {
            return;
        }
        pushParamPage(this.pathStack, 'video', new VideoOpenParam(card.bvid, card.aid, card.cid));
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create(this.scroller);
            Scroll.width('100%');
            Scroll.height('100%');
            Scroll.scrollBar(BarState.Off);
            Scroll.edgeEffect(EdgeEffect.Spring);
            Scroll.onDidScroll(() => {
                const solidAt: number = this.coverHeight() - this.topInset - TITLE_BAR_HEIGHT;
                this.scrolled = this.scroller.currentOffset().yOffset > solidAt;
            });
            Scroll.onScrollEdge((side: Edge) => {
                if (side !== Edge.Bottom) {
                    return;
                }
                if (this.activeTab === 1) {
                    this.loadArchives(true);
                }
                else if (this.activeTab === 2) {
                    this.loadBangumi(true);
                }
            });
            Scroll.bindSheet({ value: this.tagSheetVisible, changeEvent: newValue => { this.tagSheetVisible = newValue; } }, { builder: () => {
                    this.tagSheet.call(this);
                } }, {
                height: SheetSize.FIT_CONTENT,
                dragBar: true,
                showClose: false,
                systemMaterial: this.sheetMaterialOn ? this.sheetMaterial : undefined
            });
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.TopStart });
            Stack.width('100%');
            Stack.height(this.coverHeight() - CARD_LIFT + this.profileHeight);
        }, Stack);
        this.coverLayer.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.position({ x: 0, y: this.coverHeight() - CARD_LIFT });
        }, Column);
        this.profileCard.bind(this)();
        Column.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.width('100%');
            Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.padding(10);
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(CARD_RADIUS);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 5 });
            Row.layoutWeight(1);
            Row.height(38);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor(this.actionBg(true, !this.followedUi));
            Row.borderRadius(19);
            Row.onClick(() => {
                this.toggleFollow();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(this.followedUi ? { "id": 125831490, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 125831481, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(14);
            SymbolGlyph.fontColor([this.actionColor(true, !this.followedUi)]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.followedUi ? '已关注' : '关注');
            Text.fontSize(14);
            Text.fontColor(this.actionColor(true, !this.followedUi));
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 5 });
            Row.layoutWeight(1);
            Row.height(38);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor(this.actionBg(this.followedUi, false));
            Row.borderRadius(19);
            Row.opacity(this.followedUi ? 1 : 0.45);
            Row.onClick(() => {
                this.openTagSheet();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831558, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(14);
            SymbolGlyph.fontColor([this.actionColor(this.followedUi, false)]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('分组');
            Text.fontSize(14);
            Text.fontColor(this.actionColor(this.followedUi, false));
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 5 });
            Row.layoutWeight(1);
            Row.height(38);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor(this.actionBg(this.followedUi, false));
            Row.borderRadius(19);
            Row.opacity(this.followedUi ? 1 : 0.45);
            Row.onClick(() => {
                if (!this.followedUi) {
                    this.notify('关注后才能私信');
                    return;
                }
                this.notify('私信：待接入');
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831771, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(14);
            SymbolGlyph.fontColor([this.actionColor(this.followedUi, false)]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('私信');
            Text.fontSize(14);
            Text.fontColor(this.actionColor(this.followedUi, false));
        }, Text);
        Text.pop();
        Row.pop();
        Row.pop();
        this.tabStrip.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.activeTab === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.dynamicSection.bind(this)();
                });
            }
            else if (this.activeTab === 1) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.archiveSection.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.bangumiSection.bind(this)();
                });
            }
        }, If);
        If.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(this.breakpoint === 'lg' ? BOTTOM_PAD_LG : BOTTOM_PAD_PHONE);
        }, Row);
        Row.pop();
        Column.pop();
        Scroll.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
        this.__scrolled.resetSource(params.__scrolled__Link__Internal);
    }
}
