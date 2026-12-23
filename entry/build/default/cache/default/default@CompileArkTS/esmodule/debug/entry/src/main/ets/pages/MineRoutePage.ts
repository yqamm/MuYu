if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface MineRoutePage_Params {
    pathStack?: NavPathStack | undefined;
    topInset?: number;
    statusBarH?: number;
    materialLevel?: hdsMaterial.MaterialLevel;
    slideX?: number;
    loggedIn?: boolean;
    scrolled?: boolean;
    coverTick?: number;
    logoutTick?: number;
    loginTick?: number;
    scroller?: Scroller;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { TITLE_BAR_HEIGHT } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { MinePage } from "@normalized:N&&&entry/src/main/ets/pages/MinePage&";
import { AuthService } from "@normalized:N&&&entry/src/main/ets/services/AuthService&";
/** 我的页入场/退场位移（vp）：从左侧屏幕外滑入并向右展开。 */
const MINE_TRANSITION_OFFSET: number = 480;
const MINE_TRANSITION_DURATION: number = 320;
/** 图标视觉尺寸 / 点击热区（与系统标题栏按钮同规格） */
const MENU_ICON_SIZE: number = 21;
const MENU_ICON_HIT: number = 36;
export class MineRoutePage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__topInset = new SynchedPropertySimpleOneWayPU(params.topInset, this, "topInset");
        this.__statusBarH = new SynchedPropertySimpleOneWayPU(params.statusBarH, this, "statusBarH");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.__slideX = new ObservedPropertySimplePU(0, this, "slideX");
        this.__loggedIn = new ObservedPropertySimplePU(false, this, "loggedIn");
        this.__scrolled = new ObservedPropertySimplePU(false, this, "scrolled");
        this.__coverTick = new ObservedPropertySimplePU(0, this, "coverTick");
        this.__logoutTick = new ObservedPropertySimplePU(0, this, "logoutTick");
        this.__loginTick = this.createStorageLink('loginTick', 0, "loginTick");
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.declareWatch("loginTick", this.onLoginTick);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: MineRoutePage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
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
        if (params.loggedIn !== undefined) {
            this.loggedIn = params.loggedIn;
        }
        if (params.scrolled !== undefined) {
            this.scrolled = params.scrolled;
        }
        if (params.coverTick !== undefined) {
            this.coverTick = params.coverTick;
        }
        if (params.logoutTick !== undefined) {
            this.logoutTick = params.logoutTick;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: MineRoutePage_Params) {
        this.__topInset.reset(params.topInset);
        this.__statusBarH.reset(params.statusBarH);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__topInset.purgeDependencyOnElmtId(rmElmtId);
        this.__statusBarH.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__slideX.purgeDependencyOnElmtId(rmElmtId);
        this.__loggedIn.purgeDependencyOnElmtId(rmElmtId);
        this.__scrolled.purgeDependencyOnElmtId(rmElmtId);
        this.__coverTick.purgeDependencyOnElmtId(rmElmtId);
        this.__logoutTick.purgeDependencyOnElmtId(rmElmtId);
        this.__loginTick.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__topInset.aboutToBeDeleted();
        this.__statusBarH.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        this.__slideX.aboutToBeDeleted();
        this.__loggedIn.aboutToBeDeleted();
        this.__scrolled.aboutToBeDeleted();
        this.__coverTick.aboutToBeDeleted();
        this.__logoutTick.aboutToBeDeleted();
        this.__loginTick.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    /** Index 传入：状态栏高度 + 标题栏高度 */
    private __topInset: SynchedPropertySimpleOneWayPU<number>;
    get topInset() {
        return this.__topInset.get();
    }
    set topInset(newValue: number) {
        this.__topInset.set(newValue);
    }
    /** 状态栏高度（vp）：背景高度按它补齐，标题行按它避让 */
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
    private __loggedIn: ObservedPropertySimplePU<boolean>;
    get loggedIn() {
        return this.__loggedIn.get();
    }
    set loggedIn(newValue: boolean) {
        this.__loggedIn.set(newValue);
    }
    /** 内容是否已滚离顶部：决定标题行用透明还是实底 */
    private __scrolled: ObservedPropertySimplePU<boolean>;
    get scrolled() {
        return this.__scrolled.get();
    }
    set scrolled(newValue: boolean) {
        this.__scrolled.set(newValue);
    }
    /** 点「更换背景」图标时自增，MinePage 监听后弹窗 */
    private __coverTick: ObservedPropertySimplePU<number>;
    get coverTick() {
        return this.__coverTick.get();
    }
    set coverTick(newValue: number) {
        this.__coverTick.set(newValue);
    }
    /** 点「退出登录」图标时自增，MinePage 监听后登出 */
    private __logoutTick: ObservedPropertySimplePU<number>;
    get logoutTick() {
        return this.__logoutTick.get();
    }
    set logoutTick(newValue: number) {
        this.__logoutTick.set(newValue);
    }
    private __loginTick: ObservedPropertyAbstractPU<number>;
    get loginTick() {
        return this.__loginTick.get();
    }
    set loginTick(newValue: number) {
        this.__loginTick.set(newValue);
    }
    private scroller: Scroller;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        this.loggedIn = AuthService.isLogin();
    }
    private onLoginTick(): void {
        this.loggedIn = AuthService.isLogin();
    }
    /** 自定义转场：入场自左向右展开，退场反向收回左侧。 */
    private mineTransition() {
        return [
            {
                duration: MINE_TRANSITION_DURATION,
                curve: Curve.Friction,
                event: () => {
                    this.slideX = 0;
                }
            }
        ] as Array<NavDestinationTransition>;
    }
    /** 顶部图标按钮：圆形包裹 + 半透明白底，压在背景图上依然清晰（与系统返回键同规格） */
    iconButton(icon: Resource, tip: string, tap: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(MENU_ICON_HIT);
            Row.height(MENU_ICON_HIT);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor('#F2FFFFFF');
            Row.borderRadius(MENU_ICON_HIT / 2);
            Row.border({ width: 0.5, color: '#1A000000' });
            Row.onClick(() => {
                tap();
            });
            Row.accessibilityText(tip);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 不设 fillColor：rotate/off 自带黑色描边与填色，
            // fillColor 会把 SVG 里的透明占位 polygon 一起填成实心块。
            Image.create(icon);
            // 不设 fillColor：rotate/off 自带黑色描边与填色，
            // fillColor 会把 SVG 里的透明占位 polygon 一起填成实心块。
            Image.width(MENU_ICON_SIZE);
            // 不设 fillColor：rotate/off 自带黑色描边与填色，
            // fillColor 会把 SVG 里的透明占位 polygon 一起填成实心块。
            Image.height(MENU_ICON_SIZE);
            // 不设 fillColor：rotate/off 自带黑色描边与填色，
            // fillColor 会把 SVG 里的透明占位 polygon 一起填成实心块。
            Image.objectFit(ImageFit.Contain);
            // 不设 fillColor：rotate/off 自带黑色描边与填色，
            // fillColor 会把 SVG 里的透明占位 polygon 一起填成实心块。
            Image.draggable(false);
        }, Image);
        Row.pop();
    }
    /** 自绘标题行：左侧「我的」，右侧两个图标（不带返回键，避免与标题重叠） */
    titleRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.height(TITLE_BAR_HEIGHT);
            Row.padding({ left: 16, right: 12 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('我的');
            Text.fontSize(20);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(this.scrolled ? { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.White);
            Text.textShadow(this.scrolled
                ? { radius: 0, color: Color.Transparent, offsetX: 0, offsetY: 0 }
                : { radius: 6, color: '#66000000', offsetX: 0, offsetY: 1 });
            Text.maxLines(1);
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.iconButton.bind(this)({ "id": 16777261, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, '更换背景', () => {
            this.coverTick = Date.now();
        });
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.loggedIn) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.iconButton.bind(this)({ "id": 16777260, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, '退出登录', () => {
                        this.logoutTick = Date.now();
                    });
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
                            let componentCall = new MinePage(this, {
                                pathStack: this.pathStack,
                                scroller: this.scroller,
                                topInset: this.statusBarH,
                                breakpoint: 'sm',
                                scrolled: this.__scrolled,
                                coverTick: this.__coverTick,
                                logoutTick: this.__logoutTick
                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/MineRoutePage.ets", line: 122, col: 9 });
                            ViewPU.create(componentCall);
                            let paramsLambda = () => {
                                return {
                                    pathStack: this.pathStack,
                                    scroller: this.scroller,
                                    topInset: this.statusBarH,
                                    breakpoint: 'sm',
                                    __scrolled__Link__Internal: this.__scrolled,
                                    scrolled: this.scrolled,
                                    __coverTick__Link__Internal: this.__coverTick,
                                    coverTick: this.coverTick,
                                    __logoutTick__Link__Internal: this.__logoutTick,
                                    logoutTick: this.logoutTick
                                };
                            };
                            componentCall.paramsGenerator_ = paramsLambda;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(elmtId, {
                                topInset: this.statusBarH,
                                breakpoint: 'sm'
                            });
                        }
                    }, { name: "MinePage" });
                }
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 标题行浮在背景图之上：
                    // - 未滚动时整条透明，只在顶部叠一层很淡的压暗渐变，保证白字可读（背景图直达状态栏）；
                    // - 内容滚过封面、标题栏下方已是白色内容区之后才转实底，
                    //   此时底色与下方内容同色，视觉上不会出现「浮在图片上的白色卡片」。
                    Column.create();
                    globalThis.Context.animation({ duration: 220, curve: Curve.EaseOut });
                    // 标题行浮在背景图之上：
                    // - 未滚动时整条透明，只在顶部叠一层很淡的压暗渐变，保证白字可读（背景图直达状态栏）；
                    // - 内容滚过封面、标题栏下方已是白色内容区之后才转实底，
                    //   此时底色与下方内容同色，视觉上不会出现「浮在图片上的白色卡片」。
                    Column.width('100%');
                    // 标题行浮在背景图之上：
                    // - 未滚动时整条透明，只在顶部叠一层很淡的压暗渐变，保证白字可读（背景图直达状态栏）；
                    // - 内容滚过封面、标题栏下方已是白色内容区之后才转实底，
                    //   此时底色与下方内容同色，视觉上不会出现「浮在图片上的白色卡片」。
                    Column.height(this.statusBarH + TITLE_BAR_HEIGHT + 24);
                    // 标题行浮在背景图之上：
                    // - 未滚动时整条透明，只在顶部叠一层很淡的压暗渐变，保证白字可读（背景图直达状态栏）；
                    // - 内容滚过封面、标题栏下方已是白色内容区之后才转实底，
                    //   此时底色与下方内容同色，视觉上不会出现「浮在图片上的白色卡片」。
                    Column.linearGradient({
                        angle: 180,
                        colors: [['#4D000000', 0.0], ['#00000000', 1.0]]
                    });
                    // 标题行浮在背景图之上：
                    // - 未滚动时整条透明，只在顶部叠一层很淡的压暗渐变，保证白字可读（背景图直达状态栏）；
                    // - 内容滚过封面、标题栏下方已是白色内容区之后才转实底，
                    //   此时底色与下方内容同色，视觉上不会出现「浮在图片上的白色卡片」。
                    Column.opacity(this.scrolled ? 0 : 1);
                    globalThis.Context.animation(null);
                    // 标题行浮在背景图之上：
                    // - 未滚动时整条透明，只在顶部叠一层很淡的压暗渐变，保证白字可读（背景图直达状态栏）；
                    // - 内容滚过封面、标题栏下方已是白色内容区之后才转实底，
                    //   此时底色与下方内容同色，视觉上不会出现「浮在图片上的白色卡片」。
                    Column.hitTestBehavior(HitTestMode.None);
                }, Column);
                // 标题行浮在背景图之上：
                // - 未滚动时整条透明，只在顶部叠一层很淡的压暗渐变，保证白字可读（背景图直达状态栏）；
                // - 内容滚过封面、标题栏下方已是白色内容区之后才转实底，
                //   此时底色与下方内容同色，视觉上不会出现「浮在图片上的白色卡片」。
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
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/MineRoutePage" });
            HdsNavDestination.hideTitleBar(true);
            HdsNavDestination.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP]);
            HdsNavDestination.bindToScrollable([this.scroller]);
            HdsNavDestination.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            HdsNavDestination.translate({ x: this.slideX });
            HdsNavDestination.customTransition((operation: NavigationOperation, isEnter: boolean) => {
                this.slideX = isEnter ? -MINE_TRANSITION_OFFSET : 0;
                return isEnter ? this.mineTransition() :
                    [
                        {
                            duration: MINE_TRANSITION_DURATION,
                            curve: Curve.Friction,
                            event: () => {
                                this.slideX = -MINE_TRANSITION_OFFSET;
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
