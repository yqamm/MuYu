if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface AboutPage_Params {
    pathStack?: NavPathStack | undefined;
    materialLevel?: hdsMaterial.MaterialLevel;
    scroller?: Scroller;
}
import { LengthMetrics } from "@ohos:arkui.node";
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { CARD_RADIUS, PAGE_PADDING, SUBPAGE_TOP_SPACE } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { AppVersion } from "@normalized:N&&&entry/src/main/ets/common/AppVersion&";
const FEATURES: Array<string> = [
    '支持添加多个邮箱账号，按域名自动匹配 QQ 邮箱、网易 163 / 126、Gmail 等常用配置',
    '基于 IMAP over TLS 收取邮件，增量同步新邮件并刷新已读、星标状态',
    '基于 SMTP over TLS 发送纯文本邮件，支持回复与抄送',
    '账号密码 / 授权码保存在系统 Asset 安全存储中，本地邮件缓存放在应用沙箱',
    '紧凑列表、文件夹未读数、附件信息展示与下拉刷新'
];
const QQ_STEPS: Array<string> = [
    '1. 在电脑浏览器登录 QQ 邮箱网页版，进入「设置 → 账号」',
    '2. 找到「POP3/IMAP/SMTP/Exchange/CardDAV/CalDAV 服务」，开启 IMAP/SMTP 服务',
    '3. 按提示验证后生成「授权码」，把它当作密码填入沐语的「授权码」输入框',
    '4. 保存后返回收件箱下拉刷新即可收信'
];
export class AboutPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: AboutPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: AboutPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__materialLevel.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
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
                    Column.create({ space: 10 });
                    Column.width('100%');
                    Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(SUBPAGE_TOP_SPACE);
                }, Row);
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 8 });
                    Column.width('100%');
                    Column.padding({ top: 22, bottom: 22, left: 14, right: 14 });
                    Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Column.borderRadius(CARD_RADIUS);
                    Column.alignItems(HorizontalAlign.Center);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create({ "id": 16777256, "type": 20000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Image.width(76);
                    Image.height(76);
                    Image.objectFit(ImageFit.Cover);
                    Image.borderRadius(20);
                    Image.draggable(false);
                }, Image);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('沐语 MuYu');
                    Text.fontSize(20);
                    Text.fontWeight(FontWeight.Bold);
                    Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('版本 ' + AppVersion.value() + ' · 鸿蒙原生邮箱');
                    Text.fontSize(12);
                    Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('一款面向 HarmonyOS 的第三方邮箱客户端，使用 ArkTS / ArkUI 原生开发。');
                    Text.fontSize(13);
                    Text.lineHeight(20);
                    Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Text.textAlign(TextAlign.Center);
                    Text.padding({ left: 8, right: 8, top: 2 });
                }, Text);
                Text.pop();
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 8 });
                    Column.width('100%');
                    Column.padding(14);
                    Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Column.borderRadius(CARD_RADIUS);
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('主要功能');
                    Text.fontSize(14);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Text.width('100%');
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    ForEach.create();
                    const forEachItemGenFunction = _item => {
                        const feature = _item;
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Row.create({ space: 8 });
                            Row.width('100%');
                            Row.alignItems(VerticalAlign.Top);
                        }, Row);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            SymbolGlyph.create({ "id": 125831492, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            SymbolGlyph.fontSize(16);
                            SymbolGlyph.fontColor([{ "id": 16777242, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                        }, SymbolGlyph);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(feature);
                            Text.fontSize(13);
                            Text.lineHeight(19);
                            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            Text.layoutWeight(1);
                        }, Text);
                        Text.pop();
                        Row.pop();
                    };
                    this.forEachUpdateFunction(elmtId, FEATURES, forEachItemGenFunction, (feature: string) => feature, false, false);
                }, ForEach);
                ForEach.pop();
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 8 });
                    Column.width('100%');
                    Column.padding(14);
                    Column.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Column.borderRadius(CARD_RADIUS);
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create({ space: 6 });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    SymbolGlyph.create({ "id": 125832646, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    SymbolGlyph.fontSize(17);
                    SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                }, SymbolGlyph);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('QQ 邮箱授权码怎么获取？');
                    Text.fontSize(14);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    ForEach.create();
                    const forEachItemGenFunction = _item => {
                        const step = _item;
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(step);
                            Text.fontSize(12);
                            Text.lineHeight(19);
                            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            Text.width('100%');
                        }, Text);
                        Text.pop();
                    };
                    this.forEachUpdateFunction(elmtId, QQ_STEPS, forEachItemGenFunction, (step: string) => step, false, false);
                }, ForEach);
                ForEach.pop();
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 6 });
                    Column.width('100%');
                    Column.padding(14);
                    Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Column.borderRadius(CARD_RADIUS);
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('隐私说明');
                    Text.fontSize(14);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Text.width('100%');
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('沐语不提供任何中转服务器，邮箱账号、授权码与邮件内容只在你的设备和邮箱服务商之间传输。授权码保存在系统 Asset 安全存储中；邮件缓存保存在应用私有沙箱内，可在「邮箱设置」中一键清除。');
                    Text.fontSize(12);
                    Text.lineHeight(19);
                    Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Text.width('100%');
                }, Text);
                Text.pop();
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('沐语 MuYu · Powered by HarmonyOS');
                    Text.fontSize(11);
                    Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Text.width('100%');
                    Text.textAlign(TextAlign.Center);
                    Text.padding({ top: 12, bottom: 32 });
                }, Text);
                Text.pop();
                Column.pop();
                Scroll.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/AboutPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: '关于沐语' }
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
