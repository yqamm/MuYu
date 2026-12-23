if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface PlayerSettingsPanel_Params {
    prefs?: PlayerPrefs;
    onChanged?: (key: string, value: number | boolean | string) => void;
    /** 偏好设置里「分享视频」调起系统分享（由播放页注入，面板本身不持有视频信息） */
    onShare?: () => void;
    /** 偏好设置里「减推视频」回调（由播放页注入，写入首页减推记录并刷新） */
    onReduce?: () => void;
    /**
     * 竖屏连播态（V2.1.9）：为 true 时「视频播放模式」行切换成竖屏口径
     * （单集循环 / 随机连播 / 合集连播 / 合集循环，四项都显示，默认随机连播）；
     * 横屏与普通播放页保持原样的三种模式。
     */
    isPortrait?: boolean;
    filterEditing?: boolean;
    filterDraft?: string;
    qualityValue?: number;
    filterDanmakuValue?: string;
    playModeValue?: number;
    portraitPlayModeValue?: number;
    lockPosValue?: number;
    speedValue?: number;
    danmakuAreaValue?: number;
    danmakuOpacityValue?: number;
    danmakuSizeValue?: number;
    danmakuSpeedValue?: number;
    pipEnabled?: boolean;
    pipAutoEnter?: boolean;
    pipKeepPlaying?: boolean;
    pipDanmaku?: boolean;
    sbEnabled?: boolean;
    autoPlay?: boolean;
    mobileAutoPlay?: boolean;
    /** 「去配置」回调：由播放页注入，跳转 我的-设置-辅助功能 */
    onOpenAccessibility?: (() => void) | undefined;
}
import type common from "@ohos:app.ability.common";
import { PlayerPrefs } from "@normalized:N&&&entry/src/main/ets/services/PlayerPrefs&";
import { AppPrefs } from "@normalized:N&&&entry/src/main/ets/services/AppPrefs&";
const ROW_HEIGHT: number = 50;
export class PlayerSettingsPanel extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__prefs = new SynchedPropertyObjectTwoWayPU(params.prefs, this, "prefs");
        this.onChanged = () => {
        };
        this.onShare = () => {
        };
        this.onReduce = () => {
        };
        this.isPortrait = false;
        this.__filterEditing = new ObservedPropertySimplePU(false, this, "filterEditing");
        this.__filterDraft = new ObservedPropertySimplePU('', this, "filterDraft");
        this.__qualityValue = new ObservedPropertySimplePU(0, this, "qualityValue");
        this.__filterDanmakuValue = new ObservedPropertySimplePU('', this, "filterDanmakuValue");
        this.__playModeValue = new ObservedPropertySimplePU(2, this, "playModeValue");
        this.__portraitPlayModeValue = new ObservedPropertySimplePU(1, this, "portraitPlayModeValue");
        this.__lockPosValue = new ObservedPropertySimplePU(0, this, "lockPosValue");
        this.__speedValue = new ObservedPropertySimplePU(2, this, "speedValue");
        this.__danmakuAreaValue = new ObservedPropertySimplePU(1, this, "danmakuAreaValue");
        this.__danmakuOpacityValue = new ObservedPropertySimplePU(1, this, "danmakuOpacityValue");
        this.__danmakuSizeValue = new ObservedPropertySimplePU(18, this, "danmakuSizeValue");
        this.__danmakuSpeedValue = new ObservedPropertySimplePU(1, this, "danmakuSpeedValue");
        this.__pipEnabled = this.createStorageLink(AppPrefs.KEY_PIP_ENABLED, true, "pipEnabled");
        this.__pipAutoEnter = this.createStorageLink(AppPrefs.KEY_PIP_AUTO_ENTER, false, "pipAutoEnter");
        this.__pipKeepPlaying = this.createStorageLink(AppPrefs.KEY_PIP_KEEP_PLAYING, true, "pipKeepPlaying");
        this.__pipDanmaku = this.createStorageLink(AppPrefs.KEY_PIP_DANMAKU, false, "pipDanmaku");
        this.__sbEnabled = this.createStorageLink(AppPrefs.KEY_SB_ENABLED, false, "sbEnabled");
        this.__autoPlay = this.createStorageLink(AppPrefs.KEY_AUTO_PLAY, false, "autoPlay");
        this.__mobileAutoPlay = this.createStorageLink(AppPrefs.KEY_MOBILE_AUTO_PLAY, false, "mobileAutoPlay");
        this.onOpenAccessibility = undefined;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: PlayerSettingsPanel_Params) {
        if (params.onChanged !== undefined) {
            this.onChanged = params.onChanged;
        }
        if (params.onShare !== undefined) {
            this.onShare = params.onShare;
        }
        if (params.onReduce !== undefined) {
            this.onReduce = params.onReduce;
        }
        if (params.isPortrait !== undefined) {
            this.isPortrait = params.isPortrait;
        }
        if (params.filterEditing !== undefined) {
            this.filterEditing = params.filterEditing;
        }
        if (params.filterDraft !== undefined) {
            this.filterDraft = params.filterDraft;
        }
        if (params.qualityValue !== undefined) {
            this.qualityValue = params.qualityValue;
        }
        if (params.filterDanmakuValue !== undefined) {
            this.filterDanmakuValue = params.filterDanmakuValue;
        }
        if (params.playModeValue !== undefined) {
            this.playModeValue = params.playModeValue;
        }
        if (params.portraitPlayModeValue !== undefined) {
            this.portraitPlayModeValue = params.portraitPlayModeValue;
        }
        if (params.lockPosValue !== undefined) {
            this.lockPosValue = params.lockPosValue;
        }
        if (params.speedValue !== undefined) {
            this.speedValue = params.speedValue;
        }
        if (params.danmakuAreaValue !== undefined) {
            this.danmakuAreaValue = params.danmakuAreaValue;
        }
        if (params.danmakuOpacityValue !== undefined) {
            this.danmakuOpacityValue = params.danmakuOpacityValue;
        }
        if (params.danmakuSizeValue !== undefined) {
            this.danmakuSizeValue = params.danmakuSizeValue;
        }
        if (params.danmakuSpeedValue !== undefined) {
            this.danmakuSpeedValue = params.danmakuSpeedValue;
        }
        if (params.onOpenAccessibility !== undefined) {
            this.onOpenAccessibility = params.onOpenAccessibility;
        }
    }
    updateStateVars(params: PlayerSettingsPanel_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__prefs.purgeDependencyOnElmtId(rmElmtId);
        this.__filterEditing.purgeDependencyOnElmtId(rmElmtId);
        this.__filterDraft.purgeDependencyOnElmtId(rmElmtId);
        this.__qualityValue.purgeDependencyOnElmtId(rmElmtId);
        this.__filterDanmakuValue.purgeDependencyOnElmtId(rmElmtId);
        this.__playModeValue.purgeDependencyOnElmtId(rmElmtId);
        this.__portraitPlayModeValue.purgeDependencyOnElmtId(rmElmtId);
        this.__lockPosValue.purgeDependencyOnElmtId(rmElmtId);
        this.__speedValue.purgeDependencyOnElmtId(rmElmtId);
        this.__danmakuAreaValue.purgeDependencyOnElmtId(rmElmtId);
        this.__danmakuOpacityValue.purgeDependencyOnElmtId(rmElmtId);
        this.__danmakuSizeValue.purgeDependencyOnElmtId(rmElmtId);
        this.__danmakuSpeedValue.purgeDependencyOnElmtId(rmElmtId);
        this.__pipEnabled.purgeDependencyOnElmtId(rmElmtId);
        this.__pipAutoEnter.purgeDependencyOnElmtId(rmElmtId);
        this.__pipKeepPlaying.purgeDependencyOnElmtId(rmElmtId);
        this.__pipDanmaku.purgeDependencyOnElmtId(rmElmtId);
        this.__sbEnabled.purgeDependencyOnElmtId(rmElmtId);
        this.__autoPlay.purgeDependencyOnElmtId(rmElmtId);
        this.__mobileAutoPlay.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__prefs.aboutToBeDeleted();
        this.__filterEditing.aboutToBeDeleted();
        this.__filterDraft.aboutToBeDeleted();
        this.__qualityValue.aboutToBeDeleted();
        this.__filterDanmakuValue.aboutToBeDeleted();
        this.__playModeValue.aboutToBeDeleted();
        this.__portraitPlayModeValue.aboutToBeDeleted();
        this.__lockPosValue.aboutToBeDeleted();
        this.__speedValue.aboutToBeDeleted();
        this.__danmakuAreaValue.aboutToBeDeleted();
        this.__danmakuOpacityValue.aboutToBeDeleted();
        this.__danmakuSizeValue.aboutToBeDeleted();
        this.__danmakuSpeedValue.aboutToBeDeleted();
        this.__pipEnabled.aboutToBeDeleted();
        this.__pipAutoEnter.aboutToBeDeleted();
        this.__pipKeepPlaying.aboutToBeDeleted();
        this.__pipDanmaku.aboutToBeDeleted();
        this.__sbEnabled.aboutToBeDeleted();
        this.__autoPlay.aboutToBeDeleted();
        this.__mobileAutoPlay.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __prefs: SynchedPropertySimpleOneWayPU<PlayerPrefs>;
    get prefs() {
        return this.__prefs.get();
    }
    set prefs(newValue: PlayerPrefs) {
        this.__prefs.set(newValue);
    }
    private onChanged: (key: string, value: number | boolean | string) => void;
    /** 偏好设置里「分享视频」调起系统分享（由播放页注入，面板本身不持有视频信息） */
    private onShare: () => void;
    /** 偏好设置里「减推视频」回调（由播放页注入，写入首页减推记录并刷新） */
    private onReduce: () => void;
    /**
     * 竖屏连播态（V2.1.9）：为 true 时「视频播放模式」行切换成竖屏口径
     * （单集循环 / 随机连播 / 合集连播 / 合集循环，四项都显示，默认随机连播）；
     * 横屏与普通播放页保持原样的三种模式。
     */
    private isPortrait: boolean;
    /** 弹幕过滤词输入框是否展开 */
    private __filterEditing: ObservedPropertySimplePU<boolean>;
    get filterEditing() {
        return this.__filterEditing.get();
    }
    set filterEditing(newValue: boolean) {
        this.__filterEditing.set(newValue);
    }
    private __filterDraft: ObservedPropertySimplePU<string>;
    get filterDraft() {
        return this.__filterDraft.get();
    }
    set filterDraft(newValue: string) {
        this.__filterDraft.set(newValue);
    }
    /**
     * 档位 / 过滤词的本地镜像。
     * prefs 是 @Link 到普通类实例，改内部字段不会触发刷新（只有整体赋值才会），
     * 所以展示用的值必须放在 @State 里，改完当场回显。
     */
    private __qualityValue: ObservedPropertySimplePU<number>;
    get qualityValue() {
        return this.__qualityValue.get();
    }
    set qualityValue(newValue: number) {
        this.__qualityValue.set(newValue);
    }
    private __filterDanmakuValue: ObservedPropertySimplePU<string>;
    get filterDanmakuValue() {
        return this.__filterDanmakuValue.get();
    }
    set filterDanmakuValue(newValue: string) {
        this.__filterDanmakuValue.set(newValue);
    }
    /** 其余下拉行的当前档位：同理，选中后必须有个 @State 变化，右侧文案才会跟着换 */
    private __playModeValue: ObservedPropertySimplePU<number>;
    get playModeValue() {
        return this.__playModeValue.get();
    }
    set playModeValue(newValue: number) {
        this.__playModeValue.set(newValue);
    }
    private __portraitPlayModeValue: ObservedPropertySimplePU<number>;
    get portraitPlayModeValue() {
        return this.__portraitPlayModeValue.get();
    }
    set portraitPlayModeValue(newValue: number) {
        this.__portraitPlayModeValue.set(newValue);
    }
    /** 全屏模式锁定图标位置（V2.2.3 补充）：0 左侧 / 1 右侧 */
    private __lockPosValue: ObservedPropertySimplePU<number>;
    get lockPosValue() {
        return this.__lockPosValue.get();
    }
    set lockPosValue(newValue: number) {
        this.__lockPosValue.set(newValue);
    }
    private __speedValue: ObservedPropertySimplePU<number>;
    get speedValue() {
        return this.__speedValue.get();
    }
    set speedValue(newValue: number) {
        this.__speedValue.set(newValue);
    }
    private __danmakuAreaValue: ObservedPropertySimplePU<number>;
    get danmakuAreaValue() {
        return this.__danmakuAreaValue.get();
    }
    set danmakuAreaValue(newValue: number) {
        this.__danmakuAreaValue.set(newValue);
    }
    private __danmakuOpacityValue: ObservedPropertySimplePU<number>;
    get danmakuOpacityValue() {
        return this.__danmakuOpacityValue.get();
    }
    set danmakuOpacityValue(newValue: number) {
        this.__danmakuOpacityValue.set(newValue);
    }
    private __danmakuSizeValue: ObservedPropertySimplePU<number>;
    get danmakuSizeValue() {
        return this.__danmakuSizeValue.get();
    }
    set danmakuSizeValue(newValue: number) {
        this.__danmakuSizeValue.set(newValue);
    }
    private __danmakuSpeedValue: ObservedPropertySimplePU<number>;
    get danmakuSpeedValue() {
        return this.__danmakuSpeedValue.get();
    }
    set danmakuSpeedValue(newValue: number) {
        this.__danmakuSpeedValue.set(newValue);
    }
    /**
     * 画中画四开关（V2.1.3 补充）：走 AppStorage（AppPrefs），
     * 与「我的 - 设置 - 播放器」里的同名开关是同一批 key，两边任一处切换另一处即时更新。
     */
    private __pipEnabled: ObservedPropertyAbstractPU<boolean>;
    get pipEnabled() {
        return this.__pipEnabled.get();
    }
    set pipEnabled(newValue: boolean) {
        this.__pipEnabled.set(newValue);
    }
    private __pipAutoEnter: ObservedPropertyAbstractPU<boolean>;
    get pipAutoEnter() {
        return this.__pipAutoEnter.get();
    }
    set pipAutoEnter(newValue: boolean) {
        this.__pipAutoEnter.set(newValue);
    }
    private __pipKeepPlaying: ObservedPropertyAbstractPU<boolean>;
    get pipKeepPlaying() {
        return this.__pipKeepPlaying.get();
    }
    set pipKeepPlaying(newValue: boolean) {
        this.__pipKeepPlaying.set(newValue);
    }
    private __pipDanmaku: ObservedPropertyAbstractPU<boolean>;
    get pipDanmaku() {
        return this.__pipDanmaku.get();
    }
    set pipDanmaku(newValue: boolean) {
        this.__pipDanmaku.set(newValue);
    }
    /** 空降助手总开关（V2.2.1）：与设置页共用 AppStorage key */
    private __sbEnabled: ObservedPropertyAbstractPU<boolean>;
    get sbEnabled() {
        return this.__sbEnabled.get();
    }
    set sbEnabled(newValue: boolean) {
        this.__sbEnabled.set(newValue);
    }
    /** 视频自动播放（V2.2.3）：横竖屏两份设置共用同一开关 */
    private __autoPlay: ObservedPropertyAbstractPU<boolean>;
    get autoPlay() {
        return this.__autoPlay.get();
    }
    set autoPlay(newValue: boolean) {
        this.__autoPlay.set(newValue);
    }
    /** 移动网络下允许自动播放（V2.2.3 二次补充）：默认关闭 */
    private __mobileAutoPlay: ObservedPropertyAbstractPU<boolean>;
    get mobileAutoPlay() {
        return this.__mobileAutoPlay.get();
    }
    set mobileAutoPlay(newValue: boolean) {
        this.__mobileAutoPlay.set(newValue);
    }
    /** 「去配置」回调：由播放页注入，跳转 我的-设置-辅助功能 */
    private onOpenAccessibility: (() => void) | undefined;
    aboutToAppear(): void {
        this.qualityValue = this.prefs.quality;
        this.filterDanmakuValue = this.prefs.filterDanmaku;
        this.playModeValue = this.prefs.playMode;
        this.portraitPlayModeValue = this.prefs.portraitPlayMode;
        this.lockPosValue = this.prefs.lockPos;
        this.speedValue = this.prefs.longPressSpeed;
        this.danmakuAreaValue = this.prefs.danmakuArea;
        this.danmakuOpacityValue = this.prefs.danmakuOpacity;
        this.danmakuSizeValue = this.prefs.danmakuSize;
        this.danmakuSpeedValue = this.prefs.danmakuSpeed;
    }
    /**
     * 下拉行当前档位下标 / 右侧文案。
     *
     * 做成「按 key 从 @State 里现算」的方法，而不是在 build 里算好当参数传给 @Builder——
     * @Builder 的值传参不具备响应式，选中后右侧文案不会变（曾实测：模式已切到「停止推荐」，
     * 行内仍显示「随机连播」）。在 Builder 内部读 @State 才会参与刷新。
     */
    private menuIndex(key: string): number {
        switch (key) {
            case 'quality':
                return this.indexOfValue(PlayerPrefs.QUALITIES, this.qualityValue);
            case 'longPressSpeed':
                return this.indexOfValue(PlayerPrefs.SPEEDS, this.speedValue);
            case 'playMode':
                return Math.max(0, Math.min(PlayerPrefs.PLAY_MODE_LABELS.length - 1, this.playModeValue));
            case 'portraitPlayMode': {
                // 四项 0/1/2/3 都在菜单里，用值表映射下标
                const index: number = PlayerPrefs.PORTRAIT_PLAY_MODE_VALUES.indexOf(this.portraitPlayModeValue);
                return index < 0 ? 0 : index;
            }
            case 'lockPos':
                return Math.max(0, Math.min(PlayerPrefs.LOCK_POS_LABELS.length - 1, this.lockPosValue));
            case 'danmakuArea':
                return this.indexOfValue(PlayerPrefs.DANMAKU_RATIOS, this.danmakuAreaValue);
            case 'danmakuOpacity':
                return this.indexOfValue(PlayerPrefs.DANMAKU_RATIOS, this.danmakuOpacityValue);
            case 'danmakuSize':
                return this.indexOfValue(PlayerPrefs.DANMAKU_SIZES, this.danmakuSizeValue);
            case 'danmakuSpeed':
                return this.indexOfValue(PlayerPrefs.DANMAKU_SPEEDS, this.danmakuSpeedValue);
            default:
                return -1;
        }
    }
    private menuLabel(key: string): string {
        const index: number = this.menuIndex(key);
        switch (key) {
            case 'quality':
                return PlayerPrefs.QUALITY_LABELS[index];
            case 'longPressSpeed':
                return `${PlayerPrefs.SPEEDS[index].toFixed(2)}x`;
            case 'playMode':
                return PlayerPrefs.PLAY_MODE_LABELS[index];
            case 'portraitPlayMode':
                return PlayerPrefs.PORTRAIT_PLAY_MODE_LABELS[index];
            case 'lockPos':
                return PlayerPrefs.LOCK_POS_LABELS[index];
            case 'danmakuArea':
            case 'danmakuOpacity':
                return PlayerPrefs.RATIO_LABELS[index];
            case 'danmakuSize':
                return PlayerPrefs.SIZE_LABELS[index];
            case 'danmakuSpeed':
                return PlayerPrefs.SPEED_LABELS[index];
            case 'preference':
                return '更多操作';
            default:
                return '';
        }
    }
    private context(): common.UIAbilityContext {
        return this.getUIContext().getHostContext() as common.UIAbilityContext;
    }
    private commitNumber(key: string, value: number): void {
        this.prefs.save(this.context(), key, value);
        this.onChanged(key, value);
    }
    private commitBoolean(key: string, value: boolean): void {
        this.prefs.save(this.context(), key, value);
        this.onChanged(key, value);
    }
    /**
     * 应用级开关：先写 AppStorage（同 key 的 @StorageLink 一起刷新），再落盘。
     * 画中画四项走这条路径，设置页与这里才能双向同步。
     */
    private commitAppBoolean(key: string, value: boolean): void {
        AppStorage.setOrCreate(key, value);
        AppPrefs.save(this.context(), key, value);
    }
    private toast(text: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: text, duration: 1600 });
        }
        catch (err) {
            // 提示失败不影响设置本身
        }
    }
    private indexOfValue(values: Array<number>, value: number): number {
        const index: number = values.indexOf(value);
        return index < 0 ? 0 : index;
    }
    /** 下拉菜单选中回调：key 决定写入哪个字段 */
    private onPick(key: string, index: number): void {
        switch (key) {
            case 'quality':
                this.prefs.quality = PlayerPrefs.QUALITIES[index];
                this.qualityValue = this.prefs.quality;
                this.commitNumber('quality', this.prefs.quality);
                break;
            case 'longPressSpeed':
                this.prefs.longPressSpeed = PlayerPrefs.SPEEDS[index];
                this.speedValue = this.prefs.longPressSpeed;
                this.commitNumber('longPressSpeed', this.prefs.longPressSpeed);
                break;
            case 'playMode':
                this.prefs.playMode = index;
                this.playModeValue = index;
                this.commitNumber('playMode', index);
                break;
            case 'portraitPlayMode':
                this.prefs.portraitPlayMode = PlayerPrefs.PORTRAIT_PLAY_MODE_VALUES[index];
                this.portraitPlayModeValue = this.prefs.portraitPlayMode;
                this.commitNumber('portraitPlayMode', this.prefs.portraitPlayMode);
                break;
            case 'lockPos':
                this.prefs.lockPos = index;
                this.lockPosValue = index;
                this.commitNumber('lockPos', index);
                break;
            case 'danmakuArea':
                this.prefs.danmakuArea = PlayerPrefs.DANMAKU_RATIOS[index];
                this.danmakuAreaValue = this.prefs.danmakuArea;
                this.commitNumber('danmakuArea', this.prefs.danmakuArea);
                break;
            case 'danmakuOpacity':
                this.prefs.danmakuOpacity = PlayerPrefs.DANMAKU_RATIOS[index];
                this.danmakuOpacityValue = this.prefs.danmakuOpacity;
                this.commitNumber('danmakuOpacity', this.prefs.danmakuOpacity);
                break;
            case 'danmakuSize':
                this.prefs.danmakuSize = PlayerPrefs.DANMAKU_SIZES[index];
                this.danmakuSizeValue = this.prefs.danmakuSize;
                this.commitNumber('danmakuSize', this.prefs.danmakuSize);
                break;
            case 'danmakuSpeed':
                this.prefs.danmakuSpeed = PlayerPrefs.DANMAKU_SPEEDS[index];
                this.danmakuSpeedValue = this.prefs.danmakuSpeed;
                this.commitNumber('danmakuSpeed', this.prefs.danmakuSpeed);
                break;
            case 'preference': {
                if (index === 0) {
                    this.onShare();
                }
                else if (index === 1) {
                    this.onReduce();
                }
                else {
                    const labels: Array<string> = ['分享视频', '减推视频', '举报视频', '进小黑屋'];
                    this.toast(`${labels[index]} 功能待接入`);
                }
                break;
            }
            default:
                break;
        }
    }
    sectionTitle(text: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(text);
            Text.width('100%');
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ top: 18, bottom: 6 });
        }, Text);
        Text.pop();
    }
    toggleRow(title: string, hint: string, key: string, checked: boolean, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ top: 8, bottom: 8 });
            Row.alignItems(VerticalAlign.Center);
            Row.border({ width: { bottom: 1 }, color: { "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.fontSize(14);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(hint);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Toggle.create({ type: ToggleType.Switch, isOn: checked });
            Toggle.selectedColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Toggle.onChange((value: boolean) => {
                switch (key) {
                    case 'continuePlay':
                        this.prefs.continuePlay = value;
                        break;
                    case 'miniProgress':
                        this.prefs.miniProgress = value;
                        break;
                    case 'quickGestures':
                        this.prefs.quickGestures = value;
                        break;
                    case 'danmakuOn':
                        this.prefs.danmakuOn = value;
                        break;
                    default:
                        break;
                }
                this.commitBoolean(key, value);
            });
        }, Toggle);
        Toggle.pop();
        Row.pop();
    }
    /**
     * 应用级开关行（画中画四项）：写 AppStorage + AppPrefs，
     * 不能复用上面那个 toggleRow（它只认 PlayerPrefs 的字段）。
     */
    appToggleRow(title: string, hint: string, key: string, checked: boolean, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ top: 8, bottom: 8 });
            Row.alignItems(VerticalAlign.Center);
            Row.border({ width: { bottom: 1 }, color: { "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.fontSize(14);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (hint.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(hint);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(2);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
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
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Toggle.create({ type: ToggleType.Switch, isOn: checked });
            Toggle.selectedColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Toggle.onChange((value: boolean) => {
                this.commitAppBoolean(key, value);
            });
        }, Toggle);
        Toggle.pop();
        Row.pop();
    }
    optionMenu(key: string, options: Array<string>, selectedIndex: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Menu.create();
        }, Menu);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const label = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    MenuItem.create({ content: label });
                    MenuItem.selected(index === selectedIndex);
                    MenuItem.onClick(() => {
                        this.onPick(key, index);
                    });
                }, MenuItem);
                MenuItem.pop();
            };
            this.forEachUpdateFunction(elmtId, options, forEachItemGenFunction, (label: string, index: number) => `${key}_${index}`, true, true);
        }, ForEach);
        ForEach.pop();
        Menu.pop();
    }
    menuRow(title: string, key: string, options: Array<string>, hint: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.border({ width: { bottom: 1 }, color: { "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ top: 8, bottom: 8 });
            Row.alignItems(VerticalAlign.Center);
            Row.bindMenu({ builder: () => {
                    this.optionMenu.call(this, key, options, this.menuIndex(key));
                } }, {
                placement: Placement.BottomRight
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.fontSize(14);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (hint.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(hint);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(1);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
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
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.menuLabel(key));
            Text.fontSize(13);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
            SymbolGlyph.margin({ left: 4 });
        }, SymbolGlyph);
        Row.pop();
        Column.pop();
    }
    /** 过滤词摘要：最多显示两个词，再多就折叠成「等 N 个」 */
    private filterSummary(): string {
        const words: Array<string> = PlayerPrefs.keywords(this.filterDanmakuValue);
        if (words.length === 0) {
            return '未设置';
        }
        return words.length > 2 ? `${words[0]}、${words[1]} 等 ${words.length} 个` : words.join('、');
    }
    private applyFilter(): void {
        const text: string = this.filterDraft.trim();
        this.prefs.filterDanmaku = text;
        this.filterDanmakuValue = text;
        this.prefs.save(this.context(), 'filterDanmaku', text);
        this.onChanged('filterDanmaku', text);
        this.filterEditing = false;
        const count: number = PlayerPrefs.keywords(text).length;
        this.toast(count > 0 ? `已保存 ${count} 个过滤词` : '过滤词已清空');
    }
    /** 文本输入式设置行：点一下就在行下方展开输入框（手风琴式，不弹浮层） */
    filterRow(title: string, hint: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.border({ width: { bottom: 1 }, color: { "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ top: 8, bottom: 8 });
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                if (this.filterEditing) {
                    this.filterEditing = false;
                    return;
                }
                this.filterEditing = true;
                this.filterDraft = this.filterDanmakuValue;
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.fontSize(14);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(hint);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.filterSummary());
            Text.fontSize(12);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.constraintSize({ maxWidth: '38%' });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(this.filterEditing
                ? { "id": 125832665, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
            SymbolGlyph.margin({ left: 4 });
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.filterEditing) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 8 });
                        Row.width('100%');
                        Row.padding({ bottom: 10 });
                        Row.alignItems(VerticalAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextInput.create({ text: this.filterDraft, placeholder: '关键词用中文逗号隔开，如：广告，剧透' });
                        TextInput.layoutWeight(1);
                        TextInput.height(38);
                        TextInput.fontSize(13);
                        TextInput.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        TextInput.borderRadius(9);
                        TextInput.padding({ left: 10, right: 10 });
                        TextInput.onChange((value: string) => {
                            this.filterDraft = value;
                        });
                    }, TextInput);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('保存');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 14, right: 14, top: 7, bottom: 7 });
                        Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(15);
                        Text.onClick(() => {
                            this.applyFilter();
                        });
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
        Column.pop();
    }
    /** 播放质量行：读 @State qualityValue，档位改完当场回显 */
    qualityRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.border({ width: { bottom: 1 }, color: { "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ top: 8, bottom: 8 });
            Row.alignItems(VerticalAlign.Center);
            Row.bindMenu({ builder: () => {
                    this.optionMenu.call(this, 'quality', PlayerPrefs.QUALITY_LABELS, this.menuIndex('quality'));
                } }, {
                placement: Placement.BottomRight
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('默认清晰度');
            Text.fontSize(14);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('切换后重新载入播放地址；未登录时服务端可能回落到 720P');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(PlayerPrefs.QUALITY_LABELS[this.indexOfValue(PlayerPrefs.QUALITIES, this.qualityValue)]);
            Text.fontSize(13);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
            SymbolGlyph.margin({ left: 4 });
        }, SymbolGlyph);
        Row.pop();
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.sectionTitle.bind(this)('基础');
        this.qualityRow.bind(this)();
        this.menuRow.bind(this)('全屏模式锁定位置', 'lockPos', PlayerPrefs.LOCK_POS_LABELS, '全屏播放时锁定图标显示在左侧或右侧');
        this.appToggleRow.bind(this)('视频自动播放', '开启后，进入视频后自动播放', AppPrefs.KEY_AUTO_PLAY, this.autoPlay);
        this.appToggleRow.bind(this)('移动网络下允许播放', '开启后移动网络也会自动播放，注意流量使用', AppPrefs.KEY_MOBILE_AUTO_PLAY, this.mobileAutoPlay);
        this.toggleRow.bind(this)('中断继续播放', '被电话 / 切后台等打断后，回到本页自动从原进度接着放', 'continuePlay', this.prefs.continuePlay);
        this.toggleRow.bind(this)('迷你进度条', '无操作时隐藏播放区界面，只在视频最低边留一条进度条', 'miniProgress', this.prefs.miniProgress);
        this.toggleRow.bind(this)('快捷手势', '双击 / 滑动 / 长按加速', 'quickGestures', this.prefs.quickGestures);
        this.sectionTitle.bind(this)('播放行为');
        this.menuRow.bind(this)('长按默认倍速', 'longPressSpeed', PlayerPrefs.SPEEDS.map((speed: number): string => `${speed.toFixed(2)}x`), '长按画面任意位置生效，松手恢复');
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isPortrait) {
                this.ifElseBranchUpdateFunction(0, () => {
                    // V2.1.9：竖屏连播用独立口径——四项都显示，默认随机连播
                    this.menuRow.bind(this)('视频播放模式', 'portraitPlayMode', PlayerPrefs.PORTRAIT_PLAY_MODE_LABELS, '竖屏连播播完后的行为');
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.menuRow.bind(this)('视频播放模式', 'playMode', PlayerPrefs.PLAY_MODE_LABELS, '播完后的行为');
                });
            }
        }, If);
        If.pop();
        this.menuRow.bind(this)('偏好设置', 'preference', ['分享视频', '减推视频', '举报视频', '进小黑屋'], '互动接口待接入');
        // 画中画四项按规格并入「播放行为」（不再单开一组）：与「我的 - 设置 - 播放器」同一批 key
        this.appToggleRow.bind(this)('后台画中画', '关闭后不再进入小窗，切到后台也不会继续播放', AppPrefs.KEY_PIP_ENABLED, this.pipEnabled);
        this.appToggleRow.bind(this)('回到桌面或切换应用自动画中画', '开启后自动开启画中画，否则为手动开启。', AppPrefs.KEY_PIP_AUTO_ENTER, this.pipAutoEnter);
        this.appToggleRow.bind(this)('进入/退出画中画不自动暂停', '关闭后，进入或退出画中画时视频自动暂停', AppPrefs.KEY_PIP_KEEP_PLAYING, this.pipKeepPlaying);
        this.appToggleRow.bind(this)('画中画显示弹幕', '开启后，画中画将显示视频弹幕', AppPrefs.KEY_PIP_DANMAKU, this.pipDanmaku);
        // 空降助手（V2.2.1）：竖屏专属入口——总开关默认关，开启后出现「去配置」行，
        // 跳转「我的 - 设置 - 辅助功能 - 空降助手」专项页
        this.sectionTitle.bind(this)('空降助手');
        this.appToggleRow.bind(this)('助手总开关', '开启后，播放页提供空降时间点跳转提示', AppPrefs.KEY_SB_ENABLED, this.sbEnabled);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.sbEnabled) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.constraintSize({ minHeight: ROW_HEIGHT });
                        Row.padding({ top: 8, bottom: 8 });
                        Row.alignItems(VerticalAlign.Center);
                        Row.border({ width: { bottom: 1 }, color: { "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } });
                        Row.onClick(() => {
                            this.onOpenAccessibility?.();
                        });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('助手配置');
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('去配置');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125832664, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(12);
                        SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                        SymbolGlyph.margin({ left: 2 });
                    }, SymbolGlyph);
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.sectionTitle.bind(this)('弹幕设置');
        this.toggleRow.bind(this)('显示弹幕', '关闭后不再拉取与绘制弹幕，只播放画面', 'danmakuOn', this.prefs.danmakuOn);
        this.filterRow.bind(this)('视频弹幕过滤', '命中关键词的弹幕不会显示');
        this.menuRow.bind(this)('显示区域', 'danmakuArea', PlayerPrefs.RATIO_LABELS, '弹幕占画面高度的比例，越小越不挡画面');
        this.menuRow.bind(this)('不透明度', 'danmakuOpacity', PlayerPrefs.RATIO_LABELS, '调低后弹幕变淡，画面更清楚');
        this.menuRow.bind(this)('弹幕字号', 'danmakuSize', PlayerPrefs.SIZE_LABELS, '同时影响同屏轨道数量');
        this.menuRow.bind(this)('滚动速度', 'danmakuSpeed', PlayerPrefs.SPEED_LABELS, '调快后同一时间屏幕上的弹幕更少');
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.height(16);
        }, Row);
        Row.pop();
        Column.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
        this.__prefs.resetSource(params.__prefs__Link__Internal);
    }
}
