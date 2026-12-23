if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface MessagePage_Params {
    pathStack?: NavPathStack | undefined;
    materialLevel?: hdsMaterial.MaterialLevel;
    unread?: MsgUnread;
    loggedIn?: boolean;
    loginTick?: number;
    moreMaterialOn?: boolean;
    busy?: boolean;
    moreMaterial?: uiMaterial.ImmersiveMaterial | undefined;
    scroller?: Scroller;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { LengthMetrics } from "@ohos:arkui.node";
import uiMaterial from "@ohos:arkui.uiMaterial";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { PAGE_PADDING, TITLE_BAR_HEIGHT, TITLE_ICON_HIT, TITLE_ICON_SIZE } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { MSG_KIND_AT, MSG_KIND_LIKE, MSG_KIND_REPLY, MSG_KIND_SYS, MsgOpenParam, MsgUnread, msgKindSymbol, msgKindTitle } from "@normalized:N&&&entry/src/main/ets/model/MsgModels&";
import { MessageService } from "@normalized:N&&&entry/src/main/ets/services/MessageService&";
import { AuthService } from "@normalized:N&&&entry/src/main/ets/services/AuthService&";
/** 宫格里的一次入口定义 */
class MsgEntry {
    kind: string = MSG_KIND_REPLY;
    constructor(kind: string) {
        this.kind = kind;
    }
}
/** 入口顺序与 B 站消息页一致：回复我的 / @我的 / 收到的赞 / 系统通知 */
const ENTRIES: Array<MsgEntry> = [
    new MsgEntry(MSG_KIND_REPLY),
    new MsgEntry(MSG_KIND_AT),
    new MsgEntry(MSG_KIND_LIKE),
    new MsgEntry(MSG_KIND_SYS)
];
/** 角标超过 99 显示 99+（与 B 站一致，同时避免四位数字把圆形图标撑破） */
function badgeText(count: number): string {
    if (count <= 0) {
        return '';
    }
    return count > 99 ? '99+' : `${count}`;
}
export class MessagePage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.__unread = new ObservedPropertyObjectPU(new MsgUnread(), this, "unread");
        this.__loggedIn = new ObservedPropertySimplePU(false, this, "loggedIn");
        this.__loginTick = this.createStorageLink('loginTick', 0, "loginTick");
        this.__moreMaterialOn = new ObservedPropertySimplePU(false, this, "moreMaterialOn");
        this.__busy = new ObservedPropertySimplePU(false, this, "busy");
        this.moreMaterial = undefined;
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.declareWatch("loginTick", this.onLoginTick);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: MessagePage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.unread !== undefined) {
            this.unread = params.unread;
        }
        if (params.loggedIn !== undefined) {
            this.loggedIn = params.loggedIn;
        }
        if (params.moreMaterialOn !== undefined) {
            this.moreMaterialOn = params.moreMaterialOn;
        }
        if (params.busy !== undefined) {
            this.busy = params.busy;
        }
        if (params.moreMaterial !== undefined) {
            this.moreMaterial = params.moreMaterial;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: MessagePage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__unread.purgeDependencyOnElmtId(rmElmtId);
        this.__loggedIn.purgeDependencyOnElmtId(rmElmtId);
        this.__loginTick.purgeDependencyOnElmtId(rmElmtId);
        this.__moreMaterialOn.purgeDependencyOnElmtId(rmElmtId);
        this.__busy.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__materialLevel.aboutToBeDeleted();
        this.__unread.aboutToBeDeleted();
        this.__loggedIn.aboutToBeDeleted();
        this.__loginTick.aboutToBeDeleted();
        this.__moreMaterialOn.aboutToBeDeleted();
        this.__busy.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private __unread: ObservedPropertyObjectPU<MsgUnread>;
    get unread() {
        return this.__unread.get();
    }
    set unread(newValue: MsgUnread) {
        this.__unread.set(newValue);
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
    /** 更多菜单沉浸材质是否可用（不可用时降级为系统默认菜单） */
    private __moreMaterialOn: ObservedPropertySimplePU<boolean>;
    get moreMaterialOn() {
        return this.__moreMaterialOn.get();
    }
    set moreMaterialOn(newValue: boolean) {
        this.__moreMaterialOn.set(newValue);
    }
    /** 批量操作进行中：避免连点重复请求 */
    private __busy: ObservedPropertySimplePU<boolean>;
    get busy() {
        return this.__busy.get();
    }
    set busy(newValue: boolean) {
        this.__busy.set(newValue);
    }
    private moreMaterial: uiMaterial.ImmersiveMaterial | undefined;
    private scroller: Scroller;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        this.loggedIn = AuthService.isLogin();
        this.refreshUnread();
        try {
            this.moreMaterialOn = uiMaterial.isImmersiveMaterialSupported();
            if (this.moreMaterialOn) {
                this.moreMaterial = new uiMaterial.ImmersiveMaterial({
                    style: uiMaterial.ImmersiveStyle.REGULAR,
                    lightEffect: { color: Color.White }
                });
            }
        }
        catch (err) {
            this.moreMaterialOn = false;
            this.moreMaterial = undefined;
        }
    }
    private onLoginTick(): void {
        const wasLogin: boolean = this.loggedIn;
        this.loggedIn = AuthService.isLogin();
        if (this.loggedIn && !wasLogin) {
            this.refreshUnread();
        }
        else if (!this.loggedIn) {
            this.unread = new MsgUnread();
        }
    }
    /** 取四类未读数（打开页面 / 从列表返回 / 登录成功时各调一次） */
    private refreshUnread(): void {
        if (!AuthService.isLogin()) {
            this.unread = new MsgUnread();
            return;
        }
        MessageService.loadUnread().then((value: MsgUnread) => {
            this.unread = value;
        }).catch((err: Error) => {
            console.warn(`MuLiMessage unread failed: ${String(err)}`);
        });
    }
    /** 把服务端的未读对象同步进 @State（同一个对象引用不会触发刷新，必须换一个实例） */
    private adoptUnread(): void {
        const next: MsgUnread = new MsgUnread();
        next.reply = MessageService.unread.reply;
        next.at = MessageService.unread.at;
        next.like = MessageService.unread.like;
        next.sys = MessageService.unread.sys;
        this.unread = next;
    }
    private openKind(kind: string): void {
        // 点进去就把这一类角标清掉，不必等列表加载完；返回时 refreshUnread 会拿服务端真值校正
        MessageService.clearLocal(kind);
        this.adoptUnread();
        pushParamPage(this.pathStack, 'msgfeed', new MsgOpenParam(kind));
    }
    // ---------------- 批量操作（右上角更多） ----------------
    /** 一键已读：四类各拉一页（服务端拉取即已读）+ 系统通知游标推进 */
    private async doMarkRead(): Promise<void> {
        if (this.busy) {
            return;
        }
        this.busy = true;
        try {
            await MessageService.markAllRead();
            this.adoptUnread();
            this.toast('已全部标为已读');
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '标记已读失败');
        }
        finally {
            this.busy = false;
        }
    }
    /** 一键清空：三类通知逐页删除（系统通知的批量删除接口要 JSON 数组 body，这版不做） */
    private confirmClear(): void {
        this.getUIContext().showAlertDialog({
            title: '清空全部通知',
            message: '将删除「回复我的 / @我的 / 收到的赞」下所有通知，不影响原视频下的评论。系统通知暂不支持清空。',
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
                    this.doClearAll();
                }
            }
        });
    }
    private async doClearAll(): Promise<void> {
        if (this.busy) {
            return;
        }
        this.busy = true;
        let removed: number = 0;
        const kinds: Array<string> = [MSG_KIND_REPLY, MSG_KIND_AT, MSG_KIND_LIKE];
        for (let i = 0; i < kinds.length; i++) {
            try {
                removed += await MessageService.clearFeed(kinds[i]);
            }
            catch (err) {
                console.warn(`MuLiMessage clear ${kinds[i]} failed: ${String(err)}`);
            }
        }
        this.refreshUnread();
        this.busy = false;
        this.toast(removed > 0 ? `已清空 ${removed} 条通知` : '没有可清空的通知');
    }
    private toast(text: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: text, duration: 1800 });
        }
        catch (err) {
            console.warn(`MuLiMessage toast failed: ${String(err)}`);
        }
    }
    /** 右上角「更多」菜单：一键已读 / 一键清空（V2.1.4；V2.2.0 改为系统 bindMenu + 沉浸光感） */
    moreMenu(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Menu.create();
            Menu.font({ size: 15 });
            Menu.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Menu);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '一键已读' });
            MenuItem.onClick(() => {
                if (!this.loggedIn) {
                    this.toast('登录后才能管理消息');
                    return;
                }
                this.doMarkRead();
            });
        }, MenuItem);
        MenuItem.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            MenuItem.create({ content: '一键清空' });
            MenuItem.onClick(() => {
                if (!this.loggedIn) {
                    this.toast('登录后才能管理消息');
                    return;
                }
                this.confirmClear();
            });
        }, MenuItem);
        MenuItem.pop();
        Menu.pop();
    }
    /** 自绘标题行：返回键 + 标题 + 更多（更多挂系统 bindMenu，沉浸光感） */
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
            Text.create('消息');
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
                } }, {
                systemMaterial: this.moreMaterialOn ? this.moreMaterial : undefined
            });
            // 更多
            Row.accessibilityText('更多');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125833751, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(TITLE_ICON_SIZE - 3);
            SymbolGlyph.fontColor([{ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 更多
        Row.pop();
        Row.pop();
    }
    entryCell(entry: MsgEntry, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 8 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(() => {
                this.openKind(entry.kind);
            });
            Column.accessibilityText(msgKindTitle(entry.kind));
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.TopEnd });
            Stack.width(48);
            Stack.height(44);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(44);
            Row.height(44);
            Row.borderRadius(22);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(msgKindSymbol(entry.kind));
            SymbolGlyph.fontSize(22);
            SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.unread.of(entry.kind) > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(badgeText(this.unread.of(entry.kind)));
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 5, right: 5, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(9);
                        Text.constraintSize({ minWidth: 18 });
                        Text.textAlign(TextAlign.Center);
                        Text.offset({ x: 8, y: -4 });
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
            Text.create(msgKindTitle(entry.kind));
            Text.fontSize(12);
            Text.fontColor(this.unread.of(entry.kind) > 0
                ? { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Column.pop();
    }
    categoryGrid(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ top: 16, bottom: 16 });
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(16);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const entry = _item;
                this.entryCell.bind(this)(entry);
            };
            this.forEachUpdateFunction(elmtId, ENTRIES, forEachItemGenFunction, (entry: MsgEntry) => entry.kind, false, false);
        }, ForEach);
        ForEach.pop();
        Row.pop();
    }
    /** 私信区：本轮只给入口说明，不做假列表 */
    whisperBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.width('100%');
            Column.padding(14);
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(16);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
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
            SymbolGlyph.create({ "id": 125831771, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(20);
            SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('私信');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('待接入');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ left: 8, right: 8, top: 2, bottom: 2 });
            Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.borderRadius(9);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('私信会话需要 IM 长连接与消息同步，本轮先把四类通知接通；私信列表在后续版本补上。');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.lineHeight(18);
            Text.width('100%');
        }, Text);
        Text.pop();
        Column.pop();
    }
    loginTip(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 8 });
            Column.width('100%');
            Column.padding({ top: 14, bottom: 14 });
            Column.alignItems(HorizontalAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('登录后查看消息');
            Text.fontSize(14);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('回复、@、点赞与系统通知都挂在账号上');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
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
                    Scroll.create(this.scroller);
                    Scroll.width('100%');
                    Scroll.height('100%');
                    Scroll.scrollBar(BarState.Off);
                    Scroll.edgeEffect(EdgeEffect.Spring);
                }, Scroll);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 12 });
                    Column.width('100%');
                    Column.height('100%');
                    Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 标题栏由 HdsNavDestination 绘制并悬浮在内容之上，这里让出它的高度
                    Row.create();
                    // 标题栏由 HdsNavDestination 绘制并悬浮在内容之上，这里让出它的高度
                    Row.width('100%');
                    // 标题栏由 HdsNavDestination 绘制并悬浮在内容之上，这里让出它的高度
                    Row.height(64);
                }, Row);
                // 标题栏由 HdsNavDestination 绘制并悬浮在内容之上，这里让出它的高度
                Row.pop();
                this.categoryGrid.bind(this)();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (!this.loggedIn) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.loginTip.bind(this)();
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
                this.whisperBlock.bind(this)();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(40);
                }, Row);
                Row.pop();
                Column.pop();
                Scroll.pop();
                Stack.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/MessagePage" });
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
            HdsNavDestination.hideBackButton(true);
            HdsNavDestination.bindToScrollable([this.scroller]);
            HdsNavDestination.onShown(() => {
                // 从某类列表返回：那一类在服务端已读，这里重新取一次把角标校正掉
                this.refreshUnread();
            });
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
