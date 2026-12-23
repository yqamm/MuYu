if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface VideoStats_Params {
    play?: string;
    danmu?: string;
    coin?: string;
    iconSize?: number;
    textSize?: number;
    tint?: ResourceColor;
    gap?: number;
    inner?: number;
}
import { statNum } from "@normalized:N&&&entry/src/main/ets/common/Format&";
interface StatItem {
    /** 系统符号图标（播放 / 弹幕） */
    symbol: Resource | null;
    /** 应用内图片图标（投币沿用现有 toubi.svg） */
    image: Resource | null;
    text: string;
}
export class VideoStats extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__play = new SynchedPropertySimpleOneWayPU(params.play, this, "play");
        this.__danmu = new SynchedPropertySimpleOneWayPU(params.danmu, this, "danmu");
        this.__coin = new SynchedPropertySimpleOneWayPU(params.coin, this, "coin");
        this.__iconSize = new SynchedPropertySimpleOneWayPU(params.iconSize, this, "iconSize");
        this.__textSize = new SynchedPropertySimpleOneWayPU(params.textSize, this, "textSize");
        this.__tint = new SynchedPropertyObjectOneWayPU(params.tint, this, "tint");
        this.__gap = new SynchedPropertySimpleOneWayPU(params.gap, this, "gap");
        this.__inner = new SynchedPropertySimpleOneWayPU(params.inner, this, "inner");
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: VideoStats_Params) {
        if (params.play === undefined) {
            this.__play.set('');
        }
        if (params.danmu === undefined) {
            this.__danmu.set('');
        }
        if (params.coin === undefined) {
            this.__coin.set('');
        }
        if (params.iconSize === undefined) {
            this.__iconSize.set(12);
        }
        if (params.textSize === undefined) {
            this.__textSize.set(11);
        }
        if (params.tint === undefined) {
            this.__tint.set('#9499A0');
        }
        if (params.gap === undefined) {
            this.__gap.set(8);
        }
        if (params.inner === undefined) {
            this.__inner.set(3);
        }
    }
    updateStateVars(params: VideoStats_Params) {
        this.__play.reset(params.play);
        this.__danmu.reset(params.danmu);
        this.__coin.reset(params.coin);
        this.__iconSize.reset(params.iconSize);
        this.__textSize.reset(params.textSize);
        this.__tint.reset(params.tint);
        this.__gap.reset(params.gap);
        this.__inner.reset(params.inner);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__play.purgeDependencyOnElmtId(rmElmtId);
        this.__danmu.purgeDependencyOnElmtId(rmElmtId);
        this.__coin.purgeDependencyOnElmtId(rmElmtId);
        this.__iconSize.purgeDependencyOnElmtId(rmElmtId);
        this.__textSize.purgeDependencyOnElmtId(rmElmtId);
        this.__tint.purgeDependencyOnElmtId(rmElmtId);
        this.__gap.purgeDependencyOnElmtId(rmElmtId);
        this.__inner.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__play.aboutToBeDeleted();
        this.__danmu.aboutToBeDeleted();
        this.__coin.aboutToBeDeleted();
        this.__iconSize.aboutToBeDeleted();
        this.__textSize.aboutToBeDeleted();
        this.__tint.aboutToBeDeleted();
        this.__gap.aboutToBeDeleted();
        this.__inner.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    /** 播放量文案（可带「播放」后缀，本组件自动去掉） */
    private __play: SynchedPropertySimpleOneWayPU<string>;
    get play() {
        return this.__play.get();
    }
    set play(newValue: string) {
        this.__play.set(newValue);
    }
    /** 弹幕数文案（可带后缀） */
    private __danmu: SynchedPropertySimpleOneWayPU<string>;
    get danmu() {
        return this.__danmu.get();
    }
    set danmu(newValue: string) {
        this.__danmu.set(newValue);
    }
    /** 投币数文案（可带后缀）；空串则不显示这一项 */
    private __coin: SynchedPropertySimpleOneWayPU<string>;
    get coin() {
        return this.__coin.get();
    }
    set coin(newValue: string) {
        this.__coin.set(newValue);
    }
    /** 图标尺寸 */
    private __iconSize: SynchedPropertySimpleOneWayPU<number>;
    get iconSize() {
        return this.__iconSize.get();
    }
    set iconSize(newValue: number) {
        this.__iconSize.set(newValue);
    }
    /** 数字字号 */
    private __textSize: SynchedPropertySimpleOneWayPU<number>;
    get textSize() {
        return this.__textSize.get();
    }
    set textSize(newValue: number) {
        this.__textSize.set(newValue);
    }
    /** 数字与图标颜色 */
    private __tint: SynchedPropertySimpleOneWayPU<ResourceColor>;
    get tint() {
        return this.__tint.get();
    }
    set tint(newValue: ResourceColor) {
        this.__tint.set(newValue);
    }
    /** 相邻两项间距 */
    private __gap: SynchedPropertySimpleOneWayPU<number>;
    get gap() {
        return this.__gap.get();
    }
    set gap(newValue: number) {
        this.__gap.set(newValue);
    }
    /** 各项内部图标与数字的间距 */
    private __inner: SynchedPropertySimpleOneWayPU<number>;
    get inner() {
        return this.__inner.get();
    }
    set inner(newValue: number) {
        this.__inner.set(newValue);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: this.gap });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const item = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create({ space: this.inner });
                    Row.alignItems(VerticalAlign.Center);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (item.symbol !== null) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                SymbolGlyph.create(item.symbol);
                                SymbolGlyph.fontSize(this.iconSize);
                                SymbolGlyph.fontColor([this.tint]);
                            }, SymbolGlyph);
                        });
                    }
                    else if (item.image !== null) {
                        this.ifElseBranchUpdateFunction(1, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(item.image);
                                Image.width(this.iconSize);
                                Image.height(this.iconSize);
                                Image.objectFit(ImageFit.Contain);
                                Image.fillColor(ObservedObject.GetRawObject(this.tint));
                            }, Image);
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(2, () => {
                        });
                    }
                }, If);
                If.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(item.text);
                    Text.fontSize(this.textSize);
                    Text.fontColor(ObservedObject.GetRawObject(this.tint));
                }, Text);
                Text.pop();
                Row.pop();
            };
            this.forEachUpdateFunction(elmtId, this.items(), forEachItemGenFunction, (item: StatItem, index: number) => `${index}_${item.text}`, false, true);
        }, ForEach);
        ForEach.pop();
        Row.pop();
    }
    private items(): Array<StatItem> {
        const list: Array<StatItem> = [];
        const play: string = statNum(this.play);
        if (play.length > 0) {
            list.push({ symbol: { "id": 125831173, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, image: null, text: play });
        }
        const danmu: string = statNum(this.danmu);
        if (danmu.length > 0) {
            list.push({ symbol: { "id": 125831778, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, image: null, text: danmu });
        }
        const coin: string = statNum(this.coin);
        if (coin.length > 0) {
            list.push({ symbol: null, image: { "id": 16777263, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, text: coin });
        }
        return list;
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
