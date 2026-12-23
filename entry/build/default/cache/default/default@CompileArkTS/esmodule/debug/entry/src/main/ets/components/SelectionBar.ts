if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SelectionBar_Params {
    count?: number;
    allSelected?: boolean;
    onToggleAll?: () => void;
    onCancel?: () => void;
}
import { FILTER_STRIP_HEIGHT, PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
export class SelectionBar extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__count = new SynchedPropertySimpleOneWayPU(params.count, this, "count");
        this.__allSelected = new SynchedPropertySimpleOneWayPU(params.allSelected, this, "allSelected");
        this.onToggleAll = () => {
        };
        this.onCancel = () => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SelectionBar_Params) {
        if (params.count === undefined) {
            this.__count.set(0);
        }
        if (params.allSelected === undefined) {
            this.__allSelected.set(false);
        }
        if (params.onToggleAll !== undefined) {
            this.onToggleAll = params.onToggleAll;
        }
        if (params.onCancel !== undefined) {
            this.onCancel = params.onCancel;
        }
    }
    updateStateVars(params: SelectionBar_Params) {
        this.__count.reset(params.count);
        this.__allSelected.reset(params.allSelected);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__count.purgeDependencyOnElmtId(rmElmtId);
        this.__allSelected.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__count.aboutToBeDeleted();
        this.__allSelected.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __count: SynchedPropertySimpleOneWayPU<number>;
    get count() {
        return this.__count.get();
    }
    set count(newValue: number) {
        this.__count.set(newValue);
    }
    private __allSelected: SynchedPropertySimpleOneWayPU<boolean>;
    get allSelected() {
        return this.__allSelected.get();
    }
    set allSelected(newValue: boolean) {
        this.__allSelected.set(newValue);
    }
    private onToggleAll: () => void;
    private onCancel: () => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 14 });
            Row.width('100%');
            Row.height(FILTER_STRIP_HEIGHT);
            Row.padding({ left: PAGE_PADDING + 4, right: PAGE_PADDING + 4 });
            Row.backgroundColor({ "id": 16777248, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.backgroundBlurStyle(BlurStyle.COMPONENT_THICK);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('已选 ' + this.count + ' 封');
            Text.fontSize(13);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.allSelected ? '取消全选' : '全选');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.onClick(() => {
                this.onToggleAll();
            });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('取消');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.onClick(() => {
                this.onCancel();
            });
        }, Text);
        Text.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
