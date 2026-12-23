if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface FormSwitch_Params {
    label?: string;
    isOn?: boolean;
    onSwitchChange?: (on: boolean) => void;
}
interface FormInput_Params {
    label?: string;
    placeholder?: string;
    inputType?: InputType;
    value?: string;
    onValueChange?: (v: string) => void;
}
export class FormInput extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.label = '';
        this.placeholder = '';
        this.inputType = InputType.Normal;
        this.__value = new SynchedPropertySimpleTwoWayPU(params.value, this, "value");
        this.onValueChange = (v: string) => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: FormInput_Params) {
        if (params.label !== undefined) {
            this.label = params.label;
        }
        if (params.placeholder !== undefined) {
            this.placeholder = params.placeholder;
        }
        if (params.inputType !== undefined) {
            this.inputType = params.inputType;
        }
        if (params.onValueChange !== undefined) {
            this.onValueChange = params.onValueChange;
        }
    }
    updateStateVars(params: FormInput_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__value.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__value.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private label: string;
    private placeholder: string;
    private inputType: InputType;
    private __value: SynchedPropertySimpleTwoWayPU<string>;
    get value() {
        return this.__value.get();
    }
    set value(newValue: string) {
        this.__value.set(newValue);
    }
    private onValueChange: (v: string) => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.padding({ top: 13, bottom: 13 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.label);
            Text.fontSize(14);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.width(84);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ placeholder: this.placeholder, text: this.value });
            TextInput.type(this.inputType);
            TextInput.fontSize(14);
            TextInput.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            TextInput.placeholderColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            TextInput.backgroundColor(Color.Transparent);
            TextInput.padding(0);
            TextInput.enableAutoFill(false);
            TextInput.layoutWeight(1);
            TextInput.onChange((v: string) => {
                this.value = v;
                this.onValueChange(v);
            });
        }, TextInput);
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
        this.__value.resetSource(params.__value__Link__Internal);
    }
}
export class FormSwitch extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.label = '';
        this.__isOn = new SynchedPropertySimpleTwoWayPU(params.isOn, this, "isOn");
        this.onSwitchChange = (on: boolean) => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: FormSwitch_Params) {
        if (params.label !== undefined) {
            this.label = params.label;
        }
        if (params.onSwitchChange !== undefined) {
            this.onSwitchChange = params.onSwitchChange;
        }
    }
    updateStateVars(params: FormSwitch_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__isOn.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__isOn.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private label: string;
    private __isOn: SynchedPropertySimpleTwoWayPU<boolean>;
    get isOn() {
        return this.__isOn.get();
    }
    set isOn(newValue: boolean) {
        this.__isOn.set(newValue);
    }
    private onSwitchChange: (on: boolean) => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.padding({ top: 8, bottom: 8 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.label);
            Text.fontSize(14);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.width(84);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.isOn ? 'SSL / TLS 加密' : '不使用加密');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Toggle.create({ type: ToggleType.Switch, isOn: this.isOn });
            Toggle.selectedColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Toggle.onChange((on: boolean) => {
                this.isOn = on;
                this.onSwitchChange(on);
            });
        }, Toggle);
        Toggle.pop();
        Row.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
        this.__isOn.resetSource(params.__isOn__Link__Internal);
    }
}
