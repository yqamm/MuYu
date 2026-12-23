if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface VideoActionMenu_Params {
    title?: string;
    subtitle?: string;
    cover?: string;
    topOffset?: number;
    menuOn?: boolean;
    actions?: Array<MenuActionItem>;
    rows?: Array<MenuTextRow>;
    onDismiss?: () => void;
}
/**
 * VideoActionMenu - 视频卡片「长按 / 点右下角更多」后浮起的操作菜单（V2.1.3）。
 *
 * 视觉与交互按《卡片长按浮起菜单.md》落地，与墨语 / 记言的 CardActionMenu 同源：
 *  1. **整屏**磨砂（V2.1.6 回到整屏）：标题栏、底部导航一起盖住，全屏只剩菜单。
 *     V2.1.5 曾把上下两条让出来，实测反而不像系统那种「整页被抬起」的效果，已回退。
 *  2. 浮起卡：296 宽 / 圆角 18，左侧 44 封面（背后一圈 brand_primary 40% 的 blur 光斑）
 *     + 标题（最多 2 行）+ 元信息行；
 *  3. 菜单栏：272 宽 / 圆角 22，左边缘与浮起卡对齐，竖直间距 16；
 *     上排三格图标（符号 21 / 文字 11 / 格高 60），下排文字行（文字 15 左 / 符号 19 右 / 行高 48），
 *     分组之间靠 `MenuTextRow.divider` 在**下一组第一行上方**画线。
 *
 * 材质（V2.1.6 重新定调，对着系统相册长按菜单比出来的）：
 * - 底色 + 组件模糊，**不用 uiMaterial.ImmersiveMaterial**：系统沉浸材质会按背景取色并且把
 *   backgroundColor 让出去（必须置透明），结果两块玻璃和背景融合成一个色阶，看着像「同一层雾」，
 *   用户的原话是「被选中内容和浮起菜单的材质和背景模糊一致，没有对比感」。V2.1.5 换成 THICK 也没用。
 * - 对比是靠**亮度差**做出来的：背景整页模糊后压暗一档（menu_veil 现在是中性黑，不是白），
 *   卡片保持接近纯白 + 组件级模糊 + 投影，于是卡片明确「浮」在背景之上。
 *
 * 挂载约定：只在菜单打开的那一帧把组件挂进页面（`if (this.menuMounted) { VideoActionMenu({...}) }`），
 * 并且**必须挂在页面内容区 Stack 的兄弟节点**上（挂 List.overlay / ListItem 里会点不动，见规格 §七）。
 * 入 / 出场由父级 `animateTo` 驱动 `menuOn`（透明度 + scale 0.97，140ms FastOutSlowIn），
 * 本组件自身不做 transition，父级在 animateTo 的 onFinish 里再卸载组件并清空选中数据。
 *
 * 传参：
 * - title / subtitle / cover：浮起卡的内容（副标题为空串时整行不渲染）；
 * - topOffset：浮层内浮起卡顶端距内容顶的纵向距离（父级负责「贴着被长按的卡片 + 夹在屏幕内」）；
 * - menuOn：入 / 出场开关，由父级 animateTo 改；
 * - actions / rows：父级即时组装，组件内部无状态；
 * - onDismiss：点遮罩关闭（动作先执行、后收浮层由父级回调顺序决定）。
 */
/** 浮起卡 + 菜单栏容器的组件 id：父页面据此量真实高度，避免菜单越出屏幕下沿 */
export const MENU_BOX_ID: string = 'muli_video_action_menu_box';
const CARD_WIDTH: number = 296;
const PANEL_WIDTH: number = 272;
/** 上排图标行的一项 */
export class MenuActionItem {
    label: string = '';
    symbol: Resource = { "id": 125831499, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
    action: () => void = () => {
    };
    constructor(label: string, symbol: Resource, action: () => void) {
        this.label = label;
        this.symbol = symbol;
        this.action = action;
    }
}
/** 下排文字行的一项：danger 红字，divider 在该行上方画分隔线 */
export class MenuTextRow {
    label: string = '';
    symbol: Resource = { "id": 125831976, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
    action: () => void = () => {
    };
    danger: boolean = false;
    divider: boolean = false;
    constructor(label: string, symbol: Resource, action: () => void, danger: boolean = false, divider: boolean = false) {
        this.label = label;
        this.symbol = symbol;
        this.action = action;
        this.danger = danger;
        this.divider = divider;
    }
}
export class VideoActionMenu extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__title = new SynchedPropertySimpleOneWayPU(params.title, this, "title");
        this.__subtitle = new SynchedPropertySimpleOneWayPU(params.subtitle, this, "subtitle");
        this.__cover = new SynchedPropertySimpleOneWayPU(params.cover, this, "cover");
        this.__topOffset = new SynchedPropertySimpleOneWayPU(params.topOffset, this, "topOffset");
        this.__menuOn = new SynchedPropertySimpleOneWayPU(params.menuOn, this, "menuOn");
        this.actions = [];
        this.rows = [];
        this.onDismiss = () => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: VideoActionMenu_Params) {
        if (params.title === undefined) {
            this.__title.set('');
        }
        if (params.subtitle === undefined) {
            this.__subtitle.set('');
        }
        if (params.cover === undefined) {
            this.__cover.set('');
        }
        if (params.topOffset === undefined) {
            this.__topOffset.set(130);
        }
        if (params.menuOn === undefined) {
            this.__menuOn.set(false);
        }
        if (params.actions !== undefined) {
            this.actions = params.actions;
        }
        if (params.rows !== undefined) {
            this.rows = params.rows;
        }
        if (params.onDismiss !== undefined) {
            this.onDismiss = params.onDismiss;
        }
    }
    updateStateVars(params: VideoActionMenu_Params) {
        this.__title.reset(params.title);
        this.__subtitle.reset(params.subtitle);
        this.__cover.reset(params.cover);
        this.__topOffset.reset(params.topOffset);
        this.__menuOn.reset(params.menuOn);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__title.purgeDependencyOnElmtId(rmElmtId);
        this.__subtitle.purgeDependencyOnElmtId(rmElmtId);
        this.__cover.purgeDependencyOnElmtId(rmElmtId);
        this.__topOffset.purgeDependencyOnElmtId(rmElmtId);
        this.__menuOn.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__title.aboutToBeDeleted();
        this.__subtitle.aboutToBeDeleted();
        this.__cover.aboutToBeDeleted();
        this.__topOffset.aboutToBeDeleted();
        this.__menuOn.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __title: SynchedPropertySimpleOneWayPU<string>;
    get title() {
        return this.__title.get();
    }
    set title(newValue: string) {
        this.__title.set(newValue);
    }
    private __subtitle: SynchedPropertySimpleOneWayPU<string>;
    get subtitle() {
        return this.__subtitle.get();
    }
    set subtitle(newValue: string) {
        this.__subtitle.set(newValue);
    }
    private __cover: SynchedPropertySimpleOneWayPU<string>;
    get cover() {
        return this.__cover.get();
    }
    set cover(newValue: string) {
        this.__cover.set(newValue);
    }
    /** 浮起卡顶端在浮层内的纵向偏移（vp），由父级算好并夹在屏幕内 */
    private __topOffset: SynchedPropertySimpleOneWayPU<number>;
    get topOffset() {
        return this.__topOffset.get();
    }
    set topOffset(newValue: number) {
        this.__topOffset.set(newValue);
    }
    /** 入 / 出场开关：父级用 animateTo 改它 */
    private __menuOn: SynchedPropertySimpleOneWayPU<boolean>;
    get menuOn() {
        return this.__menuOn.get();
    }
    set menuOn(newValue: boolean) {
        this.__menuOn.set(newValue);
    }
    private actions: Array<MenuActionItem>;
    private rows: Array<MenuTextRow>;
    private onDismiss: () => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Top });
            globalThis.Context.animation({ duration: 140, curve: Curve.FastOutSlowIn });
            Stack.width('100%');
            Stack.height('100%');
            Stack.alignContent(Alignment.Top);
            Stack.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM]);
            Stack.backgroundBlurStyle(BlurStyle.BACKGROUND_THICK);
            Stack.opacity(this.menuOn ? 1 : 0);
            Stack.scale({ x: this.menuOn ? 1 : 0.97, y: this.menuOn ? 1 : 0.97 });
            globalThis.Context.animation(null);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 整屏压暗 + 提亮层兼「点外面关闭」的热区：
            // 磨砂只负责糊，亮度差靠这层拿：亮色下压一档中性黑，卡片的白才跳得出来（V2.1.6）。
            // hitTestBehavior Block：点在空白处不再落到下层列表（列表因此不会被误触/误滚）。
            Column.create();
            // 整屏压暗 + 提亮层兼「点外面关闭」的热区：
            // 磨砂只负责糊，亮度差靠这层拿：亮色下压一档中性黑，卡片的白才跳得出来（V2.1.6）。
            // hitTestBehavior Block：点在空白处不再落到下层列表（列表因此不会被误触/误滚）。
            Column.width('100%');
            // 整屏压暗 + 提亮层兼「点外面关闭」的热区：
            // 磨砂只负责糊，亮度差靠这层拿：亮色下压一档中性黑，卡片的白才跳得出来（V2.1.6）。
            // hitTestBehavior Block：点在空白处不再落到下层列表（列表因此不会被误触/误滚）。
            Column.height('100%');
            // 整屏压暗 + 提亮层兼「点外面关闭」的热区：
            // 磨砂只负责糊，亮度差靠这层拿：亮色下压一档中性黑，卡片的白才跳得出来（V2.1.6）。
            // hitTestBehavior Block：点在空白处不再落到下层列表（列表因此不会被误触/误滚）。
            Column.backgroundColor({ "id": 16777236, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 整屏压暗 + 提亮层兼「点外面关闭」的热区：
            // 磨砂只负责糊，亮度差靠这层拿：亮色下压一档中性黑，卡片的白才跳得出来（V2.1.6）。
            // hitTestBehavior Block：点在空白处不再落到下层列表（列表因此不会被误触/误滚）。
            Column.hitTestBehavior(HitTestMode.Block);
            // 整屏压暗 + 提亮层兼「点外面关闭」的热区：
            // 磨砂只负责糊，亮度差靠这层拿：亮色下压一档中性黑，卡片的白才跳得出来（V2.1.6）。
            // hitTestBehavior Block：点在空白处不再落到下层列表（列表因此不会被误触/误滚）。
            Column.onClick(() => {
                this.onDismiss();
            });
        }, Column);
        // 整屏压暗 + 提亮层兼「点外面关闭」的热区：
        // 磨砂只负责糊，亮度差靠这层拿：亮色下压一档中性黑，卡片的白才跳得出来（V2.1.6）。
        // hitTestBehavior Block：点在空白处不再落到下层列表（列表因此不会被误触/误滚）。
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.id(MENU_BOX_ID);
            Column.width(CARD_WIDTH);
            Column.margin({ top: Math.max(0, this.topOffset) });
            Column.alignItems(HorizontalAlign.Start);
            Column.onClick(() => {
            });
        }, Column);
        this.previewCard.bind(this)();
        this.panel.bind(this)();
        Column.pop();
        Stack.pop();
    }
    /** 浮起的那张卡：封面 + 光斑 + 标题 + 元信息行 */
    previewCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width(CARD_WIDTH);
            Row.padding({ left: 14, right: 14, top: 12, bottom: 12 });
            Row.backgroundColor({ "id": 16777234, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.backgroundBlurStyle(BlurStyle.COMPONENT_THICK);
            Row.borderRadius(18);
            Row.shadow({ radius: 24, color: { "id": 16777235, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, offsetY: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.width(44);
            Stack.height(44);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 图标背后同色光斑，浮起卡不至于太平（品牌色 40% + blur 14）
            Circle.create();
            // 图标背后同色光斑，浮起卡不至于太平（品牌色 40% + blur 14）
            Circle.width(44);
            // 图标背后同色光斑，浮起卡不至于太平（品牌色 40% + blur 14）
            Circle.height(44);
            // 图标背后同色光斑，浮起卡不至于太平（品牌色 40% + blur 14）
            Circle.fill({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 图标背后同色光斑，浮起卡不至于太平（品牌色 40% + blur 14）
            Circle.opacity(0.4);
            // 图标背后同色光斑，浮起卡不至于太平（品牌色 40% + blur 14）
            Circle.blur(14);
        }, Circle);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.cover.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.cover);
                        Image.width(44);
                        Image.height(44);
                        Image.objectFit(ImageFit.Cover);
                        Image.borderRadius(12);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width(44);
                        Row.height(44);
                        Row.borderRadius(12);
                        Row.justifyContent(FlexAlign.Center);
                        Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831173, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(21);
                        SymbolGlyph.fontColor([{ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    Row.pop();
                });
            }
        }, If);
        If.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 5 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.title);
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
            Text.lineHeight(20);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.subtitle.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.subtitle);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(1);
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
        Column.pop();
        Row.pop();
    }
    /** 菜单栏：上排图标行 + 下排文字行（分组靠 divider 分隔） */
    panel(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width(PANEL_WIDTH);
            Column.padding({ top: 4, bottom: 8 });
            Column.margin({ top: 16 });
            Column.backgroundColor({ "id": 16777234, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.backgroundBlurStyle(BlurStyle.COMPONENT_THICK);
            Column.borderRadius(22);
            Column.shadow({ radius: 30, color: { "id": 16777235, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, offsetY: 12 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.actions.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.padding({ top: 6, bottom: 8 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.iconAction.bind(this)(item);
                        };
                        this.forEachUpdateFunction(elmtId, this.actions, forEachItemGenFunction, (item: MenuActionItem) => `act_${item.label}`, false, false);
                    }, ForEach);
                    ForEach.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Divider.create();
                        Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Divider.strokeWidth(0.5);
                        Divider.margin({ left: 16, right: 16 });
                    }, Divider);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const item = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (item.divider) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Divider.create();
                                Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                Divider.strokeWidth(0.5);
                                Divider.margin({ left: 16, right: 16 });
                            }, Divider);
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
                this.textRow.bind(this)(item);
            };
            this.forEachUpdateFunction(elmtId, this.rows, forEachItemGenFunction, (item: MenuTextRow) => `row_${item.label}`, false, false);
        }, ForEach);
        ForEach.pop();
        Column.pop();
    }
    /** 上排图标：图标在上、文字在下，等分宽度 */
    iconAction(item: MenuActionItem, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.layoutWeight(1);
            Column.height(60);
            Column.justifyContent(FlexAlign.Center);
            Column.onClick(() => {
                // 先执行动作、后收浮层：动作里要弹的面板（系统分享 / 文件保存）不能被这一帧的收场吃掉
                item.action();
                this.onDismiss();
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(item.symbol);
            SymbolGlyph.fontSize(21);
            SymbolGlyph.fontColor([{ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.label);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Column.pop();
    }
    /** 下排文字行：文字靠左，符号靠右 */
    textRow(item: MenuTextRow, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.height(48);
            Row.padding({ left: 18, right: 16 });
            Row.onClick(() => {
                item.action();
                this.onDismiss();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.label);
            Text.fontSize(15);
            Text.fontColor(item.danger ? { "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.layoutWeight(1);
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(item.symbol);
            SymbolGlyph.fontSize(19);
            SymbolGlyph.fontColor([item.danger ? { "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
