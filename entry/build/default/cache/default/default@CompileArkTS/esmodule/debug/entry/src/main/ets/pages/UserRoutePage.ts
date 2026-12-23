if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface UserRoutePage_Params {
    pathStack?: NavPathStack | undefined;
    mid?: number;
    topInset?: number;
    statusBarH?: number;
    materialLevel?: hdsMaterial.MaterialLevel;
    slideX?: number;
    scrolled?: boolean;
    userName?: string;
    scroller?: Scroller;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { TITLE_BAR_HEIGHT } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { UserPage } from "@normalized:N&&&entry/src/main/ets/pages/UserPage&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { UserSearchParam } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type common from "@ohos:app.ability.common";
import pasteboard from "@ohos:pasteboard";
import uniformTypeDescriptor from "@ohos:data.uniformTypeDescriptor";
import systemShare from "@hms:collaboration.systemShare";
/** 出场位移（vp）：与他人主页的入场方向相反，从右侧滑入 */
const USER_TRANSITION_OFFSET: number = 480;
const USER_TRANSITION_DURATION: number = 320;
/** 图标视觉尺寸 / 点击热区（与系统标题栏按钮同规格） */
const MENU_ICON_SIZE: number = 21;
const MENU_ICON_HIT: number = 36;
export class UserRoutePage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__mid = new SynchedPropertySimpleOneWayPU(params.mid, this, "mid");
        this.__topInset = new SynchedPropertySimpleOneWayPU(params.topInset, this, "topInset");
        this.__statusBarH = new SynchedPropertySimpleOneWayPU(params.statusBarH, this, "statusBarH");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.__slideX = new ObservedPropertySimplePU(0, this, "slideX");
        this.__scrolled = new ObservedPropertySimplePU(false, this, "scrolled");
        this.__userName = new ObservedPropertySimplePU('', this, "userName");
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: UserRoutePage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.mid === undefined) {
            this.__mid.set(0);
        }
        if (params.topInset === undefined) {
            this.__topInset.set(88);
        }
        if (params.statusBarH === undefined) {
            this.__statusBarH.set(32);
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.slideX !== undefined) {
            this.slideX = params.slideX;
        }
        if (params.scrolled !== undefined) {
            this.scrolled = params.scrolled;
        }
        if (params.userName !== undefined) {
            this.userName = params.userName;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: UserRoutePage_Params) {
        this.__mid.reset(params.mid);
        this.__topInset.reset(params.topInset);
        this.__statusBarH.reset(params.statusBarH);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__mid.purgeDependencyOnElmtId(rmElmtId);
        this.__topInset.purgeDependencyOnElmtId(rmElmtId);
        this.__statusBarH.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__slideX.purgeDependencyOnElmtId(rmElmtId);
        this.__scrolled.purgeDependencyOnElmtId(rmElmtId);
        this.__userName.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__mid.aboutToBeDeleted();
        this.__topInset.aboutToBeDeleted();
        this.__statusBarH.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        this.__slideX.aboutToBeDeleted();
        this.__scrolled.aboutToBeDeleted();
        this.__userName.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private __mid: SynchedPropertySimpleOneWayPU<number>;
    get mid() {
        return this.__mid.get();
    }
    set mid(newValue: number) {
        this.__mid.set(newValue);
    }
    /** Index 传入：状态栏高度 + 标题栏高度 */
    private __topInset: SynchedPropertySimpleOneWayPU<number>;
    get topInset() {
        return this.__topInset.get();
    }
    set topInset(newValue: number) {
        this.__topInset.set(newValue);
    }
    /** 状态栏高度（vp） */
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
    private __slideX: ObservedPropertySimplePU<number>;
    get slideX() {
        return this.__slideX.get();
    }
    set slideX(newValue: number) {
        this.__slideX.set(newValue);
    }
    private __scrolled: ObservedPropertySimplePU<boolean>;
    get scrolled() {
        return this.__scrolled.get();
    }
    set scrolled(newValue: boolean) {
        this.__scrolled.set(newValue);
    }
    private __userName: ObservedPropertySimplePU<string>;
    get userName() {
        return this.__userName.get();
    }
    set userName(newValue: string) {
        this.__userName.set(newValue);
    }
    private scroller: Scroller;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
    }
    private goBack(): void {
        if (this.pathStack !== undefined) {
            this.pathStack.pop();
        }
    }
    private toast(text: string): void {
        this.getUIContext().getPromptAction().showToast({ message: text, duration: 1600 });
    }
    private context(): common.UIAbilityContext {
        return this.getUIContext().getHostContext() as common.UIAbilityContext;
    }
    /** 搜索该 UP 主的视频：进二级搜索页，作用域限定在当前 UP 主（V2.1.7） */
    private searchThisUser(): void {
        if (this.pathStack === undefined || this.mid <= 0) {
            return;
        }
        pushParamPage(this.pathStack, 'userSearch', new UserSearchParam(this.mid, this.userName));
    }
    /** 分享 UP 主主页 */
    private async shareSpace(): Promise<void> {
        const url: string = `https://space.bilibili.com/${this.mid}`;
        const title: string = this.userName.length > 0 ? `${this.userName} 的个人主页` : 'UP 主主页';
        try {
            const record: systemShare.SharedRecord = {
                utd: uniformTypeDescriptor.UniformDataType.PLAIN_TEXT,
                title: title,
                content: url
            };
            const data: systemShare.SharedData = new systemShare.SharedData(record);
            const controller: systemShare.ShareController = new systemShare.ShareController(data);
            await controller.show(this.context(), {
                previewMode: systemShare.SharePreviewMode.DEFAULT,
                selectionMode: systemShare.SelectionMode.SINGLE
            });
        }
        catch (err) {
            try {
                const paste: pasteboard.PasteData = pasteboard.createData(pasteboard.MIMETYPE_TEXT_PLAIN, url);
                await pasteboard.getSystemPasteboard().setData(paste);
                this.toast('链接已复制，可粘贴分享');
            }
            catch (nested) {
                this.toast('分享未完成，请手动分享');
            }
        }
    }
    private userTransition() {
        return [
            {
                duration: USER_TRANSITION_DURATION,
                curve: Curve.Friction,
                event: () => {
                    this.slideX = 0;
                }
            }
        ] as Array<NavDestinationTransition>;
    }
    glyphButton(icon: Resource, tip: string, tap: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(MENU_ICON_HIT);
            Row.height(MENU_ICON_HIT);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor(this.scrolled ? { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : '#F2FFFFFF');
            Row.borderRadius(MENU_ICON_HIT / 2);
            Row.border({ width: 0.5, color: '#1A000000' });
            Row.onClick(() => {
                tap();
            });
            Row.accessibilityText(tip);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(icon);
            SymbolGlyph.fontSize(MENU_ICON_SIZE);
            SymbolGlyph.fontColor([this.scrolled ? { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.White]);
        }, SymbolGlyph);
        Row.pop();
    }
    backButton(tap: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(MENU_ICON_HIT);
            Row.height(MENU_ICON_HIT);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor(this.scrolled ? { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : '#F2FFFFFF');
            Row.borderRadius(MENU_ICON_HIT / 2);
            Row.border({ width: 0.5, color: '#1A000000' });
            Row.onClick(() => {
                tap();
            });
            Row.accessibilityText('返回');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125833534, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(MENU_ICON_SIZE);
            SymbolGlyph.fontColor([this.scrolled ? { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.White]);
        }, SymbolGlyph);
        Row.pop();
    }
    titleRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.height(TITLE_BAR_HEIGHT);
            Row.padding({ left: 12, right: 12 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.backButton.bind(this)(() => {
            this.goBack();
        });
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.userName.length > 0 ? this.userName : '个人主页');
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(this.scrolled ? { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.White);
            Text.textShadow(this.scrolled
                ? { radius: 0, color: Color.Transparent, offsetX: 0, offsetY: 0 }
                : { radius: 6, color: '#66000000', offsetX: 0, offsetY: 1 });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.glyphButton.bind(this)({ "id": 125831500, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, '搜索该 UP 主的视频', () => {
            this.searchThisUser();
        });
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 更多：分享主页 / 加入小黑屋 / 举报（后两项按需求先做占位）
            Row.create();
            // 更多：分享主页 / 加入小黑屋 / 举报（后两项按需求先做占位）
            Row.width(MENU_ICON_HIT);
            // 更多：分享主页 / 加入小黑屋 / 举报（后两项按需求先做占位）
            Row.height(MENU_ICON_HIT);
            // 更多：分享主页 / 加入小黑屋 / 举报（后两项按需求先做占位）
            Row.justifyContent(FlexAlign.Center);
            // 更多：分享主页 / 加入小黑屋 / 举报（后两项按需求先做占位）
            Row.backgroundColor(this.scrolled ? { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : '#F2FFFFFF');
            // 更多：分享主页 / 加入小黑屋 / 举报（后两项按需求先做占位）
            Row.borderRadius(MENU_ICON_HIT / 2);
            // 更多：分享主页 / 加入小黑屋 / 举报（后两项按需求先做占位）
            Row.border({ width: 0.5, color: '#1A000000' });
            // 更多：分享主页 / 加入小黑屋 / 举报（后两项按需求先做占位）
            Row.bindMenu([
                {
                    value: '分享 UP 主主页',
                    action: () => {
                        this.shareSpace();
                    }
                },
                {
                    value: '加入小黑屋',
                    action: () => {
                        this.toast('加入小黑屋：待接入');
                    }
                },
                {
                    value: '举报违规 UP',
                    action: () => {
                        this.toast('举报：待接入');
                    }
                }
            ]);
            // 更多：分享主页 / 加入小黑屋 / 举报（后两项按需求先做占位）
            Row.accessibilityText('更多');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777258, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.width(MENU_ICON_SIZE);
            Image.height(MENU_ICON_SIZE);
            Image.objectFit(ImageFit.Contain);
            Image.draggable(false);
            Image.fillColor(this.scrolled ? { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.White);
        }, Image);
        // 更多：分享主页 / 加入小黑屋 / 举报（后两项按需求先做占位）
        Row.pop();
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create({ alignContent: Alignment.Top });
                    Stack.width('100%');
                    Stack.height('100%');
                }, Stack);
                {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        if (isInitialRender) {
                            let componentCall = new UserPage(this, {
                                pathStack: this.pathStack,
                                scroller: this.scroller,
                                topInset: this.statusBarH,
                                breakpoint: 'sm',
                                mid: this.mid,
                                scrolled: this.__scrolled,
                                onLoaded: (name: string) => {
                                    this.userName = name;
                                }
                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/UserRoutePage.ets", line: 218, col: 9 });
                            ViewPU.create(componentCall);
                            let paramsLambda = () => {
                                return {
                                    pathStack: this.pathStack,
                                    scroller: this.scroller,
                                    topInset: this.statusBarH,
                                    breakpoint: 'sm',
                                    mid: this.mid,
                                    __scrolled__Link__Internal: this.__scrolled,
                                    scrolled: this.scrolled,
                                    onLoaded: (name: string) => {
                                        this.userName = name;
                                    }
                                };
                            };
                            componentCall.paramsGenerator_ = paramsLambda;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(elmtId, {
                                topInset: this.statusBarH,
                                breakpoint: 'sm',
                                mid: this.mid
                            });
                        }
                    }, { name: "UserPage" });
                }
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    globalThis.Context.animation({ duration: 220, curve: Curve.EaseOut });
                    Column.width('100%');
                    Column.height(this.statusBarH + TITLE_BAR_HEIGHT + 24);
                    Column.linearGradient({
                        angle: 180,
                        colors: [['#4D000000', 0.0], ['#00000000', 1.0]]
                    });
                    Column.opacity(this.scrolled ? 0 : 1);
                    globalThis.Context.animation(null);
                    Column.hitTestBehavior(HitTestMode.None);
                }, Column);
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    globalThis.Context.animation({ duration: 220, curve: Curve.EaseOut });
                    Column.width('100%');
                    Column.alignItems(HorizontalAlign.Start);
                    Column.backgroundColor(this.scrolled ? { "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
                    globalThis.Context.animation(null);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(this.statusBarH);
                }, Row);
                Row.pop();
                this.titleRow.bind(this)();
                Column.pop();
                Stack.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/UserRoutePage" });
            HdsNavDestination.hideTitleBar(true);
            HdsNavDestination.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM]);
            HdsNavDestination.bindToScrollable([this.scroller]);
            HdsNavDestination.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            HdsNavDestination.translate({ x: this.slideX });
            HdsNavDestination.customTransition((operation: NavigationOperation, isEnter: boolean) => {
                this.slideX = isEnter ? USER_TRANSITION_OFFSET : 0;
                return isEnter ? this.userTransition() :
                    [
                        {
                            duration: USER_TRANSITION_DURATION,
                            curve: Curve.Friction,
                            event: () => {
                                this.slideX = USER_TRANSITION_OFFSET;
                            }
                        }
                    ] as Array<NavDestinationTransition>;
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
