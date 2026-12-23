if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface WebLinkPage_Params {
    pathStack?: NavPathStack | undefined;
    param?: WebLinkParam;
    /** 状态栏高度（vp），由 Index 传入；保留给集成方按需调整顶部留白 */
    statusBarH?: number;
    controller?: webview.WebviewController;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { HdsNavDestinationTitleMode } from "@hms:hds.hdsBaseComponent";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import type common from "@ohos:app.ability.common";
import webview from "@ohos:web.webview";
import uniformTypeDescriptor from "@ohos:data.uniformTypeDescriptor";
import systemShare from "@hms:collaboration.systemShare";
import pasteboard from "@ohos:pasteboard";
/**
 * 通用网页二级页的路由参数（路由 name = 'webLink'）。
 *
 * 评论里的链接点开后都走这个页面：url 是目标地址，title 是标题栏文案。
 * 参数类放在本文件里 export，由 Index / VideoPage 直接 import 使用。
 */
export class WebLinkParam {
    url: string = '';
    title: string = '';
}
export class WebLinkPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.param = new WebLinkParam();
        this.statusBarH = 0;
        this.controller = new webview.WebviewController();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: WebLinkPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.param !== undefined) {
            this.param = params.param;
        }
        if (params.statusBarH !== undefined) {
            this.statusBarH = params.statusBarH;
        }
        if (params.controller !== undefined) {
            this.controller = params.controller;
        }
    }
    updateStateVars(params: WebLinkPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
    }
    aboutToBeDeleted() {
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private param: WebLinkParam;
    /** 状态栏高度（vp），由 Index 传入；保留给集成方按需调整顶部留白 */
    private statusBarH: number;
    private controller: webview.WebviewController;
    /** 标题栏主标题：param.title 为空时兜底显示「网页」 */
    private pageTitle(): string {
        return this.param.title.length > 0 ? this.param.title : '网页';
    }
    private context(): common.UIAbilityContext {
        return this.getUIContext().getHostContext() as common.UIAbilityContext;
    }
    private toast(text: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: text, duration: 1600 });
        }
        catch (err) {
            // 提示失败不影响主流程
        }
    }
    /** 系统分享：标题用页面标题，内容用链接；失败时复制一份链接兜底 */
    private async systemShareLink(): Promise<void> {
        const url: string = this.param.url;
        if (url.length === 0) {
            this.toast('链接为空，无法分享');
            return;
        }
        try {
            const record: systemShare.SharedRecord = {
                utd: uniformTypeDescriptor.UniformDataType.PLAIN_TEXT,
                title: this.pageTitle(),
                content: url
            };
            const data: systemShare.SharedData = new systemShare.SharedData(record);
            const controller: systemShare.ShareController = new systemShare.ShareController(data);
            await controller.show(this.context(), {
                previewMode: systemShare.SharePreviewMode.DEFAULT,
                selectionMode: systemShare.SelectionMode.SINGLE
            });
        }
        catch (err) {
            try {
                const paste: pasteboard.PasteData = pasteboard.createData(pasteboard.MIMETYPE_TEXT_PLAIN, url);
                await pasteboard.getSystemPasteboard().setData(paste);
                this.toast('链接已复制，可粘贴分享');
            }
            catch (nested) {
                this.toast('分享未完成，请手动分享');
            }
        }
    }
    /** 浏览器打开：appLinkingOnly = false，允许用系统浏览器处理普通 http(s) 链接 */
    private openInBrowser(): void {
        const url: string = this.param.url;
        if (url.length === 0) {
            this.toast('链接为空，无法打开');
            return;
        }
        try {
            const context: common.UIAbilityContext = this.context();
            context.openLink(url, { appLinkingOnly: false }).catch((err: Object) => {
                console.warn(`MuLiWebLink openLink failed: ${String(err)}`);
                this.toast('打开浏览器失败');
            });
        }
        catch (err) {
            this.toast('打开浏览器失败');
        }
    }
    /** 分享选择弹窗（系统分享 / 浏览器打开），用系统 AlertDialog 居中直接弹窗 */
    private showShareDialog(): void {
        this.getUIContext().showAlertDialog({
            title: '分享',
            message: this.param.url,
            autoCancel: true,
            alignment: DialogAlignment.Center,
            primaryButton: {
                value: '系统分享',
                action: () => {
                    this.systemShareLink();
                }
            },
            secondaryButton: {
                value: '浏览器打开',
                action: () => {
                    this.openInBrowser();
                }
            }
        });
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.width('100%');
                    Column.height('100%');
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Web.create({ src: this.param.url, controller: this.controller });
                    Web.width('100%');
                    Web.layoutWeight(1);
                    Web.javaScriptAccess(true);
                    Web.domStorageAccess(true);
                    Web.mixedMode(MixedMode.All);
                    Web.onErrorReceive(() => {
                        this.toast('页面加载失败，请检查网络后重试');
                    });
                }, Web);
                Column.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/WebLinkPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: this.pageTitle() },
                    menu: {
                        value: [
                            {
                                content: {
                                    icon: { "id": 125831499, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                                    label: '分享',
                                    action: () => {
                                        this.showShareDialog();
                                    }
                                }
                            }
                        ]
                    }
                },
                style: {
                    originalStyle: {
                        contentStyle: {
                            titleStyle: { mainTitleColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } },
                            menuStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } },
                            backIconStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } }
                        }
                    }
                }
            });
            HdsNavDestination.hideBackButton(false);
            HdsNavDestination.titleMode(HdsNavDestinationTitleMode.MINI);
            HdsNavDestination.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.BOTTOM]);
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
