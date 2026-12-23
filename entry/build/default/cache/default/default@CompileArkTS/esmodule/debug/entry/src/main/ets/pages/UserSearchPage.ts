if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface UserSearchPage_Params {
    pathStack?: NavPathStack | undefined;
    mid?: number;
    userName?: string;
    statusBarH?: number;
    keyword?: string;
    cards?: Array<VideoCard>;
    loading?: boolean;
    error?: string;
    searched?: boolean;
    hasMore?: boolean;
    total?: number;
    page?: number;
    scroller?: Scroller;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { PAGE_PADDING, TITLE_BAR_HEIGHT, TITLE_ICON_HIT } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { ListFooter, StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { VideoStats } from "@normalized:N&&&entry/src/main/ets/components/VideoStats&";
import { VideoOpenParam } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { VideoCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { SpaceService } from "@normalized:N&&&entry/src/main/ets/services/SpaceService&";
/** 二级搜索每页条数 */
const SEARCH_PAGE_SIZE: number = 20;
export class UserSearchPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__mid = new SynchedPropertySimpleOneWayPU(params.mid, this, "mid");
        this.__userName = new SynchedPropertySimpleOneWayPU(params.userName, this, "userName");
        this.__statusBarH = new SynchedPropertySimpleOneWayPU(params.statusBarH, this, "statusBarH");
        this.__keyword = new ObservedPropertySimplePU('', this, "keyword");
        this.__cards = new ObservedPropertyObjectPU([], this, "cards");
        this.__loading = new ObservedPropertySimplePU(false, this, "loading");
        this.__error = new ObservedPropertySimplePU('', this, "error");
        this.__searched = new ObservedPropertySimplePU(false, this, "searched");
        this.__hasMore = new ObservedPropertySimplePU(false, this, "hasMore");
        this.__total = new ObservedPropertySimplePU(0, this, "total");
        this.page = 0;
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: UserSearchPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.mid === undefined) {
            this.__mid.set(0);
        }
        if (params.userName === undefined) {
            this.__userName.set('');
        }
        if (params.statusBarH === undefined) {
            this.__statusBarH.set(32);
        }
        if (params.keyword !== undefined) {
            this.keyword = params.keyword;
        }
        if (params.cards !== undefined) {
            this.cards = params.cards;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.error !== undefined) {
            this.error = params.error;
        }
        if (params.searched !== undefined) {
            this.searched = params.searched;
        }
        if (params.hasMore !== undefined) {
            this.hasMore = params.hasMore;
        }
        if (params.total !== undefined) {
            this.total = params.total;
        }
        if (params.page !== undefined) {
            this.page = params.page;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: UserSearchPage_Params) {
        this.__mid.reset(params.mid);
        this.__userName.reset(params.userName);
        this.__statusBarH.reset(params.statusBarH);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__mid.purgeDependencyOnElmtId(rmElmtId);
        this.__userName.purgeDependencyOnElmtId(rmElmtId);
        this.__statusBarH.purgeDependencyOnElmtId(rmElmtId);
        this.__keyword.purgeDependencyOnElmtId(rmElmtId);
        this.__cards.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__error.purgeDependencyOnElmtId(rmElmtId);
        this.__searched.purgeDependencyOnElmtId(rmElmtId);
        this.__hasMore.purgeDependencyOnElmtId(rmElmtId);
        this.__total.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__mid.aboutToBeDeleted();
        this.__userName.aboutToBeDeleted();
        this.__statusBarH.aboutToBeDeleted();
        this.__keyword.aboutToBeDeleted();
        this.__cards.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__error.aboutToBeDeleted();
        this.__searched.aboutToBeDeleted();
        this.__hasMore.aboutToBeDeleted();
        this.__total.aboutToBeDeleted();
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
    private __userName: SynchedPropertySimpleOneWayPU<string>;
    get userName() {
        return this.__userName.get();
    }
    set userName(newValue: string) {
        this.__userName.set(newValue);
    }
    /** 状态栏高度（vp） */
    private __statusBarH: SynchedPropertySimpleOneWayPU<number>;
    get statusBarH() {
        return this.__statusBarH.get();
    }
    set statusBarH(newValue: number) {
        this.__statusBarH.set(newValue);
    }
    private __keyword: ObservedPropertySimplePU<string>;
    get keyword() {
        return this.__keyword.get();
    }
    set keyword(newValue: string) {
        this.__keyword.set(newValue);
    }
    private __cards: ObservedPropertyObjectPU<Array<VideoCard>>;
    get cards() {
        return this.__cards.get();
    }
    set cards(newValue: Array<VideoCard>) {
        this.__cards.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __error: ObservedPropertySimplePU<string>;
    get error() {
        return this.__error.get();
    }
    set error(newValue: string) {
        this.__error.set(newValue);
    }
    private __searched: ObservedPropertySimplePU<boolean>;
    get searched() {
        return this.__searched.get();
    }
    set searched(newValue: boolean) {
        this.__searched.set(newValue);
    }
    private __hasMore: ObservedPropertySimplePU<boolean>;
    get hasMore() {
        return this.__hasMore.get();
    }
    set hasMore(newValue: boolean) {
        this.__hasMore.set(newValue);
    }
    private __total: ObservedPropertySimplePU<number>;
    get total() {
        return this.__total.get();
    }
    set total(newValue: number) {
        this.__total.set(newValue);
    }
    private page: number;
    private scroller: Scroller;
    private goBack(): void {
        if (this.pathStack !== undefined) {
            this.pathStack.pop();
        }
    }
    private openVideo(card: VideoCard): void {
        pushParamPage(this.pathStack, 'video', new VideoOpenParam(card.bvid, card.aid, 0));
    }
    private submit(): void {
        const kw: string = this.keyword.trim();
        if (kw.length === 0) {
            return;
        }
        this.page = 0;
        this.cards = [];
        this.total = 0;
        this.hasMore = false;
        this.error = '';
        this.searched = true;
        this.load(true);
    }
    private async load(reset: boolean): Promise<void> {
        if (this.loading) {
            return;
        }
        if (!reset && !this.hasMore) {
            return;
        }
        const kw: string = this.keyword.trim();
        if (kw.length === 0) {
            return;
        }
        this.loading = true;
        this.error = '';
        const nextPage: number = reset ? 1 : this.page + 1;
        try {
            const result = await SpaceService.searchArchives(this.mid, kw, nextPage, SEARCH_PAGE_SIZE);
            this.page = nextPage;
            this.total = result.total;
            this.hasMore = result.hasMore;
            this.cards = reset ? result.cards : this.cards.concat(result.cards);
        }
        catch (err) {
            this.error = err instanceof Error ? err.message : '搜索失败';
        }
        finally {
            this.loading = false;
        }
    }
    /** 搜索栏：返回 + 全宽输入框（内嵌清空）+ 搜索按钮，和全局搜索页同一套规格 */
    searchBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.height(TITLE_BAR_HEIGHT);
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(TITLE_ICON_HIT);
            Row.height(TITLE_ICON_HIT);
            Row.justifyContent(FlexAlign.Center);
            Row.borderRadius(TITLE_ICON_HIT / 2);
            Row.onClick(() => {
                this.goBack();
            });
            Row.accessibilityText('返回');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125833534, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(21);
            SymbolGlyph.fontColor([{ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Start });
            Stack.layoutWeight(1);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.height(36);
            Row.padding({ left: 12, right: 12 });
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(18);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831500, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ text: this.keyword, placeholder: `搜索「${this.userName}」的视频` });
            TextInput.layoutWeight(1);
            TextInput.height(36);
            TextInput.padding(0);
            TextInput.backgroundColor(Color.Transparent);
            TextInput.fontSize(14);
            TextInput.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            TextInput.placeholderColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            TextInput.enterKeyType(EnterKeyType.Search);
            TextInput.defaultFocus(true);
            TextInput.onChange((value: string) => {
                this.keyword = value;
            });
            TextInput.onSubmit(() => {
                this.submit();
            });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.keyword.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831489, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(16);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                        SymbolGlyph.onClick(() => {
                            this.keyword = '';
                        });
                        SymbolGlyph.accessibilityText('清空');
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
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('搜索');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ left: 6, right: 2, top: 8, bottom: 8 });
            Text.onClick(() => {
                this.submit();
            });
        }, Text);
        Text.pop();
        Row.pop();
    }
    /** 结果行：16:9 封面 + 两行标题 + 播放/弹幕，点进播放页 */
    videoRow(card: VideoCard, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.padding({ top: 8, bottom: 8 });
            Row.alignItems(VerticalAlign.Top);
            Row.onClick(() => {
                this.openVideo(card);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.BottomEnd });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(card.cover);
            Image.width(148);
            Image.height(83);
            Image.objectFit(ImageFit.Cover);
            Image.borderRadius(8);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (card.duration > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.durationText(card.duration));
                        Text.fontSize(10);
                        Text.fontColor(Color.White);
                        Text.padding({ left: 4, right: 4, top: 1, bottom: 1 });
                        Text.backgroundColor('#99000000');
                        Text.borderRadius(3);
                        Text.margin({ right: 4, bottom: 4 });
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
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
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
            Text.create(card.author.length > 0 ? card.author : this.userName);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
        }, Text);
        Text.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new VideoStats(this, {
                        play: card.viewText,
                        danmu: card.danmuText,
                        coin: card.coinText ?? '',
                        iconSize: 10,
                        textSize: 11,
                        tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                        gap: 6
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/UserSearchPage.ets", line: 192, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            play: card.viewText,
                            danmu: card.danmuText,
                            coin: card.coinText ?? '',
                            iconSize: 10,
                            textSize: 11,
                            tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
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
                        iconSize: 10,
                        textSize: 11,
                        tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                        gap: 6
                    });
                }
            }, { name: "VideoStats" });
        }
        Column.pop();
        Row.pop();
    }
    private durationText(seconds: number): string {
        const total: number = Math.floor(seconds);
        const m: number = Math.floor(total / 60);
        const s: number = total % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.width('100%');
                    Column.height('100%');
                    Column.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(this.statusBarH);
                }, Row);
                Row.pop();
                this.searchBar.bind(this)();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (!this.searched) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create({ space: 8 });
                                Column.width('100%');
                                Column.layoutWeight(1);
                                Column.justifyContent(FlexAlign.Center);
                                Column.padding({ bottom: 80 });
                            }, Column);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                SymbolGlyph.create({ "id": 125831500, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                SymbolGlyph.fontSize(34);
                                SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                            }, SymbolGlyph);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(`搜索「${this.userName}」的视频`);
                                Text.fontSize(14);
                                Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                Text.textAlign(TextAlign.Center);
                            }, Text);
                            Text.pop();
                            Column.pop();
                        });
                    }
                    else if (this.loading && this.cards.length === 0) {
                        this.ifElseBranchUpdateFunction(1, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                __Common__.create();
                                __Common__.layoutWeight(1);
                            }, __Common__);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, { kind: 'loading', message: '搜索中' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/UserSearchPage.ets", line: 243, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'loading',
                                                message: '搜索中'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'loading', message: '搜索中'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                            __Common__.pop();
                        });
                    }
                    else if (this.error.length > 0 && this.cards.length === 0) {
                        this.ifElseBranchUpdateFunction(2, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                __Common__.create();
                                __Common__.layoutWeight(1);
                            }, __Common__);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, {
                                            kind: 'error',
                                            message: this.error,
                                            hint: '检查网络后重试',
                                            onRetry: () => {
                                                this.load(true);
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/UserSearchPage.ets", line: 246, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'error',
                                                message: this.error,
                                                hint: '检查网络后重试',
                                                onRetry: () => {
                                                    this.load(true);
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'error',
                                            message: this.error,
                                            hint: '检查网络后重试'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                            __Common__.pop();
                        });
                    }
                    else if (this.cards.length === 0) {
                        this.ifElseBranchUpdateFunction(3, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                __Common__.create();
                                __Common__.layoutWeight(1);
                            }, __Common__);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, { kind: 'empty', message: '没有搜到相关视频', hint: '换个关键词试试' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/UserSearchPage.ets", line: 256, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'empty',
                                                message: '没有搜到相关视频',
                                                hint: '换个关键词试试'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'empty', message: '没有搜到相关视频', hint: '换个关键词试试'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                            __Common__.pop();
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(4, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                List.create({ scroller: this.scroller });
                                List.width('100%');
                                List.layoutWeight(1);
                                List.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
                                List.scrollBar(BarState.Off);
                                List.edgeEffect(EdgeEffect.Spring);
                                List.onReachEnd(() => {
                                    this.load(false);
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
                                        Row.padding({ top: 6, bottom: 2 });
                                    }, Row);
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Text.create(`共 ${this.total} 个视频`);
                                        Text.fontSize(12);
                                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    }, Text);
                                    Text.pop();
                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                        Blank.create();
                                    }, Blank);
                                    Blank.pop();
                                    Row.pop();
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                ForEach.create();
                                const forEachItemGenFunction = (_item, index: number) => {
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
                                            this.videoRow.bind(this)(card);
                                            ListItem.pop();
                                        };
                                        this.observeComponentCreation2(itemCreation2, ListItem);
                                        ListItem.pop();
                                    }
                                };
                                this.forEachUpdateFunction(elmtId, this.cards, forEachItemGenFunction, (card: VideoCard, index: number) => `us_${card.bvid}_${index}`, true, true);
                            }, ForEach);
                            ForEach.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                If.create();
                                if (this.hasMore) {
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
                                                ListItem.onAppear(() => {
                                                    this.load(false);
                                                });
                                            };
                                            const deepRenderFunction = (elmtId, isInitialRender) => {
                                                itemCreation(elmtId, isInitialRender);
                                                {
                                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                        if (isInitialRender) {
                                                            let componentCall = new ListFooter(this, { text: this.loading ? '加载中' : '上拉加载更多' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/UserSearchPage.ets", line: 279, col: 17 });
                                                            ViewPU.create(componentCall);
                                                            let paramsLambda = () => {
                                                                return {
                                                                    text: this.loading ? '加载中' : '上拉加载更多'
                                                                };
                                                            };
                                                            componentCall.paramsGenerator_ = paramsLambda;
                                                        }
                                                        else {
                                                            this.updateStateVarsOfChildByElmtId(elmtId, {
                                                                text: this.loading ? '加载中' : '上拉加载更多'
                                                            });
                                                        }
                                                    }, { name: "ListFooter" });
                                                }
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
                            List.pop();
                        });
                    }
                }, If);
                If.pop();
                Column.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/UserSearchPage" });
            HdsNavDestination.hideTitleBar(true);
            HdsNavDestination.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP]);
            HdsNavDestination.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, HdsNavDestination);
        HdsNavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
