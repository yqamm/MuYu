if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SettingsDetailPage_Params {
    pathStack?: NavPathStack | undefined;
    section?: string;
    bottomHide?: boolean;
    startTab?: number;
    cardLayout?: number;
    listVisible?: boolean;
    listFollow?: boolean;
    partitions?: string;
    authorNameMode?: number;
    topImmersive?: boolean;
    topInsetColor?: number;
    recSave?: boolean;
    recCountIndex?: number;
    showVertical?: boolean;
    listTapRefresh?: boolean;
    showIpLocation?: boolean;
    dynQuickRows?: number;
    recHideLive?: boolean;
    pipEnabled?: boolean;
    pipAutoEnter?: boolean;
    pipKeepPlaying?: boolean;
    pipDanmaku?: boolean;
    sbEnabled?: boolean;
    autoPlay?: boolean;
    sbConfigOpen?: boolean;
    sbCategories?: string;
    recFeed?: number;
    mobileAutoPlay?: boolean;
    quickMenu?: boolean;
    briefAutoExpand?: boolean;
    briefCopy?: boolean;
    quality?: number;
    lockPos?: number;
    filterRecommend?: string;
    filterDanmaku?: string;
    filterDialogVisible?: boolean;
    filterKey?: string;
    filterDraft?: string;
    materialLevel?: hdsMaterial.MaterialLevel;
    scroller?: Scroller;
    prefs?: PlayerPrefs;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { LengthMetrics } from "@ohos:arkui.node";
import type common from "@ohos:app.ability.common";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { CARD_RADIUS, PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { ChannelRegistry } from "@normalized:N&&&entry/src/main/ets/model/ChannelRegistry&";
import type { Channel } from "@normalized:N&&&entry/src/main/ets/model/ChannelRegistry&";
import { AppPrefs } from "@normalized:N&&&entry/src/main/ets/services/AppPrefs&";
import { PlayerPrefs } from "@normalized:N&&&entry/src/main/ets/services/PlayerPrefs&";
const ROW_HEIGHT: number = 52;
/** 分区网格每行块数（n*4 块状显示） */
const PARTITION_COLUMNS: number = 4;
const PARTITION_CELL_HEIGHT: number = 44;
const PARTITION_GAP: number = 8;
/** 二级页分区标识：与路由名一一对应（settings_appearance / settings_player / settings_sections / settings_accessibility） */
export const SECTION_APPEARANCE: string = 'appearance';
export const SECTION_PLAYER: string = 'player';
/** 版块设置（V2.2.1）：推荐版块 + 动态版块 + 播放页 List 分区合并到一页 */
export const SECTION_SECTIONS: string = 'sections';
/** 辅助功能分区（V2.2.1）：空降助手、视频推荐流来源 */
export const SECTION_ACCESSIBILITY: string = 'accessibility';
/** 空降助手可选类别（V2.2.1）：key 对齐 SponsorCategory，label 为中文展示名 */
export class SponsorCategoryOption {
    key: string = '';
    label: string = '';
    desc: string = '';
    constructor(key: string, label: string, desc: string) {
        this.key = key;
        this.label = label;
        this.desc = desc;
    }
}
const SPONSOR_CATEGORIES: Array<SponsorCategoryOption> = [
    new SponsorCategoryOption('sponsor', '赞助广告', 'UP 主恰饭推广片段'),
    new SponsorCategoryOption('selfpromo', '自我推广', 'UP 主推销自己的周边 / 频道 / 会员'),
    new SponsorCategoryOption('exclusive_access', '三方推广', '付费会员制 / 仅粉丝可见内容'),
    new SponsorCategoryOption('interaction', '互动求三连', '求点赞投币关注等互动片段'),
    new SponsorCategoryOption('poi_highlight', '精彩看点', '视频最值得看的片段（跳到该处）'),
    new SponsorCategoryOption('intro', '开场', '与正片无关的开场动画 / 片头'),
    new SponsorCategoryOption('outro', '结尾', '片尾致谢 / 制作名单'),
    new SponsorCategoryOption('preview', '回顾 / 预告', '前情回顾或下集预告片段'),
    new SponsorCategoryOption('filler', '填充', '不影响理解的闲聊 / 无关片段'),
    new SponsorCategoryOption('music_offtopic', '音乐无关', '非正曲的音乐片段'),
];
export class SettingsDetailPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__section = new SynchedPropertySimpleOneWayPU(params.section, this, "section");
        this.__bottomHide = this.createStorageLink('muli_bottomHide', true, "bottomHide");
        this.__startTab = this.createStorageLink('muli_startTab', 0, "startTab");
        this.__cardLayout = this.createStorageLink('muli_cardLayout', 1, "cardLayout");
        this.__listVisible = this.createStorageLink('muli_listVisible', true, "listVisible");
        this.__listFollow = this.createStorageLink('muli_listFollow', true, "listFollow");
        this.__partitions = this.createStorageLink('muli_partitions', '', "partitions");
        this.__authorNameMode = this.createStorageLink(AppPrefs.KEY_AUTHOR_NAME_MODE, 0, "authorNameMode");
        this.__topImmersive = this.createStorageLink(AppPrefs.KEY_TOP_IMMERSIVE, true, "topImmersive");
        this.__topInsetColor = this.createStorageLink(AppPrefs.KEY_TOP_INSET_COLOR, 0, "topInsetColor");
        this.__recSave = this.createStorageLink(AppPrefs.KEY_REC_SAVE, true, "recSave");
        this.__recCountIndex = this.createStorageLink(AppPrefs.KEY_REC_COUNT, 0, "recCountIndex");
        this.__showVertical = this.createStorageLink(AppPrefs.KEY_SHOW_VERTICAL, false, "showVertical");
        this.__listTapRefresh = this.createStorageLink(AppPrefs.KEY_LIST_TAP_REFRESH, false, "listTapRefresh");
        this.__showIpLocation = this.createStorageLink(AppPrefs.KEY_SHOW_IP, true, "showIpLocation");
        this.__dynQuickRows = this.createStorageLink(AppPrefs.KEY_DYN_QUICK_ROWS, 0, "dynQuickRows");
        this.__recHideLive = this.createStorageLink(AppPrefs.KEY_REC_HIDE_LIVE, false, "recHideLive");
        this.__pipEnabled = this.createStorageLink(AppPrefs.KEY_PIP_ENABLED, true, "pipEnabled");
        this.__pipAutoEnter = this.createStorageLink(AppPrefs.KEY_PIP_AUTO_ENTER, false, "pipAutoEnter");
        this.__pipKeepPlaying = this.createStorageLink(AppPrefs.KEY_PIP_KEEP_PLAYING, true, "pipKeepPlaying");
        this.__pipDanmaku = this.createStorageLink(AppPrefs.KEY_PIP_DANMAKU, false, "pipDanmaku");
        this.__sbEnabled = this.createStorageLink(AppPrefs.KEY_SB_ENABLED, false, "sbEnabled");
        this.__autoPlay = this.createStorageLink(AppPrefs.KEY_AUTO_PLAY, false, "autoPlay");
        this.__sbConfigOpen = new ObservedPropertySimplePU(false, this, "sbConfigOpen");
        this.__sbCategories = new ObservedPropertySimplePU('sponsor,selfpromo,interaction', this, "sbCategories");
        this.__recFeed = this.createStorageLink(AppPrefs.KEY_REC_FEED, 0, "recFeed");
        this.__mobileAutoPlay = this.createStorageLink(AppPrefs.KEY_MOBILE_AUTO_PLAY, false, "mobileAutoPlay");
        this.__quickMenu = this.createStorageLink(AppPrefs.KEY_QUICK_MENU, true, "quickMenu");
        this.__briefAutoExpand = this.createStorageLink(AppPrefs.KEY_BRIEF_AUTO_EXPAND, false, "briefAutoExpand");
        this.__briefCopy = this.createStorageLink(AppPrefs.KEY_BRIEF_COPY, true, "briefCopy");
        this.__quality = new ObservedPropertySimplePU(0, this, "quality");
        this.__lockPos = new ObservedPropertySimplePU(0, this, "lockPos");
        this.__filterRecommend = new ObservedPropertySimplePU('', this, "filterRecommend");
        this.__filterDanmaku = new ObservedPropertySimplePU('', this, "filterDanmaku");
        this.__filterDialogVisible = new ObservedPropertySimplePU(false, this, "filterDialogVisible");
        this.__filterKey = new ObservedPropertySimplePU('', this, "filterKey");
        this.__filterDraft = new ObservedPropertySimplePU('', this, "filterDraft");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.scroller = new Scroller();
        this.prefs = new PlayerPrefs();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SettingsDetailPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.section === undefined) {
            this.__section.set(SECTION_APPEARANCE);
        }
        if (params.sbConfigOpen !== undefined) {
            this.sbConfigOpen = params.sbConfigOpen;
        }
        if (params.sbCategories !== undefined) {
            this.sbCategories = params.sbCategories;
        }
        if (params.quality !== undefined) {
            this.quality = params.quality;
        }
        if (params.lockPos !== undefined) {
            this.lockPos = params.lockPos;
        }
        if (params.filterRecommend !== undefined) {
            this.filterRecommend = params.filterRecommend;
        }
        if (params.filterDanmaku !== undefined) {
            this.filterDanmaku = params.filterDanmaku;
        }
        if (params.filterDialogVisible !== undefined) {
            this.filterDialogVisible = params.filterDialogVisible;
        }
        if (params.filterKey !== undefined) {
            this.filterKey = params.filterKey;
        }
        if (params.filterDraft !== undefined) {
            this.filterDraft = params.filterDraft;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
        if (params.prefs !== undefined) {
            this.prefs = params.prefs;
        }
    }
    updateStateVars(params: SettingsDetailPage_Params) {
        this.__section.reset(params.section);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__section.purgeDependencyOnElmtId(rmElmtId);
        this.__bottomHide.purgeDependencyOnElmtId(rmElmtId);
        this.__startTab.purgeDependencyOnElmtId(rmElmtId);
        this.__cardLayout.purgeDependencyOnElmtId(rmElmtId);
        this.__listVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__listFollow.purgeDependencyOnElmtId(rmElmtId);
        this.__partitions.purgeDependencyOnElmtId(rmElmtId);
        this.__authorNameMode.purgeDependencyOnElmtId(rmElmtId);
        this.__topImmersive.purgeDependencyOnElmtId(rmElmtId);
        this.__topInsetColor.purgeDependencyOnElmtId(rmElmtId);
        this.__recSave.purgeDependencyOnElmtId(rmElmtId);
        this.__recCountIndex.purgeDependencyOnElmtId(rmElmtId);
        this.__showVertical.purgeDependencyOnElmtId(rmElmtId);
        this.__listTapRefresh.purgeDependencyOnElmtId(rmElmtId);
        this.__showIpLocation.purgeDependencyOnElmtId(rmElmtId);
        this.__dynQuickRows.purgeDependencyOnElmtId(rmElmtId);
        this.__recHideLive.purgeDependencyOnElmtId(rmElmtId);
        this.__pipEnabled.purgeDependencyOnElmtId(rmElmtId);
        this.__pipAutoEnter.purgeDependencyOnElmtId(rmElmtId);
        this.__pipKeepPlaying.purgeDependencyOnElmtId(rmElmtId);
        this.__pipDanmaku.purgeDependencyOnElmtId(rmElmtId);
        this.__sbEnabled.purgeDependencyOnElmtId(rmElmtId);
        this.__autoPlay.purgeDependencyOnElmtId(rmElmtId);
        this.__sbConfigOpen.purgeDependencyOnElmtId(rmElmtId);
        this.__sbCategories.purgeDependencyOnElmtId(rmElmtId);
        this.__recFeed.purgeDependencyOnElmtId(rmElmtId);
        this.__mobileAutoPlay.purgeDependencyOnElmtId(rmElmtId);
        this.__quickMenu.purgeDependencyOnElmtId(rmElmtId);
        this.__briefAutoExpand.purgeDependencyOnElmtId(rmElmtId);
        this.__briefCopy.purgeDependencyOnElmtId(rmElmtId);
        this.__quality.purgeDependencyOnElmtId(rmElmtId);
        this.__lockPos.purgeDependencyOnElmtId(rmElmtId);
        this.__filterRecommend.purgeDependencyOnElmtId(rmElmtId);
        this.__filterDanmaku.purgeDependencyOnElmtId(rmElmtId);
        this.__filterDialogVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__filterKey.purgeDependencyOnElmtId(rmElmtId);
        this.__filterDraft.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__section.aboutToBeDeleted();
        this.__bottomHide.aboutToBeDeleted();
        this.__startTab.aboutToBeDeleted();
        this.__cardLayout.aboutToBeDeleted();
        this.__listVisible.aboutToBeDeleted();
        this.__listFollow.aboutToBeDeleted();
        this.__partitions.aboutToBeDeleted();
        this.__authorNameMode.aboutToBeDeleted();
        this.__topImmersive.aboutToBeDeleted();
        this.__topInsetColor.aboutToBeDeleted();
        this.__recSave.aboutToBeDeleted();
        this.__recCountIndex.aboutToBeDeleted();
        this.__showVertical.aboutToBeDeleted();
        this.__listTapRefresh.aboutToBeDeleted();
        this.__showIpLocation.aboutToBeDeleted();
        this.__dynQuickRows.aboutToBeDeleted();
        this.__recHideLive.aboutToBeDeleted();
        this.__pipEnabled.aboutToBeDeleted();
        this.__pipAutoEnter.aboutToBeDeleted();
        this.__pipKeepPlaying.aboutToBeDeleted();
        this.__pipDanmaku.aboutToBeDeleted();
        this.__sbEnabled.aboutToBeDeleted();
        this.__autoPlay.aboutToBeDeleted();
        this.__sbConfigOpen.aboutToBeDeleted();
        this.__sbCategories.aboutToBeDeleted();
        this.__recFeed.aboutToBeDeleted();
        this.__mobileAutoPlay.aboutToBeDeleted();
        this.__quickMenu.aboutToBeDeleted();
        this.__briefAutoExpand.aboutToBeDeleted();
        this.__briefCopy.aboutToBeDeleted();
        this.__quality.aboutToBeDeleted();
        this.__lockPos.aboutToBeDeleted();
        this.__filterRecommend.aboutToBeDeleted();
        this.__filterDanmaku.aboutToBeDeleted();
        this.__filterDialogVisible.aboutToBeDeleted();
        this.__filterKey.aboutToBeDeleted();
        this.__filterDraft.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    /** 分区：appearance / player / playpage */
    private __section: SynchedPropertySimpleOneWayPU<string>;
    get section() {
        return this.__section.get();
    }
    set section(newValue: string) {
        this.__section.set(newValue);
    }
    private __bottomHide: ObservedPropertyAbstractPU<boolean>;
    get bottomHide() {
        return this.__bottomHide.get();
    }
    set bottomHide(newValue: boolean) {
        this.__bottomHide.set(newValue);
    }
    private __startTab: ObservedPropertyAbstractPU<number>;
    get startTab() {
        return this.__startTab.get();
    }
    set startTab(newValue: number) {
        this.__startTab.set(newValue);
    }
    private __cardLayout: ObservedPropertyAbstractPU<number>;
    get cardLayout() {
        return this.__cardLayout.get();
    }
    set cardLayout(newValue: number) {
        this.__cardLayout.set(newValue);
    }
    private __listVisible: ObservedPropertyAbstractPU<boolean>;
    get listVisible() {
        return this.__listVisible.get();
    }
    set listVisible(newValue: boolean) {
        this.__listVisible.set(newValue);
    }
    private __listFollow: ObservedPropertyAbstractPU<boolean>;
    get listFollow() {
        return this.__listFollow.get();
    }
    set listFollow(newValue: boolean) {
        this.__listFollow.set(newValue);
    }
    private __partitions: ObservedPropertyAbstractPU<string>;
    get partitions() {
        return this.__partitions.get();
    }
    set partitions(newValue: string) {
        this.__partitions.set(newValue);
    }
    private __authorNameMode: ObservedPropertyAbstractPU<number>;
    get authorNameMode() {
        return this.__authorNameMode.get();
    }
    set authorNameMode(newValue: number) {
        this.__authorNameMode.set(newValue);
    }
    private __topImmersive: ObservedPropertyAbstractPU<boolean>;
    get topImmersive() {
        return this.__topImmersive.get();
    }
    set topImmersive(newValue: boolean) {
        this.__topImmersive.set(newValue);
    }
    private __topInsetColor: ObservedPropertyAbstractPU<number>;
    get topInsetColor() {
        return this.__topInsetColor.get();
    }
    set topInsetColor(newValue: number) {
        this.__topInsetColor.set(newValue);
    }
    private __recSave: ObservedPropertyAbstractPU<boolean>;
    get recSave() {
        return this.__recSave.get();
    }
    set recSave(newValue: boolean) {
        this.__recSave.set(newValue);
    }
    private __recCountIndex: ObservedPropertyAbstractPU<number>;
    get recCountIndex() {
        return this.__recCountIndex.get();
    }
    set recCountIndex(newValue: number) {
        this.__recCountIndex.set(newValue);
    }
    private __showVertical: ObservedPropertyAbstractPU<boolean>;
    get showVertical() {
        return this.__showVertical.get();
    }
    set showVertical(newValue: boolean) {
        this.__showVertical.set(newValue);
    }
    private __listTapRefresh: ObservedPropertyAbstractPU<boolean>;
    get listTapRefresh() {
        return this.__listTapRefresh.get();
    }
    set listTapRefresh(newValue: boolean) {
        this.__listTapRefresh.set(newValue);
    }
    /** 全局显示 IP 属地（V2.1.2，默认开） */
    private __showIpLocation: ObservedPropertyAbstractPU<boolean>;
    get showIpLocation() {
        return this.__showIpLocation.get();
    }
    set showIpLocation(newValue: boolean) {
        this.__showIpLocation.set(newValue);
    }
    /** 动态页快捷入口行数（V2.1.2）：0 = 1 行，1 = 2 行 */
    private __dynQuickRows: ObservedPropertyAbstractPU<number>;
    get dynQuickRows() {
        return this.__dynQuickRows.get();
    }
    set dynQuickRows(newValue: number) {
        this.__dynQuickRows.set(newValue);
    }
    /** 推荐流过滤直播卡（V2.1.4，默认关） */
    private __recHideLive: ObservedPropertyAbstractPU<boolean>;
    get recHideLive() {
        return this.__recHideLive.get();
    }
    set recHideLive(newValue: boolean) {
        this.__recHideLive.set(newValue);
    }
    /** 画中画四开关（V2.1.3 补充）：与播放区「设置 - 画中画」共享同一批 key，任一处改另一处即时同步 */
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
    /** 空降助手总开关（V2.2.1，默认关） */
    private __sbEnabled: ObservedPropertyAbstractPU<boolean>;
    get sbEnabled() {
        return this.__sbEnabled.get();
    }
    set sbEnabled(newValue: boolean) {
        this.__sbEnabled.set(newValue);
    }
    /** 视频自动播放（V2.2.3）：与播放页设置面板、竖屏模式设置面板共用同一开关 */
    private __autoPlay: ObservedPropertyAbstractPU<boolean>;
    get autoPlay() {
        return this.__autoPlay.get();
    }
    set autoPlay(newValue: boolean) {
        this.__autoPlay.set(newValue);
    }
    /** 空降助手配置展开态（V2.2.1）：点「去配置」展开分类开关卡 */
    private __sbConfigOpen: ObservedPropertySimplePU<boolean>;
    get sbConfigOpen() {
        return this.__sbConfigOpen.get();
    }
    set sbConfigOpen(newValue: boolean) {
        this.__sbConfigOpen.set(newValue);
    }
    /** 空降助手启用分类（V2.2.1）：逗号分隔串，镜像 PlayerPrefs.sbCategories */
    private __sbCategories: ObservedPropertySimplePU<string>;
    get sbCategories() {
        return this.__sbCategories.get();
    }
    set sbCategories(newValue: string) {
        this.__sbCategories.set(newValue);
    }
    /** 视频推荐流来源（V2.2.1）：0 = 手机端，1 = Web端 */
    private __recFeed: ObservedPropertyAbstractPU<number>;
    get recFeed() {
        return this.__recFeed.get();
    }
    set recFeed(newValue: number) {
        this.__recFeed.set(newValue);
    }
    /** 移动网络下允许自动播放（V2.2.3 二次补充）：默认关闭 */
    private __mobileAutoPlay: ObservedPropertyAbstractPU<boolean>;
    get mobileAutoPlay() {
        return this.__mobileAutoPlay.get();
    }
    set mobileAutoPlay(newValue: boolean) {
        this.__mobileAutoPlay.set(newValue);
    }
    /** 快捷操作三项（V2.1.6）：长按菜单 / 简介自动展开 / 简介可复制 */
    private __quickMenu: ObservedPropertyAbstractPU<boolean>;
    get quickMenu() {
        return this.__quickMenu.get();
    }
    set quickMenu(newValue: boolean) {
        this.__quickMenu.set(newValue);
    }
    private __briefAutoExpand: ObservedPropertyAbstractPU<boolean>;
    get briefAutoExpand() {
        return this.__briefAutoExpand.get();
    }
    set briefAutoExpand(newValue: boolean) {
        this.__briefAutoExpand.set(newValue);
    }
    private __briefCopy: ObservedPropertyAbstractPU<boolean>;
    get briefCopy() {
        return this.__briefCopy.get();
    }
    set briefCopy(newValue: boolean) {
        this.__briefCopy.set(newValue);
    }
    /** 播放器偏好（与播放页共用同一个 preferences store，两边改一处即同步） */
    private __quality: ObservedPropertySimplePU<number>;
    get quality() {
        return this.__quality.get();
    }
    set quality(newValue: number) {
        this.__quality.set(newValue);
    }
    /** 全屏模式锁定图标位置（V2.2.3 补充）：0 左侧 / 1 右侧 */
    private __lockPos: ObservedPropertySimplePU<number>;
    get lockPos() {
        return this.__lockPos.get();
    }
    set lockPos(newValue: number) {
        this.__lockPos.set(newValue);
    }
    private __filterRecommend: ObservedPropertySimplePU<string>;
    get filterRecommend() {
        return this.__filterRecommend.get();
    }
    set filterRecommend(newValue: string) {
        this.__filterRecommend.set(newValue);
    }
    private __filterDanmaku: ObservedPropertySimplePU<string>;
    get filterDanmaku() {
        return this.__filterDanmaku.get();
    }
    set filterDanmaku(newValue: string) {
        this.__filterDanmaku.set(newValue);
    }
    /** 过滤词编辑浮层：recommend / danmaku */
    private __filterDialogVisible: ObservedPropertySimplePU<boolean>;
    get filterDialogVisible() {
        return this.__filterDialogVisible.get();
    }
    set filterDialogVisible(newValue: boolean) {
        this.__filterDialogVisible.set(newValue);
    }
    private __filterKey: ObservedPropertySimplePU<string>;
    get filterKey() {
        return this.__filterKey.get();
    }
    set filterKey(newValue: string) {
        this.__filterKey.set(newValue);
    }
    private __filterDraft: ObservedPropertySimplePU<string>;
    get filterDraft() {
        return this.__filterDraft.get();
    }
    set filterDraft(newValue: string) {
        this.__filterDraft.set(newValue);
    }
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private scroller: Scroller;
    /** 播放器偏好实例：与播放页共用同一个 preferences store */
    private prefs: PlayerPrefs;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        PlayerPrefs.load(this.context()).then((prefs: PlayerPrefs) => {
            this.prefs = prefs;
            this.quality = prefs.quality;
            this.lockPos = prefs.lockPos;
            this.filterRecommend = prefs.filterRecommend;
            this.filterDanmaku = prefs.filterDanmaku;
            this.sbCategories = prefs.sbCategories;
        }).catch(() => {
            // 读取失败按默认档位渲染
        });
    }
    /** 写播放器偏好：与播放页设置面板同一套字段与磁盘 key */
    private savePlayer(key: string, value: number | string): void {
        this.prefs.save(this.context(), key, value);
    }
    /** 空降分类是否已启用（V2.2.1） */
    private sbCategoryOn(key: string): boolean {
        return PlayerPrefs.sbCategoryList(this.sbCategories).indexOf(key) >= 0;
    }
    /** 切换空降分类：写回 PlayerPrefs 并广播 tick，播放页据此重拉片段 */
    private toggleSbCategory(key: string): void {
        const list: Array<string> = PlayerPrefs.sbCategoryList(this.sbCategories);
        const idx: number = list.indexOf(key);
        if (idx >= 0) {
            list.splice(idx, 1);
        }
        else {
            list.push(key);
        }
        this.sbCategories = list.join(',');
        this.savePlayer('sbCategories', this.sbCategories);
        AppStorage.setOrCreate('muli_sbTick', (AppStorage.get<number>('muli_sbTick') ?? 0) + 1);
    }
    /** 空降分类开关行（V2.2.1）：名称 + 小字说明 + 右侧开关 */
    sbCategoryRow(cat: SponsorCategoryOption, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ left: 14, right: 14 });
            Row.height(ROW_HEIGHT);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.alignItems(HorizontalAlign.Start);
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(cat.label);
            Text.fontSize(15);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(cat.desc);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.margin({ top: 2 });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Toggle.create({ type: ToggleType.Switch, isOn: this.sbCategoryOn(cat.key) });
            Toggle.selectedColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Toggle.onChange((on: boolean) => {
                const already: boolean = this.sbCategoryOn(cat.key);
                if (on !== already) {
                    this.toggleSbCategory(cat.key);
                }
            });
        }, Toggle);
        Toggle.pop();
        Row.pop();
    }
    /** 打开过滤词编辑浮层 */
    private openFilterEditor(key: string): void {
        this.filterKey = key;
        this.filterDraft = key === 'recommend' ? this.filterRecommend : this.filterDanmaku;
        this.filterDialogVisible = true;
    }
    /** 保存过滤词（中文逗号分隔，原样存，解析交给 PlayerPrefs.keywords） */
    private applyFilterEditor(): void {
        const text: string = this.filterDraft.trim();
        if (this.filterKey === 'recommend') {
            this.filterRecommend = text;
            this.prefs.filterRecommend = text;
            this.savePlayer('filterRecommend', text);
        }
        else {
            this.filterDanmaku = text;
            this.prefs.filterDanmaku = text;
            this.savePlayer('filterDanmaku', text);
        }
        this.filterDialogVisible = false;
        const count: number = PlayerPrefs.keywords(text).length;
        this.toast(count > 0 ? `已保存 ${count} 个过滤词` : '过滤词已清空');
    }
    private context(): common.UIAbilityContext {
        return this.getUIContext().getHostContext() as common.UIAbilityContext;
    }
    private toast(text: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: text, duration: 1600 });
        }
        catch (err) {
            // 提示失败不影响设置本身
        }
    }
    private toggle(key: string, value: boolean): void {
        // 先写 AppStorage（@StorageLink 订阅者即时刷新），再落盘
        AppStorage.setOrCreate(key, value);
        AppPrefs.save(this.context(), key, value);
    }
    private pickNumber(key: string, value: number): void {
        AppStorage.setOrCreate(key, value);
        AppPrefs.save(this.context(), key, value);
    }
    /** 分区勾选：至少保留一个，结果按注册表顺序归一后存储 */
    private togglePartition(key: string): void {
        const picked: Array<string> = ChannelRegistry.splitKeys(this.partitions);
        const index: number = picked.indexOf(key);
        if (index >= 0) {
            if (picked.length <= 1) {
                this.toast('至少保留一个分区');
                return;
            }
            picked.splice(index, 1);
        }
        else {
            picked.push(key);
        }
        const ordered: Array<string> = [];
        for (let i = 0; i < ChannelRegistry.HOME_CHANNELS.length; i++) {
            const channel: Channel = ChannelRegistry.HOME_CHANNELS[i];
            if (picked.indexOf(channel.key) >= 0) {
                ordered.push(channel.key);
            }
        }
        this.partitions = ordered.join(',');
        AppPrefs.save(this.context(), AppPrefs.KEY_PARTITIONS, this.partitions);
    }
    private partitionRows(): number {
        return Math.ceil(ChannelRegistry.count() / PARTITION_COLUMNS);
    }
    /** 二级页标题：按分区取 */
    private pageTitle(): string {
        if (this.section === SECTION_PLAYER) {
            return '播放设置';
        }
        if (this.section === SECTION_SECTIONS) {
            return '版块设置';
        }
        if (this.section === SECTION_ACCESSIBILITY) {
            return '辅助功能';
        }
        return '通用设置';
    }
    // ---------- 通用行 ----------
    sectionLabel(text: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(text);
            Text.width('100%');
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ left: PAGE_PADDING + 4, top: 18, bottom: 6 });
        }, Text);
        Text.pop();
    }
    rowDivider(isLast: boolean, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (!isLast) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Divider.create();
                        Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Divider.strokeWidth(0.5);
                        Divider.margin({ left: 14 });
                    }, Divider);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
    }
    toggleRow(title: string, hint: string, key: string, checked: boolean, isLast: boolean, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ left: 14, right: 14, top: 10, bottom: 10 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.fontSize(15);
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
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(2);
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
                this.toggle(key, value);
            });
        }, Toggle);
        Toggle.pop();
        Row.pop();
        this.rowDivider.bind(this)(isLast);
        Column.pop();
    }
    /**
     * 下拉选项：交给系统 Menu 渲染（鸿蒙原生菜单样式），不再就地展开。
     * MenuItem 的 selected 会给选中项打系统勾选标记。
     */
    optionMenu(key: string, options: Array<string>, currentLabel: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Menu.create();
        }, Menu);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const label = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    MenuItem.create({ content: label });
                    MenuItem.selected(label === currentLabel);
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
    menuRow(title: string, hint: string, key: string, currentLabel: string, options: Array<string>, isLast: boolean, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ left: 14, right: 14, top: 10, bottom: 10 });
            Row.alignItems(VerticalAlign.Center);
            Row.bindMenu({ builder: () => {
                    this.optionMenu.call(this, key, options, currentLabel);
                } }, {
                placement: Placement.BottomRight
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.fontSize(15);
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
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(2);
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
            Text.create(currentLabel);
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
            SymbolGlyph.margin({ left: 4 });
        }, SymbolGlyph);
        Row.pop();
        this.rowDivider.bind(this)(isLast);
        Column.pop();
    }
    navRow(title: string, hint: string, isLast: boolean, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ left: 14, right: 14, top: 10, bottom: 10 });
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.toast(`${title}：详细设置在播放页「设置」中调整`);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.fontSize(15);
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
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(2);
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
            SymbolGlyph.create({ "id": 125832664, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.rowDivider.bind(this)(isLast);
        Column.pop();
    }
    /**
     * 播放质量行。
     *
     * 必须写成专用 Builder、在内部直接读 @State quality：
     * @Builder 的「值传参」不具备响应式，把档位文字当参数传进来，改完档位那一行不会刷新。
     */
    qualityRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ left: 14, right: 14, top: 10, bottom: 10 });
            Row.alignItems(VerticalAlign.Center);
            Row.bindMenu({ builder: () => {
                    this.optionMenu.call(this, 'quality', PlayerPrefs.QUALITY_LABELS, PlayerPrefs.QUALITY_LABELS[this.qualityIndex()]);
                } }, {
                placement: Placement.BottomRight
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('播放质量');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('档位与播放页设置同步；未登录时服务端可能回落到 720P');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(PlayerPrefs.QUALITY_LABELS[this.qualityIndex()]);
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
            SymbolGlyph.margin({ left: 4 });
        }, SymbolGlyph);
        Row.pop();
        this.rowDivider.bind(this)(false);
        Column.pop();
    }
    /** 全屏模式锁定位置行（V2.2.3 补充）：默认左侧 */
    lockPosRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ left: 14, right: 14, top: 10, bottom: 10 });
            Row.alignItems(VerticalAlign.Center);
            Row.bindMenu({ builder: () => {
                    this.optionMenu.call(this, 'lockPos', PlayerPrefs.LOCK_POS_LABELS, PlayerPrefs.LOCK_POS_LABELS[Math.max(0, Math.min(PlayerPrefs.LOCK_POS_LABELS.length - 1, this.lockPos))]);
                } }, {
                placement: Placement.BottomRight
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('全屏模式锁定位置');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('全屏播放时锁定图标显示在左侧或右侧');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(PlayerPrefs.LOCK_POS_LABELS[Math.max(0, Math.min(PlayerPrefs.LOCK_POS_LABELS.length - 1, this.lockPos))]);
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
            SymbolGlyph.margin({ left: 4 });
        }, SymbolGlyph);
        Row.pop();
        this.rowDivider.bind(this)(false);
        Column.pop();
    }
    /** 下拉刷新数目行：同上，内部读 @State，改完立刻刷新 */
    recCountRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ left: 14, right: 14, top: 10, bottom: 10 });
            Row.alignItems(VerticalAlign.Center);
            Row.bindMenu({ builder: () => {
                    this.optionMenu.call(this, AppPrefs.KEY_REC_COUNT, AppPrefs.REC_COUNT_LABELS, AppPrefs.recCountLabel(this.recCountIndex));
                } }, {
                placement: Placement.BottomRight
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('下拉刷新数目');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('每次下拉刷新拉取多少条');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(AppPrefs.recCountLabel(this.recCountIndex));
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
            SymbolGlyph.margin({ left: 4 });
        }, SymbolGlyph);
        Row.pop();
        this.rowDivider.bind(this)(false);
        Column.pop();
    }
    /** 过滤词当前值：Builder 内部读取，保证保存后立刻回显 */
    private rowValue(key: string): string {
        return key === 'recommend' ? this.filterSummary(this.filterRecommend)
            : this.filterSummary(this.filterDanmaku);
    }
    /** 文本输入型设置行：右侧显示当前值摘要，点击打开编辑浮层 */
    textRow(title: string, hint: string, key: string, isLast: boolean, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ left: 14, right: 14, top: 10, bottom: 10 });
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.openFilterEditor(key);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(title);
            Text.fontSize(15);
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
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(2);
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
            Text.create(this.rowValue(key).length > 0 ? this.rowValue(key) : '未设置');
            Text.fontSize(12);
            Text.fontColor(this.rowValue(key).length > 0
                ? { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.constraintSize({ maxWidth: '42%' });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832664, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.rowDivider.bind(this)(isLast);
        Column.pop();
    }
    private onPick(key: string, index: number): void {
        if (key === 'quality') {
            this.quality = PlayerPrefs.QUALITIES[index];
            this.prefs.quality = this.quality;
            this.savePlayer('quality', this.quality);
            return;
        }
        if (key === 'lockPos') {
            this.lockPos = index;
            this.prefs.lockPos = index;
            this.savePlayer('lockPos', index);
            return;
        }
        if (key === AppPrefs.KEY_REC_COUNT) {
            this.recCountIndex = index;
            this.pickNumber(AppPrefs.KEY_REC_COUNT, index);
            return;
        }
        if (key === AppPrefs.KEY_START_TAB) {
            this.startTab = index;
            this.pickNumber(AppPrefs.KEY_START_TAB, index);
            if (!AppPrefs.startTabAvailable(index)) {
                this.toast(`${AppPrefs.startTabLabel(index)}版块待建设，启动后进入首页`);
            }
            return;
        }
        if (key === AppPrefs.KEY_CARD_LAYOUT) {
            this.cardLayout = index;
            this.pickNumber(AppPrefs.KEY_CARD_LAYOUT, index);
            return;
        }
        if (key === AppPrefs.KEY_AUTHOR_NAME_MODE) {
            this.authorNameMode = index;
            this.pickNumber(AppPrefs.KEY_AUTHOR_NAME_MODE, index);
            return;
        }
        if (key === AppPrefs.KEY_TOP_INSET_COLOR) {
            this.topInsetColor = index;
            this.pickNumber(AppPrefs.KEY_TOP_INSET_COLOR, index);
            return;
        }
        if (key === AppPrefs.KEY_DYN_QUICK_ROWS) {
            this.dynQuickRows = index;
            this.pickNumber(AppPrefs.KEY_DYN_QUICK_ROWS, index);
            return;
        }
        if (key === AppPrefs.KEY_REC_FEED) {
            const prev: number = this.recFeed;
            this.recFeed = index;
            this.pickNumber(AppPrefs.KEY_REC_FEED, index);
            if (prev !== index) {
                // 来源切换后清掉首页缓存并广播刷新（首页 @StorageLink 订阅 tick）
                AppStorage.setOrCreate('muli_recFeedTick', (AppStorage.get<number>('muli_recFeedTick') ?? 0) + 1);
                this.toast('已切换推荐流来源，回到首页自动刷新');
            }
        }
    }
    // ---------- 分组 ----------
    /** 外观 · 通用设置：全局观感与通用行为 */
    appearanceGroup(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.toggleRow.bind(this)('底部隐藏', '关闭后，底部栏将常驻页面。', AppPrefs.KEY_BOTTOM_HIDE, this.bottomHide, false);
        this.menuRow.bind(this)('默认启动页', '只改每次启动进入哪个版块，不改底部栏入口位置', AppPrefs.KEY_START_TAB, AppPrefs.startTabLabel(this.startTab), AppPrefs.START_TAB_LABELS, false);
        this.menuRow.bind(this)('UP 主过长名称', '视频卡里 UP 名超出可见宽度时的处理方式', AppPrefs.KEY_AUTHOR_NAME_MODE, AppPrefs.authorNameLabel(this.authorNameMode), AppPrefs.AUTHOR_NAME_LABELS, false);
        this.toggleRow.bind(this)('全局显示 IP 属地', '关闭后全局不再显示个人及其他用户 IP 属地。', AppPrefs.KEY_SHOW_IP, this.showIpLocation, false);
        this.toggleRow.bind(this)('播放区顶部沉浸', '默认沉浸到系统状态栏，关闭后顶部状态栏会添加黑色条作为增量。', AppPrefs.KEY_TOP_IMMERSIVE, this.topImmersive, false);
        this.menuRow.bind(this)('增量颜色', '仅在关闭「播放区顶部沉浸」时生效', AppPrefs.KEY_TOP_INSET_COLOR, AppPrefs.topInsetLabel(this.topInsetColor), AppPrefs.TOP_INSET_LABELS, true);
        Column.pop();
    }
    /**
     * 快捷操作（V2.1.6）：只在特定场景改变交互方式的三项。
     *
     * 单独一张卡而不是塞进「外观」里 —— 它们改的是「长按 / 展开 / 复制」这类操作习惯，
     * 和外观观感不是一类；三项都即时生效，不需要重启。
     */
    quickActionGroup(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.toggleRow.bind(this)('推荐页长按悬浮弹窗', '开启后可在推荐页长按卡片进行快捷操作', AppPrefs.KEY_QUICK_MENU, this.quickMenu, false);
        this.toggleRow.bind(this)('横屏模式简介自动展开', '开启后进入横屏视频区简介区域自动展开', AppPrefs.KEY_BRIEF_AUTO_EXPAND, this.briefAutoExpand, false);
        this.toggleRow.bind(this)('横屏模式简介内容自由复制', '开启后对简介内容可自由选择复制', AppPrefs.KEY_BRIEF_COPY, this.briefCopy, true);
        Column.pop();
    }
    /**
     * 动态版块（V2.1.3）：与推荐版块平级的独立分组，只放动态页展示项。
     *
     * 之前是「播放器」里的 linkRow → 单独的二级页（SECTION_DYNAMIC），
     * 规格要求合成为一页，所以收敛成一行下拉，说明文字一并去掉。
     */
    dynamicGroup(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.menuRow.bind(this)('快捷入口行数', '', AppPrefs.KEY_DYN_QUICK_ROWS, AppPrefs.dynQuickRowLabel(this.dynQuickRows), AppPrefs.DYN_QUICK_ROW_LABELS, true);
        Column.pop();
    }
    /**
     * 播放器分组（V2.1.0）。
     *
     * - 播放质量：档位与播放页设置面板共用 PlayerPrefs.QUALITIES，任一处修改两边同步；
     * - 播放行为：V2.1.3 起换成画中画四个开关（原来的 navRow 占位已删），
     *   与播放区「设置 - 画中画」共用 AppStorage key，任一处改动另一处即时同步；
     * - 过滤词拆成两条：推荐视频过滤（标题命中即不推荐）、视频弹幕过滤（命中不上屏）；
     * - 卡片布局保持原条目。动态页展示项已移到下面的「动态版块」分组。
     */
    playerGroup(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.qualityRow.bind(this)();
        this.lockPosRow.bind(this)();
        this.toggleRow.bind(this)('视频自动播放', '开启后，进入视频后自动播放', AppPrefs.KEY_AUTO_PLAY, this.autoPlay, false);
        this.toggleRow.bind(this)('移动网络下允许播放', '开启后移动网络也会自动播放，注意流量使用', AppPrefs.KEY_MOBILE_AUTO_PLAY, this.mobileAutoPlay, true);
        Column.pop();
    }
    /** 画中画分组（V2.2.3 二次补充） */
    pipGroup(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.toggleRow.bind(this)('后台画中画', '关闭后不再进入小窗，切到后台也不会继续播放', AppPrefs.KEY_PIP_ENABLED, this.pipEnabled, false);
        this.toggleRow.bind(this)('回到桌面或切换应用自动画中画', '开启后自动开启画中画，否则为手动开启。', AppPrefs.KEY_PIP_AUTO_ENTER, this.pipAutoEnter, false);
        this.toggleRow.bind(this)('进入/退出画中画不自动暂停', '关闭后，进入或退出画中画时视频自动暂停', AppPrefs.KEY_PIP_KEEP_PLAYING, this.pipKeepPlaying, false);
        this.toggleRow.bind(this)('画中画显示弹幕', '开启后，画中画将显示视频弹幕（占位，后续版本接入）', AppPrefs.KEY_PIP_DANMAKU, this.pipDanmaku, true);
        Column.pop();
    }
    /** 过滤词分组（V2.2.3 二次补充） */
    filterGroup(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.textRow.bind(this)('推荐视频过滤', '关键词以中文逗号「，」隔开，标题命中的视频不再推荐', 'recommend', false);
        this.textRow.bind(this)('视频弹幕过滤', '关键词以中文逗号「，」隔开，命中的弹幕不会显示', 'danmaku', true);
        Column.pop();
    }
    /** 杂项分组（V2.2.3 二次补充）：占位，后续版本补充 */
    miscGroup(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.constraintSize({ minHeight: ROW_HEIGHT });
            Row.padding({ left: 14, right: 14, top: 10, bottom: 10 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('更多设置');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('占位，后续版本补充');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        Column.pop();
    }
    /** 推荐分组：卡片布局 / 下拉刷新保存 / 刷新数目 / 视频展示（竖屏化视频混排）/ 直播卡片 */
    recommendGroup(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.menuRow.bind(this)('卡片布局', '推荐页即时生效', AppPrefs.KEY_CARD_LAYOUT, AppPrefs.cardLayoutLabel(this.cardLayout), AppPrefs.CARD_LAYOUT_LABELS, false);
        this.toggleRow.bind(this)('下拉刷新内容保存', '关闭后，下拉刷新不再保存前置内容', AppPrefs.KEY_REC_SAVE, this.recSave, false);
        this.recCountRow.bind(this)();
        this.toggleRow.bind(this)('竖屏视频展示', '开启后竖屏化视频也会在推荐页其他视频混乱展示，并在播放量数前标注「竖屏」', AppPrefs.KEY_SHOW_VERTICAL, this.showVertical, false);
        this.toggleRow.bind(this)('直播卡片不混入', '开启后，直播有关卡片不混入推荐页', AppPrefs.KEY_REC_HIDE_LIVE, this.recHideLive, true);
        Column.pop();
    }
    /** 过滤词摘要：超过一行时截断并且数出条数 */
    private filterSummary(text: string): string {
        const words: Array<string> = PlayerPrefs.keywords(text);
        if (words.length === 0) {
            return '';
        }
        return words.length > 2 ? `${words[0]}、${words[1]} 等 ${words.length} 个` : words.join('、');
    }
    private qualityIndex(): number {
        const index: number = PlayerPrefs.QUALITIES.indexOf(this.quality);
        return index < 0 ? 0 : index;
    }
    /** 过滤词编辑浮层：文本输入式，中文逗号分隔 */
    filterEditor(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.filterDialogVisible) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Stack.create({ alignContent: Alignment.Center });
                        Stack.width('100%');
                        Stack.height('100%');
                    }, Stack);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                        Column.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Column.onClick(() => {
                            this.filterDialogVisible = false;
                        });
                    }, Column);
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 12 });
                        Column.width('86%');
                        Column.padding(16);
                        Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Column.borderRadius(16);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.filterKey === 'recommend' ? '推荐视频过滤' : '视频弹幕过滤');
                        Text.fontSize(16);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.width('100%');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.filterKey === 'recommend'
                            ? '标题包含任一关键词的视频将不再出现在播放页推荐中'
                            : '正文包含任一关键词的弹幕将不再上屏');
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.width('100%');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextInput.create({ text: this.filterDraft, placeholder: '例如：广告，剧透，标题党' });
                        TextInput.width('100%');
                        TextInput.height(44);
                        TextInput.fontSize(14);
                        TextInput.padding({ left: 12, right: 12 });
                        TextInput.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        TextInput.borderRadius(10);
                        TextInput.onChange((value: string) => {
                            this.filterDraft = value;
                        });
                    }, TextInput);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`已识别 ${PlayerPrefs.keywords(this.filterDraft).length} 个关键词（用中文逗号隔开）`);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.width('100%');
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 10 });
                        Row.width('100%');
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('清空');
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.layoutWeight(1);
                        Text.textAlign(TextAlign.Center);
                        Text.padding({ top: 9, bottom: 9 });
                        Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(18);
                        Text.onClick(() => {
                            this.filterDraft = '';
                        });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('保存');
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.layoutWeight(1);
                        Text.textAlign(TextAlign.Center);
                        Text.padding({ top: 9, bottom: 9 });
                        Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(18);
                        Text.onClick(() => {
                            this.applyFilterEditor();
                        });
                    }, Text);
                    Text.pop();
                    Row.pop();
                    Column.pop();
                    Stack.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
    }
    partitionGrid(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding({ left: 14, right: 14, top: 12, bottom: 14 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Grid.create();
            Grid.columnsTemplate('1fr 1fr 1fr 1fr');
            Grid.columnsGap(PARTITION_GAP);
            Grid.rowsGap(PARTITION_GAP);
            Grid.width('100%');
            Grid.height(this.partitionRows() * PARTITION_CELL_HEIGHT + (this.partitionRows() - 1) * PARTITION_GAP);
        }, Grid);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const channel = _item;
                {
                    const itemCreation2 = (elmtId, isInitialRender) => {
                        GridItem.create(() => { }, false);
                    };
                    const observedDeepRender = () => {
                        this.observeComponentCreation2(itemCreation2, GridItem);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Column.create();
                            Column.width('100%');
                            Column.height(PARTITION_CELL_HEIGHT);
                            Column.justifyContent(FlexAlign.Center);
                            Column.backgroundColor(ChannelRegistry.isSelected(this.partitions, channel.key)
                                ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                            Column.borderRadius(10);
                            Column.border({
                                width: ChannelRegistry.isSelected(this.partitions, channel.key) ? 1.5 : 0.5,
                                color: ChannelRegistry.isSelected(this.partitions, channel.key)
                                    ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }
                            });
                            Column.onClick(() => {
                                this.togglePartition(channel.key);
                            });
                        }, Column);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(channel.label);
                            Text.fontSize(13);
                            Text.fontColor(ChannelRegistry.isSelected(this.partitions, channel.key)
                                ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                            Text.maxLines(1);
                        }, Text);
                        Text.pop();
                        Column.pop();
                        GridItem.pop();
                    };
                    observedDeepRender();
                }
            };
            this.forEachUpdateFunction(elmtId, ChannelRegistry.HOME_CHANNELS, forEachItemGenFunction, (channel: Channel) => channel.key, false, false);
        }, ForEach);
        ForEach.pop();
        Grid.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`已展示 ${ChannelRegistry.selectedCount(this.partitions)} / ${ChannelRegistry.count()} 个分区，点击方块加边框表示展示`);
            Text.width('100%');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.margin({ top: 10 });
        }, Text);
        Text.pop();
        Column.pop();
    }
    playPageGroup(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.toggleRow.bind(this)('显示 List', '关闭后不再显示 List', AppPrefs.KEY_LIST_VISIBLE, this.listVisible, false);
        this.toggleRow.bind(this)('跟随界面移动隐藏', '关闭后上滑界面 List 将保持显示', AppPrefs.KEY_LIST_FOLLOW, this.listFollow, false);
        this.toggleRow.bind(this)('点击分区 List 全量刷新', '实验性：开启后点击顶部的分区 List，实现单个分区全量刷新（刷新前内容可能不保存）', AppPrefs.KEY_LIST_TAP_REFRESH, this.listTapRefresh, false);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ left: 14, right: 14, top: 14, bottom: 2 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('显示分区');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('4 列块状展示');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        this.partitionGrid.bind(this)();
        Column.pop();
    }
    /**
     * 空降助手分组（V2.2.1）：总开关 + 「助手配置 去配置」展开分类开关。
     *
     * - 总开关默认关闭，标题下带小字说明；开启后播放页按启用分类自动跳过空降片段；
     * - 「助手配置」行点击「去配置」在本页向下展开分类开关卡（参考更新日志的展开样式），
     *   开关即时生效并写入 PlayerPrefs.sbCategories；
     * - 分类清单对齐 SponsorCategory 的主流类目（赞助广告 / 自我推广 / 三方推广 /
     *   互动求三连 / 精彩看点 / 开场 / 结尾 / 回顾预告 / 填充 / 音乐相关）。
     */
    sponsorBlockGroup(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.toggleRow.bind(this)('空降助手', '开启后，播放页自动跳过下方启用类别的空降片段', AppPrefs.KEY_SB_ENABLED, this.sbEnabled, false);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(ROW_HEIGHT);
            Row.padding({ left: 14, right: 14 });
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.sbConfigOpen = !this.sbConfigOpen;
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('助手配置');
            Text.fontSize(15);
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
            SymbolGlyph.create({ get id() {
                    return typeof __getResourceId__ === "function" ? __getResourceId__(this) : -1;
                }, "type": -1, params: [this.sbConfigOpen ? 'sys.symbol.chevron_up' : 'sys.symbol.chevron_down'], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(12);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.sbConfigOpen && this.sbEnabled) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Column.borderRadius(CARD_RADIUS);
                        Column.margin({ top: 8 });
                    }, Column);
                    this.sectionLabel.bind(this)('跳过类别');
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const cat = _item;
                            this.sbCategoryRow.bind(this)(cat);
                        };
                        this.forEachUpdateFunction(elmtId, SPONSOR_CATEGORIES, forEachItemGenFunction, (cat: SponsorCategoryOption) => cat.key, false, false);
                    }, ForEach);
                    ForEach.pop();
                    Column.pop();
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
    /** 视频推荐分组（V2.2.1）：推荐流来源（手机端 / Web端），切换后回首页自动刷新 */
    recFeedGroup(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.menuRow.bind(this)('推荐流来源', '两端口推荐结果不同，切换后回到首页自动刷新', AppPrefs.KEY_REC_FEED, AppPrefs.recFeedLabel(this.recFeed), AppPrefs.REC_FEED_LABELS, true);
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create({ alignContent: Alignment.Top });
                    Stack.width('100%');
                    Stack.height('100%');
                }, Stack);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Scroll.create(this.scroller);
                    Scroll.width('100%');
                    Scroll.height('100%');
                    Scroll.scrollBar(BarState.Off);
                    Scroll.edgeEffect(EdgeEffect.Spring);
                    Scroll.align(Alignment.Top);
                }, Scroll);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.width('100%');
                    Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
                    Column.alignItems(HorizontalAlign.Start);
                    Column.justifyContent(FlexAlign.Start);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(64);
                }, Row);
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.section === SECTION_PLAYER) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.sectionLabel.bind(this)('播放器');
                            this.playerGroup.bind(this)();
                            this.sectionLabel.bind(this)('画中画');
                            this.pipGroup.bind(this)();
                            this.sectionLabel.bind(this)('过滤词');
                            this.filterGroup.bind(this)();
                            this.sectionLabel.bind(this)('杂项');
                            this.miscGroup.bind(this)();
                        });
                    }
                    else if (this.section === SECTION_SECTIONS) {
                        this.ifElseBranchUpdateFunction(1, () => {
                            this.sectionLabel.bind(this)('推荐版块');
                            this.recommendGroup.bind(this)();
                            this.sectionLabel.bind(this)('动态版块');
                            this.dynamicGroup.bind(this)();
                            this.sectionLabel.bind(this)('播放页 · List 分区');
                            this.playPageGroup.bind(this)();
                        });
                    }
                    else if (this.section === SECTION_ACCESSIBILITY) {
                        this.ifElseBranchUpdateFunction(2, () => {
                            this.sectionLabel.bind(this)('空降助手');
                            this.sponsorBlockGroup.bind(this)();
                            this.sectionLabel.bind(this)('视频推荐');
                            this.recFeedGroup.bind(this)();
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(3, () => {
                            this.sectionLabel.bind(this)('通用设置');
                            this.appearanceGroup.bind(this)();
                            this.sectionLabel.bind(this)('快捷操作');
                            this.quickActionGroup.bind(this)();
                        });
                    }
                }, If);
                If.pop();
                Column.pop();
                Scroll.pop();
                this.filterEditor.bind(this)();
                Stack.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/SettingsDetailPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: this.pageTitle() }
                },
                style: {
                    originalStyle: {
                        contentStyle: {
                            titleStyle: { mainTitleColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } },
                            menuStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } },
                            backIconStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } }
                        }
                    },
                    scrollEffectStyle: {
                        contentStyle: {
                            titleStyle: { mainTitleColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } },
                            menuStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } },
                            backIconStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } }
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
