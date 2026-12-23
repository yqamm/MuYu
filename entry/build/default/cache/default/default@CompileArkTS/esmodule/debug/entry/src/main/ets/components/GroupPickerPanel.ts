if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface GroupPickerPanel_Params {
    groups?: Array<string>;
    onPick?: (group: string) => void;
    onClose?: () => void;
}
export class GroupPickerPanel extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__groups = new SynchedPropertyObjectOneWayPU(params.groups, this, "groups");
        this.onPick = () => {
        };
        this.onClose = () => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: GroupPickerPanel_Params) {
        if (params.groups === undefined) {
            this.__groups.set([]);
        }
        if (params.onPick !== undefined) {
            this.onPick = params.onPick;
        }
        if (params.onClose !== undefined) {
            this.onClose = params.onClose;
        }
    }
    updateStateVars(params: GroupPickerPanel_Params) {
        this.__groups.reset(params.groups);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__groups.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__groups.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __groups: SynchedPropertySimpleOneWayPU<Array<string>>;
    get groups() {
        return this.__groups.get();
    }
    set groups(newValue: Array<string>) {
        this.__groups.set(newValue);
    }
    private onPick: (group: string) => void;
    private onClose: () => void;
    pickRow(label: string, symbol: Resource, danger: boolean, action: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.height(48);
            Row.padding({ left: 14, right: 14 });
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(12);
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                action();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(symbol);
            SymbolGlyph.fontSize(18);
            SymbolGlyph.fontColor([danger ? { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.fontSize(15);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832664, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(14);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 10 });
            Column.width('100%');
            Column.padding({ left: 20, right: 20, top: 18, bottom: 24 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('移动到分组');
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(32);
            Row.height(32);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(16);
            Row.onClick(() => {
                this.onClose();
            });
            Row.accessibilityText('关闭');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831487, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(18);
            SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.groups.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('还没有分组，可在首页标题栏「更多 → 新建分组」中创建。');
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Text.width('100%');
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 8 });
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const group = _item;
                            this.pickRow.bind(this)(group, { "id": 125831897, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, false, () => {
                                this.onPick(group);
                            });
                        };
                        this.forEachUpdateFunction(elmtId, this.groups, forEachItemGenFunction, (group: string) => group, false, false);
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        this.pickRow.bind(this)('移出分组', { "id": 125831542, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, true, () => {
            this.onPick('');
        });
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
