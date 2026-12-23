if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface LiveCardView_Params {
    card?: LiveCard;
    onCardTap?: (card: LiveCard) => void;
}
import { emptyLiveCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { LiveCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
export class LiveCardView extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__card = new SynchedPropertyObjectOneWayPU(params.card, this, "card");
        this.onCardTap = () => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: LiveCardView_Params) {
        if (params.card === undefined) {
            this.__card.set(emptyLiveCard());
        }
        if (params.onCardTap !== undefined) {
            this.onCardTap = params.onCardTap;
        }
    }
    updateStateVars(params: LiveCardView_Params) {
        this.__card.reset(params.card);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__card.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__card.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __card: SynchedPropertySimpleOneWayPU<LiveCard>;
    get card() {
        return this.__card.get();
    }
    set card(newValue: LiveCard) {
        this.__card.set(newValue);
    }
    private onCardTap: (card: LiveCard) => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Column.margin({ bottom: 16 });
            Column.alignItems(HorizontalAlign.Start);
            Column.onClick(() => {
                this.onCardTap(ObservedObject.GetRawObject(this.card));
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 同 VideoCardView：比例给容器而不是 Image，避免百分比子层把容器压扁
            Stack.create({ alignContent: Alignment.TopStart });
            // 同 VideoCardView：比例给容器而不是 Image，避免百分比子层把容器压扁
            Stack.width('100%');
            // 同 VideoCardView：比例给容器而不是 Image，避免百分比子层把容器压扁
            Stack.aspectRatio(16 / 10);
            // 同 VideoCardView：比例给容器而不是 Image，避免百分比子层把容器压扁
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(this.card.cover);
            Image.width('100%');
            Image.height('100%');
            Image.objectFit(ImageFit.Cover);
            Image.borderRadius(10);
            Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 左上角直播中标识
            Row.create({ space: 3 });
            // 左上角直播中标识
            Row.padding({ left: 6, right: 6, top: 3, bottom: 3 });
            // 左上角直播中标识
            Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 左上角直播中标识
            Row.borderRadius(6);
            // 左上角直播中标识
            Row.margin({ left: 8, top: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Circle.create();
            Circle.width(5);
            Circle.height(5);
            Circle.fill({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Circle);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('直播中');
            Text.fontSize(10);
            Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        // 左上角直播中标识
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 左下角人气
            Column.create();
            // 左下角人气
            Column.width('100%');
            // 左下角人气
            Column.height('100%');
            // 左下角人气
            Column.padding(8);
            // 左下角人气
            Column.alignItems(HorizontalAlign.Start);
            // 左下角人气
            Column.hitTestBehavior(HitTestMode.Transparent);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.padding({ left: 6, right: 6, top: 2, bottom: 2 });
            Row.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(4);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832660, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(11);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.card.onlineText);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Row.pop();
        // 左下角人气
        Column.pop();
        // 同 VideoCardView：比例给容器而不是 Image，避免百分比子层把容器压扁
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.card.title);
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.lineHeight(20);
            Text.width('100%');
            Text.margin({ top: 8 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.margin({ top: 6 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.card.face.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.card.face);
                        Image.width(18);
                        Image.height(18);
                        Image.borderRadius(9);
                        Image.objectFit(ImageFit.Cover);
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.card.uname);
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.card.areaName.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.card.areaName);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(1);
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
        Row.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
