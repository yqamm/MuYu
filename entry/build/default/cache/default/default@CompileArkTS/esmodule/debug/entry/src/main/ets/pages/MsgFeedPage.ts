if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface MsgFeedPage_Params {
    pathStack?: NavPathStack | undefined;
    /** 四类之一：reply / at / like / sys */
    kind?: string;
    materialLevel?: hdsMaterial.MaterialLevel;
    items?: Array<MsgItem>;
    loading?: boolean;
    refreshing?: boolean;
    loadingMore?: boolean;
    errorText?: string;
    hasMore?: boolean;
    loggedIn?: boolean;
    menuVisible?: boolean;
    busy?: boolean;
    loginTick?: number;
    cursorId?: number;
    cursorTime?: number;
    scroller?: Scroller;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { LengthMetrics } from "@ohos:arkui.node";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { pubTimeText } from "@normalized:N&&&entry/src/main/ets/common/Format&";
import { MSG_KIND_LIKE, MSG_KIND_REPLY, MSG_KIND_SYS, msgKindTitle } from "@normalized:N&&&entry/src/main/ets/model/MsgModels&";
import type { MsgFeedPage as MsgPageData, MsgItem } from "@normalized:N&&&entry/src/main/ets/model/MsgModels&";
import { MessageService } from "@normalized:N&&&entry/src/main/ets/services/MessageService&";
import { AuthService } from "@normalized:N&&&entry/src/main/ets/services/AuthService&";
import { VideoService } from "@normalized:N&&&entry/src/main/ets/services/VideoService&";
import { VideoOpenParam } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { VideoDetail } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
/** 行内头像直径 / 点赞消息右侧缩略图尺寸 / 左滑删除按钮宽度 */
const ROW_AVATAR: number = 40;
const ROW_COVER_W: number = 68;
const ROW_COVER_H: number = 42;
const SWIPE_ACTION_W: number = 68;
export class MsgFeedPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.kind = MSG_KIND_REPLY;
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.__items = new ObservedPropertyObjectPU([], this, "items");
        this.__loading = new ObservedPropertySimplePU(false, this, "loading");
        this.__refreshing = new ObservedPropertySimplePU(false, this, "refreshing");
        this.__loadingMore = new ObservedPropertySimplePU(false, this, "loadingMore");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__hasMore = new ObservedPropertySimplePU(false, this, "hasMore");
        this.__loggedIn = new ObservedPropertySimplePU(false, this, "loggedIn");
        this.__menuVisible = new ObservedPropertySimplePU(false, this, "menuVisible");
        this.__busy = new ObservedPropertySimplePU(false, this, "busy");
        this.__loginTick = this.createStorageLink('loginTick', 0, "loginTick");
        this.cursorId = 0;
        this.cursorTime = 0;
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.declareWatch("loginTick", this.onLoginTick);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: MsgFeedPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.kind !== undefined) {
            this.kind = params.kind;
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
        if (params.hasMore !== undefined) {
            this.hasMore = params.hasMore;
        }
        if (params.loggedIn !== undefined) {
            this.loggedIn = params.loggedIn;
        }
        if (params.menuVisible !== undefined) {
            this.menuVisible = params.menuVisible;
        }
        if (params.busy !== undefined) {
            this.busy = params.busy;
        }
        if (params.cursorId !== undefined) {
            this.cursorId = params.cursorId;
        }
        if (params.cursorTime !== undefined) {
            this.cursorTime = params.cursorTime;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: MsgFeedPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__items.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__loadingMore.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__hasMore.purgeDependencyOnElmtId(rmElmtId);
        this.__loggedIn.purgeDependencyOnElmtId(rmElmtId);
        this.__menuVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__busy.purgeDependencyOnElmtId(rmElmtId);
        this.__loginTick.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__materialLevel.aboutToBeDeleted();
        this.__items.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__refreshing.aboutToBeDeleted();
        this.__loadingMore.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__hasMore.aboutToBeDeleted();
        this.__loggedIn.aboutToBeDeleted();
        this.__menuVisible.aboutToBeDeleted();
        this.__busy.aboutToBeDeleted();
        this.__loginTick.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    /** 四类之一：reply / at / like / sys */
    private kind: string;
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private __items: ObservedPropertyObjectPU<Array<MsgItem>>;
    get items() {
        return this.__items.get();
    }
    set items(newValue: Array<MsgItem>) {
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
    /** 右上角「更多」菜单（一键已读 / 一键清空）是否展开 */
    private __menuVisible: ObservedPropertySimplePU<boolean>;
    get menuVisible() {
        return this.__menuVisible.get();
    }
    set menuVisible(newValue: boolean) {
        this.__menuVisible.set(newValue);
    }
    /** 批量操作进行中：两个动作都加锁，避免连点重复请求 */
    private __busy: ObservedPropertySimplePU<boolean>;
    get busy() {
        return this.__busy.get();
    }
    set busy(newValue: boolean) {
        this.__busy.set(newValue);
    }
    private __loginTick: ObservedPropertyAbstractPU<number>;
    get loginTick() {
        return this.__loginTick.get();
    }
    set loginTick(newValue: number) {
        this.__loginTick.set(newValue);
    }
    private cursorId: number;
    private cursorTime: number;
    private scroller: Scroller;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        this.loggedIn = AuthService.isLogin();
        this.loadFirst();
    }
    private onLoginTick(): void {
        this.loggedIn = AuthService.isLogin();
        if (this.loggedIn && this.items.length === 0) {
            this.loadFirst();
        }
    }
    private toast(text: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: text, duration: 1800 });
        }
        catch (err) {
            console.warn(`MuLiMessage toast failed: ${String(err)}`);
        }
    }
    private async loadFirst(): Promise<void> {
        this.loggedIn = AuthService.isLogin();
        if (!this.loggedIn) {
            this.loading = false;
            this.refreshing = false;
            return;
        }
        this.loading = this.items.length === 0;
        this.errorText = '';
        try {
            const page: MsgPageData = await MessageService.loadFeed(this.kind, 0, 0);
            this.items = page.items;
            this.cursorId = page.cursorId;
            this.cursorTime = page.cursorTime;
            this.hasMore = page.hasMore;
            // 打开列表即视为已读：本地先把这一类的角标清掉，再从服务端取一次真实值
            MessageService.clearLocal(this.kind);
            MessageService.loadUnread().catch((err: Error) => {
                console.warn(`MuLiMessage unread refresh failed: ${String(err)}`);
            });
        }
        catch (err) {
            this.errorText = err instanceof Error ? err.message : '消息加载失败';
        }
        finally {
            this.loading = false;
            this.refreshing = false;
        }
    }
    private async loadMore(): Promise<void> {
        if (!this.hasMore || this.loading || this.loadingMore) {
            return;
        }
        this.loadingMore = true;
        try {
            const page: MsgPageData = await MessageService.loadFeed(this.kind, this.cursorId, this.cursorTime);
            const merged: Array<MsgItem> = this.items.slice();
            for (let i = 0; i < page.items.length; i++) {
                merged.push(page.items[i]);
            }
            this.items = merged;
            this.cursorId = page.cursorId;
            this.cursorTime = page.cursorTime;
            this.hasMore = page.hasMore;
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '加载更多失败');
        }
        finally {
            this.loadingMore = false;
        }
    }
    // ---------------- 交互 ----------------
    private async doRemove(item: MsgItem): Promise<void> {
        try {
            await MessageService.remove(item.kind, item.id);
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '删除失败');
            return;
        }
        const rest: Array<MsgItem> = [];
        for (let i = 0; i < this.items.length; i++) {
            if (this.items[i].id !== item.id) {
                rest.push(this.items[i]);
            }
        }
        this.items = rest;
        this.toast('已删除');
    }
    /**
     * 打开消息指向的内容。
     * 消息里只给了 aid（bilibili://video/123），播放页要 bvid / cid，
     * 所以先用 aid 换一次详情再入栈；换不到就明确提示，不硬跳到一个空白播放页。
     *
     * V2.1.4：顺带把「是哪条评论」带过去 —— 回复我的定位到那条回复所在的楼，
     * 收到的赞定位到被赞的那条评论，播放页会自动切到评论区、滚到它并高亮。
     */
    private async openItem(item: MsgItem): Promise<void> {
        console.info(`MuLiMsg open kind=${item.kind} aid=${item.aid} rpid=${item.locateRpid()} alt=${item.locateAltRpid()} sub=${item.locateSubRpid()}`);
        if (item.aid <= 0) {
            this.toast(item.kind === MSG_KIND_SYS ? '系统通知暂不支持直接打开' : '该消息指向的内容暂不支持直接打开');
            return;
        }
        try {
            const detail: VideoDetail = await VideoService.detail('', item.aid);
            if (detail.bvid.length === 0) {
                this.toast('视频信息获取失败');
                return;
            }
            const param: VideoOpenParam = new VideoOpenParam(detail.bvid, detail.aid, detail.cid);
            param.focusRpid = item.locateRpid();
            param.focusSubRpid = item.locateSubRpid();
            param.focusAltRpid = item.locateAltRpid();
            pushParamPage(this.pathStack, 'video', param);
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '打开视频失败');
        }
    }
    // ---------------- 批量操作（右上角更多） ----------------
    /** 一键已读：四类各拉一页 + 系统通知游标推进，最后把未读数刷新掉 */
    private async doMarkRead(): Promise<void> {
        if (this.busy) {
            return;
        }
        this.menuVisible = false;
        this.busy = true;
        try {
            await MessageService.markAllRead();
            this.toast('已全部标为已读');
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '标记已读失败');
        }
        finally {
            this.busy = false;
        }
    }
    /** 一键清空：先确认，再逐页删除当前这一类的消息 */
    private confirmClear(): void {
        if (this.kind === MSG_KIND_SYS) {
            this.menuVisible = false;
            this.toast('系统通知暂不支持一键清空');
            return;
        }
        this.menuVisible = false;
        this.getUIContext().showAlertDialog({
            title: `清空${msgKindTitle(this.kind)}`,
            message: '清空后这些通知不再出现在列表里（不影响原视频下的评论）。',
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
                    this.doClear();
                }
            }
        });
    }
    private async doClear(): Promise<void> {
        if (this.busy) {
            return;
        }
        this.busy = true;
        try {
            const removed: number = await MessageService.clearFeed(this.kind);
            this.items = [];
            this.cursorId = 0;
            this.cursorTime = 0;
            this.hasMore = false;
            await this.loadFirst();
            this.toast(removed > 0 ? `已清空 ${removed} 条` : '没有可清空的消息');
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '清空失败');
        }
        finally {
            this.busy = false;
        }
    }
    private openLogin(): void {
        if (this.pathStack !== undefined) {
            this.pathStack.pushPathByName('login', '');
        }
    }
    // ---------------- 渲染 ----------------
    avatar(userFace: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.width(ROW_AVATAR);
            Stack.height(ROW_AVATAR);
            Stack.borderRadius(ROW_AVATAR / 2);
            Stack.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (userFace.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(userFace);
                        Image.width(ROW_AVATAR);
                        Image.height(ROW_AVATAR);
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
                        SymbolGlyph.fontSize(26);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                });
            }
        }, If);
        If.pop();
        Stack.pop();
    }
    /** 时间行：普通消息用相对时间，系统通知直接用接口给的时间文本 */
    private timeOf(item: MsgItem): string {
        return item.timeText.length > 0 ? item.timeText : pubTimeText(item.time);
    }
    /** 回复 / @ 行 */
    talkRow(item: MsgItem, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.padding({ left: 14, right: PAGE_PADDING, top: 12, bottom: 12 });
            Row.alignItems(VerticalAlign.Top);
        }, Row);
        this.avatar.bind(this)(item.userFace);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create();
            Text.fontSize(13);
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
        }, Text);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Span.create(item.userName.length > 0 ? item.userName : '有人');
            Span.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Span);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Span.create(` ${item.action}`);
            Span.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Span);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.content);
            Text.fontSize(14);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.lineHeight(20);
            Text.maxLines(3);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.quote.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 6 });
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width(2);
                        Row.height(14);
                        Row.backgroundColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Row.borderRadius(1);
                    }, Row);
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(item.quote);
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(1);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                        Text.layoutWeight(1);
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.timeOf(item));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
    }
    /** 收到的赞行：左侧头像（可多人）+ 右侧内容缩略图 */
    likeRow(item: MsgItem, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.padding({ left: 14, right: PAGE_PADDING, top: 12, bottom: 12 });
            Row.alignItems(VerticalAlign.Top);
        }, Row);
        this.avatar.bind(this)(item.userFace);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create();
            Text.fontSize(13);
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
        }, Text);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Span.create(item.userName.length > 0 ? item.userName : '有人');
            Span.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Span);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Span.create(` ${item.action}`);
            Span.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Span);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.subjectTitle.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(item.subjectTitle);
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(2);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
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
            Text.create(this.timeOf(item));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.subjectCover.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(item.subjectCover);
                        Image.width(ROW_COVER_W);
                        Image.height(ROW_COVER_H);
                        Image.objectFit(ImageFit.Cover);
                        Image.borderRadius(6);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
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
    /** 系统通知行 */
    sysRow(item: MsgItem, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.padding({ left: 14, right: PAGE_PADDING, top: 12, bottom: 12 });
            Row.alignItems(VerticalAlign.Top);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(ROW_AVATAR);
            Row.height(ROW_AVATAR);
            Row.borderRadius(ROW_AVATAR / 2);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831513, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(20);
            SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.subjectTitle);
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.content);
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.lineHeight(19);
            Text.maxLines(4);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.timeOf(item));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
    }
    /** 左滑动作区：系统通知没有删除接口，不给按钮（空白区滑出来也不会有假按钮） */
    rowActions(item: MsgItem, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.height('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.kind !== MSG_KIND_SYS) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 4 });
                        Row.width(SWIPE_ACTION_W);
                        Row.height('100%');
                        Row.justifyContent(FlexAlign.Center);
                        Row.backgroundColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Row.onClick(() => {
                            this.doRemove(item);
                        });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831487, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(16);
                        SymbolGlyph.fontColor([{ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('删除');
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
    /**
     * 右上角「更多」菜单（V2.1.4）：一键已读 / 一键清空。
     *
     * 标题栏是 HDS 绘制的，图标本身挂不了 bindMenu，所以点图标只把 menuVisible 置真，
     * 由页面里一个 1vp 的锚点节点挂着的 bindSheet 弹出菜单。
     */
    moreMenu(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 8 });
            Column.width('100%');
            Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING, top: 12, bottom: 24 });
            Column.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('消息操作');
            Text.width('100%');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ left: 4, bottom: 2 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('100%');
            Row.padding({ left: 6, right: 6, top: 10, bottom: 10 });
            Row.onClick(() => {
                this.doMarkRead();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(36);
            Row.height(36);
            Row.borderRadius(18);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831133, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(20);
            SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('一键已读');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('四类未读全部标为已读');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Divider.strokeWidth(0.5);
        }, Divider);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('100%');
            Row.padding({ left: 6, right: 6, top: 10, bottom: 10 });
            Row.onClick(() => {
                this.confirmClear();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(36);
            Row.height(36);
            Row.borderRadius(18);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831542, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(20);
            SymbolGlyph.fontColor([{ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('一键清空');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.kind === MSG_KIND_SYS
                ? '系统通知暂不支持清空'
                : `删除全部${msgKindTitle(this.kind)}通知（不影响原评论）`);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.margin({ top: 2 });
            Row.onClick(() => {
                this.menuVisible = false;
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('取消');
            Text.width('100%');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.textAlign(TextAlign.Center);
            Text.padding({ top: 12, bottom: 12 });
            Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.borderRadius(12);
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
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
            Text.create(`登录后查看${msgKindTitle(this.kind)}`);
            Text.fontSize(15);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('消息都挂在账号上，登录即可同步');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
    rowOf(item: MsgItem, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.kind === MSG_KIND_SYS) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.sysRow.bind(this)(item);
                });
            }
            else if (item.kind === MSG_KIND_LIKE) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.likeRow.bind(this)(item);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.talkRow.bind(this)(item);
                });
            }
        }, If);
        If.pop();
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
                    // 标题栏是透明浮层，列表自己让出这条高度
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
                    // 必须放一个 Text：纯 Row 的空 ListItem 会被列表当成空节点丢掉，
                    // 内容就会直接顶到标题栏下面（表现为第一行被标题栏盖住一半）
                    Row.create();
                    // 必须放一个 Text：纯 Row 的空 ListItem 会被列表当成空节点丢掉，
                    // 内容就会直接顶到标题栏下面（表现为第一行被标题栏盖住一半）
                    Row.width('100%');
                    // 必须放一个 Text：纯 Row 的空 ListItem 会被列表当成空节点丢掉，
                    // 内容就会直接顶到标题栏下面（表现为第一行被标题栏盖住一半）
                    Row.height(64);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('');
                    Text.fontSize(1);
                }, Text);
                Text.pop();
                // 必须放一个 Text：纯 Row 的空 ListItem 会被列表当成空节点丢掉，
                // 内容就会直接顶到标题栏下面（表现为第一行被标题栏盖住一半）
                Row.pop();
                // 标题栏是透明浮层，列表自己让出这条高度
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            // 标题栏是透明浮层，列表自己让出这条高度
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
                                        let componentCall = new StateView(this, { kind: 'loading', message: `正在加载${msgKindTitle(this.kind)}` }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/MsgFeedPage.ets", line: 614, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'loading',
                                                message: `正在加载${msgKindTitle(this.kind)}`
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'loading', message: `正在加载${msgKindTitle(this.kind)}`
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
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/MsgFeedPage.ets", line: 618, col: 11 });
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
                                            message: `暂时没有${msgKindTitle(this.kind)}`,
                                            hint: '有人和你互动后会出现在这里'
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/MsgFeedPage.ets", line: 629, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'empty',
                                                message: `暂时没有${msgKindTitle(this.kind)}`,
                                                hint: '有人和你互动后会出现在这里'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'empty',
                                            message: `暂时没有${msgKindTitle(this.kind)}`,
                                            hint: '有人和你互动后会出现在这里'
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
                        const forEachItemGenFunction = (_item, index: number) => {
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
                                        edgeEffect: SwipeEdgeEffect.Spring
                                    });
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Column.create();
                                        Column.width('100%');
                                        Column.alignItems(HorizontalAlign.Start);
                                        Column.onClick(() => {
                                            this.openItem(item);
                                        });
                                    }, Column);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        If.create();
                                        // 「最新 / 累计」只在分区变化的那一条前面出现一次
                                        if (item.section.length > 0 && (index === 0 || this.items[index - 1].section !== item.section)) {
                                            this.ifElseBranchUpdateFunction(0, () => {
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Row.create();
                                                    Row.width('100%');
                                                    Row.padding({ left: 14, top: 14, bottom: 2 });
                                                }, Row);
                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                    Text.create(item.section);
                                                    Text.fontSize(12);
                                                    Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
                                    this.rowOf.bind(this)(item);
                                    Column.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.items, forEachItemGenFunction, (item: MsgItem, index: number) => `${item.kind}_${item.section}_${item.id}_${index}`, true, true);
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
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create();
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
                    // bindSheet 的锚点：标题栏图标只能触发状态，真正的菜单挂在页面内的这个空节点上
                    Row.create();
                    // bindSheet 的锚点：标题栏图标只能触发状态，真正的菜单挂在页面内的这个空节点上
                    Row.width(1);
                    // bindSheet 的锚点：标题栏图标只能触发状态，真正的菜单挂在页面内的这个空节点上
                    Row.height(1);
                    // bindSheet 的锚点：标题栏图标只能触发状态，真正的菜单挂在页面内的这个空节点上
                    Row.bindSheet({ value: this.menuVisible, changeEvent: newValue => { this.menuVisible = newValue; } }, { builder: () => {
                            this.moreMenu.call(this);
                        } }, {
                        height: SheetSize.FIT_CONTENT,
                        dragBar: true,
                        showClose: false
                    });
                }, Row);
                // bindSheet 的锚点：标题栏图标只能触发状态，真正的菜单挂在页面内的这个空节点上
                Row.pop();
                Stack.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/MsgFeedPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: msgKindTitle(this.kind) },
                    menu: {
                        value: [
                            {
                                content: {
                                    icon: { "id": 125833751, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                                    label: '更多',
                                    action: () => {
                                        this.menuVisible = true;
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
            HdsNavDestination.hideBackButton(false);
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
