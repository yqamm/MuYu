if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface RelationPageView_Params {
    pathStack?: NavPathStack | undefined;
    kind?: string;
    mid?: number;
    statusBarH?: number;
    materialLevel?: hdsMaterial.MaterialLevel;
    users?: Array<RelationUser>;
    tags?: Array<FollowTag>;
    tagId?: number;
    loading?: boolean;
    refreshing?: boolean;
    loadingMore?: boolean;
    errorText?: string;
    noteText?: string;
    hasMore?: boolean;
    total?: number;
    loggedIn?: boolean;
    searchVisible?: boolean;
    searchDraft?: string;
    searchActive?: boolean;
    searching?: boolean;
    menuVisible?: boolean;
    groupVisible?: boolean;
    groupName?: string;
    groupBusy?: boolean;
    loginTick?: number;
    pendingMids?: Array<number>;
    page?: number;
    searchBackup?: Array<RelationUser>;
    searchBackupMore?: boolean;
    scroller?: Scroller;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { LengthMetrics } from "@ohos:arkui.node";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { shortCount } from "@normalized:N&&&entry/src/main/ets/common/Format&";
import { UserOpenParam } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { FollowTag, RelationPage, RelationUser } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { SpaceService } from "@normalized:N&&&entry/src/main/ets/services/SpaceService&";
import { AuthService } from "@normalized:N&&&entry/src/main/ets/services/AuthService&";
import { LibraryService } from "@normalized:N&&&entry/src/main/ets/services/LibraryService&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
const ROW_AVATAR: number = 46;
const ROW_HEIGHT: number = 72;
const SEARCH_INPUT_ID: string = 'muli_relation_search_input';
const MENU_W: number = 200;
const TAG_ALL: number = 0;
const KIND_FOLLOWING: string = 'following';
const KIND_FANS: string = 'fans';
/** 「全部」那个胶囊：接口不返回，本地补一条（tagid=0 表示不带 tagid 查询） */
function tagAll(): FollowTag {
    return { tagid: TAG_ALL, name: '全部', count: 0 };
}
export class RelationPageView extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__kind = new SynchedPropertySimpleOneWayPU(params.kind, this, "kind");
        this.__mid = new SynchedPropertySimpleOneWayPU(params.mid, this, "mid");
        this.__statusBarH = new SynchedPropertySimpleOneWayPU(params.statusBarH, this, "statusBarH");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.__users = new ObservedPropertyObjectPU([], this, "users");
        this.__tags = new ObservedPropertyObjectPU([], this, "tags");
        this.__tagId = new ObservedPropertySimplePU(TAG_ALL, this, "tagId");
        this.__loading = new ObservedPropertySimplePU(true, this, "loading");
        this.__refreshing = new ObservedPropertySimplePU(false, this, "refreshing");
        this.__loadingMore = new ObservedPropertySimplePU(false, this, "loadingMore");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__noteText = new ObservedPropertySimplePU('', this, "noteText");
        this.__hasMore = new ObservedPropertySimplePU(false, this, "hasMore");
        this.__total = new ObservedPropertySimplePU(0, this, "total");
        this.__loggedIn = new ObservedPropertySimplePU(false, this, "loggedIn");
        this.__searchVisible = new ObservedPropertySimplePU(false, this, "searchVisible");
        this.__searchDraft = new ObservedPropertySimplePU('', this, "searchDraft");
        this.__searchActive = new ObservedPropertySimplePU(false, this, "searchActive");
        this.__searching = new ObservedPropertySimplePU(false, this, "searching");
        this.__menuVisible = new ObservedPropertySimplePU(false, this, "menuVisible");
        this.__groupVisible = new ObservedPropertySimplePU(false, this, "groupVisible");
        this.__groupName = new ObservedPropertySimplePU('', this, "groupName");
        this.__groupBusy = new ObservedPropertySimplePU(false, this, "groupBusy");
        this.__loginTick = this.createStorageLink('loginTick', 0, "loginTick");
        this.__pendingMids = new ObservedPropertyObjectPU([], this, "pendingMids");
        this.page = 1;
        this.searchBackup = [];
        this.searchBackupMore = false;
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.declareWatch("loginTick", this.onLoginTick);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: RelationPageView_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.kind === undefined) {
            this.__kind.set(KIND_FOLLOWING);
        }
        if (params.mid === undefined) {
            this.__mid.set(0);
        }
        if (params.statusBarH === undefined) {
            this.__statusBarH.set(32);
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.users !== undefined) {
            this.users = params.users;
        }
        if (params.tags !== undefined) {
            this.tags = params.tags;
        }
        if (params.tagId !== undefined) {
            this.tagId = params.tagId;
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
        if (params.total !== undefined) {
            this.total = params.total;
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
        if (params.menuVisible !== undefined) {
            this.menuVisible = params.menuVisible;
        }
        if (params.groupVisible !== undefined) {
            this.groupVisible = params.groupVisible;
        }
        if (params.groupName !== undefined) {
            this.groupName = params.groupName;
        }
        if (params.groupBusy !== undefined) {
            this.groupBusy = params.groupBusy;
        }
        if (params.pendingMids !== undefined) {
            this.pendingMids = params.pendingMids;
        }
        if (params.page !== undefined) {
            this.page = params.page;
        }
        if (params.searchBackup !== undefined) {
            this.searchBackup = params.searchBackup;
        }
        if (params.searchBackupMore !== undefined) {
            this.searchBackupMore = params.searchBackupMore;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: RelationPageView_Params) {
        this.__kind.reset(params.kind);
        this.__mid.reset(params.mid);
        this.__statusBarH.reset(params.statusBarH);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__kind.purgeDependencyOnElmtId(rmElmtId);
        this.__mid.purgeDependencyOnElmtId(rmElmtId);
        this.__statusBarH.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__users.purgeDependencyOnElmtId(rmElmtId);
        this.__tags.purgeDependencyOnElmtId(rmElmtId);
        this.__tagId.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__loadingMore.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__noteText.purgeDependencyOnElmtId(rmElmtId);
        this.__hasMore.purgeDependencyOnElmtId(rmElmtId);
        this.__total.purgeDependencyOnElmtId(rmElmtId);
        this.__loggedIn.purgeDependencyOnElmtId(rmElmtId);
        this.__searchVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__searchDraft.purgeDependencyOnElmtId(rmElmtId);
        this.__searchActive.purgeDependencyOnElmtId(rmElmtId);
        this.__searching.purgeDependencyOnElmtId(rmElmtId);
        this.__menuVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__groupVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__groupName.purgeDependencyOnElmtId(rmElmtId);
        this.__groupBusy.purgeDependencyOnElmtId(rmElmtId);
        this.__loginTick.purgeDependencyOnElmtId(rmElmtId);
        this.__pendingMids.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__kind.aboutToBeDeleted();
        this.__mid.aboutToBeDeleted();
        this.__statusBarH.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        this.__users.aboutToBeDeleted();
        this.__tags.aboutToBeDeleted();
        this.__tagId.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__refreshing.aboutToBeDeleted();
        this.__loadingMore.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__noteText.aboutToBeDeleted();
        this.__hasMore.aboutToBeDeleted();
        this.__total.aboutToBeDeleted();
        this.__loggedIn.aboutToBeDeleted();
        this.__searchVisible.aboutToBeDeleted();
        this.__searchDraft.aboutToBeDeleted();
        this.__searchActive.aboutToBeDeleted();
        this.__searching.aboutToBeDeleted();
        this.__menuVisible.aboutToBeDeleted();
        this.__groupVisible.aboutToBeDeleted();
        this.__groupName.aboutToBeDeleted();
        this.__groupBusy.aboutToBeDeleted();
        this.__loginTick.aboutToBeDeleted();
        this.__pendingMids.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    /** 'following' = 关注，'fans' = 粉丝 */
    private __kind: SynchedPropertySimpleOneWayPU<string>;
    get kind() {
        return this.__kind.get();
    }
    set kind(newValue: string) {
        this.__kind.set(newValue);
    }
    /** 看谁的列表：0 表示自己 */
    private __mid: SynchedPropertySimpleOneWayPU<number>;
    get mid() {
        return this.__mid.get();
    }
    set mid(newValue: number) {
        this.__mid.set(newValue);
    }
    /** 状态栏高度（vp）：搜索条铺到状态栏下面用 */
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
    private __users: ObservedPropertyObjectPU<Array<RelationUser>>;
    get users() {
        return this.__users.get();
    }
    set users(newValue: Array<RelationUser>) {
        this.__users.set(newValue);
    }
    private __tags: ObservedPropertyObjectPU<Array<FollowTag>>;
    get tags() {
        return this.__tags.get();
    }
    set tags(newValue: Array<FollowTag>) {
        this.__tags.set(newValue);
    }
    private __tagId: ObservedPropertySimplePU<number>;
    get tagId() {
        return this.__tagId.get();
    }
    set tagId(newValue: number) {
        this.__tagId.set(newValue);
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
    private __total: ObservedPropertySimplePU<number>;
    get total() {
        return this.__total.get();
    }
    set total(newValue: number) {
        this.__total.set(newValue);
    }
    private __loggedIn: ObservedPropertySimplePU<boolean>;
    get loggedIn() {
        return this.__loggedIn.get();
    }
    set loggedIn(newValue: boolean) {
        this.__loggedIn.set(newValue);
    }
    private __searchVisible: ObservedPropertySimplePU<boolean>;
    get searchVisible() {
        return this.__searchVisible.get();
    }
    set searchVisible(newValue: boolean) {
        this.__searchVisible.set(newValue);
    }
    private __searchDraft: ObservedPropertySimplePU<string>;
    get searchDraft() {
        return this.__searchDraft.get();
    }
    set searchDraft(newValue: string) {
        this.__searchDraft.set(newValue);
    }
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
    private __menuVisible: ObservedPropertySimplePU<boolean>;
    get menuVisible() {
        return this.__menuVisible.get();
    }
    set menuVisible(newValue: boolean) {
        this.__menuVisible.set(newValue);
    }
    private __groupVisible: ObservedPropertySimplePU<boolean>;
    get groupVisible() {
        return this.__groupVisible.get();
    }
    set groupVisible(newValue: boolean) {
        this.__groupVisible.set(newValue);
    }
    private __groupName: ObservedPropertySimplePU<string>;
    get groupName() {
        return this.__groupName.get();
    }
    set groupName(newValue: string) {
        this.__groupName.set(newValue);
    }
    private __groupBusy: ObservedPropertySimplePU<boolean>;
    get groupBusy() {
        return this.__groupBusy.get();
    }
    set groupBusy(newValue: boolean) {
        this.__groupBusy.set(newValue);
    }
    private __loginTick: ObservedPropertyAbstractPU<number>;
    get loginTick() {
        return this.__loginTick.get();
    }
    set loginTick(newValue: number) {
        this.__loginTick.set(newValue);
    }
    /** 正在提交关注请求的 mid 集合（防止连点） */
    private __pendingMids: ObservedPropertyObjectPU<Array<number>>;
    get pendingMids() {
        return this.__pendingMids.get();
    }
    set pendingMids(newValue: Array<number>) {
        this.__pendingMids.set(newValue);
    }
    private page: number;
    private searchBackup: Array<RelationUser>;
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
    private toast(text: string): void {
        this.getUIContext().getPromptAction().showToast({ message: text, duration: 1600 });
    }
    private titleText(): string {
        // 选中某个分组时标题显示分组名，比「关注」更有信息量（V2.1.8 实测后补）
        if (this.isFollowingKind() && this.tagId !== TAG_ALL) {
            const tagName: string = this.tagNameOf(this.tagId);
            if (tagName.length > 0) {
                return this.total > 0 ? `${tagName} · ${shortCount(this.total)}` : tagName;
            }
        }
        if (this.kind === KIND_FANS) {
            return this.total > 0 ? `粉丝 · ${shortCount(this.total)}` : '粉丝';
        }
        return this.total > 0 ? `关注 · ${shortCount(this.total)}` : '关注';
    }
    private tagNameOf(tagId: number): string {
        for (let i = 0; i < this.tags.length; i++) {
            if (this.tags[i].tagid === tagId) {
                return this.tags[i].name;
            }
        }
        return '';
    }
    /** 空列表文案：分组里没人要跟「还没关注任何人」区分开 */
    private emptyMessage(): string {
        if (this.kind === KIND_FANS) {
            return '还没有粉丝';
        }
        if (this.tagId !== TAG_ALL) {
            return '这个分组里还没有人';
        }
        return '还没有关注任何人';
    }
    private emptyHint(): string {
        if (this.kind !== KIND_FANS && this.tagId !== TAG_ALL) {
            // 分组里的人是在 UP 主页「分组」面板里加进去的，这里给个指路文案
            return '进 UP 主主页点「分组」把人加进来';
        }
        return '';
    }
    private isFollowingKind(): boolean {
        return this.kind !== KIND_FANS;
    }
    /** 目标 mid：0 表示看自己的，用本地登录态补上 */
    private targetMid(): number {
        if (this.mid > 0) {
            return this.mid;
        }
        return LibraryService.mid();
    }
    /** 当前 tab 的人数：分组接口不返 total，用它兜住标题里的数字 */
    private tagCountOf(tagId: number): number {
        if (tagId === TAG_ALL) {
            return 0;
        }
        for (let i = 0; i < this.tags.length; i++) {
            if (this.tags[i].tagid === tagId) {
                return this.tags[i].count;
            }
        }
        return 0;
    }
    /** 分组接口不返回 attribute：看自己的关注列表时把整页标记成已关注 */
    private markAllFollowed(): void {
        const next: Array<RelationUser> = [];
        for (let i = 0; i < this.users.length; i++) {
            const user: RelationUser = this.users[i];
            if (!user.followed) {
                user.followed = true;
            }
            next.push(user);
        }
        this.users = next;
    }
    private async loadFirst(): Promise<void> {
        const target: number = this.targetMid();
        if (target <= 0) {
            this.users = [];
            this.loading = false;
            this.errorText = '账号未登录，请先登录';
            return;
        }
        this.loading = this.users.length === 0;
        this.errorText = '';
        this.noteText = '';
        this.page = 1;
        try {
            if (this.isFollowingKind()) {
                const tags: Array<FollowTag> = [tagAll()];
                try {
                    const raw: Array<FollowTag> = await SpaceService.followTags();
                    for (let i = 0; i < raw.length; i++) {
                        // 接口自己会带一条 tagid=0 的「全部」，上面的 tagAll() 已经补过了，跳过免得重复
                        if (raw[i].tagid !== TAG_ALL && raw[i].name.length > 0) {
                            tags.push(raw[i]);
                        }
                    }
                }
                catch (err) {
                    // 分组拉不到不影响看列表，全部 tab 兜着用
                }
                this.tags = tags;
                const pageData: RelationPage = await SpaceService.followings(target, this.tagId, 1);
                this.users = pageData.items;
                // 分组接口（/x/relation/tag）不返回 total，退回分组自带的人数，
                // 否则标题会掉成光秃秃的「关注」（V2.1.8 修）
                this.total = pageData.total > 0 ? pageData.total : this.tagCountOf(this.tagId);
                // 分组接口也不返回 attribute，看自己的关注列表时列表里的人必然是已关注，
                // 不补一下右侧会全显示成「关注」按钮（V2.1.8 修）
                if (SpaceService.isSelf(target)) {
                    this.markAllFollowed();
                }
                this.hasMore = pageData.hasMore;
            }
            else {
                this.tags = [];
                this.tagId = TAG_ALL;
                const pageData: RelationPage = await SpaceService.followers(target, 1);
                this.users = pageData.items;
                this.total = pageData.total;
                this.hasMore = pageData.hasMore;
            }
            if (this.isFollowingKind() && this.total === 0 && this.users.length === 0) {
                // 空态文案交给 emptyMessage()，这里不再重复写 noteText
                this.noteText = '';
            }
        }
        catch (err) {
            this.errorText = err instanceof Error ? err.message : '列表加载失败';
        }
        finally {
            this.loading = false;
            this.refreshing = false;
        }
    }
    private async loadMore(): Promise<void> {
        if (!this.hasMore || this.loadingMore || this.loading || this.searchActive) {
            return;
        }
        const target: number = this.targetMid();
        if (target <= 0) {
            return;
        }
        this.loadingMore = true;
        try {
            const next: number = this.page + 1;
            const pageData: RelationPage = this.isFollowingKind()
                ? await SpaceService.followings(target, this.tagId, next)
                : await SpaceService.followers(target, next);
            const seen: Array<number> = [];
            for (let i = 0; i < this.users.length; i++) {
                seen.push(this.users[i].mid);
            }
            const merged: Array<RelationUser> = this.users.slice();
            for (let i = 0; i < pageData.items.length; i++) {
                const user: RelationUser = pageData.items[i];
                if (seen.indexOf(user.mid) < 0) {
                    seen.push(user.mid);
                    merged.push(user);
                }
            }
            this.users = merged;
            this.page = next;
            this.hasMore = pageData.hasMore;
            if (this.isFollowingKind() && this.tagId !== TAG_ALL && SpaceService.isSelf(target)) {
                this.markAllFollowed();
            }
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '加载更多失败');
        }
        finally {
            this.loadingMore = false;
        }
    }
    private async pickTag(tagId: number): Promise<void> {
        if (this.tagId === tagId) {
            return;
        }
        this.tagId = tagId;
        this.users = [];
        this.searchActive = false;
        this.hasMore = false;
        this.scroller.scrollEdge(Edge.Top);
        await this.loadFirst();
    }
    private openSearch(): void {
        if (this.searchVisible) {
            return;
        }
        this.getUIContext().animateTo({ duration: 180, curve: Curve.FastOutSlowIn }, () => {
            this.searchVisible = true;
        });
        setTimeout(() => {
            try {
                this.getUIContext().getFocusController().requestFocus(SEARCH_INPUT_ID);
            }
            catch (err) {
                // 聚焦失败不影响手动点输入框
            }
        }, 80);
    }
    private closeSearch(): void {
        this.getUIContext().animateTo({ duration: 160, curve: Curve.FastOutSlowIn }, () => {
            this.searchVisible = false;
        });
        this.clearSearch();
    }
    private async runSearch(): Promise<void> {
        const word: string = this.searchDraft.trim();
        if (word.length === 0) {
            this.clearSearch();
            return;
        }
        if (!this.searchActive) {
            this.searchBackup = this.users.slice();
            this.searchBackupMore = this.hasMore;
        }
        this.searching = true;
        const lower: string = word.toLowerCase();
        const hits: Array<RelationUser> = [];
        for (let i = 0; i < this.searchBackup.length; i++) {
            const user: RelationUser = this.searchBackup[i];
            if (user.name.toLowerCase().indexOf(lower) >= 0 ||
                user.sign.toLowerCase().indexOf(lower) >= 0) {
                hits.push(user);
            }
        }
        this.users = hits;
        this.hasMore = false;
        this.searching = false;
        this.searchActive = true;
        this.scroller.scrollEdge(Edge.Top);
        this.toast(hits.length > 0 ? `在已加载的列表里找到 ${hits.length} 位`
            : `已加载的列表里没有匹配「${word}」的用户`);
    }
    private clearSearch(): void {
        this.searchDraft = '';
        if (!this.searchActive) {
            return;
        }
        this.users = this.searchBackup;
        this.hasMore = this.searchBackupMore;
        this.searchActive = false;
        this.scroller.scrollEdge(Edge.Top);
    }
    private openMenu(): void {
        if (this.menuVisible) {
            return;
        }
        this.getUIContext().animateTo({ duration: 140, curve: Curve.FastOutSlowIn }, () => {
            this.menuVisible = true;
        });
    }
    private closeMenu(): void {
        if (!this.menuVisible) {
            return;
        }
        this.getUIContext().animateTo({ duration: 140, curve: Curve.FastOutSlowIn }, () => {
            this.menuVisible = false;
        });
    }
    private openGroupSheet(): void {
        this.closeMenu();
        this.groupName = '';
        this.groupVisible = true;
    }
    private async saveGroup(): Promise<void> {
        const name: string = this.groupName.trim();
        if (name.length === 0) {
            this.toast('分组名称不能为空');
            return;
        }
        if (this.groupBusy) {
            return;
        }
        this.groupBusy = true;
        try {
            const tagId: number = await SpaceService.createTag(name);
            this.groupVisible = false;
            this.toast(`已新建分组「${name}」`);
            if (tagId > 0) {
                const tags: Array<FollowTag> = this.tags.slice();
                tags.push({ tagid: tagId, name: name, count: 0 });
                this.tags = tags;
            }
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '新建分组失败');
        }
        finally {
            this.groupBusy = false;
        }
    }
    private isPending(mid: number): boolean {
        return this.pendingMids.indexOf(mid) >= 0;
    }
    /** 关注 / 取消关注：先乐观翻转让位，失败再回滚 */
    private async toggleFollow(user: RelationUser): Promise<void> {
        if (!this.loggedIn) {
            this.toast('请先登录后再关注');
            return;
        }
        if (user.mid <= 0 || this.isPending(user.mid)) {
            return;
        }
        const next: boolean = !user.followed;
        const pending: Array<number> = this.pendingMids.slice();
        pending.push(user.mid);
        this.pendingMids = pending;
        const users: Array<RelationUser> = this.users.slice();
        for (let i = 0; i < users.length; i++) {
            if (users[i].mid === user.mid) {
                users[i].followed = next;
            }
        }
        this.users = users;
        try {
            await SpaceService.setFollow(user.mid, next);
            this.toast(next ? '已关注' : '已取消关注');
        }
        catch (err) {
            const back: Array<RelationUser> = this.users.slice();
            for (let i = 0; i < back.length; i++) {
                if (back[i].mid === user.mid) {
                    back[i].followed = !next;
                }
            }
            this.users = back;
            this.toast(err instanceof Error ? err.message : '操作失败');
        }
        finally {
            const rest: Array<number> = [];
            for (let i = 0; i < this.pendingMids.length; i++) {
                if (this.pendingMids[i] !== user.mid) {
                    rest.push(this.pendingMids[i]);
                }
            }
            this.pendingMids = rest;
        }
    }
    private openUser(user: RelationUser): void {
        if (this.pathStack === undefined || user.mid <= 0) {
            return;
        }
        pushParamPage(this.pathStack, 'user', new UserOpenParam(user.mid));
    }
    private openLogin(): void {
        if (this.pathStack !== undefined) {
            this.pathStack.pushPathByName('login', '');
        }
    }
    private subLine(user: RelationUser): string {
        if (user.sign.length > 0) {
            return user.sign;
        }
        return user.follower > 0 ? `${shortCount(user.follower)} 粉丝` : '';
    }
    // ---------------- 搜索条 ----------------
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
            TextInput.create({ placeholder: '在已加载的列表里搜昵称', text: this.searchDraft });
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
    // ---------------- 分组 tabs ----------------
    tagChip(chip: FollowTag, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.height(32);
            Row.padding({ left: 14, right: 14 });
            Row.backgroundColor(this.tagId === chip.tagid ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(16);
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.pickTag(chip.tagid);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(chip.name);
            Text.fontSize(13);
            Text.fontWeight(this.tagId === chip.tagid ? FontWeight.Medium : FontWeight.Normal);
            Text.fontColor(this.tagId === chip.tagid
                ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Row.pop();
    }
    tagStrip(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.scrollable(ScrollDirection.Horizontal);
            Scroll.scrollBar(BarState.Off);
            Scroll.width('100%');
            Scroll.height(48);
            Scroll.align(Alignment.Start);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const chip = _item;
                this.tagChip.bind(this)(chip);
            };
            this.forEachUpdateFunction(elmtId, this.tags, forEachItemGenFunction, (chip: FollowTag) => `tag_${chip.tagid}_${this.tagId === chip.tagid ? 1 : 0}`, false, false);
        }, ForEach);
        ForEach.pop();
        Row.pop();
        Scroll.pop();
    }
    // ---------------- 行 ----------------
    userRow(user: RelationUser, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.height(ROW_HEIGHT);
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.openUser(user);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(user.face.length > 0 ? user.face : { "id": 16777256, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.width(ROW_AVATAR);
            Image.height(ROW_AVATAR);
            Image.borderRadius(ROW_AVATAR / 2);
            Image.objectFit(ImageFit.Cover);
            Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(user.name);
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (user.official.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(user.official);
                        Text.fontSize(9);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 4, right: 4, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(3);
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
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.subLine(user).length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.subLine(user));
                        Text.width('100%');
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(1);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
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
            Row.create();
            Row.height(30);
            Row.padding({ left: 14, right: 14 });
            Row.backgroundColor(user.followed ? { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(15);
            Row.justifyContent(FlexAlign.Center);
            Row.onClick(() => {
                this.toggleFollow(user);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isPending(user.mid)) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.width(16);
                        LoadingProgress.height(16);
                        LoadingProgress.color(user.followed ? { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, LoadingProgress);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(user.followed ? '已关注' : '关注');
                        Text.fontSize(12);
                        Text.fontColor(user.followed ? { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                });
            }
        }, If);
        If.pop();
        Row.pop();
        Row.pop();
    }
    // ---------------- 列表 ----------------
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
            Text.create(this.kind === KIND_FANS ? '登录后查看粉丝' : '登录后查看关注');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const user = _item;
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
                        this.userRow.bind(this)(user);
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(itemCreation2, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(elmtId, this.users, forEachItemGenFunction, (user: RelationUser, index: number) => `${index}_${user.mid}_${user.followed ? 1 : 0}`, false, true);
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
                                Text.fontSize(12);
                                Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                Text.textAlign(TextAlign.Center);
                                Text.padding({ top: 40 });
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
            else if (!this.hasMore && this.users.length >= 8) {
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
            // 底部手势条让位
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                });
            }
        }, If);
        If.pop();
        {
            const itemCreation = (elmtId, isInitialRender) => {
                ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                ListItem.create(deepRenderFunction, true);
                if (!isInitialRender) {
                    // 底部手势条让位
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
                // 底部手势条让位
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            // 底部手势条让位
            ListItem.pop();
        }
        List.pop();
    }
    // ---------------- 更多菜单 ----------------
    menuRow(label: string, tap: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(44);
            Row.padding({ left: 14, right: 14 });
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                tap();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.fontSize(14);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.layoutWeight(1);
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Row.pop();
    }
    menuDivider(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Divider.strokeWidth(0.5);
            Divider.margin({ left: 12, right: 12 });
        }, Divider);
    }
    menuCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width(MENU_W);
            Column.padding({ top: 6, bottom: 6 });
            Column.margin({ top: 60, right: 12 });
            Column.backgroundColor({ "id": 16777234, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.backgroundBlurStyle(BlurStyle.COMPONENT_THICK);
            Column.borderRadius(16);
            Column.shadow({ radius: 28, color: { "id": 16777235, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, offsetY: 10 });
            Column.transition(TransitionEffect.OPACITY.combine(TransitionEffect.scale({ x: 0.94, y: 0.94 }))
                .animation({ duration: 140, curve: Curve.FastOutSlowIn }));
        }, Column);
        this.menuRow.bind(this)('新建分组', () => {
            this.openGroupSheet();
        });
        this.menuDivider.bind(this)();
        this.menuRow.bind(this)('黑名单', () => {
            this.closeMenu();
            this.toast('黑名单：待接入');
        });
        Column.pop();
    }
    groupSheet(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.width('100%');
            Column.padding({ left: PAGE_PADDING * 2, right: PAGE_PADDING * 2, top: 20, bottom: 24 });
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('新建分组');
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ text: this.groupName, placeholder: '分组名称，例如「常看的 UP」' });
            TextInput.height(44);
            TextInput.fontSize(14);
            TextInput.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            TextInput.borderRadius(12);
            TextInput.maxLength(20);
            TextInput.onChange((value: string) => {
                this.groupName = value;
            });
        }, TextInput);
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
                this.groupVisible = false;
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
                this.saveGroup();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.groupBusy) {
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
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create({ alignContent: Alignment.TopStart });
                    Stack.width('100%');
                    Stack.height('100%');
                }, Stack);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.width('100%');
                    Column.height('100%');
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 标题栏是透明浮层（HdsNavDestination），内容自己让出这条高度
                    Row.create();
                    // 标题栏是透明浮层（HdsNavDestination），内容自己让出这条高度
                    Row.width('100%');
                    // 标题栏是透明浮层（HdsNavDestination），内容自己让出这条高度
                    Row.height(64);
                }, Row);
                // 标题栏是透明浮层（HdsNavDestination），内容自己让出这条高度
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.isFollowingKind() && this.tags.length > 1) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.tagStrip.bind(this)();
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
                    if (!this.loggedIn) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.loginBlock.bind(this)();
                        });
                    }
                    else if (this.loading && this.users.length === 0) {
                        this.ifElseBranchUpdateFunction(1, () => {
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, { kind: 'loading', message: this.kind === KIND_FANS ? '正在加载粉丝' : '正在加载关注' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/RelationPage.ets", line: 860, col: 13 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'loading',
                                                message: this.kind === KIND_FANS ? '正在加载粉丝' : '正在加载关注'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'loading', message: this.kind === KIND_FANS ? '正在加载粉丝' : '正在加载关注'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                        });
                    }
                    else if (this.errorText.length > 0 && this.users.length === 0) {
                        this.ifElseBranchUpdateFunction(2, () => {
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
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/RelationPage.ets", line: 862, col: 13 });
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
                        });
                    }
                    else if (this.users.length === 0) {
                        this.ifElseBranchUpdateFunction(3, () => {
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, {
                                            kind: 'empty',
                                            message: this.searchActive ? '没有匹配的用户' : this.emptyMessage(),
                                            hint: this.searchActive ? '换个关键词试试' : this.emptyHint()
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/RelationPage.ets", line: 871, col: 13 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'empty',
                                                message: this.searchActive ? '没有匹配的用户' : this.emptyMessage(),
                                                hint: this.searchActive ? '换个关键词试试' : this.emptyHint()
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'empty',
                                            message: this.searchActive ? '没有匹配的用户' : this.emptyMessage(),
                                            hint: this.searchActive ? '换个关键词试试' : this.emptyHint()
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(4, () => {
                            this.listBody.bind(this)();
                        });
                    }
                }, If);
                If.pop();
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.searchVisible) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Stack.create({ alignContent: Alignment.TopStart });
                                Stack.width('100%');
                                Stack.height('100%');
                                Stack.transition(TransitionEffect.OPACITY.animation({ duration: 120 }));
                            }, Stack);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.width('100%');
                                Column.height('100%');
                                Column.backgroundColor(Color.Transparent);
                                Column.onClick(() => {
                                    this.closeSearch();
                                });
                            }, Column);
                            Column.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.width('100%');
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.width('100%');
                                Row.height(this.statusBarH);
                            }, Row);
                            Row.pop();
                            this.searchBar.bind(this)();
                            Column.pop();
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
                    If.create();
                    if (this.menuVisible) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Stack.create({ alignContent: Alignment.TopEnd });
                                Stack.width('100%');
                                Stack.height('100%');
                                Stack.transition(TransitionEffect.OPACITY.animation({ duration: 140 }));
                            }, Stack);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.width('100%');
                                Column.height('100%');
                                Column.backgroundColor({ "id": 16777236, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                Column.onClick(() => {
                                    this.closeMenu();
                                });
                            }, Column);
                            Column.pop();
                            this.menuCard.bind(this)();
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
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/RelationPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: this.searchVisible ? '' : this.titleText() },
                    menu: {
                        value: this.searchVisible ? [] : [
                            {
                                content: {
                                    icon: { "id": 125831500, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                                    label: '搜索',
                                    action: () => {
                                        this.openSearch();
                                    }
                                }
                            },
                            {
                                content: {
                                    icon: { "id": 16777258, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                                    label: '更多',
                                    action: () => {
                                        this.openMenu();
                                    }
                                }
                            }
                        ]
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
                if (this.searchVisible) {
                    this.closeSearch();
                    return true;
                }
                if (this.menuVisible) {
                    this.closeMenu();
                    return true;
                }
                return false;
            });
            HdsNavDestination.hideBackButton(this.searchVisible);
            HdsNavDestination.bindSheet({ value: this.groupVisible, changeEvent: newValue => { this.groupVisible = newValue; } }, { builder: () => {
                    this.groupSheet.call(this);
                } }, {
                height: 260,
                dragBar: true,
                showClose: false,
                backgroundColor: { "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }
            });
            HdsNavDestination.bindToScrollable([this.scroller]);
            HdsNavDestination.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, HdsNavDestination);
        HdsNavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
