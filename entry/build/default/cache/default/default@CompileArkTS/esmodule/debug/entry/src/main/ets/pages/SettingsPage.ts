if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SettingsPage_Params {
    pathStack?: NavPathStack | undefined;
    pageSize?: number;
    signature?: string;
    materialLevel?: hdsMaterial.MaterialLevel;
    scroller?: Scroller;
}
import { LengthMetrics } from "@ohos:arkui.node";
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { CARD_RADIUS, PAGE_PADDING, SUBPAGE_TOP_SPACE } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { AccountEditParam } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { MailSettings } from "@normalized:N&&&entry/src/main/ets/services/MailSettings&";
import { MailCacheStore } from "@normalized:N&&&entry/src/main/ets/services/MailCacheStore&";
import { MailService } from "@normalized:N&&&entry/src/main/ets/services/MailService&";
const SIZE_OPTIONS: Array<number> = [10, 20, 30, 50];
export class SettingsPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__pageSize = new ObservedPropertySimplePU(20, this, "pageSize");
        this.__signature = new ObservedPropertySimplePU('', this, "signature");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SettingsPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.pageSize !== undefined) {
            this.pageSize = params.pageSize;
        }
        if (params.signature !== undefined) {
            this.signature = params.signature;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: SettingsPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__pageSize.purgeDependencyOnElmtId(rmElmtId);
        this.__signature.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__pageSize.aboutToBeDeleted();
        this.__signature.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private __pageSize: ObservedPropertySimplePU<number>;
    get pageSize() {
        return this.__pageSize.get();
    }
    set pageSize(newValue: number) {
        this.__pageSize.set(newValue);
    }
    private __signature: ObservedPropertySimplePU<string>;
    get signature() {
        return this.__signature.get();
    }
    set signature(newValue: string) {
        this.__signature.set(newValue);
    }
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private scroller: Scroller;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        this.pageSize = MailSettings.pageSize();
        this.signature = MailSettings.signature();
    }
    private toast(message: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: message, duration: 1600 });
        }
        catch (err) {
            // 忽略提示失败
        }
    }
    private selectSize(size: number): void {
        this.pageSize = size;
        MailSettings.setPageSize(size);
        this.toast('每次同步 ' + size + ' 封邮件');
    }
    private saveSignature(): void {
        MailSettings.setSignature(this.signature);
        this.toast('邮件签名已保存');
    }
    private confirmClearCache(): void {
        this.getUIContext().showAlertDialog({
            title: '清除邮件缓存',
            message: '将删除本机缓存的邮件列表与正文，下次同步会重新从邮箱服务器拉取。账号与授权码不受影响。',
            autoCancel: true,
            primaryButton: {
                value: '取消',
                action: () => {
                }
            },
            secondaryButton: {
                value: '清除',
                fontColor: { "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" },
                action: () => {
                    MailCacheStore.clearAll();
                    MailService.notifyChange();
                    AppStorage.setOrCreate('muyu_refreshTick', Date.now());
                    this.toast('邮件缓存已清除');
                }
            }
        });
    }
    sectionTitle(text: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(text);
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.width('100%');
            Text.padding({ left: 6, top: 4 });
        }, Text);
        Text.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Scroll.create(this.scroller);
                    Scroll.width('100%');
                    Scroll.height('100%');
                    Scroll.align(Alignment.Top);
                    Scroll.scrollBar(BarState.Off);
                    Scroll.edgeEffect(EdgeEffect.Spring, { alwaysEnabled: true });
                    Scroll.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Scroll);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 8 });
                    Column.width('100%');
                    Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING, bottom: 40 });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(SUBPAGE_TOP_SPACE);
                }, Row);
                Row.pop();
                this.sectionTitle.bind(this)('账号');
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create({ space: 10 });
                    Row.width('100%');
                    Row.padding(14);
                    Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Row.borderRadius(CARD_RADIUS);
                    Row.alignItems(VerticalAlign.Center);
                    Row.onClick(() => {
                        pushParamPage(this.pathStack, 'accounts', new AccountEditParam(''));
                    });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width(36);
                    Row.height(36);
                    Row.justifyContent(FlexAlign.Center);
                    Row.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Row.borderRadius(11);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    SymbolGlyph.create({ "id": 125832139, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    SymbolGlyph.fontSize(19);
                    SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                }, SymbolGlyph);
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 2 });
                    Column.layoutWeight(1);
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('账号管理');
                    Text.fontSize(15);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('添加、编辑、切换或删除邮箱账号');
                    Text.fontSize(11);
                    Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    SymbolGlyph.create({ "id": 125832664, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    SymbolGlyph.fontSize(16);
                    SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                }, SymbolGlyph);
                Row.pop();
                this.sectionTitle.bind(this)('同步');
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 10 });
                    Column.width('100%');
                    Column.padding(14);
                    Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Column.borderRadius(CARD_RADIUS);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 2 });
                    Column.layoutWeight(1);
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('每次同步的邮件数量');
                    Text.fontSize(15);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('仅首次或增量同步时拉取最近 N 封');
                    Text.fontSize(11);
                    Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Column.pop();
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create({ space: 8 });
                    Row.width('100%');
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    ForEach.create();
                    const forEachItemGenFunction = _item => {
                        const size = _item;
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create('' + size);
                            Text.fontSize(13);
                            Text.fontWeight(this.pageSize === size ? FontWeight.Medium : FontWeight.Normal);
                            Text.fontColor(this.pageSize === size ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            Text.layoutWeight(1);
                            Text.height(34);
                            Text.textAlign(TextAlign.Center);
                            Text.backgroundColor(this.pageSize === size ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            Text.borderRadius(17);
                            Text.onClick(() => {
                                this.selectSize(size);
                            });
                        }, Text);
                        Text.pop();
                    };
                    this.forEachUpdateFunction(elmtId, SIZE_OPTIONS, forEachItemGenFunction, (size: number) => '' + size, false, false);
                }, ForEach);
                ForEach.pop();
                Row.pop();
                Column.pop();
                this.sectionTitle.bind(this)('邮件签名');
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 10 });
                    Column.width('100%');
                    Column.padding(14);
                    Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Column.borderRadius(CARD_RADIUS);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    TextArea.create({ placeholder: '发信时自动附加在正文末尾（可留空）', text: this.signature });
                    TextArea.fontSize(14);
                    TextArea.lineHeight(22);
                    TextArea.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    TextArea.placeholderColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    TextArea.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    TextArea.borderRadius(12);
                    TextArea.padding(12);
                    TextArea.height(110);
                    TextArea.width('100%');
                    TextArea.onChange((value: string) => {
                        this.signature = value;
                    });
                }, TextArea);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.justifyContent(FlexAlign.End);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('保存签名');
                    Text.fontSize(14);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Text.padding({ left: 20, right: 20, top: 8, bottom: 8 });
                    Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Text.borderRadius(18);
                    Text.onClick(() => {
                        this.saveSignature();
                    });
                }, Text);
                Text.pop();
                Row.pop();
                Column.pop();
                this.sectionTitle.bind(this)('存储');
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create({ space: 10 });
                    Row.width('100%');
                    Row.padding(14);
                    Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Row.borderRadius(CARD_RADIUS);
                    Row.alignItems(VerticalAlign.Center);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 2 });
                    Column.layoutWeight(1);
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('清除邮件缓存');
                    Text.fontSize(15);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('保留账号，只删除已下载到本机的邮件');
                    Text.fontSize(11);
                    Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('清除');
                    Text.fontSize(13);
                    Text.fontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Text.padding({ left: 14, right: 14, top: 7, bottom: 7 });
                    Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Text.borderRadius(16);
                    Text.onClick(() => {
                        this.confirmClearCache();
                    });
                }, Text);
                Text.pop();
                Row.pop();
                Column.pop();
                Scroll.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/SettingsPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: '邮箱设置' }
                },
                style: {
                    originalStyle: {
                        contentStyle: {
                            titleStyle: { mainTitleColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            menuStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            backIconStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } }
                        }
                    },
                    scrollEffectStyle: {
                        contentStyle: {
                            titleStyle: { mainTitleColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            menuStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            backIconStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } }
                        }
                    },
                    scrollEffectOpts: {
                        enableScrollEffect: true,
                        scrollEffectType: ScrollEffectType.GRADIENT_BLUR,
                        blurEffectiveStartOffset: LengthMetrics.vp(0),
                        blurEffectiveEndOffset: LengthMetrics.vp(64)
                    },
                    systemMaterialEffect: {
                        materialType: hdsMaterial.MaterialType.ADAPTIVE,
                        materialLevel: this.materialLevel
                    }
                }
            });
            HdsNavDestination.hideBackButton(false);
            HdsNavDestination.bindToScrollable([this.scroller]);
            HdsNavDestination.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, HdsNavDestination);
        HdsNavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
