if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface HotPage_Params {
    pathStack?: NavPathStack | undefined;
    scroller?: Scroller;
    topInset?: number;
    breakpoint?: string;
    items?: Array<VideoCard>;
    categoryIndex?: number;
    loading?: boolean;
    refreshing?: boolean;
    errorText?: string;
    visibleCount?: number;
    swiperController?: SwiperController;
}
import { BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, CARD_RADIUS, PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { VideoOpenParam } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { VideoCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { HOT_CAROUSEL_COUNT, HOT_CATEGORIES, HotService } from "@normalized:N&&&entry/src/main/ets/services/HotService&";
import type { HotCategory } from "@normalized:N&&&entry/src/main/ets/services/HotService&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { ScrollSignal } from "@normalized:N&&&entry/src/main/ets/common/ScrollSignal&";
import { durationText } from "@normalized:N&&&entry/src/main/ets/common/Format&";
import { VideoStats } from "@normalized:N&&&entry/src/main/ets/components/VideoStats&";
/** 轮播区高度：手机端固定，平板稍高一点 */
const CAROUSEL_HEIGHT_SM: number = 196;
const CAROUSEL_HEIGHT_LG: number = 260;
/** 分类中等卡片尺寸 */
const CATEGORY_CARD_WIDTH: number = 118;
const CATEGORY_CARD_HEIGHT: number = 74;
/** 小卡封面尺寸（左侧视频封面 + 右侧信息） */
const ROW_COVER_WIDTH: number = 138;
const ROW_COVER_HEIGHT: number = 84;
export class HotPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.scroller = new Scroller();
        this.__topInset = new SynchedPropertySimpleOneWayPU(params.topInset, this, "topInset");
        this.__breakpoint = new SynchedPropertySimpleOneWayPU(params.breakpoint, this, "breakpoint");
        this.__items = new ObservedPropertyObjectPU([], this, "items");
        this.__categoryIndex = new ObservedPropertySimplePU(0, this, "categoryIndex");
        this.__loading = new ObservedPropertySimplePU(false, this, "loading");
        this.__refreshing = new ObservedPropertySimplePU(false, this, "refreshing");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__visibleCount = new ObservedPropertySimplePU(20, this, "visibleCount");
        this.swiperController = new SwiperController();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: HotPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
        if (params.topInset === undefined) {
            this.__topInset.set(96);
        }
        if (params.breakpoint === undefined) {
            this.__breakpoint.set('sm');
        }
        if (params.items !== undefined) {
            this.items = params.items;
        }
        if (params.categoryIndex !== undefined) {
            this.categoryIndex = params.categoryIndex;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.refreshing !== undefined) {
            this.refreshing = params.refreshing;
        }
        if (params.errorText !== undefined) {
            this.errorText = params.errorText;
        }
        if (params.visibleCount !== undefined) {
            this.visibleCount = params.visibleCount;
        }
        if (params.swiperController !== undefined) {
            this.swiperController = params.swiperController;
        }
    }
    updateStateVars(params: HotPage_Params) {
        this.__topInset.reset(params.topInset);
        this.__breakpoint.reset(params.breakpoint);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__topInset.purgeDependencyOnElmtId(rmElmtId);
        this.__breakpoint.purgeDependencyOnElmtId(rmElmtId);
        this.__items.purgeDependencyOnElmtId(rmElmtId);
        this.__categoryIndex.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__visibleCount.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__topInset.aboutToBeDeleted();
        this.__breakpoint.aboutToBeDeleted();
        this.__items.aboutToBeDeleted();
        this.__categoryIndex.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__refreshing.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__visibleCount.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private scroller: Scroller;
    private __topInset: SynchedPropertySimpleOneWayPU<number>;
    get topInset() {
        return this.__topInset.get();
    }
    set topInset(newValue: number) {
        this.__topInset.set(newValue);
    }
    private __breakpoint: SynchedPropertySimpleOneWayPU<string>;
    get breakpoint() {
        return this.__breakpoint.get();
    }
    set breakpoint(newValue: string) {
        this.__breakpoint.set(newValue);
    }
    private __items: ObservedPropertyObjectPU<Array<VideoCard>>;
    get items() {
        return this.__items.get();
    }
    set items(newValue: Array<VideoCard>) {
        this.__items.set(newValue);
    }
    /** 当前选中的分类下标（HOT_CATEGORIES 的下标） */
    private __categoryIndex: ObservedPropertySimplePU<number>;
    get categoryIndex() {
        return this.__categoryIndex.get();
    }
    set categoryIndex(newValue: number) {
        this.__categoryIndex.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __refreshing: ObservedPropertySimplePU<boolean>;
    get refreshing() {
        return this.__refreshing.get();
    }
    set refreshing(newValue: boolean) {
        this.__refreshing.set(newValue);
    }
    private __errorText: ObservedPropertySimplePU<string>;
    get errorText() {
        return this.__errorText.get();
    }
    set errorText(newValue: string) {
        this.__errorText.set(newValue);
    }
    /** 小卡片首屏只铺 20 条，其余按需展开，避免一次渲染上百个卡片 */
    private __visibleCount: ObservedPropertySimplePU<number>;
    get visibleCount() {
        return this.__visibleCount.get();
    }
    set visibleCount(newValue: number) {
        this.__visibleCount.set(newValue);
    }
    private swiperController: SwiperController;
    aboutToAppear(): void {
        this.loadData();
    }
    private async loadData(): Promise<void> {
        if (this.loading) {
            return;
        }
        this.loading = true;
        this.errorText = '';
        try {
            this.items = await HotService.load(HOT_CATEGORIES[this.categoryIndex].rid);
            this.visibleCount = 20;
        }
        catch (err) {
            this.errorText = err instanceof Error ? err.message : '加载失败，请稍后重试';
        }
        finally {
            this.loading = false;
            this.refreshing = false;
        }
    }
    private toast(text: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: text, duration: 1800 });
        }
        catch (err) {
            // 提示失败不影响主流程
        }
    }
    /** 打开视频二级播放页 */
    private openVideo(item: VideoCard): void {
        if (this.pathStack === undefined) {
            this.toast('播放页暂不可用');
            return;
        }
        pushParamPage(this.pathStack, 'video', new VideoOpenParam(item.bvid, item.aid, item.cid));
    }
    /** 切换分类：立即重载该分区榜，并把轮播与列表都滚回顶部 */
    private pickCategory(index: number): void {
        if (this.categoryIndex === index) {
            return;
        }
        this.categoryIndex = index;
        this.items = [];
        this.scroller.scrollEdge(Edge.Top);
        this.loadData();
    }
    private carouselCards(): Array<VideoCard> {
        return this.items.slice(0, HOT_CAROUSEL_COUNT);
    }
    /** 轮播之后剩余的条目（轮播已展示前五名） */
    private rankedCards(): Array<VideoCard> {
        return this.items.slice(HOT_CAROUSEL_COUNT);
    }
    private carouselHeight(): number {
        return this.breakpoint === 'lg' ? CAROUSEL_HEIGHT_LG : CAROUSEL_HEIGHT_SM;
    }
    // ---------- 轮播大卡片 ----------
    carouselCard(card: VideoCard, index: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.BottomEnd });
            Stack.width('100%');
            Stack.height('100%');
            Stack.borderRadius(CARD_RADIUS);
            Stack.clip(true);
            Stack.onClick(() => {
                this.openVideo(card);
            });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(card.cover);
            Image.width('100%');
            Image.height('100%');
            Image.objectFit(ImageFit.Cover);
            Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 底部压暗：右下信息压在图上时保持可读
            Column.create();
            // 底部压暗：右下信息压在图上时保持可读
            Column.width('100%');
            // 底部压暗：右下信息压在图上时保持可读
            Column.height('62%');
            // 底部压暗：右下信息压在图上时保持可读
            Column.linearGradient({
                angle: 180,
                colors: [['#00000000', 0.0], ['#CC000000', 1.0]]
            });
        }, Column);
        // 底部压暗：右下信息压在图上时保持可读
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 顶部角标行：左名次 / 右时长
            Row.create();
            // 顶部角标行：左名次 / 右时长
            Row.width('100%');
            // 顶部角标行：左名次 / 右时长
            Row.padding({ left: 12, right: 12, top: 12 });
            // 顶部角标行：左名次 / 右时长
            Row.alignItems(VerticalAlign.Top);
            // 顶部角标行：左名次 / 右时长
            Row.position({ x: 0, y: 0 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`TOP ${index + 1}`);
            Text.fontSize(11);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ left: 8, right: 8, top: 3, bottom: 3 });
            Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.borderRadius(9);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (card.duration > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(durationText(card.duration));
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 6, right: 6, top: 2, bottom: 2 });
                        Text.backgroundColor('#66000000');
                        Text.borderRadius(6);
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
        // 顶部角标行：左名次 / 右时长
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 右下信息块：视频名称 + （UP 头像 + UP 名 + 播放量 同一行）
            Column.create({ space: 6 });
            // 右下信息块：视频名称 + （UP 头像 + UP 名 + 播放量 同一行）
            Column.width('100%');
            // 右下信息块：视频名称 + （UP 头像 + UP 名 + 播放量 同一行）
            Column.padding({ left: 16, right: 12, bottom: 14 });
            // 右下信息块：视频名称 + （UP 头像 + UP 名 + 播放量 同一行）
            Column.alignItems(HorizontalAlign.End);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(card.title);
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.textAlign(TextAlign.End);
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.justifyContent(FlexAlign.End);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (card.authorFace.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(card.authorFace);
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
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831250, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(14);
                        SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(card.author);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.constraintSize({ maxWidth: '34%' });
        }, Text);
        Text.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new VideoStats(this, {
                        play: card.viewText,
                        danmu: card.danmuText,
                        coin: card.coinText ?? '',
                        iconSize: 11,
                        textSize: 11,
                        tint: '#E6FFFFFF',
                        gap: 6
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HotPage.ets", line: 184, col: 11 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            play: card.viewText,
                            danmu: card.danmuText,
                            coin: card.coinText ?? '',
                            iconSize: 11,
                            textSize: 11,
                            tint: '#E6FFFFFF',
                            gap: 6
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        play: card.viewText,
                        danmu: card.danmuText,
                        coin: card.coinText ?? '',
                        iconSize: 11,
                        textSize: 11,
                        tint: '#E6FFFFFF',
                        gap: 6
                    });
                }
            }, { name: "VideoStats" });
        }
        Row.pop();
        // 右下信息块：视频名称 + （UP 头像 + UP 名 + 播放量 同一行）
        Column.pop();
        Stack.pop();
    }
    carousel(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Swiper.create(this.swiperController);
            Swiper.width('100%');
            Swiper.height(this.carouselHeight());
            Swiper.autoPlay(true);
            Swiper.interval(4200);
            Swiper.loop(true);
            Swiper.indicator(true);
            Swiper.itemSpace(8);
            Swiper.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
        }, Swiper);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const card = _item;
                this.carouselCard.bind(this)(card, index);
            };
            this.forEachUpdateFunction(elmtId, this.carouselCards(), forEachItemGenFunction, (card: VideoCard, index: number) => `c-${index}-${card.bvid}`, true, true);
        }, ForEach);
        ForEach.pop();
        Swiper.pop();
    }
    // ---------- 分类中等卡片 ----------
    categoryCard(cat: HotCategory, index: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.width(CATEGORY_CARD_WIDTH);
            Column.height(CATEGORY_CARD_HEIGHT);
            Column.padding({ left: 12, right: 12, top: 11, bottom: 11 });
            Column.alignItems(HorizontalAlign.Start);
            Column.justifyContent(FlexAlign.Center);
            Column.backgroundColor(this.categoryIndex === index
                ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(14);
            Column.border({
                width: this.categoryIndex === index ? 1 : 0,
                color: this.categoryIndex === index ? { "id": 16777226, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent
            });
            Column.onClick(() => {
                this.pickCategory(index);
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(cat.label);
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor(this.categoryIndex === index
                ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.categoryIndex === index) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831490, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(12);
                        SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(cat.note);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
        }, Text);
        Text.pop();
        Column.pop();
    }
    categoryStrip(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.width('100%');
            Scroll.scrollable(ScrollDirection.Horizontal);
            Scroll.scrollBar(BarState.Off);
            Scroll.edgeEffect(EdgeEffect.Spring);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const cat = _item;
                this.categoryCard.bind(this)(cat, index);
            };
            this.forEachUpdateFunction(elmtId, HOT_CATEGORIES, forEachItemGenFunction, (cat: HotCategory) => cat.rid, true, false);
        }, ForEach);
        ForEach.pop();
        Row.pop();
        Scroll.pop();
    }
    // ---------- 小卡片（左封面 + 右信息） ----------
    private rankText(card: VideoCard): string {
        return card.cornerText.length > 0 ? card.cornerText : '';
    }
    listCard(card: VideoCard, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING, top: 6, bottom: 6 });
            Row.onClick(() => {
                this.openVideo(card);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 左：视频封面
            Stack.create({ alignContent: Alignment.BottomEnd });
            // 左：视频封面
            Stack.width(ROW_COVER_WIDTH);
            // 左：视频封面
            Stack.height(ROW_COVER_HEIGHT);
            // 左：视频封面
            Stack.borderRadius(10);
            // 左：视频封面
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(card.cover);
            Image.width('100%');
            Image.height('100%');
            Image.objectFit(ImageFit.Cover);
            Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.rankText(card).length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.rankText(card));
                        Text.fontSize(11);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 6, right: 6, top: 2, bottom: 2 });
                        Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(6);
                        Text.position({ x: 6, y: 6 });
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (card.duration > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(durationText(card.duration));
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 6, right: 6, top: 2, bottom: 2 });
                        Text.backgroundColor('#66000000');
                        Text.borderRadius(6);
                        Text.margin({ right: 6, bottom: 6 });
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
        // 左：视频封面
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 右：信息
            Column.create({ space: 5 });
            // 右：信息
            Column.layoutWeight(1);
            // 右：信息
            Column.height(ROW_COVER_HEIGHT);
            // 右：信息
            Column.alignItems(HorizontalAlign.Start);
            // 右：信息
            Column.justifyContent(FlexAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(card.title);
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (card.authorFace.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(card.authorFace);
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
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831250, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(14);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(card.author);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.constraintSize({ maxWidth: '46%' });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new VideoStats(this, {
                        play: card.viewText,
                        danmu: card.danmuText,
                        coin: card.coinText ?? '',
                        iconSize: 11,
                        textSize: 11,
                        tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                        gap: 8
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HotPage.ets", line: 366, col: 11 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            play: card.viewText,
                            danmu: card.danmuText,
                            coin: card.coinText ?? '',
                            iconSize: 11,
                            textSize: 11,
                            tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                            gap: 8
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        play: card.viewText,
                        danmu: card.danmuText,
                        coin: card.coinText ?? '',
                        iconSize: 11,
                        textSize: 11,
                        tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                        gap: 8
                    });
                }
            }, { name: "VideoStats" });
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (card.likeText.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${card.likeText}点赞`);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (card.tname !== undefined && card.tname.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(card.tname);
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 6, right: 6, top: 2, bottom: 2 });
                        Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(6);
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
        // 右：信息
        Column.pop();
        Row.pop();
    }
    hotList(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create({ scroller: this.scroller });
            List.width('100%');
            List.height('100%');
            List.scrollBar(BarState.Off);
            List.edgeEffect(EdgeEffect.Spring);
            List.onScroll(() => {
                ScrollSignal.report(this.scroller);
            });
        }, List);
        {
            const itemCreation = (elmtId, isInitialRender) => {
                ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                ListItem.create(deepRenderFunction, true);
                if (!isInitialRender) {
                    ListItem.pop();
                }
                ViewStackProcessor.StopGetAccessRecording();
            };
            const itemCreation2 = (elmtId, isInitialRender) => {
                ListItem.create(deepRenderFunction, true);
            };
            const deepRenderFunction = (elmtId, isInitialRender) => {
                itemCreation(elmtId, isInitialRender);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(this.topInset);
                }, Row);
                Row.pop();
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            ListItem.pop();
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.loading && this.items.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        const itemCreation = (elmtId, isInitialRender) => {
                            ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                            ListItem.create(deepRenderFunction, true);
                            if (!isInitialRender) {
                                ListItem.pop();
                            }
                            ViewStackProcessor.StopGetAccessRecording();
                        };
                        const itemCreation2 = (elmtId, isInitialRender) => {
                            ListItem.create(deepRenderFunction, true);
                        };
                        const deepRenderFunction = (elmtId, isInitialRender) => {
                            itemCreation(elmtId, isInitialRender);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, { kind: 'loading', message: '正在加载热门' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HotPage.ets", line: 416, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'loading',
                                                message: '正在加载热门'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'loading', message: '正在加载热门'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                            ListItem.pop();
                        };
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        ListItem.pop();
                    }
                });
            }
            else if (this.errorText.length > 0 && this.items.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    {
                        const itemCreation = (elmtId, isInitialRender) => {
                            ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                            ListItem.create(deepRenderFunction, true);
                            if (!isInitialRender) {
                                ListItem.pop();
                            }
                            ViewStackProcessor.StopGetAccessRecording();
                        };
                        const itemCreation2 = (elmtId, isInitialRender) => {
                            ListItem.create(deepRenderFunction, true);
                        };
                        const deepRenderFunction = (elmtId, isInitialRender) => {
                            itemCreation(elmtId, isInitialRender);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, {
                                            kind: 'error',
                                            message: this.errorText,
                                            hint: '排行榜接口偶发限流，稍后重试',
                                            onRetry: () => {
                                                this.loadData();
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HotPage.ets", line: 420, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'error',
                                                message: this.errorText,
                                                hint: '排行榜接口偶发限流，稍后重试',
                                                onRetry: () => {
                                                    this.loadData();
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'error',
                                            message: this.errorText,
                                            hint: '排行榜接口偶发限流，稍后重试'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                            ListItem.pop();
                        };
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        ListItem.pop();
                    }
                });
            }
            else if (this.items.length === 0) {
                this.ifElseBranchUpdateFunction(2, () => {
                    {
                        const itemCreation = (elmtId, isInitialRender) => {
                            ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                            ListItem.create(deepRenderFunction, true);
                            if (!isInitialRender) {
                                ListItem.pop();
                            }
                            ViewStackProcessor.StopGetAccessRecording();
                        };
                        const itemCreation2 = (elmtId, isInitialRender) => {
                            ListItem.create(deepRenderFunction, true);
                        };
                        const deepRenderFunction = (elmtId, isInitialRender) => {
                            itemCreation(elmtId, isInitialRender);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, { kind: 'empty', message: '暂时没有热门内容' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/HotPage.ets", line: 431, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'empty',
                                                message: '暂时没有热门内容'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'empty', message: '暂时没有热门内容'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                            ListItem.pop();
                        };
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        ListItem.pop();
                    }
                });
            }
            else {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        // 1. 顶部轮播：前五名大卡片
                        if (this.carouselCards().length > 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                {
                                    const itemCreation = (elmtId, isInitialRender) => {
                                        ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                        ListItem.create(deepRenderFunction, true);
                                        if (!isInitialRender) {
                                            ListItem.pop();
                                        }
                                        ViewStackProcessor.StopGetAccessRecording();
                                    };
                                    const itemCreation2 = (elmtId, isInitialRender) => {
                                        ListItem.create(deepRenderFunction, true);
                                    };
                                    const deepRenderFunction = (elmtId, isInitialRender) => {
                                        itemCreation(elmtId, isInitialRender);
                                        this.carousel.bind(this)();
                                        ListItem.pop();
                                    };
                                    this.observeComponentCreation2(itemCreation2, ListItem);
                                    ListItem.pop();
                                }
                            });
                        }
                        // 2. 分类中等卡片
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    {
                        const itemCreation = (elmtId, isInitialRender) => {
                            ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                            ListItem.create(deepRenderFunction, true);
                            if (!isInitialRender) {
                                // 2. 分类中等卡片
                                ListItem.pop();
                            }
                            ViewStackProcessor.StopGetAccessRecording();
                        };
                        const itemCreation2 = (elmtId, isInitialRender) => {
                            ListItem.create(deepRenderFunction, true);
                        };
                        const deepRenderFunction = (elmtId, isInitialRender) => {
                            itemCreation(elmtId, isInitialRender);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create({ space: 8 });
                                Column.width('100%');
                                Column.padding({ top: 14, bottom: 4 });
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.width('100%');
                                Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('分类');
                                Text.fontSize(15);
                                Text.fontWeight(FontWeight.Medium);
                                Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                            }, Text);
                            Text.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Blank.create();
                            }, Blank);
                            Blank.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(`${HOT_CATEGORIES[this.categoryIndex].label}榜`);
                                Text.fontSize(11);
                                Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                            }, Text);
                            Text.pop();
                            Row.pop();
                            this.categoryStrip.bind(this)();
                            Column.pop();
                            // 2. 分类中等卡片
                            ListItem.pop();
                        };
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        // 2. 分类中等卡片
                        ListItem.pop();
                    }
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        // 3. 其余名次：左封面 + 右信息
                        if (this.rankedCards().length > 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                {
                                    const itemCreation = (elmtId, isInitialRender) => {
                                        ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                        ListItem.create(deepRenderFunction, true);
                                        if (!isInitialRender) {
                                            ListItem.pop();
                                        }
                                        ViewStackProcessor.StopGetAccessRecording();
                                    };
                                    const itemCreation2 = (elmtId, isInitialRender) => {
                                        ListItem.create(deepRenderFunction, true);
                                    };
                                    const deepRenderFunction = (elmtId, isInitialRender) => {
                                        itemCreation(elmtId, isInitialRender);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Row.create();
                                            Row.width('100%');
                                            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING, top: 14, bottom: 4 });
                                        }, Row);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create('热榜');
                                            Text.fontSize(15);
                                            Text.fontWeight(FontWeight.Medium);
                                            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                        }, Text);
                                        Text.pop();
                                        Row.pop();
                                        ListItem.pop();
                                    };
                                    this.observeComponentCreation2(itemCreation2, ListItem);
                                    ListItem.pop();
                                }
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
                            const card = _item;
                            {
                                const itemCreation = (elmtId, isInitialRender) => {
                                    ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                    ListItem.create(deepRenderFunction, true);
                                    if (!isInitialRender) {
                                        ListItem.pop();
                                    }
                                    ViewStackProcessor.StopGetAccessRecording();
                                };
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    ListItem.create(deepRenderFunction, true);
                                };
                                const deepRenderFunction = (elmtId, isInitialRender) => {
                                    itemCreation(elmtId, isInitialRender);
                                    this.listCard.bind(this)(card);
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.rankedCards().slice(0, this.visibleCount), forEachItemGenFunction, (card: VideoCard, index: number) => `r-${index}-${card.bvid}-${card.aid}`, false, true);
                    }, ForEach);
                    ForEach.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.visibleCount < this.rankedCards().length) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                {
                                    const itemCreation = (elmtId, isInitialRender) => {
                                        ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                                        ListItem.create(deepRenderFunction, true);
                                        if (!isInitialRender) {
                                            ListItem.pop();
                                        }
                                        ViewStackProcessor.StopGetAccessRecording();
                                    };
                                    const itemCreation2 = (elmtId, isInitialRender) => {
                                        ListItem.create(deepRenderFunction, true);
                                    };
                                    const deepRenderFunction = (elmtId, isInitialRender) => {
                                        itemCreation(elmtId, isInitialRender);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Row.create();
                                            Row.width('100%');
                                            Row.height(52);
                                            Row.justifyContent(FlexAlign.Center);
                                            Row.onClick(() => {
                                                this.visibleCount = this.rankedCards().length;
                                            });
                                        }, Row);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create(`展开全部 ${this.rankedCards().length} 条`);
                                            Text.fontSize(13);
                                            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                        }, Text);
                                        Text.pop();
                                        Row.pop();
                                        ListItem.pop();
                                    };
                                    this.observeComponentCreation2(itemCreation2, ListItem);
                                    ListItem.pop();
                                }
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                });
            }
        }, If);
        If.pop();
        {
            const itemCreation = (elmtId, isInitialRender) => {
                ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                ListItem.create(deepRenderFunction, true);
                if (!isInitialRender) {
                    ListItem.pop();
                }
                ViewStackProcessor.StopGetAccessRecording();
            };
            const itemCreation2 = (elmtId, isInitialRender) => {
                ListItem.create(deepRenderFunction, true);
            };
            const deepRenderFunction = (elmtId, isInitialRender) => {
                itemCreation(elmtId, isInitialRender);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(this.breakpoint === 'lg' ? BOTTOM_PAD_LG : BOTTOM_PAD_PHONE);
                }, Row);
                Row.pop();
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            ListItem.pop();
        }
        List.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Refresh.create({ refreshing: { value: this.refreshing, changeEvent: newValue => { this.refreshing = newValue; } } });
            Refresh.width('100%');
            Refresh.height('100%');
            Refresh.onRefreshing(() => {
                this.refreshing = true;
                this.loadData();
            });
        }, Refresh);
        this.hotList.bind(this)();
        Refresh.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
