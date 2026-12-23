if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface CommentImageViewer_Params {
    images?: Array<CommentPicture>;
    startIndex?: number;
    topInset?: number;
    onClose?: () => void;
    index?: number;
    busy?: boolean;
    swiper?: SwiperController;
}
import type common from "@ohos:app.ability.common";
import photoAccessHelper from "@ohos:file.photoAccessHelper";
import fs from "@ohos:file.fs";
import fileUri from "@ohos:file.fileuri";
import http from "@ohos:net.http";
import systemShare from "@hms:collaboration.systemShare";
import uniformTypeDescriptor from "@ohos:data.uniformTypeDescriptor";
import { CommentPicture } from "@normalized:N&&&entry/src/main/ets/services/CommentService&";
const TAG = 'MuLiImageViewer';
export class CommentImageViewer extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__images = new SynchedPropertyObjectOneWayPU(params.images, this, "images");
        this.__startIndex = new SynchedPropertySimpleOneWayPU(params.startIndex, this, "startIndex");
        this.__topInset = new SynchedPropertySimpleOneWayPU(params.topInset, this, "topInset");
        this.onClose = () => {
        };
        this.__index = new ObservedPropertySimplePU(0, this, "index");
        this.__busy = new ObservedPropertySimplePU(false, this, "busy");
        this.swiper = new SwiperController();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: CommentImageViewer_Params) {
        if (params.images === undefined) {
            this.__images.set([]);
        }
        if (params.startIndex === undefined) {
            this.__startIndex.set(0);
        }
        if (params.topInset === undefined) {
            this.__topInset.set(0);
        }
        if (params.onClose !== undefined) {
            this.onClose = params.onClose;
        }
        if (params.index !== undefined) {
            this.index = params.index;
        }
        if (params.busy !== undefined) {
            this.busy = params.busy;
        }
        if (params.swiper !== undefined) {
            this.swiper = params.swiper;
        }
    }
    updateStateVars(params: CommentImageViewer_Params) {
        this.__images.reset(params.images);
        this.__startIndex.reset(params.startIndex);
        this.__topInset.reset(params.topInset);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__images.purgeDependencyOnElmtId(rmElmtId);
        this.__startIndex.purgeDependencyOnElmtId(rmElmtId);
        this.__topInset.purgeDependencyOnElmtId(rmElmtId);
        this.__index.purgeDependencyOnElmtId(rmElmtId);
        this.__busy.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__images.aboutToBeDeleted();
        this.__startIndex.aboutToBeDeleted();
        this.__topInset.aboutToBeDeleted();
        this.__index.aboutToBeDeleted();
        this.__busy.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __images: SynchedPropertySimpleOneWayPU<Array<CommentPicture>>;
    get images() {
        return this.__images.get();
    }
    set images(newValue: Array<CommentPicture>) {
        this.__images.set(newValue);
    }
    private __startIndex: SynchedPropertySimpleOneWayPU<number>;
    get startIndex() {
        return this.__startIndex.get();
    }
    set startIndex(newValue: number) {
        this.__startIndex.set(newValue);
    }
    /** 状态栏高度：顶部页码与按钮要让开系统状态栏 */
    private __topInset: SynchedPropertySimpleOneWayPU<number>;
    get topInset() {
        return this.__topInset.get();
    }
    set topInset(newValue: number) {
        this.__topInset.set(newValue);
    }
    private onClose: () => void;
    private __index: ObservedPropertySimplePU<number>;
    get index() {
        return this.__index.get();
    }
    set index(newValue: number) {
        this.__index.set(newValue);
    }
    private __busy: ObservedPropertySimplePU<boolean>;
    get busy() {
        return this.__busy.get();
    }
    set busy(newValue: boolean) {
        this.__busy.set(newValue);
    }
    private swiper: SwiperController;
    aboutToAppear(): void {
        const last: number = Math.max(0, this.images.length - 1);
        this.index = Math.max(0, Math.min(this.startIndex, last));
    }
    private context(): common.UIAbilityContext {
        return this.getUIContext().getHostContext() as common.UIAbilityContext;
    }
    private toast(text: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: text, duration: 1800 });
        }
        catch (err) {
            // 无 UI 上下文时忽略
        }
    }
    private current(): CommentPicture {
        if (this.index >= 0 && this.index < this.images.length) {
            return this.images[this.index];
        }
        return new CommentPicture();
    }
    /** 下载网络图到应用缓存并返回 file:// 地址（分享 / 保存相册共用） */
    private async cacheImage(): Promise<string> {
        const url: string = this.current().url;
        if (url.length === 0) {
            throw new Error('图片地址为空');
        }
        const request: http.HttpRequest = http.createHttp();
        try {
            const response: http.HttpResponse = await request.request(url, {
                method: http.RequestMethod.GET,
                header: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
                    'Referer': 'https://www.bilibili.com/'
                },
                connectTimeout: 10000,
                readTimeout: 20000,
                expectDataType: http.HttpDataType.ARRAY_BUFFER
            });
            if (response.responseCode !== 200) {
                throw new Error(`图片下载失败（${response.responseCode}）`);
            }
            const buffer: ArrayBuffer = response.result as ArrayBuffer;
            if (buffer === undefined || buffer.byteLength === 0) {
                throw new Error('图片下载失败：内容为空');
            }
            const dir: string = `${this.context().cacheDir}/comment_img`;
            try {
                fs.mkdirSync(dir, true);
            }
            catch (err) {
                // 目录已存在
            }
            const path: string = `${dir}/muli_${Date.now()}.jpg`;
            const file: fs.File = fs.openSync(path, fs.OpenMode.READ_WRITE | fs.OpenMode.CREATE | fs.OpenMode.TRUNC);
            try {
                fs.writeSync(file.fd, buffer);
            }
            finally {
                fs.closeSync(file);
            }
            return path;
        }
        finally {
            request.destroy();
        }
    }
    /** 下载到相册：走系统「保存资源」对话框，不需要申请相册写权限 */
    private async download(): Promise<void> {
        if (this.busy) {
            return;
        }
        this.busy = true;
        try {
            const path: string = await this.cacheImage();
            const helper: photoAccessHelper.PhotoAccessHelper = photoAccessHelper.getPhotoAccessHelper(this.context());
            const config: photoAccessHelper.PhotoCreationConfig = {
                title: `MuLi_${Date.now()}`,
                fileNameExtension: 'jpg',
                photoType: photoAccessHelper.PhotoType.IMAGE
            };
            // 注意：必须是带 authority 的 file uri（file://bundleName/...），
            // 早前手拼 `file://` + 绝对路径会让保存对话框刚拉起就被系统回收。
            const srcUri: string = fileUri.getUriFromPath(path);
            const uris: Array<string> = await helper.showAssetsCreationDialog([srcUri], [config]);
            if (uris.length === 0) {
                this.toast('已取消保存');
                return;
            }
            const source: fs.File = fs.openSync(path, fs.OpenMode.READ_ONLY);
            const target: fs.File = fs.openSync(uris[0], fs.OpenMode.READ_WRITE);
            try {
                fs.copyFileSync(source.fd, target.fd);
            }
            finally {
                fs.closeSync(source);
                fs.closeSync(target);
            }
            this.toast('图片已保存到相册');
        }
        catch (err) {
            console.warn(`${TAG} download failed: ${String(err)}`);
            this.toast(err instanceof Error ? err.message : '保存失败');
        }
        finally {
            this.busy = false;
        }
    }
    /** 分享：优先分享图片文件，失败退回分享图片链接 */
    private async share(): Promise<void> {
        if (this.busy) {
            return;
        }
        this.busy = true;
        try {
            let filePath: string = '';
            try {
                filePath = await this.cacheImage();
            }
            catch (err) {
                filePath = '';
            }
            if (filePath.length > 0) {
                try {
                    const record: systemShare.SharedRecord = {
                        utd: uniformTypeDescriptor.UniformDataType.IMAGE,
                        uri: `file://${filePath}`,
                        title: 'MuLi 评论图片'
                    };
                    const data: systemShare.SharedData = new systemShare.SharedData(record);
                    const controller: systemShare.ShareController = new systemShare.ShareController(data);
                    await controller.show(this.context(), {
                        previewMode: systemShare.SharePreviewMode.DEFAULT,
                        selectionMode: systemShare.SelectionMode.SINGLE
                    });
                    return;
                }
                catch (err) {
                    console.warn(`${TAG} share image failed: ${String(err)}`);
                }
            }
            const text: string = this.current().url;
            if (text.length === 0) {
                this.toast('没有可分享的图片');
                return;
            }
            const record: systemShare.SharedRecord = {
                utd: uniformTypeDescriptor.UniformDataType.PLAIN_TEXT,
                title: 'MuLi 评论图片',
                content: text
            };
            const data: systemShare.SharedData = new systemShare.SharedData(record);
            const controller: systemShare.ShareController = new systemShare.ShareController(data);
            await controller.show(this.context(), {
                previewMode: systemShare.SharePreviewMode.DEFAULT,
                selectionMode: systemShare.SelectionMode.SINGLE
            });
        }
        catch (err) {
            console.warn(`${TAG} share failed: ${String(err)}`);
            this.toast('分享未完成');
        }
        finally {
            this.busy = false;
        }
    }
    topIcon(symbol: Resource, tap: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(38);
            Row.height(38);
            Row.justifyContent(FlexAlign.Center);
            Row.borderRadius(19);
            Row.backgroundColor('#4D000000');
            Row.onClick(tap);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(symbol);
            SymbolGlyph.fontSize(19);
            SymbolGlyph.fontColor([Color.White]);
        }, SymbolGlyph);
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.TopStart });
            Stack.width('100%');
            Stack.height('100%');
            Stack.backgroundColor(Color.Black);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Swiper.create(this.swiper);
            Swiper.index(this.index);
            Swiper.loop(false);
            Swiper.indicator(false);
            Swiper.width('100%');
            Swiper.height('100%');
            Swiper.onChange((index: number) => {
                this.index = index;
            });
        }, Swiper);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, i: number) => {
                const pic = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Image.create(pic.url);
                    Image.width('100%');
                    Image.height('100%');
                    Image.objectFit(ImageFit.Contain);
                    Image.draggable(false);
                    Image.onClick(() => {
                        this.onClose();
                    });
                }, Image);
            };
            this.forEachUpdateFunction(elmtId, this.images, forEachItemGenFunction, (pic: CommentPicture, i: number) => `viewer_${i}_${pic.url.length}`, true, true);
        }, ForEach);
        ForEach.pop();
        Swiper.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 顶部：页码（左上） + 分享 / 下载（右上）
            Row.create();
            // 顶部：页码（左上） + 分享 / 下载（右上）
            Row.width('100%');
            // 顶部：页码（左上） + 分享 / 下载（右上）
            Row.padding({ left: 16, right: 16, top: this.topInset + 10 });
            // 顶部：页码（左上） + 分享 / 下载（右上）
            Row.alignItems(VerticalAlign.Center);
            // 顶部：页码（左上） + 分享 / 下载（右上）
            Row.hitTestBehavior(HitTestMode.Transparent);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${this.index + 1}/${this.images.length}`);
            Text.fontSize(13);
            Text.fontColor(Color.White);
            Text.padding({ left: 12, right: 12, top: 5, bottom: 5 });
            Text.backgroundColor('#66000000');
            Text.borderRadius(14);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.busy) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.width(20);
                        LoadingProgress.height(20);
                        LoadingProgress.color(Color.White);
                        LoadingProgress.margin({ right: 10 });
                    }, LoadingProgress);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.topIcon.bind(this)({ "id": 125831499, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
                        this.share();
                    });
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(8);
        }, Row);
        Row.pop();
        this.topIcon.bind(this)({ "id": 125833443, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.download();
        });
        // 顶部：页码（左上） + 分享 / 下载（右上）
        Row.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
