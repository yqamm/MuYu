if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface QuickUpCell_Params {
    mid?: number;
    name?: string;
    face?: string;
    hasUpdate?: boolean;
    activeMid?: number;
    onPick?: () => void;
    onOpen?: () => void;
}
/** 快捷入口头像单元宽度（含昵称） */
export const QUICK_CELL_WIDTH: number = 52;
/** 快捷入口头像直径 */
export const QUICK_AVATAR_SIZE: number = 44;
export class QuickUpCell extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__mid = new SynchedPropertySimpleOneWayPU(params.mid, this, "mid");
        this.__name = new SynchedPropertySimpleOneWayPU(params.name, this, "name");
        this.__face = new SynchedPropertySimpleOneWayPU(params.face, this, "face");
        this.__hasUpdate = new SynchedPropertySimpleOneWayPU(params.hasUpdate, this, "hasUpdate");
        this.__activeMid = this.initializeConsume('dynQuickActiveMid', "activeMid");
        this.onPick = () => {
        };
        this.onOpen = () => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: QuickUpCell_Params) {
        if (params.mid === undefined) {
            this.__mid.set(0);
        }
        if (params.name === undefined) {
            this.__name.set('');
        }
        if (params.face === undefined) {
            this.__face.set('');
        }
        if (params.hasUpdate === undefined) {
            this.__hasUpdate.set(false);
        }
        if (params.onPick !== undefined) {
            this.onPick = params.onPick;
        }
        if (params.onOpen !== undefined) {
            this.onOpen = params.onOpen;
        }
    }
    updateStateVars(params: QuickUpCell_Params) {
        this.__mid.reset(params.mid);
        this.__name.reset(params.name);
        this.__face.reset(params.face);
        this.__hasUpdate.reset(params.hasUpdate);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__mid.purgeDependencyOnElmtId(rmElmtId);
        this.__name.purgeDependencyOnElmtId(rmElmtId);
        this.__face.purgeDependencyOnElmtId(rmElmtId);
        this.__hasUpdate.purgeDependencyOnElmtId(rmElmtId);
        this.__activeMid.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__mid.aboutToBeDeleted();
        this.__name.aboutToBeDeleted();
        this.__face.aboutToBeDeleted();
        this.__hasUpdate.aboutToBeDeleted();
        this.__activeMid.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    /** 0 = 「综合」入口；> 0 = 某个 UP 主 */
    private __mid: SynchedPropertySimpleOneWayPU<number>;
    get mid() {
        return this.__mid.get();
    }
    set mid(newValue: number) {
        this.__mid.set(newValue);
    }
    private __name: SynchedPropertySimpleOneWayPU<string>;
    get name() {
        return this.__name.get();
    }
    set name(newValue: string) {
        this.__name.set(newValue);
    }
    private __face: SynchedPropertySimpleOneWayPU<string>;
    get face() {
        return this.__face.get();
    }
    set face(newValue: string) {
        this.__face.set(newValue);
    }
    private __hasUpdate: SynchedPropertySimpleOneWayPU<boolean>;
    get hasUpdate() {
        return this.__hasUpdate.get();
    }
    set hasUpdate(newValue: boolean) {
        this.__hasUpdate.set(newValue);
    }
    private __activeMid: ObservedPropertyAbstractPU<number>;
    get activeMid() {
        return this.__activeMid.get();
    }
    set activeMid(newValue: number) {
        this.__activeMid.set(newValue);
    }
    private onPick: () => void;
    private onOpen: () => void;
    private selected(): boolean {
        return this.activeMid === this.mid;
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 5 });
            Column.width(QUICK_CELL_WIDTH);
            Column.onClick(() => {
                this.onPick();
            });
            globalThis.Gesture.create(GesturePriority.Low);
            LongPressGesture.create({ repeat: false, duration: 420 });
            LongPressGesture.onAction(() => {
                // 「综合」没有主页可看，长按不给反馈
                if (this.mid !== 0) {
                    this.onOpen();
                }
            });
            LongPressGesture.pop();
            globalThis.Gesture.pop();
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: this.mid === 0 ? Alignment.Center : Alignment.TopEnd });
            Stack.width(QUICK_AVATAR_SIZE);
            Stack.height(QUICK_AVATAR_SIZE);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.mid === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 「综合」：色块 + 九宫格图标，选中时整块变成品牌浅底
                        Circle.create();
                        // 「综合」：色块 + 九宫格图标，选中时整块变成品牌浅底
                        Circle.width(QUICK_AVATAR_SIZE);
                        // 「综合」：色块 + 九宫格图标，选中时整块变成品牌浅底
                        Circle.height(QUICK_AVATAR_SIZE);
                        // 「综合」：色块 + 九宫格图标，选中时整块变成品牌浅底
                        Circle.fill(this.selected() ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Circle);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831558, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(20);
                        SymbolGlyph.fontColor([this.selected() ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                });
            }
            else if (this.face.length > 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.face);
                        Image.width(QUICK_AVATAR_SIZE);
                        Image.height(QUICK_AVATAR_SIZE);
                        Image.borderRadius(QUICK_AVATAR_SIZE / 2);
                        Image.objectFit(ImageFit.Cover);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                        Image.borderWidth(this.selected() ? 2 : 0);
                        Image.borderColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Circle.create();
                        Circle.width(QUICK_AVATAR_SIZE);
                        Circle.height(QUICK_AVATAR_SIZE);
                        Circle.fill({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Circle);
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.mid !== 0 && this.hasUpdate) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Circle.create();
                        Circle.width(9);
                        Circle.height(9);
                        Circle.fill({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Circle.borderWidth(1.5);
                        Circle.borderColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Circle);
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
            Text.create(this.name.length > 0 ? this.name : (this.mid === 0 ? '综合' : 'UP'));
            Text.fontSize(10);
            Text.fontColor(this.selected() ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.textAlign(TextAlign.Center);
            Text.width(QUICK_CELL_WIDTH);
        }, Text);
        Text.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
        this.__reInitializeConsume__Internal('dynQuickActiveMid', "activeMid");
    }
}
