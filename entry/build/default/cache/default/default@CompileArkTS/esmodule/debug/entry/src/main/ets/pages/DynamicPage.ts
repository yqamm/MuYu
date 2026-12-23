if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface DynamicPage_Params {
    pathStack?: NavPathStack | undefined;
    scroller?: Scroller;
    topInset?: number;
    breakpoint?: string;
    loginTick?: number;
    quickRowMode?: number;
    items?: Array<DynamicCard>;
    quickUps?: Array<QuickUp>;
    loading?: boolean;
    refreshing?: boolean;
    loadingMore?: boolean;
    errorText?: string;
    needLogin?: boolean;
    hasMore?: boolean;
    activeMid?: number;
    nextOffset?: string;
    mixedItems?: Array<DynamicCard>;
    mixedOffset?: string;
    mixedHasMore?: boolean;
    upCache?: Map<number, UpPageCache>;
    quickFetched?: boolean;
    quickFetching?: boolean;
}
import { BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { UserOpenParam, VideoOpenParam } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { DynamicCard, DynamicPageData, QuickUp, VideoCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { AuthService } from "@normalized:N&&&entry/src/main/ets/services/AuthService&";
import { AppPrefs } from "@normalized:N&&&entry/src/main/ets/services/AppPrefs&";
import { DynamicService } from "@normalized:N&&&entry/src/main/ets/services/DynamicService&";
import { DynamicCardView } from "@normalized:N&&&entry/src/main/ets/components/DynamicCardView&";
import { QuickUpCell } from "@normalized:N&&&entry/src/main/ets/components/QuickUpCell&";
import { ListFooter, StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { ScrollSignal } from "@normalized:N&&&entry/src/main/ets/common/ScrollSignal&";
import pasteboard from "@ohos:pasteboard";
import systemShare from "@hms:collaboration.systemShare";
import uniformTypeDescriptor from "@ohos:data.uniformTypeDescriptor";
import type common from "@ohos:app.ability.common";
/**
 * 单个 UP 的动态首页缓存（按 mid 分桶）。
 *
 * 以前只有一份 `upItems`，切换 UP 时先把上一份当成新的用 —— 表现就是
 * 「点 B 头像，下方还是 A 的动态，必须下拉刷新一次才对」。按 mid 分开存之后
 * 既修掉这个错乱，来回切换也不用重复请求。
 */
class UpPageCache {
    items: Array<DynamicCard> = [];
    offset: string = '';
    hasMore: boolean = true;
    constructor(items: Array<DynamicCard>, offset: string, hasMore: boolean) {
        this.items = items;
        this.offset = offset;
        this.hasMore = hasMore;
    }
}
export class DynamicPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.scroller = new Scroller();
        this.__topInset = new SynchedPropertySimpleOneWayPU(params.topInset, this, "topInset");
        this.__breakpoint = new SynchedPropertySimpleOneWayPU(params.breakpoint, this, "breakpoint");
        this.__loginTick = this.createStorageLink('loginTick', 0, "loginTick");
        this.__quickRowMode = this.createStorageLink(AppPrefs.KEY_DYN_QUICK_ROWS, 0, "quickRowMode");
        this.__items = new ObservedPropertyObjectPU([], this, "items");
        this.__quickUps = new ObservedPropertyObjectPU([], this, "quickUps");
        this.__loading = new ObservedPropertySimplePU(false, this, "loading");
        this.__refreshing = new ObservedPropertySimplePU(false, this, "refreshing");
        this.__loadingMore = new ObservedPropertySimplePU(false, this, "loadingMore");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__needLogin = new ObservedPropertySimplePU(false, this, "needLogin");
        this.__hasMore = new ObservedPropertySimplePU(true, this, "hasMore");
        this.__activeMid = new ObservedPropertySimplePU(0, this, "activeMid");
        this.addProvidedVar("dynQuickActiveMid", this.__activeMid, false);
        this.addProvidedVar("activeMid", this.__activeMid, false);
        this.nextOffset = '';
        this.mixedItems = [];
        this.mixedOffset = '';
        this.mixedHasMore = true;
        this.upCache = new Map();
        this.quickFetched = false;
        this.quickFetching = false;
        this.setInitiallyProvidedValue(params);
        this.declareWatch("loginTick", this.onLoginTick);
        this.declareWatch("quickRowMode", this.onQuickRowsChanged);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: DynamicPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
        if (params.topInset === undefined) {
            this.__topInset.set(96);
        }
        if (params.breakpoint === undefined) {
            this.__breakpoint.set('sm');
        }
        if (params.items !== undefined) {
            this.items = params.items;
        }
        if (params.quickUps !== undefined) {
            this.quickUps = params.quickUps;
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
        if (params.needLogin !== undefined) {
            this.needLogin = params.needLogin;
        }
        if (params.hasMore !== undefined) {
            this.hasMore = params.hasMore;
        }
        if (params.activeMid !== undefined) {
            this.activeMid = params.activeMid;
        }
        if (params.nextOffset !== undefined) {
            this.nextOffset = params.nextOffset;
        }
        if (params.mixedItems !== undefined) {
            this.mixedItems = params.mixedItems;
        }
        if (params.mixedOffset !== undefined) {
            this.mixedOffset = params.mixedOffset;
        }
        if (params.mixedHasMore !== undefined) {
            this.mixedHasMore = params.mixedHasMore;
        }
        if (params.upCache !== undefined) {
            this.upCache = params.upCache;
        }
        if (params.quickFetched !== undefined) {
            this.quickFetched = params.quickFetched;
        }
        if (params.quickFetching !== undefined) {
            this.quickFetching = params.quickFetching;
        }
    }
    updateStateVars(params: DynamicPage_Params) {
        this.__topInset.reset(params.topInset);
        this.__breakpoint.reset(params.breakpoint);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__topInset.purgeDependencyOnElmtId(rmElmtId);
        this.__breakpoint.purgeDependencyOnElmtId(rmElmtId);
        this.__loginTick.purgeDependencyOnElmtId(rmElmtId);
        this.__quickRowMode.purgeDependencyOnElmtId(rmElmtId);
        this.__items.purgeDependencyOnElmtId(rmElmtId);
        this.__quickUps.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__loadingMore.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__needLogin.purgeDependencyOnElmtId(rmElmtId);
        this.__hasMore.purgeDependencyOnElmtId(rmElmtId);
        this.__activeMid.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__topInset.aboutToBeDeleted();
        this.__breakpoint.aboutToBeDeleted();
        this.__loginTick.aboutToBeDeleted();
        this.__quickRowMode.aboutToBeDeleted();
        this.__items.aboutToBeDeleted();
        this.__quickUps.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__refreshing.aboutToBeDeleted();
        this.__loadingMore.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__needLogin.aboutToBeDeleted();
        this.__hasMore.aboutToBeDeleted();
        this.__activeMid.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private scroller: Scroller;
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
    private __loginTick: ObservedPropertyAbstractPU<number>;
    get loginTick() {
        return this.__loginTick.get();
    }
    set loginTick(newValue: number) {
        this.__loginTick.set(newValue);
    }
    private __quickRowMode: ObservedPropertyAbstractPU<number>;
    get quickRowMode() {
        return this.__quickRowMode.get();
    }
    set quickRowMode(newValue: number) {
        this.__quickRowMode.set(newValue);
    }
    private __items: ObservedPropertyObjectPU<Array<DynamicCard>>;
    get items() {
        return this.__items.get();
    }
    set items(newValue: Array<DynamicCard>) {
        this.__items.set(newValue);
    }
    private __quickUps: ObservedPropertyObjectPU<Array<QuickUp>>;
    get quickUps() {
        return this.__quickUps.get();
    }
    set quickUps(newValue: Array<QuickUp>) {
        this.__quickUps.set(newValue);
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
    private __needLogin: ObservedPropertySimplePU<boolean>;
    get needLogin() {
        return this.__needLogin.get();
    }
    set needLogin(newValue: boolean) {
        this.__needLogin.set(newValue);
    }
    private __hasMore: ObservedPropertySimplePU<boolean>;
    get hasMore() {
        return this.__hasMore.get();
    }
    set hasMore(newValue: boolean) {
        this.__hasMore.set(newValue);
    }
    /**
     * 当前只看哪个 UP 的动态；0 表示默认混排。
     *
     * 用 @Provide 而不是 @State：头像单元组件里用 @Consume 直连这个值，
     * 选中态才能在 ForEach 复用旧节点的前提下单独刷新（见 QuickUpCell 注释）。
     */
    private __activeMid: ObservedPropertySimplePU<number>;
    get activeMid() {
        return this.__activeMid.get();
    }
    set activeMid(newValue: number) {
        this.__activeMid.set(newValue);
    }
    /** 翻页游标（接口给的 data.offset；不能叫 offset，会与 CustomComponent 的同名属性冲突） */
    private nextOffset: string;
    /** 混排列表缓存：切到单个 UP 再切回来不必重新请求 */
    private mixedItems: Array<DynamicCard>;
    private mixedOffset: string;
    private mixedHasMore: boolean;
    /** 单个 UP 的列表缓存，按 mid 分开存（混用是「切换后内容不跟随」的根因） */
    private upCache: Map<number, UpPageCache>;
    /** 快捷头像是否已按当前上限拉过一轮（行数变更时不再重复请求） */
    private quickFetched: boolean;
    private quickFetching: boolean;
    aboutToAppear(): void {
        this.loadFirstPage();
    }
    private onLoginTick(): void {
        this.resetAll();
        this.loadFirstPage();
    }
    private onQuickRowsChanged(): void {
        // 行数变多时尽量用现有动态补足头像，避免空位
        this.ensureQuickUps();
    }
    private resetAll(): void {
        this.items = [];
        this.nextOffset = '';
        this.hasMore = true;
        this.activeMid = 0;
        this.mixedItems = [];
        this.mixedOffset = '';
        this.mixedHasMore = true;
        this.upCache.clear();
        this.quickFetched = false;
    }
    /** 快捷头像单次拉取上限（行数只决定每列叠几个，不再决定列数） */
    private fetchLimit(): number {
        return AppPrefs.dynQuickFetchLimit();
    }
    private rows(): number {
        return this.quickRowMode === 1 ? 2 : 1;
    }
    private async loadFirstPage(): Promise<void> {
        if (this.loading) {
            return;
        }
        if (!AuthService.isLogin()) {
            this.needLogin = true;
            this.items = [];
            this.quickUps = [];
            this.refreshing = false;
            return;
        }
        this.needLogin = false;
        this.loading = true;
        this.errorText = '';
        try {
            const page: DynamicPageData = await DynamicService.loadPage('');
            this.items = page.cards;
            this.nextOffset = page.offset;
            this.hasMore = page.hasMore;
            this.mixedItems = page.cards;
            this.mixedOffset = page.offset;
            this.mixedHasMore = page.hasMore;
            await this.loadQuickUps(page.cards);
        }
        catch (err) {
            const message: string = err instanceof Error ? err.message : '加载失败，请稍后重试';
            if (message.indexOf('未登录') >= 0) {
                this.needLogin = true;
            }
            else {
                this.errorText = message;
            }
        }
        finally {
            this.loading = false;
            this.refreshing = false;
        }
    }
    /** 快捷 UP 行：优先 /dynamic/uplist，不足上限的部分用已加载动态里的作者去重补足 */
    private async loadQuickUps(cards: Array<DynamicCard>): Promise<void> {
        if (this.quickFetching) {
            return;
        }
        this.quickFetching = true;
        try {
            const want: number = this.fetchLimit();
            const ups: Array<QuickUp> = await DynamicService.quickUps(want);
            if (ups.length < want) {
                const fallback: Array<QuickUp> = DynamicService.quickUpsFromCards(cards, want);
                for (let i = 0; i < fallback.length && ups.length < want; i++) {
                    let exists: boolean = false;
                    for (let j = 0; j < ups.length; j++) {
                        if (ups[j].mid === fallback[i].mid) {
                            exists = true;
                            break;
                        }
                    }
                    if (!exists) {
                        ups.push(fallback[i]);
                    }
                }
            }
            this.quickUps = ups;
            this.quickFetched = true;
        }
        finally {
            this.quickFetching = false;
        }
    }
    private ensureQuickUps(): void {
        if (this.needLogin || this.quickFetched || this.quickFetching) {
            return;
        }
        this.loadQuickUps(this.mixedItems);
    }
    private async loadMore(): Promise<void> {
        if (this.loadingMore || this.loading || !this.hasMore || this.needLogin || this.nextOffset.length === 0) {
            return;
        }
        this.loadingMore = true;
        const filtering: boolean = this.activeMid > 0;
        try {
            const page: DynamicPageData = filtering
                ? await DynamicService.loadSpacePage(this.activeMid, this.nextOffset)
                : await DynamicService.loadPage(this.nextOffset);
            const appended: Array<DynamicCard> = this.appendUnique(this.items, page.cards);
            this.items = appended;
            if (page.offset.length > 0) {
                this.nextOffset = page.offset;
            }
            this.hasMore = page.hasMore && page.cards.length > 0;
            if (filtering) {
                this.saveUpCache(this.activeMid, appended, this.nextOffset, this.hasMore);
            }
            else {
                this.mixedItems = appended;
                this.mixedOffset = this.nextOffset;
                this.mixedHasMore = this.hasMore;
                // 翻页后可能出现新作者：uplist 给不满上限时继续补足快捷头像
                this.mergeQuickUpsFromCards();
            }
        }
        catch (err) {
            this.hasMore = false;
        }
        finally {
            this.loadingMore = false;
        }
    }
    /** 用已加载动态里的作者补足快捷头像（不改动已有顺序，只追加缺的） */
    private mergeQuickUpsFromCards(): void {
        const want: number = this.fetchLimit();
        if (this.quickUps.length >= want) {
            return;
        }
        const fallback: Array<QuickUp> = DynamicService.quickUpsFromCards(this.items, want);
        const next: Array<QuickUp> = this.quickUps.slice();
        for (let i = 0; i < fallback.length && next.length < want; i++) {
            let exists: boolean = false;
            for (let j = 0; j < next.length; j++) {
                if (next[j].mid === fallback[i].mid) {
                    exists = true;
                    break;
                }
            }
            if (!exists) {
                next.push(fallback[i]);
            }
        }
        if (next.length > this.quickUps.length) {
            this.quickUps = next;
        }
    }
    private appendUnique(base: Array<DynamicCard>, more: Array<DynamicCard>): Array<DynamicCard> {
        const appended: Array<DynamicCard> = base.slice();
        for (let i = 0; i < more.length; i++) {
            let duplicated: boolean = false;
            for (let j = 0; j < appended.length; j++) {
                if (appended[j].id === more[i].id) {
                    duplicated = true;
                    break;
                }
            }
            if (!duplicated) {
                appended.push(more[i]);
            }
        }
        return appended;
    }
    /** 点快捷头像：只看该 UP；再点一次恢复混排 */
    private async pickUp(mid: number): Promise<void> {
        const target: number = this.activeMid === mid ? 0 : mid;
        if (target === this.activeMid) {
            return;
        }
        // 先把当前列表存回它自己的缓存槽，切回来才能秒开
        this.stashCurrent();
        this.activeMid = target;
        if (target === 0) {
            if (this.mixedItems.length > 0) {
                this.items = this.mixedItems;
                this.nextOffset = this.mixedOffset;
                this.hasMore = this.mixedHasMore;
                this.errorText = '';
                this.scrollToTopSoon();
                return;
            }
            this.items = [];
            this.nextOffset = '';
            this.hasMore = true;
            await this.loadFirstPage();
            this.scrollToTopSoon();
            return;
        }
        // 关键：缓存按 mid 取，不能拿「上一个看过的 UP」的列表顶上
        const cached: UpPageCache | undefined = this.upCache.get(target);
        if (cached !== undefined && cached.items.length > 0) {
            this.items = cached.items;
            this.nextOffset = cached.offset;
            this.hasMore = cached.hasMore;
            this.errorText = '';
            this.scrollToTopSoon();
            return;
        }
        await this.loadFiltered(target);
        this.scrollToTopSoon();
    }
    /** 把当前列表存回它所属的缓存槽（混排 / 某个 UP） */
    private stashCurrent(): void {
        // 空列表 / 出错时不覆盖缓存：下拉失败一次不该把本来正常的缓存清空
        if (this.items.length === 0) {
            return;
        }
        if (this.activeMid === 0) {
            this.mixedItems = this.items;
            this.mixedOffset = this.nextOffset;
            this.mixedHasMore = this.hasMore;
            return;
        }
        this.saveUpCache(this.activeMid, this.items, this.nextOffset, this.hasMore);
    }
    private saveUpCache(mid: number, items: Array<DynamicCard>, offset: string, hasMore: boolean): void {
        if (mid <= 0) {
            return;
        }
        this.upCache.set(mid, new UpPageCache(items, offset, hasMore));
    }
    /**
     * 切完筛选把列表带回顶部。
     *
     * 延后一拍再滚：状态刚改完时 List 还在用旧内容量高度，立刻滚会被下一次布局吃掉，
     * 表现就是「头像选中了，下方看着还停在原来的位置」。
     */
    private scrollToTopSoon(): void {
        setTimeout(() => {
            this.scroller.scrollEdge(Edge.Top);
        }, 30);
    }
    private async loadFiltered(mid: number): Promise<void> {
        this.items = [];
        this.nextOffset = '';
        this.hasMore = true;
        this.loading = true;
        this.errorText = '';
        try {
            const page: DynamicPageData = await DynamicService.loadSpacePage(mid, '');
            // 不管用户有没有切走，结果都先存进它自己的槽
            this.saveUpCache(mid, page.cards, page.offset, page.hasMore);
            if (this.activeMid !== mid) {
                return;
            }
            this.items = page.cards;
            this.nextOffset = page.offset;
            this.hasMore = page.hasMore;
        }
        catch (err) {
            if (this.activeMid === mid) {
                this.errorText = err instanceof Error ? err.message : '加载该 UP 的动态失败';
            }
        }
        finally {
            this.loading = false;
            this.refreshing = false;
        }
    }
    private openLogin(): void {
        if (this.pathStack !== undefined) {
            this.pathStack.pushPathByName('login', '');
        }
    }
    private openUser(mid: number): void {
        if (this.pathStack !== undefined && mid > 0) {
            pushParamPage(this.pathStack, 'user', new UserOpenParam(mid));
        }
    }
    private openVideo(video: VideoCard, focusComment: boolean): void {
        if (this.pathStack === undefined) {
            return;
        }
        const param: VideoOpenParam = new VideoOpenParam(video.bvid, video.aid, video.cid);
        param.focusComment = focusComment;
        pushParamPage(this.pathStack, 'video', param);
    }
    /** 点赞：先乐观更新，失败回滚并提示（未登录直接引导登录） */
    private async toggleLike(card: DynamicCard): Promise<void> {
        if (!AuthService.isLogin()) {
            this.toast('请先登录后再点赞');
            return;
        }
        const next: boolean = !card.liked;
        this.setLiked(card.id, next);
        try {
            await DynamicService.setLike(card.id, next);
        }
        catch (err) {
            this.setLiked(card.id, !next);
            this.toast(err instanceof Error ? err.message : '点赞失败');
        }
    }
    /** 就地更新点赞态。ForEach 的键里带了点赞态，因此改完必须换数组引用触发重建 */
    private setLiked(id: string, liked: boolean): void {
        const next: Array<DynamicCard> = this.items.slice();
        for (let i = 0; i < next.length; i++) {
            if (next[i].id === id) {
                next[i].liked = liked;
                break;
            }
        }
        this.items = next;
        if (this.activeMid === 0) {
            this.mixedItems = next;
        }
        else {
            this.saveUpCache(this.activeMid, next, this.nextOffset, this.hasMore);
        }
    }
    private onComment(card: DynamicCard): void {
        if (card.kind === 'video' && card.video !== null) {
            this.openVideo(card.video as VideoCard, true);
            return;
        }
        this.toast('这条动态还没有接入评论区');
    }
    private onForward(card: DynamicCard): void {
        // 个人动态发布页尚未接入，先占位说明，避免误以为没响应
        this.toast('转发到我的动态：发布页尚未接入，先占位');
    }
    private onShare(card: DynamicCard): void {
        if (card.kind === 'video' && card.video !== null) {
            const video: VideoCard = card.video as VideoCard;
            const title: string = video.title.length > 0 ? video.title : `${card.authorName}的投稿`;
            const url: string = video.bvid.length > 0 ? `https://www.bilibili.com/video/${video.bvid}` : '';
            this.share(title, url);
            return;
        }
        this.share(`${card.authorName}的动态`, `https://t.bilibili.com/${card.id}`);
    }
    /** 优先系统分享面板；面板调不起来时退化为「复制链接」，保证按钮总有反馈 */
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
            const context = this.getUIContext().getHostContext() as common.UIAbilityContext;
            await controller.show(context, {
                previewMode: systemShare.SharePreviewMode.DEFAULT,
                selectionMode: systemShare.SelectionMode.SINGLE
            });
        }
        catch (err) {
            console.warn(`MuLiDynamic share failed: ${String(err)}`);
            this.copyLink(url.length > 0 ? url : title);
        }
    }
    private copyLink(text: string): void {
        try {
            const data: pasteboard.PasteData = pasteboard.createData(pasteboard.MIMETYPE_TEXT_PLAIN, text);
            pasteboard.getSystemPasteboard().setData(data).then(() => {
                this.toast('链接已复制，可粘贴分享');
            }).catch(() => {
                this.toast('复制失败，请手动分享');
            });
        }
        catch (err) {
            this.toast('复制失败，请手动分享');
        }
    }
    private toast(text: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: text, duration: 1800 });
        }
        catch (err) {
            // 提示失败不影响主流程
        }
    }
    private activeUpName(): string {
        for (let i = 0; i < this.quickUps.length; i++) {
            if (this.quickUps[i].mid === this.activeMid) {
                return this.quickUps[i].name;
            }
        }
        return '';
    }
    loginGuide(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.width('100%');
            Column.padding({ top: 90, bottom: 80 });
            Column.justifyContent(FlexAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831250, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(44);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('登录后查看动态');
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('关注的人发布了什么，登录沐哩即可同步');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.textAlign(TextAlign.Center);
            Text.padding({ left: PAGE_PADDING * 2, right: PAGE_PADDING * 2 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.margin({ top: 6 });
            Row.onClick(() => {
                this.openLogin();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('扫码登录');
            Text.fontSize(14);
            Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ left: 26, right: 26, top: 9, bottom: 9 });
            Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.borderRadius(19);
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
    }
    /** 首位「综合」入口：恢复默认混排（头像本体在 QuickUpCell 里，mid 传 0） */
    mixedCell(parent = null) {
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new QuickUpCell(this, {
                        mid: 0,
                        name: '综合',
                        face: '',
                        hasUpdate: false,
                        onPick: () => {
                            this.pickUp(0);
                        }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/DynamicPage.ets", line: 537, col: 5 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            mid: 0,
                            name: '综合',
                            face: '',
                            hasUpdate: false,
                            onPick: () => {
                                this.pickUp(0);
                            }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        mid: 0,
                        name: '综合',
                        face: '',
                        hasUpdate: false
                    });
                }
            }, { name: "QuickUpCell" });
        }
    }
    /** 单个 UP 头像（头像本体在 QuickUpCell，这里只负责绑回调） */
    upCell(up: QuickUp, parent = null) {
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new QuickUpCell(this, {
                        mid: up.mid,
                        name: up.name,
                        face: up.face,
                        hasUpdate: up.hasUpdate,
                        onPick: () => {
                            this.pickUp(up.mid);
                        },
                        onOpen: () => {
                            this.openUser(up.mid);
                        }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/DynamicPage.ets", line: 551, col: 5 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            mid: up.mid,
                            name: up.name,
                            face: up.face,
                            hasUpdate: up.hasUpdate,
                            onPick: () => {
                                this.pickUp(up.mid);
                            },
                            onOpen: () => {
                                this.openUser(up.mid);
                            }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        mid: up.mid,
                        name: up.name,
                        face: up.face,
                        hasUpdate: up.hasUpdate
                    });
                }
            }, { name: "QuickUpCell" });
        }
    }
    /**
     * 快捷 UP 主行：横向滚动，列数不设上限，可一直向右滑。
     *
     * 1 行：全部 | UP#0 | UP#1 | …
     * 2 行：第一列 = 全部(上) + UP#0(下)，之后每列两个 UP（UP#1/UP#2、UP#3/UP#4 …），
     *       「全部」下方不再留空。
     * 「左右滑动」始终只沿水平方向，每列头像数由行数决定。
     */
    quickStrip(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.scrollable(ScrollDirection.Horizontal);
            Scroll.scrollBar(BarState.Off);
            Scroll.edgeEffect(EdgeEffect.Spring);
            Scroll.width('100%');
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING, top: 8, bottom: 8 });
            Row.alignItems(VerticalAlign.Top);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.rows() === 2) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 两行：全部独占第一列，下格用下一个 UP 补齐
                        Column.create({ space: 10 });
                        // 两行：全部独占第一列，下格用下一个 UP 补齐
                        Column.alignItems(HorizontalAlign.Center);
                    }, Column);
                    this.mixedCell.bind(this)();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.quickUps.length > 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.upCell.bind(this)(this.quickUps[0]);
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    // 两行：全部独占第一列，下格用下一个 UP 补齐
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.mixedCell.bind(this)();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 按列分组：每列 rows() 个头像（两行模式已从 UP#0 之后分组）
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const column = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 10 });
                    Column.alignItems(HorizontalAlign.Center);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    ForEach.create();
                    const forEachItemGenFunction = _item => {
                        const up = _item;
                        this.upCell.bind(this)(up);
                    };
                    this.forEachUpdateFunction(elmtId, column, forEachItemGenFunction, (up: QuickUp) => `q-${up.mid}-${up.hasUpdate ? 1 : 0}`, false, false);
                }, ForEach);
                ForEach.pop();
                Column.pop();
            };
            this.forEachUpdateFunction(elmtId, this.quickColumns(), forEachItemGenFunction, (column: Array<QuickUp>, index: number) => this.columnKey(column, index), false, true);
        }, ForEach);
        // 按列分组：每列 rows() 个头像（两行模式已从 UP#0 之后分组）
        ForEach.pop();
        Row.pop();
        Scroll.pop();
    }
    /**
     * 列的稳定键：列下标 + 行数 + 选中态 + 该列首个头像。
     *
     * 键里带上数据与选中态，数据变化或切换过滤时整列重建，避免 ForEach 复用旧节点
     * 导致选中边框 / 头像不刷新。
     */
    private columnKey(column: Array<QuickUp>, index: number): string {
        // 只跟数据走：不再带 activeMid。选中态由 QuickUpCell 里的 @Consume 直接刷新，
        // 带上来就会「点一次头像 → 整行 40 个节点全部重建」，那正是切换卡顿的来源。
        let signature: string = '';
        for (let i = 0; i < column.length; i++) {
            signature += `${column[i].mid}${column[i].hasUpdate ? 'u' : ''}_`;
        }
        return `c-${index}-${this.rows()}-${signature}`;
    }
    /**
     * 把 quickUps 按列切分（每列 rows() 个），不再受列数上限约束。
     *
     * 两行模式下「全部」占了第一列的上格，所以从 quickUps[1] 开始两两分组
     * （quickUps[0] 已画在「全部」下方）。
     */
    private quickColumns(): Array<Array<QuickUp>> {
        const columns: Array<Array<QuickUp>> = [];
        const perColumn: number = this.rows();
        const total: number = this.quickUps.length;
        const start: number = perColumn === 2 ? 1 : 0;
        for (let i = start; i < total; i += perColumn) {
            const column: Array<QuickUp> = [];
            for (let j = 0; j < perColumn && i + j < total; j++) {
                column.push(this.quickUps[i + j]);
            }
            columns.push(column);
        }
        return columns;
    }
    /** 只看某个 UP 时，在列表上方给一条可撤销的说明 */
    filterBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING, top: 2, bottom: 8 });
            Row.onClick(() => {
                this.pickUp(0);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`只看 ${this.activeUpName().length > 0 ? this.activeUpName() : '该 UP'}`);
            Text.fontSize(12);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('恢复综合');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831487, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(11);
            SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
    }
    dynamicList(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create({ scroller: this.scroller });
            List.width('100%');
            List.height('100%');
            List.scrollBar(BarState.Off);
            List.edgeEffect(EdgeEffect.Spring);
            List.onScroll(() => {
                ScrollSignal.report(this.scroller);
            });
            List.onReachEnd(() => {
                this.loadMore();
            });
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
                    Row.height(this.topInset);
                }, Row);
                Row.pop();
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            ListItem.pop();
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.needLogin) {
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
                            this.loginGuide.bind(this)();
                            ListItem.pop();
                        };
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        ListItem.pop();
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.quickUps.length > 0) {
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
                                        this.quickStrip.bind(this)();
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
                        if (this.activeMid > 0) {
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
                                        this.filterBar.bind(this)();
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
                        if (this.loading && this.items.length === 0) {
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
                                                    let componentCall = new StateView(this, { kind: 'loading', message: '正在加载动态' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/DynamicPage.ets", line: 696, col: 13 });
                                                    ViewPU.create(componentCall);
                                                    let paramsLambda = () => {
                                                        return {
                                                            kind: 'loading',
                                                            message: '正在加载动态'
                                                        };
                                                    };
                                                    componentCall.paramsGenerator_ = paramsLambda;
                                                }
                                                else {
                                                    this.updateStateVarsOfChildByElmtId(elmtId, {
                                                        kind: 'loading', message: '正在加载动态'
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
                                                    let componentCall = new StateView(this, {
                                                        kind: 'error',
                                                        message: this.errorText,
                                                        hint: '动态接口偶发限流，稍后重试',
                                                        onRetry: () => {
                                                            if (this.activeMid > 0) {
                                                                this.loadFiltered(this.activeMid);
                                                            }
                                                            else {
                                                                this.loadFirstPage();
                                                            }
                                                        }
                                                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/DynamicPage.ets", line: 700, col: 13 });
                                                    ViewPU.create(componentCall);
                                                    let paramsLambda = () => {
                                                        return {
                                                            kind: 'error',
                                                            message: this.errorText,
                                                            hint: '动态接口偶发限流，稍后重试',
                                                            onRetry: () => {
                                                                if (this.activeMid > 0) {
                                                                    this.loadFiltered(this.activeMid);
                                                                }
                                                                else {
                                                                    this.loadFirstPage();
                                                                }
                                                            }
                                                        };
                                                    };
                                                    componentCall.paramsGenerator_ = paramsLambda;
                                                }
                                                else {
                                                    this.updateStateVarsOfChildByElmtId(elmtId, {
                                                        kind: 'error',
                                                        message: this.errorText,
                                                        hint: '动态接口偶发限流，稍后重试'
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
                                                        kind: 'empty',
                                                        message: this.activeMid > 0 ? 'TA 还没有发布动态' : '关注的 UP 还没有新动态',
                                                        hint: '去首页逛逛，关注更多人'
                                                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/DynamicPage.ets", line: 715, col: 13 });
                                                    ViewPU.create(componentCall);
                                                    let paramsLambda = () => {
                                                        return {
                                                            kind: 'empty',
                                                            message: this.activeMid > 0 ? 'TA 还没有发布动态' : '关注的 UP 还没有新动态',
                                                            hint: '去首页逛逛，关注更多人'
                                                        };
                                                    };
                                                    componentCall.paramsGenerator_ = paramsLambda;
                                                }
                                                else {
                                                    this.updateStateVarsOfChildByElmtId(elmtId, {
                                                        kind: 'empty',
                                                        message: this.activeMid > 0 ? 'TA 还没有发布动态' : '关注的 UP 还没有新动态',
                                                        hint: '去首页逛逛，关注更多人'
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
                            this.ifElseBranchUpdateFunction(3, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.items.length > 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    ForEach.create();
                                    const forEachItemGenFunction = _item => {
                                        const card = _item;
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
                                                    // 左右留白由这里统一提供：卡片自身已是 width('100%')，
                                                    // 若卡片再加左右 margin 会溢出被裁（右半边不可见）。
                                                    Column.create();
                                                    // 左右留白由这里统一提供：卡片自身已是 width('100%')，
                                                    // 若卡片再加左右 margin 会溢出被裁（右半边不可见）。
                                                    Column.width('100%');
                                                    // 左右留白由这里统一提供：卡片自身已是 width('100%')，
                                                    // 若卡片再加左右 margin 会溢出被裁（右半边不可见）。
                                                    Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
                                                }, Column);
                                                {
                                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                        if (isInitialRender) {
                                                            let componentCall = new DynamicCardView(this, {
                                                                card: card,
                                                                onCardTap: (item: DynamicCard) => {
                                                                    if (item.kind === 'video' && item.video !== null) {
                                                                        this.openVideo(item.video as VideoCard, false);
                                                                        return;
                                                                    }
                                                                    this.toast('图片 / 文字动态：详情页待建设');
                                                                },
                                                                onAuthorTap: (mid: number) => {
                                                                    this.openUser(mid);
                                                                },
                                                                onLike: (item: DynamicCard) => {
                                                                    this.toggleLike(item);
                                                                },
                                                                onComment: (item: DynamicCard) => {
                                                                    this.onComment(item);
                                                                },
                                                                onForward: (item: DynamicCard) => {
                                                                    this.onForward(item);
                                                                },
                                                                onShare: (item: DynamicCard) => {
                                                                    this.onShare(item);
                                                                }
                                                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/DynamicPage.ets", line: 729, col: 17 });
                                                            ViewPU.create(componentCall);
                                                            let paramsLambda = () => {
                                                                return {
                                                                    card: card,
                                                                    onCardTap: (item: DynamicCard) => {
                                                                        if (item.kind === 'video' && item.video !== null) {
                                                                            this.openVideo(item.video as VideoCard, false);
                                                                            return;
                                                                        }
                                                                        this.toast('图片 / 文字动态：详情页待建设');
                                                                    },
                                                                    onAuthorTap: (mid: number) => {
                                                                        this.openUser(mid);
                                                                    },
                                                                    onLike: (item: DynamicCard) => {
                                                                        this.toggleLike(item);
                                                                    },
                                                                    onComment: (item: DynamicCard) => {
                                                                        this.onComment(item);
                                                                    },
                                                                    onForward: (item: DynamicCard) => {
                                                                        this.onForward(item);
                                                                    },
                                                                    onShare: (item: DynamicCard) => {
                                                                        this.onShare(item);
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
                                                // 左右留白由这里统一提供：卡片自身已是 width('100%')，
                                                // 若卡片再加左右 margin 会溢出被裁（右半边不可见）。
                                                Column.pop();
                                                ListItem.pop();
                                            };
                                            this.observeComponentCreation2(itemCreation2, ListItem);
                                            ListItem.pop();
                                        }
                                    };
                                    this.forEachUpdateFunction(elmtId, this.items, forEachItemGenFunction, (card: DynamicCard) => `${card.id}_${card.liked ? 1 : 0}`, false, false);
                                }, ForEach);
                                ForEach.pop();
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
                                                    {
                                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                            if (isInitialRender) {
                                                                let componentCall = new ListFooter(this, { text: '正在加载更多' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/DynamicPage.ets", line: 762, col: 15 });
                                                                ViewPU.create(componentCall);
                                                                let paramsLambda = () => {
                                                                    return {
                                                                        text: '正在加载更多'
                                                                    };
                                                                };
                                                                componentCall.paramsGenerator_ = paramsLambda;
                                                            }
                                                            else {
                                                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                                                    text: '正在加载更多'
                                                                });
                                                            }
                                                        }, { name: "ListFooter" });
                                                    }
                                                    ListItem.pop();
                                                };
                                                this.observeComponentCreation2(itemCreation2, ListItem);
                                                ListItem.pop();
                                            }
                                        });
                                    }
                                    else if (!this.hasMore) {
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
                                                                let componentCall = new ListFooter(this, { text: '没有更多动态了', showProgress: false }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/DynamicPage.ets", line: 766, col: 15 });
                                                                ViewPU.create(componentCall);
                                                                let paramsLambda = () => {
                                                                    return {
                                                                        text: '没有更多动态了',
                                                                        showProgress: false
                                                                    };
                                                                };
                                                                componentCall.paramsGenerator_ = paramsLambda;
                                                            }
                                                            else {
                                                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                                                    text: '没有更多动态了', showProgress: false
                                                                });
                                                            }
                                                        }, { name: "ListFooter" });
                                                    }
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
                    Row.height(this.breakpoint === 'lg' ? BOTTOM_PAD_LG : BOTTOM_PAD_PHONE);
                }, Row);
                Row.pop();
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            ListItem.pop();
        }
        List.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Refresh.create({ refreshing: { value: this.refreshing, changeEvent: newValue => { this.refreshing = newValue; } } });
            Refresh.width('100%');
            Refresh.height('100%');
            Refresh.onRefreshing(() => {
                this.refreshing = true;
                if (this.activeMid > 0) {
                    // 重拉当前这个 UP：先扔掉它的缓存，避免又拿回旧列表
                    this.upCache.delete(this.activeMid);
                    this.loadFiltered(this.activeMid);
                }
                else {
                    this.mixedItems = [];
                    this.mixedOffset = '';
                    this.mixedHasMore = true;
                    this.nextOffset = '';
                    this.hasMore = true;
                    this.loadFirstPage();
                }
            });
        }, Refresh);
        this.dynamicList.bind(this)();
        Refresh.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
