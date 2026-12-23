if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface FavSearchPage_Params {
    pathStack?: NavPathStack | undefined;
    folderId?: number;
    folderTitle?: string;
    folderCount?: number;
    statusBarH?: number;
    keyword?: string;
    items?: Array<LibraryItem>;
    loading?: boolean;
    refreshing?: boolean;
    errorText?: string;
    searched?: boolean;
    scroller?: Scroller;
    searchTimer?: number;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { PAGE_PADDING, TITLE_BAR_HEIGHT, TITLE_ICON_HIT } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { VideoOpenParam } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { LibraryItem } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { LibraryService } from "@normalized:N&&&entry/src/main/ets/services/LibraryService&";
import { durationText, pubDateText } from "@normalized:N&&&entry/src/main/ets/common/Format&";
/** 列表行封面尺寸（16:9），与收藏夹列表保持一致 */
const ROW_COVER_W: number = 132;
const ROW_COVER_H: number = 74;
const ROW_HEIGHT: number = 94;
/** 输入自动搜索防抖毫秒数 */
const SEARCH_DEBOUNCE_MS: number = 350;
export class FavSearchPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__folderId = new SynchedPropertySimpleOneWayPU(params.folderId, this, "folderId");
        this.__folderTitle = new SynchedPropertySimpleOneWayPU(params.folderTitle, this, "folderTitle");
        this.__folderCount = new SynchedPropertySimpleOneWayPU(params.folderCount, this, "folderCount");
        this.__statusBarH = new SynchedPropertySimpleOneWayPU(params.statusBarH, this, "statusBarH");
        this.__keyword = new ObservedPropertySimplePU('', this, "keyword");
        this.__items = new ObservedPropertyObjectPU([], this, "items");
        this.__loading = new ObservedPropertySimplePU(false, this, "loading");
        this.__refreshing = new ObservedPropertySimplePU(false, this, "refreshing");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__searched = new ObservedPropertySimplePU(false, this, "searched");
        this.scroller = new Scroller();
        this.searchTimer = -1;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: FavSearchPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.folderId === undefined) {
            this.__folderId.set(0);
        }
        if (params.folderTitle === undefined) {
            this.__folderTitle.set('');
        }
        if (params.folderCount === undefined) {
            this.__folderCount.set(0);
        }
        if (params.statusBarH === undefined) {
            this.__statusBarH.set(32);
        }
        if (params.keyword !== undefined) {
            this.keyword = params.keyword;
        }
        if (params.items !== undefined) {
            this.items = params.items;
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
        if (params.searched !== undefined) {
            this.searched = params.searched;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
        if (params.searchTimer !== undefined) {
            this.searchTimer = params.searchTimer;
        }
    }
    updateStateVars(params: FavSearchPage_Params) {
        this.__folderId.reset(params.folderId);
        this.__folderTitle.reset(params.folderTitle);
        this.__folderCount.reset(params.folderCount);
        this.__statusBarH.reset(params.statusBarH);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__folderId.purgeDependencyOnElmtId(rmElmtId);
        this.__folderTitle.purgeDependencyOnElmtId(rmElmtId);
        this.__folderCount.purgeDependencyOnElmtId(rmElmtId);
        this.__statusBarH.purgeDependencyOnElmtId(rmElmtId);
        this.__keyword.purgeDependencyOnElmtId(rmElmtId);
        this.__items.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__searched.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__folderId.aboutToBeDeleted();
        this.__folderTitle.aboutToBeDeleted();
        this.__folderCount.aboutToBeDeleted();
        this.__statusBarH.aboutToBeDeleted();
        this.__keyword.aboutToBeDeleted();
        this.__items.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__refreshing.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__searched.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private __folderId: SynchedPropertySimpleOneWayPU<number>;
    get folderId() {
        return this.__folderId.get();
    }
    set folderId(newValue: number) {
        this.__folderId.set(newValue);
    }
    private __folderTitle: SynchedPropertySimpleOneWayPU<string>;
    get folderTitle() {
        return this.__folderTitle.get();
    }
    set folderTitle(newValue: string) {
        this.__folderTitle.set(newValue);
    }
    private __folderCount: SynchedPropertySimpleOneWayPU<number>;
    get folderCount() {
        return this.__folderCount.get();
    }
    set folderCount(newValue: number) {
        this.__folderCount.set(newValue);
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
    private __items: ObservedPropertyObjectPU<Array<LibraryItem>>;
    get items() {
        return this.__items.get();
    }
    set items(newValue: Array<LibraryItem>) {
        this.__items.set(newValue);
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
    /** 是否已触发过搜索：false 显示引导空态，true 才显示结果/无结果 */
    private __searched: ObservedPropertySimplePU<boolean>;
    get searched() {
        return this.__searched.get();
    }
    set searched(newValue: boolean) {
        this.__searched.set(newValue);
    }
    private scroller: Scroller;
    private searchTimer: number;
    private goBack(): void {
        if (this.pathStack !== undefined) {
            this.pathStack.pop();
        }
    }
    private openVideo(item: LibraryItem): void {
        if (this.pathStack === undefined) {
            return;
        }
        pushParamPage(this.pathStack, 'video', new VideoOpenParam(item.card.bvid, item.card.aid, item.card.cid));
    }
    private onKeywordChanged(value: string): void {
        this.keyword = value;
        if (this.searchTimer >= 0) {
            clearTimeout(this.searchTimer);
        }
        const word: string = value.trim();
        if (word.length === 0) {
            this.items = [];
            this.searched = false;
            this.errorText = '';
            return;
        }
        this.searchTimer = setTimeout(() => {
            this.runSearch();
        }, SEARCH_DEBOUNCE_MS);
    }
    private async runSearch(): Promise<void> {
        const word: string = this.keyword.trim();
        if (word.length === 0) {
            this.items = [];
            this.searched = false;
            return;
        }
        if (this.loading) {
            return;
        }
        this.loading = true;
        this.errorText = '';
        this.searched = true;
        try {
            const page = await LibraryService.favMedias(this.folderId, 1, word, 'mtime');
            this.items = page.items;
            this.scroller.scrollEdge(Edge.Top);
        }
        catch (err) {
            this.items = [];
            this.errorText = err instanceof Error ? err.message : '搜索失败';
        }
        finally {
            this.loading = false;
            this.refreshing = false;
        }
    }
    private metaLine(item: LibraryItem): string {
        const author: string = item.card.author.length > 0 ? item.card.author : '未知 UP';
        const when: string = pubDateText(item.timeTs);
        return when.length > 0 ? `${author} · 收藏于 ${when}` : author;
    }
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
            TextInput.create({ text: this.keyword, placeholder: `搜索「${this.folderTitle}」里的视频` });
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
                this.onKeywordChanged(value);
            });
            TextInput.onSubmit(() => {
                if (this.searchTimer >= 0) {
                    clearTimeout(this.searchTimer);
                }
                this.runSearch();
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
                            this.onKeywordChanged('');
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
        Row.pop();
    }
    itemRow(item: LibraryItem, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.height(ROW_HEIGHT);
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.openVideo(item);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Bottom });
            Stack.width(ROW_COVER_W);
            Stack.height(ROW_COVER_H);
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(item.card.cover);
            Image.width(ROW_COVER_W);
            Image.height(ROW_COVER_H);
            Image.objectFit(ImageFit.Cover);
            Image.borderRadius(7);
            Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.card.duration > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.padding({ right: 4, bottom: 4 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(durationText(item.card.duration));
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 4, right: 4, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(3);
                    }, Text);
                    Text.pop();
                    Row.pop();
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
            Column.create({ space: 4 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.card.title.length > 0 ? item.card.title : '已失效的视频');
            Text.width('100%');
            Text.fontSize(14);
            Text.lineHeight(19);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.card.vertical) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('竖屏');
                        Text.fontSize(9);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 4, right: 4, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(3);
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
            Text.create(this.metaLine(item));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
        Row.pop();
    }
    resultList(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create({ scroller: this.scroller });
            List.width('100%');
            List.height('100%');
            List.scrollBar(BarState.Off);
            List.edgeEffect(EdgeEffect.Spring);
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
                    Row.padding({ top: 6, bottom: 2, left: PAGE_PADDING, right: PAGE_PADDING });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.searched && !this.loading
                        ? `找到 ${this.items.length} 条`
                        : ' ');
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
                const item = _item;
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
                        this.itemRow.bind(this)(item);
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(itemCreation2, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(elmtId, this.items, forEachItemGenFunction, (item: LibraryItem, index: number) => `fs_${index}_${item.card.bvid}_${item.card.aid}`, true, true);
        }, ForEach);
        ForEach.pop();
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
                    Row.height(48);
                }, Row);
                Row.pop();
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            ListItem.pop();
        }
        List.pop();
    }
    body(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (!this.searched && !this.loading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 8 });
                        Column.width('100%');
                        Column.height('100%');
                        Column.justifyContent(FlexAlign.Center);
                        Column.padding({ bottom: 80 });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831500, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(34);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`在「${this.folderTitle}」里搜索`);
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.textAlign(TextAlign.Center);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('键入关键词自动搜索，下拉刷新结果');
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.textAlign(TextAlign.Center);
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else if (this.loading && this.items.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        __Common__.create();
                        __Common__.height('100%');
                    }, __Common__);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { kind: 'loading', message: '搜索中' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FavSearchPage.ets", line: 298, col: 7 });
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
            else if (this.errorText.length > 0 && this.items.length === 0) {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        __Common__.create();
                        __Common__.height('100%');
                    }, __Common__);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, {
                                    kind: 'error',
                                    message: this.errorText,
                                    hint: '检查网络后重试',
                                    onRetry: () => {
                                        this.runSearch();
                                    }
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FavSearchPage.ets", line: 301, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        kind: 'error',
                                        message: this.errorText,
                                        hint: '检查网络后重试',
                                        onRetry: () => {
                                            this.runSearch();
                                        }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    kind: 'error',
                                    message: this.errorText,
                                    hint: '检查网络后重试'
                                });
                            }
                        }, { name: "StateView" });
                    }
                    __Common__.pop();
                });
            }
            else if (this.items.length === 0) {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        __Common__.create();
                        __Common__.height('100%');
                    }, __Common__);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { kind: 'empty', message: '没有匹配的视频', hint: '换个关键词试试' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FavSearchPage.ets", line: 311, col: 7 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        kind: 'empty',
                                        message: '没有匹配的视频',
                                        hint: '换个关键词试试'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    kind: 'empty', message: '没有匹配的视频', hint: '换个关键词试试'
                                });
                            }
                        }, { name: "StateView" });
                    }
                    __Common__.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(4, () => {
                    this.resultList.bind(this)();
                });
            }
        }, If);
        If.pop();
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
                    Refresh.create({ refreshing: { value: this.refreshing, changeEvent: newValue => { this.refreshing = newValue; } } });
                    Refresh.width('100%');
                    Refresh.layoutWeight(1);
                    Refresh.onRefreshing(() => {
                        if (this.keyword.trim().length === 0) {
                            this.refreshing = false;
                            return;
                        }
                        this.refreshing = true;
                        this.runSearch();
                    });
                }, Refresh);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create();
                    Stack.width('100%');
                    Stack.height('100%');
                }, Stack);
                this.body.bind(this)();
                Stack.pop();
                Refresh.pop();
                Column.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/FavSearchPage" });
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
