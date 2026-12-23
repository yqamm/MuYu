if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface VideoPage_Params {
    pathStack?: NavPathStack | undefined;
    videoParam?: VideoOpenParam;
    detail?: VideoDetail;
    loading?: boolean;
    errorText?: string;
    playError?: string;
    playing?: boolean;
    authorFollowed?: boolean;
    authorFollowBusy?: boolean;
    started?: boolean;
    videoBuffering?: boolean;
    positionMs?: number;
    durationMs?: number;
    positionRawMs?: number;
    lastShownSec?: number;
    fullscreen?: boolean;
    canvasHeight?: number;
    portraitMode?: boolean;
    portraitDescExpanded?: boolean;
    portraitInfoVisible?: boolean;
    portraitDragY?: number;
    portraitSwitching?: boolean;
    videoAspect?: number;
    stageH?: number;
    portraitNextCover?: string;
    portraitPrevCover?: string;
    fullscreenFromPortrait?: boolean;
    sheetComment?: VideoComment;
    sheetCommentIsSub?: boolean;
    controlsVisible?: boolean;
    infoTab?: string;
    infoTabIndex?: number;
    briefExpanded?: boolean;
    commentSort?: number;
    comments?: Array<VideoComment>;
    commentPinned?: Array<VideoComment>;
    commentsLoading?: boolean;
    commentsError?: string;
    commentTotal?: number;
    commentEnd?: boolean;
    commentLoaded?: boolean;
    commentRefreshing?: boolean;
    expandedRpid?: string;
    focusedRpid?: string;
    subComments?: Array<VideoComment>;
    commentLikeTick?: number;
    subLoading?: boolean;
    subEnd?: boolean;
    subTotal?: number;
    composerVisible?: boolean;
    composerText?: string;
    composerSending?: boolean;
    composerTarget?: string;
    keyboardH?: number;
    kbOffset?: number;
    bottomInset?: number;
    topInset?: number;
    composerPanel?: string;
    composerEmotes?: Array<CommentEmote>;
    composerEmotesLoading?: boolean;
    selStart?: number;
    selEnd?: number;
    mentionSearchVisible?: boolean;
    mentionKeyword?: string;
    mentionUsers?: Array<SearchUser>;
    mentionLoading?: boolean;
    composerController?: RichEditorStyledStringController;
    mentionSearchController?: TextInputController;
    mentionTick?: number;
    composerPics?: Array<ComposerPicture>;
    viewerVisible?: boolean;
    viewerImages?: Array<CommentPicture>;
    viewerIndex?: number;
    focusedSubRpid?: string;
    recommendList?: Array<VideoCard>;
    recommendLoading?: boolean;
    sbEnabled?: boolean;
    sbTick?: number;
    sponsorSegments?: Array<SponsorSegment>;
    sbSkipped?: Set<string>;
    prefs?: PlayerPrefs;
    hudText?: string;
    hudVisible?: boolean;
    recommendCard?: VideoCard;
    showRecommendCard?: boolean;
    playEnded?: boolean;
    displayExtra?: number;
    topImmersive?: boolean;
    topInsetColor?: number;
    pipEnabled?: boolean;
    pipAutoEnter?: boolean;
    pipKeepPlaying?: boolean;
    pipDanmaku?: boolean;
    briefAutoExpand?: boolean;
    briefCopy?: boolean;
    autoPlay?: boolean;
    mobileAutoPlay?: boolean;
    autoAllowed?: boolean;
    manualPending?: boolean;
    tagList?: Array<string>;
    liked?: boolean;
    likeTextUi?: string;
    likeCount?: number;
    likeBusy?: boolean;
    favored?: boolean;
    coined?: boolean;
    coinGiven?: number;
    coinWithLike?: boolean;
    coinBusy?: boolean;
    tripleBusy?: boolean;
    tripleHoldActive?: boolean;
    tripleHoldPct?: number;
    tripleHoldTimer?: number;
    tripleHoldFired?: boolean;
    playerLocked?: boolean;
    suppressLikeClick?: boolean;
    sheetVisible?: boolean;
    sheetKind?: string;
    favFolders?: Array<FavFolder>;
    favChecked?: Array<number>;
    favLoading?: boolean;
    favBusy?: boolean;
    historySavedAt?: number;
    danmakuComposerVisible?: boolean;
    danmakuDraft?: string;
    danmakuSending?: boolean;
    dragging?: boolean;
    player?: VideoPlayer;
    xController?: XComponentController;
    pipController?: PiPWindow.PiPController | undefined;
    pipSurfaceId?: string;
    pipStarting?: boolean;
    pipActive?: boolean;
    pipPageId?: string;
    pipArmTries?: number;
    pipStartTimer?: number;
    pipPlayingBefore?: boolean;
    backgroundRunning?: boolean;
    pipSuppressed?: boolean;
    pipAutoArmed?: boolean;
    pushedChild?: boolean;
    pushWantsPiP?: boolean;
    leavingPage?: boolean;
    appInBackground?: boolean;
    hiddenAtMs?: number;
    hiddenWatchdogStrikes?: number;
    hiddenWatchdog?: number;
    videoPixelWidth?: number;
    videoPixelHeight?: number;
    playbackSession?: PlaybackSession;
    sessionSyncedAt?: number;
    sheetMaterial?: uiMaterial.ImmersiveMaterial | undefined;
    sheetMaterialOn?: boolean;
    scroller?: Scroller;
    commentScroller?: Scroller;
    settingsScroller?: Scroller;
    tabsController?: TabsController;
    commentCursor?: string;
    subRoot?: string;
    subPage?: number;
    composerRoot?: string;
    composerParent?: string;
    mainWin?: window.Window | undefined;
    keyboardWatcher?: ((height: number) => void) | undefined;
    pageH?: number;
    basePageH?: number;
    keepOn?: boolean;
    interrupted?: boolean;
    interruptMs?: number;
    appBgHandler?: (() => void) | undefined;
    appFgHandler?: (() => void) | undefined;
    playRetried?: boolean;
    surfaceWatch?: number;
    controlTimer?: number;
    hudTimer?: number;
    resumeMs?: number;
    surfaceWidth?: number;
    surfaceHeight?: number;
    portraitHistory?: Array<PortraitEntry>;
    portraitForward?: Array<PortraitEntry>;
    portraitEnterAt?: number;
    portraitPrefetch?: PortraitPrefetch | null;
    portraitPrefetching?: boolean;
    portraitPrefetchBvid?: string;
    danmakuResume?: boolean;
    pausedForPush?: boolean;
    userPaused?: boolean;
    screenOff?: boolean;
    screenOffHandler?: (() => void) | undefined;
    screenOnHandler?: (() => void) | undefined;
    displayDragBase?: number;
    arrowDragging?: boolean;
    danmakuCtx?: CanvasRenderingContext2D;
    danmakuReady?: boolean;
    danmakuWidth?: number;
    danmakuHeight?: number;
    danmakuLogSig?: string;
    danmakuList?: Array<DanmakuItem>;
    danmakuActive?: Array<ActiveDanmaku>;
    danmakuEmit?: number;
    danmakuCid?: number;
    danmakuToken?: number;
    danmakuTimer?: number;
    danmakuLanes?: Array<DanmakuLane>;
    danmakuClockPos?: number;
    danmakuClockAt?: number;
    danmakuClockPlaying?: boolean;
    danmakuLastPos?: number;
    danmakuWasOn?: boolean;
    danmakuRatio?: number;
    danmakuFrameKey?: string;
    gestureMode?: string;
    seekBaseMs?: number;
    seekPreviewMs?: number;
    seekSteps?: number;
    startBrightness?: number;
    originalBrightness?: number;
    startVolume?: number;
    holdSpeedActive?: boolean;
    audioFallbackTried?: boolean;
    videoFallbackTried?: boolean;
    stallRecoveries?: number;
    pinnedComment?: VideoComment | null;
    playbackOwner?: string;
    pageVisible?: boolean;
    zombieTimer?: number;
    zombieMiss?: number;
    pageZombieDone?: boolean;
}
import display from "@ohos:display";
import window from "@ohos:window";
import type { KeyboardAvoidMode } from "@ohos:arkui.UIContext";
import uiMaterial from "@ohos:arkui.uiMaterial";
import type { FrameNode } from "@ohos:arkui.node";
import { LengthMetricsUnit } from "@ohos:arkui.node";
import connection from "@ohos:net.connection";
import audio from "@ohos:multimedia.audio";
import systemShare from "@hms:collaboration.systemShare";
import uniformTypeDescriptor from "@ohos:data.uniformTypeDescriptor";
import pasteboard from "@ohos:pasteboard";
import type { BusinessError } from "@ohos:base";
import power from "@ohos:power";
import type common from "@ohos:app.ability.common";
import photoAccessHelper from "@ohos:file.photoAccessHelper";
import { BOTTOM_PAD_PHONE, PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { durationText, plainCount, shortCount } from "@normalized:N&&&entry/src/main/ets/common/Format&";
import { UserOpenParam, VideoDetail, VideoOpenParam, emptyVideoCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { AuthorStat, FavFolder, SeasonEpisode, UserProfile, VideoCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { PlaySource, VideoService } from "@normalized:N&&&entry/src/main/ets/services/VideoService&";
import { VideoPlayer } from "@normalized:N&&&entry/src/main/ets/services/VideoPlayer&";
import { RecommendService } from "@normalized:N&&&entry/src/main/ets/services/RecommendService&";
import { RecommendProfile } from "@normalized:N&&&entry/src/main/ets/services/RecommendProfile&";
import { PlayerPrefs } from "@normalized:N&&&entry/src/main/ets/services/PlayerPrefs&";
import { SponsorBlockService, SponsorCategory } from "@normalized:N&&&entry/src/main/ets/services/SponsorBlockService&";
import type { SponsorSegment } from "@normalized:N&&&entry/src/main/ets/services/SponsorBlockService&";
import { CommentPicture, CommentService, VideoComment } from "@normalized:N&&&entry/src/main/ets/services/CommentService&";
import type { CommentEmote, CommentFeed, SubReplyFeed } from "@normalized:N&&&entry/src/main/ets/services/CommentService&";
import { DanmakuItem, DanmakuService } from "@normalized:N&&&entry/src/main/ets/services/DanmakuService&";
import { CommentImageService, COMMENT_PICTURE_MAX } from "@normalized:N&&&entry/src/main/ets/services/CommentImageService&";
import { CommentImageViewer } from "@normalized:N&&&entry/src/main/ets/components/CommentImageViewer&";
import { InteractiveService } from "@normalized:N&&&entry/src/main/ets/services/InteractiveService&";
import type { VideoRelation } from "@normalized:N&&&entry/src/main/ets/services/InteractiveService&";
import { HiddenCommentStore } from "@normalized:N&&&entry/src/main/ets/services/HiddenCommentStore&";
import { LibraryService } from "@normalized:N&&&entry/src/main/ets/services/LibraryService&";
import { HistoryStore } from "@normalized:N&&&entry/src/main/ets/services/HistoryStore&";
import { BiliCookie } from "@normalized:N&&&entry/src/main/ets/services/BiliHttp&";
import { AuthService } from "@normalized:N&&&entry/src/main/ets/services/AuthService&";
import { SearchService } from "@normalized:N&&&entry/src/main/ets/services/SearchService&";
import type { SearchBatch, SearchUser } from "@normalized:N&&&entry/src/main/ets/services/SearchService&";
import { SpaceService } from "@normalized:N&&&entry/src/main/ets/services/SpaceService&";
import { PlaybackSession, PlaybackSnapshot } from "@normalized:N&&&entry/src/main/ets/services/PlaybackSession&";
import { PlaybackGuard } from "@normalized:N&&&entry/src/main/ets/services/PlaybackGuard&";
import { PiPRegistry } from "@normalized:N&&&entry/src/main/ets/services/PiPRegistry&";
import { PiPHost } from "@normalized:N&&&entry/src/main/ets/services/PiPHost&";
import { BackgroundPlaybackTask } from "@normalized:N&&&entry/src/main/ets/services/BackgroundPlaybackTask&";
import { ListFooter, StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { LevelBadge } from "@normalized:N&&&entry/src/main/ets/components/LevelBadge&";
import { PlayerSettingsPanel } from "@normalized:N&&&entry/src/main/ets/components/PlayerSettingsPanel&";
import { VideoStats } from "@normalized:N&&&entry/src/main/ets/components/VideoStats&";
import { AppPrefs } from "@normalized:N&&&entry/src/main/ets/services/AppPrefs&";
import { NAV_ID, pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { WebLinkParam } from "@normalized:N&&&entry/src/main/ets/pages/WebLinkPage&";
import PiPWindow from "@ohos:PiPWindow";
const PLAYER_BAR_HEIGHT: number = 44;
/** 本次进入软件后是否已经提示过移动网络播放流量提示（V2.2.3 二次补充） */
let mobileFirstTipShown: boolean = false;
const PLAYER_CTRL_HEIGHT: number = 46;
/** 工具行高度（紧接画布，配色与画布一致） */
const ACTION_BAR_HEIGHT: number = 50;
/** 控制条无操作后自动隐藏的时长 */
const CONTROL_HIDE_MS: number = 4000;
/** HUD 停留时长 */
const HUD_HIDE_MS: number = 900;
/** 左右滑动每一档对应的像素距离与毫秒数（每档 5s） */
const SEEK_STEP_VP: number = 60;
const SEEK_STEP_MS: number = 5000;
/** 普通 / 全屏滑动区域判定：左 35% 亮度 / 右 35% 音量，中间为盲区 */
const SIDE_ZONE_RATIO: number = 0.35;
/** 竖屏连播滑动区域判定：视频竖直上半 50% 内，左 20% 亮度 / 右 20% 音量，中间为盲区 */
const PORTRAIT_SIDE_ZONE_RATIO: number = 0.20;
/** 信息区三个版块：与 Tabs 下标一一对应（支持左右滑动切换） */
const TAB_KEYS: Array<string> = ['brief', 'comments', 'settings'];
/** 评论输入框的组件 id：打开浮层后按 id 申请焦点，弹出键盘 */
const COMPOSER_INPUT_ID: string = 'muli_composer_input';
/** 播放页根节点的组件 id：用来判断这份页面实例是不是还挂在视图树上（见 checkZombiePage） */
const PAGE_ROOT_ID: string = 'muli_video_page_root';
/** 僵死页面自检间隔（毫秒） */
const ZOMBIE_CHECK_MS: number = 3000;
/**
 * 退到后台后等小窗起来的宽限（毫秒）。
 *
 * 2.1.9 之前是 2400ms：自动拉起小窗在慢一点的机器上要 3~4 秒（系统要建窗、复制画布），
 * 宽限一到就把播放器 pause 了，等小窗真的出来时里面只有冻住的一帧 ——
 * 用户报的「开画中画退桌面，小窗卡死」就是这么来的。宽限放到 6 秒，并且只在
 * 「小窗确实没起来」时才动手。
 */
const PIP_WAIT_MS: number = 6000;
/** 收藏面板里夹封面色块的高度（vp）：两列宽度约 165，16:9 左右最耐看 */
const FOLDER_COVER_H: number = 84;
/** 系统半模态承载的面板：收藏夹选择 / 播放设置 / 评论长按操作 / 视频合集选集 */
const SHEET_FAV: string = 'fav';
const SHEET_SETTINGS: string = 'settings';
const SHEET_COMMENT: string = 'comment';
const SHEET_COIN: string = 'coin';
/** V2.1.9：自由复制评论面板——正文可选中，用户自己决定复制哪一段 */
const SHEET_COPY_COMMENT: string = 'copyComment';
const SHEET_SEASON: string = 'season';
/**
 * 画中画内容的长边（px）：V2.1.3 起按视频**真实分辨率**的长宽比定窗口，
 * 横屏视频就是横的长方形，不再被系统按 9:16 竖窗塞进去留上下黑边。
 * 1280 是系统推荐的高清档位，长边定死后短边由比例推出。
 */
const PIP_LONG_EDGE: number = 1280;
/**
 * 画中画起窗看门狗（V2.1.5）。
 *
 * 实测：9:16 竖屏视频请求小窗时，系统的 startPiP() 会**不返回也不报错**，
 * 于是 pipStarting 永远为 true —— 之后每次点小窗都被开头那个 if 挡掉，
 * 用户看到的就是「竖屏进不去，切到下一个横屏也进不去」。
 * 这里给它一个上限：超时就按失败处理，并把控制器丢掉重建。
 */
const PIP_START_TIMEOUT_MS: number = 4500;
/** 画中画 / 播控中心里「前进 / 后退」一次跳多少毫秒（规格要求 5 秒） */
const PIP_SEEK_STEP_MS: number = 5000;
/** 评论输入的表情面板：b 站是纯文本表情，插入后按 [名称] 显示 */
const COMPOSER_EMOJIS: Array<string> = [
    'doge', '妙啊', '支持', '微笑', '笑哭', '鼓掌', '点赞', '吃瓜',
    '惊讶', '委屈', '思考', '大笑', '大哭', '喜欢', '害羞', '生气',
    'ok', '爱心', '难过', '调皮'
];
/** 竖屏连播：跟手拖拽的切换阈值上限（vp）；实际取画面盒高度的 22%，夹在 30~这个值之间 */
const PORTRAIT_SWITCH_TRIGGER_VP: number = 60;
/** 竖屏连播：轻扫判定（vp/s）。位移不够但甩得快也算切换，跟抖音/B 站一样 */
const PORTRAIT_SWITCH_VELOCITY: number = 780;
/** 竖屏连播：画面与顶栏之间留的呼吸空间（vp）。贴太紧看起来像顶到了返回图标 */
const PORTRAIT_TOP_GAP: number = 32;
/** 竖屏连播：底部给 UP 信息 / 进度条 / 操作行预留的高度（vp），画面不压到它们 */
const PORTRAIT_BOTTOM_RESERVE: number = 224;
/** 竖屏连播：滑出 / 滑入动画时长 */
const PORTRAIT_SLIDE_OUT_MS: number = 200;
const PORTRAIT_SLIDE_IN_MS: number = 240;
/**
 * 竖屏「前进历史」的有效期（ms，V2.2.2 补充）。
 *
 * 下滑回到上一条后，若在 5 秒内再次上滑：应回到刚才那条（前进历史）；
 * 停留超过 5 秒再上滑，就当作「看够了」，作废前进历史、换一条新的。
 */
const PORTRAIT_FORWARD_TTL_MS: number = 5000;
/** 弹幕画布重绘间隔（ms）：约 30fps，足够跟手，也不会把主线程画满 */
const DANMAKU_FRAME_MS: number = 33;
/** 弹幕横穿一屏的基准时长（ms，1.0x 速度）；乘速度倍率后变快变慢 */
const DANMAKU_TRAVEL_MS: number = 9000;
/** 顶部 / 底部固定弹幕停留时长 */
const DANMAKU_FIXED_MS: number = 4200;
/** 同屏最多渲染多少条，超出直接丢弃（弹幕海也不至于把帧率拖垮） */
const DANMAKU_MAX_ACTIVE: number = 90;
/**
 * 弹幕渲染上限放宽（V2.2.3 补充）：原来的 90 条上限叠加保守的轨道占用时间，
 * 在官方弹幕密集的片段上会明显少显示一大截。密度由轨道数自然约束，这里只留一个
 * 防失控的硬上限；画布是逐帧重绘，几百条文本填充仍远低于 30fps 的预算。
 */
const DANMAKU_MAX_ACTIVE_CEILING: number = 360;
/** 轨道全占时允许提前复用的时间窗（ms，V2.2.3 补充）：只差这一小段就直接叠上去 */
const DANMAKU_REUSE_WINDOW_MS: number = 260;
/** 一键三连长按绕圈时长（ms，V2.2.3 补充）：长按后圈走满才触发，中途松手取消 */
const TRIPLE_HOLD_MS: number = 900;
/** 一键三连绕圈刷新间隔（ms） */
const TRIPLE_TICK_MS: number = 30;
/** 弹幕输入框 id：打开浮层后按 id 申请焦点 */
const DANMAKU_INPUT_ID: string = 'muli_danmaku_input';
/**
 * 视频区顶栏图标是否带半透明圆底。
 * V2.1.0 按要求「去除图标阴影」：圆底本质是一块 scrim 色块，在亮画面上很像一圈阴影，
 * 置 false 后只保留图标本体。若在亮背景下看不清，改回 true 即可恢复。
 */
const TOP_ICON_CHIP_BG: boolean = false;
/** 竖屏化视频（9:16）在横屏区可拉伸到的最大高度：占整屏比例，留一截给下方推荐 */
const VERTICAL_MAX_STAGE_RATIO: number = 0.80;
/** 拉伸到该比例（含）即松手进入竖屏模式 */
const VERTICAL_ENTER_RATIO: number = 0.76;
/** 评论正文的富文本片段：url 非空 = 表情图片，mention = 命中 @某人（上品牌色），link 非空 = 超链接 */
class CommentSegment {
    text: string = '';
    url: string = '';
    mention: boolean = false;
    link: string = '';
    constructor(text: string, url: string, mention: boolean = false, link: string = '') {
        this.text = text;
        this.url = url;
        this.mention = mention;
        this.link = link;
    }
}
/** 楼中楼的一行：item 是回复本身，depth 是嵌套层级（0 = 直接回复楼主） */
class SubRow {
    item: VideoComment = new VideoComment();
    depth: number = 0;
    constructor(item: VideoComment, depth: number) {
        this.item = item;
        this.depth = depth;
    }
}
/** 竖屏连播的上下切换历史：下滑时回到上一条，只需记住它从哪来、封面长什么样 */
class PortraitEntry {
    param: VideoOpenParam = new VideoOpenParam('', 0, 0);
    cover: string = '';
    constructor(param: VideoOpenParam, cover: string) {
        this.param = param;
        this.cover = cover;
    }
}
/**
 * 竖屏连播的「下一支」预取结果。
 *
 * 上滑切换之所以会黑屏 3~5s，是因为播放地址是松手后才去请求的（详情 + 取流 + prepare）。
 * 提前把这三步做完放在这里，松手时只要 setSource 就能出画。
 */
class PortraitPrefetch {
    param: VideoOpenParam = new VideoOpenParam('', 0, 0);
    detail: VideoDetail = new VideoDetail();
    /** 预取到的播放源（V2.1.5 起带音轨：DASH 视频轨 + 独立音轨） */
    source: PlaySource = new PlaySource();
    /** V2.1.9：预取来源——'random' 信息流随机下一条 / 'season' 合集下一集 */
    kind: string = 'random';
    constructor(param: VideoOpenParam, detail: VideoDetail, source: PlaySource) {
        this.param = param;
        this.detail = detail;
        this.source = source;
    }
}
/** 竖屏连播画面盒的位置与高度（vp）：画面层与切换垫层共用同一套几何，切起来才不会跳 */
class PortraitFrame {
    top: number = 0;
    height: number = 0;
    constructor(top: number, height: number) {
        this.top = top;
        this.height = height;
    }
}
/**
 * 正在画布上的一条弹幕。
 *
 * 时间一律用「视频时间轴」（毫秒）而不是墙钟：暂停时进度不走，弹幕就停在原地；
 * 拖动进度条跳回去时，靠这个判断哪些要清掉、哪些要补出来。
 */
class ActiveDanmaku {
    text: string = '';
    color: string = '#FFFFFF';
    /** 落在第几条轨道（0 在最上） */
    lane: number = 0;
    /** 从底部往上数的轨道（mode 4 用） */
    fromBottom: boolean = false;
    /** 顶部 / 底部固定弹幕：不横向移动，停留几秒后淡出 */
    fixed: boolean = false;
    /** 进入时间轴的时刻（ms） */
    bornMs: number = 0;
    /** 存活时长（ms） */
    durationMs: number = 0;
    /** 文本宽度（vp），画布量过一次就存下来，避免每帧 measureText */
    width: number = 0;
}
/** 一条弹幕轨道的占用情况：freeAt 之前不再往这条轨道塞新弹幕，避免叠字 */
class DanmakuLane {
    freeAt: number = 0;
}
/**
 * 弹幕可绘制区域的几何（V2.1.3 修正）。
 *
 * 旧实现是「轨道数 = floor(区域高 / 轨道高)」，再固定按「字号 × 1.6」的行高摆放：
 * 显示区域选 25% 时，手机竖屏的视频区只有 200 多 vp，25% 约 45~55vp，
 * floor(50 / 29) = 1 —— 整个 25% 区域只能放一条轨道，所有弹幕都挤在同一条线上叠字，
 * 这正是「25% 只显示在一条线」的根因。
 *
 * 现在改成：先按比例算出整段区域高度，再按区域**均分**轨道（轨道数四舍五入至少 1 条），
 * 弹幕铺满整个显示区域，不再挤成一条线。
 */
class DanmakuLayout {
    /** 滚动 / 顶部固定弹幕区域的顶部（vp） */
    top: number = 0;
    /** 显示区域总高度（vp） */
    height: number = 0;
    /** 均分后每条轨道的高度（vp） */
    laneHeight: number = 20;
    /** 轨道条数 */
    lanes: number = 1;
}
/**
 * 评论输入卡里正在编辑的一张配图（V2.1.8）。
 *
 * 相册选完先本地预览（uri），同时上传；上传成功回填 url / 宽高，
 * 发送时只把已上传的图带进 pictures —— 本地文件不复制、不落缓存目录。
 */
class ComposerPicture {
    /** 相册临时 uri：仅用于上传前的本地预览 */
    uri: string = '';
    /** 上传后的网络地址；空串表示还没传完 */
    url: string = '';
    width: number = 0;
    height: number = 0;
    uploading: boolean = false;
    failed: boolean = false;
}
export class VideoPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.videoParam = new VideoOpenParam('', 0, 0);
        this.__detail = new ObservedPropertyObjectPU(new VideoDetail(), this, "detail");
        this.__loading = new ObservedPropertySimplePU(true, this, "loading");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__playError = new ObservedPropertySimplePU('', this, "playError");
        this.__playing = new ObservedPropertySimplePU(false, this, "playing");
        this.__authorFollowed = new ObservedPropertySimplePU(false, this, "authorFollowed");
        this.authorFollowBusy = false;
        this.__started = new ObservedPropertySimplePU(false, this, "started");
        this.__videoBuffering = new ObservedPropertySimplePU(false, this, "videoBuffering");
        this.__positionMs = new ObservedPropertySimplePU(0, this, "positionMs");
        this.__durationMs = new ObservedPropertySimplePU(0, this, "durationMs");
        this.positionRawMs = 0;
        this.lastShownSec = -1;
        this.__fullscreen = new ObservedPropertySimplePU(false, this, "fullscreen");
        this.__canvasHeight = new ObservedPropertySimplePU(211, this, "canvasHeight");
        this.__portraitMode = new ObservedPropertySimplePU(false, this, "portraitMode");
        this.__portraitDescExpanded = new ObservedPropertySimplePU(false, this, "portraitDescExpanded");
        this.__portraitInfoVisible = new ObservedPropertySimplePU(true, this, "portraitInfoVisible");
        this.__portraitDragY = new ObservedPropertySimplePU(0, this, "portraitDragY");
        this.portraitSwitching = false;
        this.__videoAspect = new ObservedPropertySimplePU(0, this, "videoAspect");
        this.__stageH = new ObservedPropertySimplePU(0, this, "stageH");
        this.__portraitNextCover = new ObservedPropertySimplePU('', this, "portraitNextCover");
        this.__portraitPrevCover = new ObservedPropertySimplePU('', this, "portraitPrevCover");
        this.__fullscreenFromPortrait = new ObservedPropertySimplePU(false, this, "fullscreenFromPortrait");
        this.__sheetComment = new ObservedPropertyObjectPU(new VideoComment(), this, "sheetComment");
        this.__sheetCommentIsSub = new ObservedPropertySimplePU(false, this, "sheetCommentIsSub");
        this.__controlsVisible = new ObservedPropertySimplePU(true, this, "controlsVisible");
        this.__infoTab = new ObservedPropertySimplePU('brief', this, "infoTab");
        this.__infoTabIndex = new ObservedPropertySimplePU(0, this, "infoTabIndex");
        this.__briefExpanded = new ObservedPropertySimplePU(false, this, "briefExpanded");
        this.__commentSort = new ObservedPropertySimplePU(CommentService.MODE_HOT, this, "commentSort");
        this.__comments = new ObservedPropertyObjectPU([], this, "comments");
        this.__commentPinned = new ObservedPropertyObjectPU([], this, "commentPinned");
        this.__commentsLoading = new ObservedPropertySimplePU(false, this, "commentsLoading");
        this.__commentsError = new ObservedPropertySimplePU('', this, "commentsError");
        this.__commentTotal = new ObservedPropertySimplePU(0, this, "commentTotal");
        this.__commentEnd = new ObservedPropertySimplePU(false, this, "commentEnd");
        this.__commentLoaded = new ObservedPropertySimplePU(false, this, "commentLoaded");
        this.__commentRefreshing = new ObservedPropertySimplePU(false, this, "commentRefreshing");
        this.__expandedRpid = new ObservedPropertySimplePU('', this, "expandedRpid");
        this.__focusedRpid = new ObservedPropertySimplePU('', this, "focusedRpid");
        this.__subComments = new ObservedPropertyObjectPU([], this, "subComments");
        this.__commentLikeTick = new ObservedPropertySimplePU(0, this, "commentLikeTick");
        this.__subLoading = new ObservedPropertySimplePU(false, this, "subLoading");
        this.__subEnd = new ObservedPropertySimplePU(true, this, "subEnd");
        this.__subTotal = new ObservedPropertySimplePU(0, this, "subTotal");
        this.__composerVisible = new ObservedPropertySimplePU(false, this, "composerVisible");
        this.__composerText = new ObservedPropertySimplePU('', this, "composerText");
        this.__composerSending = new ObservedPropertySimplePU(false, this, "composerSending");
        this.__composerTarget = new ObservedPropertySimplePU('', this, "composerTarget");
        this.__keyboardH = new ObservedPropertySimplePU(0, this, "keyboardH");
        this.__kbOffset = new ObservedPropertySimplePU(0, this, "kbOffset");
        this.__bottomInset = new ObservedPropertySimplePU(0, this, "bottomInset");
        this.__topInset = new ObservedPropertySimplePU(0, this, "topInset");
        this.__composerPanel = new ObservedPropertySimplePU('', this, "composerPanel");
        this.__composerEmotes = new ObservedPropertyObjectPU([], this, "composerEmotes");
        this.__composerEmotesLoading = new ObservedPropertySimplePU(false, this, "composerEmotesLoading");
        this.__selStart = new ObservedPropertySimplePU(-1, this, "selStart");
        this.__selEnd = new ObservedPropertySimplePU(-1, this, "selEnd");
        this.__mentionSearchVisible = new ObservedPropertySimplePU(false, this, "mentionSearchVisible");
        this.__mentionKeyword = new ObservedPropertySimplePU('', this, "mentionKeyword");
        this.__mentionUsers = new ObservedPropertyObjectPU([], this, "mentionUsers");
        this.__mentionLoading = new ObservedPropertySimplePU(false, this, "mentionLoading");
        this.composerController = new RichEditorStyledStringController();
        this.mentionSearchController = new TextInputController();
        this.mentionTick = 0;
        this.__composerPics = new ObservedPropertyObjectPU([], this, "composerPics");
        this.__viewerVisible = new ObservedPropertySimplePU(false, this, "viewerVisible");
        this.__viewerImages = new ObservedPropertyObjectPU([], this, "viewerImages");
        this.__viewerIndex = new ObservedPropertySimplePU(0, this, "viewerIndex");
        this.__focusedSubRpid = new ObservedPropertySimplePU('', this, "focusedSubRpid");
        this.__recommendList = new ObservedPropertyObjectPU([], this, "recommendList");
        this.__recommendLoading = new ObservedPropertySimplePU(false, this, "recommendLoading");
        this.__sbEnabled = this.createStorageLink(AppPrefs.KEY_SB_ENABLED, false, "sbEnabled");
        this.__sbTick = this.createStorageLink('muli_sbTick', 0, "sbTick");
        this.__sponsorSegments = new ObservedPropertyObjectPU([], this, "sponsorSegments");
        this.sbSkipped = new Set<string>();
        this.__prefs = new ObservedPropertyObjectPU(new PlayerPrefs(), this, "prefs");
        this.__hudText = new ObservedPropertySimplePU('', this, "hudText");
        this.__hudVisible = new ObservedPropertySimplePU(false, this, "hudVisible");
        this.__recommendCard = new ObservedPropertyObjectPU(emptyVideoCard(), this, "recommendCard");
        this.__showRecommendCard = new ObservedPropertySimplePU(false, this, "showRecommendCard");
        this.__playEnded = new ObservedPropertySimplePU(false, this, "playEnded");
        this.__displayExtra = new ObservedPropertySimplePU(0, this, "displayExtra");
        this.__topImmersive = this.createStorageLink(AppPrefs.KEY_TOP_IMMERSIVE, true, "topImmersive");
        this.__topInsetColor = this.createStorageLink(AppPrefs.KEY_TOP_INSET_COLOR, 0, "topInsetColor");
        this.__pipEnabled = this.createStorageLink(AppPrefs.KEY_PIP_ENABLED, true, "pipEnabled");
        this.__pipAutoEnter = this.createStorageLink(AppPrefs.KEY_PIP_AUTO_ENTER, false, "pipAutoEnter");
        this.__pipKeepPlaying = this.createStorageLink(AppPrefs.KEY_PIP_KEEP_PLAYING, true, "pipKeepPlaying");
        this.__pipDanmaku = this.createStorageLink(AppPrefs.KEY_PIP_DANMAKU, false, "pipDanmaku");
        this.__briefAutoExpand = this.createStorageLink(AppPrefs.KEY_BRIEF_AUTO_EXPAND, false, "briefAutoExpand");
        this.__briefCopy = this.createStorageLink(AppPrefs.KEY_BRIEF_COPY, true, "briefCopy");
        this.__autoPlay = this.createStorageLink(AppPrefs.KEY_AUTO_PLAY, false, "autoPlay");
        this.__mobileAutoPlay = this.createStorageLink(AppPrefs.KEY_MOBILE_AUTO_PLAY, false, "mobileAutoPlay");
        this.__autoAllowed = new ObservedPropertySimplePU(false, this, "autoAllowed");
        this.__manualPending = new ObservedPropertySimplePU(false, this, "manualPending");
        this.__tagList = new ObservedPropertyObjectPU([], this, "tagList");
        this.__liked = new ObservedPropertySimplePU(false, this, "liked");
        this.__likeTextUi = new ObservedPropertySimplePU('', this, "likeTextUi");
        this.likeCount = 0;
        this.likeBusy = false;
        this.__favored = new ObservedPropertySimplePU(false, this, "favored");
        this.__coined = new ObservedPropertySimplePU(false, this, "coined");
        this.__coinGiven = new ObservedPropertySimplePU(0, this, "coinGiven");
        this.__coinWithLike = new ObservedPropertySimplePU(false, this, "coinWithLike");
        this.coinBusy = false;
        this.tripleBusy = false;
        this.__tripleHoldActive = new ObservedPropertySimplePU(false, this, "tripleHoldActive");
        this.__tripleHoldPct = new ObservedPropertySimplePU(0, this, "tripleHoldPct");
        this.tripleHoldTimer = -1;
        this.tripleHoldFired = false;
        this.__playerLocked = new ObservedPropertySimplePU(false, this, "playerLocked");
        this.suppressLikeClick = false;
        this.__sheetVisible = new ObservedPropertySimplePU(false, this, "sheetVisible");
        this.__sheetKind = new ObservedPropertySimplePU('', this, "sheetKind");
        this.__favFolders = new ObservedPropertyObjectPU([], this, "favFolders");
        this.__favChecked = new ObservedPropertyObjectPU([], this, "favChecked");
        this.__favLoading = new ObservedPropertySimplePU(false, this, "favLoading");
        this.favBusy = false;
        this.historySavedAt = 0;
        this.__danmakuComposerVisible = new ObservedPropertySimplePU(false, this, "danmakuComposerVisible");
        this.__danmakuDraft = new ObservedPropertySimplePU('', this, "danmakuDraft");
        this.__danmakuSending = new ObservedPropertySimplePU(false, this, "danmakuSending");
        this.dragging = false;
        this.player = new VideoPlayer();
        this.xController = new XComponentController();
        this.pipController = undefined;
        this.pipSurfaceId = '';
        this.pipStarting = false;
        this.pipActive = false;
        this.pipPageId = '';
        this.pipArmTries = 0;
        this.pipStartTimer = -1;
        this.pipPlayingBefore = false;
        this.backgroundRunning = false;
        this.pipSuppressed = false;
        this.pipAutoArmed = false;
        this.pushedChild = false;
        this.pushWantsPiP = false;
        this.leavingPage = false;
        this.appInBackground = false;
        this.hiddenAtMs = 0;
        this.hiddenWatchdogStrikes = 0;
        this.hiddenWatchdog = -1;
        this.videoPixelWidth = 0;
        this.videoPixelHeight = 0;
        this.playbackSession = new PlaybackSession();
        this.sessionSyncedAt = 0;
        this.sheetMaterial = undefined;
        this.__sheetMaterialOn = new ObservedPropertySimplePU(false, this, "sheetMaterialOn");
        this.scroller = new Scroller();
        this.commentScroller = new Scroller();
        this.settingsScroller = new Scroller();
        this.tabsController = new TabsController();
        this.commentCursor = '';
        this.subRoot = '';
        this.subPage = 1;
        this.composerRoot = '';
        this.composerParent = '';
        this.mainWin = undefined;
        this.keyboardWatcher = undefined;
        this.pageH = 0;
        this.basePageH = 0;
        this.keepOn = false;
        this.interrupted = false;
        this.interruptMs = 0;
        this.appBgHandler = undefined;
        this.appFgHandler = undefined;
        this.playRetried = false;
        this.surfaceWatch = 0;
        this.controlTimer = -1;
        this.hudTimer = -1;
        this.resumeMs = 0;
        this.surfaceWidth = 360;
        this.surfaceHeight = 211;
        this.portraitHistory = [];
        this.portraitForward = [];
        this.portraitEnterAt = 0;
        this.portraitPrefetch = null;
        this.portraitPrefetching = false;
        this.portraitPrefetchBvid = '';
        this.danmakuResume = false;
        this.pausedForPush = false;
        this.userPaused = false;
        this.screenOff = false;
        this.screenOffHandler = undefined;
        this.screenOnHandler = undefined;
        this.displayDragBase = 0;
        this.arrowDragging = false;
        this.danmakuCtx = new CanvasRenderingContext2D(new RenderingContextSettings(true), LengthMetricsUnit.PX);
        this.danmakuReady = false;
        this.danmakuWidth = 0;
        this.danmakuHeight = 0;
        this.danmakuLogSig = '';
        this.danmakuList = [];
        this.danmakuActive = [];
        this.danmakuEmit = 0;
        this.danmakuCid = 0;
        this.danmakuToken = 0;
        this.danmakuTimer = -1;
        this.danmakuLanes = [];
        this.danmakuClockPos = 0;
        this.danmakuClockAt = 0;
        this.danmakuClockPlaying = false;
        this.danmakuLastPos = -1;
        this.danmakuWasOn = true;
        this.danmakuRatio = 0;
        this.danmakuFrameKey = '';
        this.gestureMode = '';
        this.seekBaseMs = 0;
        this.seekPreviewMs = 0;
        this.seekSteps = 0;
        this.startBrightness = -1;
        this.originalBrightness = -1;
        this.startVolume = 8;
        this.holdSpeedActive = false;
        this.audioFallbackTried = false;
        this.videoFallbackTried = false;
        this.stallRecoveries = 0;
        this.pinnedComment = null;
        this.playbackOwner = '';
        this.pageVisible = true;
        this.zombieTimer = -1;
        this.zombieMiss = 0;
        this.pageZombieDone = false;
        this.setInitiallyProvidedValue(params);
        this.declareWatch("sbEnabled", this.onSbPrefChanged);
        this.declareWatch("sbTick", this.onSbPrefChanged);
        this.declareWatch("topImmersive", this.onTopStyleChanged);
        this.declareWatch("topInsetColor", this.onTopStyleChanged);
        this.declareWatch("pipEnabled", this.onPipPrefsChanged);
        this.declareWatch("pipAutoEnter", this.onPipPrefsChanged);
        this.declareWatch("pipKeepPlaying", this.onPipPrefsChanged);
        this.declareWatch("pipDanmaku", this.onPipPrefsChanged);
        this.declareWatch("autoPlay", this.onAutoPlayPrefChanged);
        this.declareWatch("mobileAutoPlay", this.onAutoPlayPrefChanged);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: VideoPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.videoParam !== undefined) {
            this.videoParam = params.videoParam;
        }
        if (params.detail !== undefined) {
            this.detail = params.detail;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.errorText !== undefined) {
            this.errorText = params.errorText;
        }
        if (params.playError !== undefined) {
            this.playError = params.playError;
        }
        if (params.playing !== undefined) {
            this.playing = params.playing;
        }
        if (params.authorFollowed !== undefined) {
            this.authorFollowed = params.authorFollowed;
        }
        if (params.authorFollowBusy !== undefined) {
            this.authorFollowBusy = params.authorFollowBusy;
        }
        if (params.started !== undefined) {
            this.started = params.started;
        }
        if (params.videoBuffering !== undefined) {
            this.videoBuffering = params.videoBuffering;
        }
        if (params.positionMs !== undefined) {
            this.positionMs = params.positionMs;
        }
        if (params.durationMs !== undefined) {
            this.durationMs = params.durationMs;
        }
        if (params.positionRawMs !== undefined) {
            this.positionRawMs = params.positionRawMs;
        }
        if (params.lastShownSec !== undefined) {
            this.lastShownSec = params.lastShownSec;
        }
        if (params.fullscreen !== undefined) {
            this.fullscreen = params.fullscreen;
        }
        if (params.canvasHeight !== undefined) {
            this.canvasHeight = params.canvasHeight;
        }
        if (params.portraitMode !== undefined) {
            this.portraitMode = params.portraitMode;
        }
        if (params.portraitDescExpanded !== undefined) {
            this.portraitDescExpanded = params.portraitDescExpanded;
        }
        if (params.portraitInfoVisible !== undefined) {
            this.portraitInfoVisible = params.portraitInfoVisible;
        }
        if (params.portraitDragY !== undefined) {
            this.portraitDragY = params.portraitDragY;
        }
        if (params.portraitSwitching !== undefined) {
            this.portraitSwitching = params.portraitSwitching;
        }
        if (params.videoAspect !== undefined) {
            this.videoAspect = params.videoAspect;
        }
        if (params.stageH !== undefined) {
            this.stageH = params.stageH;
        }
        if (params.portraitNextCover !== undefined) {
            this.portraitNextCover = params.portraitNextCover;
        }
        if (params.portraitPrevCover !== undefined) {
            this.portraitPrevCover = params.portraitPrevCover;
        }
        if (params.fullscreenFromPortrait !== undefined) {
            this.fullscreenFromPortrait = params.fullscreenFromPortrait;
        }
        if (params.sheetComment !== undefined) {
            this.sheetComment = params.sheetComment;
        }
        if (params.sheetCommentIsSub !== undefined) {
            this.sheetCommentIsSub = params.sheetCommentIsSub;
        }
        if (params.controlsVisible !== undefined) {
            this.controlsVisible = params.controlsVisible;
        }
        if (params.infoTab !== undefined) {
            this.infoTab = params.infoTab;
        }
        if (params.infoTabIndex !== undefined) {
            this.infoTabIndex = params.infoTabIndex;
        }
        if (params.briefExpanded !== undefined) {
            this.briefExpanded = params.briefExpanded;
        }
        if (params.commentSort !== undefined) {
            this.commentSort = params.commentSort;
        }
        if (params.comments !== undefined) {
            this.comments = params.comments;
        }
        if (params.commentPinned !== undefined) {
            this.commentPinned = params.commentPinned;
        }
        if (params.commentsLoading !== undefined) {
            this.commentsLoading = params.commentsLoading;
        }
        if (params.commentsError !== undefined) {
            this.commentsError = params.commentsError;
        }
        if (params.commentTotal !== undefined) {
            this.commentTotal = params.commentTotal;
        }
        if (params.commentEnd !== undefined) {
            this.commentEnd = params.commentEnd;
        }
        if (params.commentLoaded !== undefined) {
            this.commentLoaded = params.commentLoaded;
        }
        if (params.commentRefreshing !== undefined) {
            this.commentRefreshing = params.commentRefreshing;
        }
        if (params.expandedRpid !== undefined) {
            this.expandedRpid = params.expandedRpid;
        }
        if (params.focusedRpid !== undefined) {
            this.focusedRpid = params.focusedRpid;
        }
        if (params.subComments !== undefined) {
            this.subComments = params.subComments;
        }
        if (params.commentLikeTick !== undefined) {
            this.commentLikeTick = params.commentLikeTick;
        }
        if (params.subLoading !== undefined) {
            this.subLoading = params.subLoading;
        }
        if (params.subEnd !== undefined) {
            this.subEnd = params.subEnd;
        }
        if (params.subTotal !== undefined) {
            this.subTotal = params.subTotal;
        }
        if (params.composerVisible !== undefined) {
            this.composerVisible = params.composerVisible;
        }
        if (params.composerText !== undefined) {
            this.composerText = params.composerText;
        }
        if (params.composerSending !== undefined) {
            this.composerSending = params.composerSending;
        }
        if (params.composerTarget !== undefined) {
            this.composerTarget = params.composerTarget;
        }
        if (params.keyboardH !== undefined) {
            this.keyboardH = params.keyboardH;
        }
        if (params.kbOffset !== undefined) {
            this.kbOffset = params.kbOffset;
        }
        if (params.bottomInset !== undefined) {
            this.bottomInset = params.bottomInset;
        }
        if (params.topInset !== undefined) {
            this.topInset = params.topInset;
        }
        if (params.composerPanel !== undefined) {
            this.composerPanel = params.composerPanel;
        }
        if (params.composerEmotes !== undefined) {
            this.composerEmotes = params.composerEmotes;
        }
        if (params.composerEmotesLoading !== undefined) {
            this.composerEmotesLoading = params.composerEmotesLoading;
        }
        if (params.selStart !== undefined) {
            this.selStart = params.selStart;
        }
        if (params.selEnd !== undefined) {
            this.selEnd = params.selEnd;
        }
        if (params.mentionSearchVisible !== undefined) {
            this.mentionSearchVisible = params.mentionSearchVisible;
        }
        if (params.mentionKeyword !== undefined) {
            this.mentionKeyword = params.mentionKeyword;
        }
        if (params.mentionUsers !== undefined) {
            this.mentionUsers = params.mentionUsers;
        }
        if (params.mentionLoading !== undefined) {
            this.mentionLoading = params.mentionLoading;
        }
        if (params.composerController !== undefined) {
            this.composerController = params.composerController;
        }
        if (params.mentionSearchController !== undefined) {
            this.mentionSearchController = params.mentionSearchController;
        }
        if (params.mentionTick !== undefined) {
            this.mentionTick = params.mentionTick;
        }
        if (params.composerPics !== undefined) {
            this.composerPics = params.composerPics;
        }
        if (params.viewerVisible !== undefined) {
            this.viewerVisible = params.viewerVisible;
        }
        if (params.viewerImages !== undefined) {
            this.viewerImages = params.viewerImages;
        }
        if (params.viewerIndex !== undefined) {
            this.viewerIndex = params.viewerIndex;
        }
        if (params.focusedSubRpid !== undefined) {
            this.focusedSubRpid = params.focusedSubRpid;
        }
        if (params.recommendList !== undefined) {
            this.recommendList = params.recommendList;
        }
        if (params.recommendLoading !== undefined) {
            this.recommendLoading = params.recommendLoading;
        }
        if (params.sponsorSegments !== undefined) {
            this.sponsorSegments = params.sponsorSegments;
        }
        if (params.sbSkipped !== undefined) {
            this.sbSkipped = params.sbSkipped;
        }
        if (params.prefs !== undefined) {
            this.prefs = params.prefs;
        }
        if (params.hudText !== undefined) {
            this.hudText = params.hudText;
        }
        if (params.hudVisible !== undefined) {
            this.hudVisible = params.hudVisible;
        }
        if (params.recommendCard !== undefined) {
            this.recommendCard = params.recommendCard;
        }
        if (params.showRecommendCard !== undefined) {
            this.showRecommendCard = params.showRecommendCard;
        }
        if (params.playEnded !== undefined) {
            this.playEnded = params.playEnded;
        }
        if (params.displayExtra !== undefined) {
            this.displayExtra = params.displayExtra;
        }
        if (params.autoAllowed !== undefined) {
            this.autoAllowed = params.autoAllowed;
        }
        if (params.manualPending !== undefined) {
            this.manualPending = params.manualPending;
        }
        if (params.tagList !== undefined) {
            this.tagList = params.tagList;
        }
        if (params.liked !== undefined) {
            this.liked = params.liked;
        }
        if (params.likeTextUi !== undefined) {
            this.likeTextUi = params.likeTextUi;
        }
        if (params.likeCount !== undefined) {
            this.likeCount = params.likeCount;
        }
        if (params.likeBusy !== undefined) {
            this.likeBusy = params.likeBusy;
        }
        if (params.favored !== undefined) {
            this.favored = params.favored;
        }
        if (params.coined !== undefined) {
            this.coined = params.coined;
        }
        if (params.coinGiven !== undefined) {
            this.coinGiven = params.coinGiven;
        }
        if (params.coinWithLike !== undefined) {
            this.coinWithLike = params.coinWithLike;
        }
        if (params.coinBusy !== undefined) {
            this.coinBusy = params.coinBusy;
        }
        if (params.tripleBusy !== undefined) {
            this.tripleBusy = params.tripleBusy;
        }
        if (params.tripleHoldActive !== undefined) {
            this.tripleHoldActive = params.tripleHoldActive;
        }
        if (params.tripleHoldPct !== undefined) {
            this.tripleHoldPct = params.tripleHoldPct;
        }
        if (params.tripleHoldTimer !== undefined) {
            this.tripleHoldTimer = params.tripleHoldTimer;
        }
        if (params.tripleHoldFired !== undefined) {
            this.tripleHoldFired = params.tripleHoldFired;
        }
        if (params.playerLocked !== undefined) {
            this.playerLocked = params.playerLocked;
        }
        if (params.suppressLikeClick !== undefined) {
            this.suppressLikeClick = params.suppressLikeClick;
        }
        if (params.sheetVisible !== undefined) {
            this.sheetVisible = params.sheetVisible;
        }
        if (params.sheetKind !== undefined) {
            this.sheetKind = params.sheetKind;
        }
        if (params.favFolders !== undefined) {
            this.favFolders = params.favFolders;
        }
        if (params.favChecked !== undefined) {
            this.favChecked = params.favChecked;
        }
        if (params.favLoading !== undefined) {
            this.favLoading = params.favLoading;
        }
        if (params.favBusy !== undefined) {
            this.favBusy = params.favBusy;
        }
        if (params.historySavedAt !== undefined) {
            this.historySavedAt = params.historySavedAt;
        }
        if (params.danmakuComposerVisible !== undefined) {
            this.danmakuComposerVisible = params.danmakuComposerVisible;
        }
        if (params.danmakuDraft !== undefined) {
            this.danmakuDraft = params.danmakuDraft;
        }
        if (params.danmakuSending !== undefined) {
            this.danmakuSending = params.danmakuSending;
        }
        if (params.dragging !== undefined) {
            this.dragging = params.dragging;
        }
        if (params.player !== undefined) {
            this.player = params.player;
        }
        if (params.xController !== undefined) {
            this.xController = params.xController;
        }
        if (params.pipController !== undefined) {
            this.pipController = params.pipController;
        }
        if (params.pipSurfaceId !== undefined) {
            this.pipSurfaceId = params.pipSurfaceId;
        }
        if (params.pipStarting !== undefined) {
            this.pipStarting = params.pipStarting;
        }
        if (params.pipActive !== undefined) {
            this.pipActive = params.pipActive;
        }
        if (params.pipPageId !== undefined) {
            this.pipPageId = params.pipPageId;
        }
        if (params.pipArmTries !== undefined) {
            this.pipArmTries = params.pipArmTries;
        }
        if (params.pipStartTimer !== undefined) {
            this.pipStartTimer = params.pipStartTimer;
        }
        if (params.pipPlayingBefore !== undefined) {
            this.pipPlayingBefore = params.pipPlayingBefore;
        }
        if (params.backgroundRunning !== undefined) {
            this.backgroundRunning = params.backgroundRunning;
        }
        if (params.pipSuppressed !== undefined) {
            this.pipSuppressed = params.pipSuppressed;
        }
        if (params.pipAutoArmed !== undefined) {
            this.pipAutoArmed = params.pipAutoArmed;
        }
        if (params.pushedChild !== undefined) {
            this.pushedChild = params.pushedChild;
        }
        if (params.pushWantsPiP !== undefined) {
            this.pushWantsPiP = params.pushWantsPiP;
        }
        if (params.leavingPage !== undefined) {
            this.leavingPage = params.leavingPage;
        }
        if (params.appInBackground !== undefined) {
            this.appInBackground = params.appInBackground;
        }
        if (params.hiddenAtMs !== undefined) {
            this.hiddenAtMs = params.hiddenAtMs;
        }
        if (params.hiddenWatchdogStrikes !== undefined) {
            this.hiddenWatchdogStrikes = params.hiddenWatchdogStrikes;
        }
        if (params.hiddenWatchdog !== undefined) {
            this.hiddenWatchdog = params.hiddenWatchdog;
        }
        if (params.videoPixelWidth !== undefined) {
            this.videoPixelWidth = params.videoPixelWidth;
        }
        if (params.videoPixelHeight !== undefined) {
            this.videoPixelHeight = params.videoPixelHeight;
        }
        if (params.playbackSession !== undefined) {
            this.playbackSession = params.playbackSession;
        }
        if (params.sessionSyncedAt !== undefined) {
            this.sessionSyncedAt = params.sessionSyncedAt;
        }
        if (params.sheetMaterial !== undefined) {
            this.sheetMaterial = params.sheetMaterial;
        }
        if (params.sheetMaterialOn !== undefined) {
            this.sheetMaterialOn = params.sheetMaterialOn;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
        if (params.commentScroller !== undefined) {
            this.commentScroller = params.commentScroller;
        }
        if (params.settingsScroller !== undefined) {
            this.settingsScroller = params.settingsScroller;
        }
        if (params.tabsController !== undefined) {
            this.tabsController = params.tabsController;
        }
        if (params.commentCursor !== undefined) {
            this.commentCursor = params.commentCursor;
        }
        if (params.subRoot !== undefined) {
            this.subRoot = params.subRoot;
        }
        if (params.subPage !== undefined) {
            this.subPage = params.subPage;
        }
        if (params.composerRoot !== undefined) {
            this.composerRoot = params.composerRoot;
        }
        if (params.composerParent !== undefined) {
            this.composerParent = params.composerParent;
        }
        if (params.mainWin !== undefined) {
            this.mainWin = params.mainWin;
        }
        if (params.keyboardWatcher !== undefined) {
            this.keyboardWatcher = params.keyboardWatcher;
        }
        if (params.pageH !== undefined) {
            this.pageH = params.pageH;
        }
        if (params.basePageH !== undefined) {
            this.basePageH = params.basePageH;
        }
        if (params.keepOn !== undefined) {
            this.keepOn = params.keepOn;
        }
        if (params.interrupted !== undefined) {
            this.interrupted = params.interrupted;
        }
        if (params.interruptMs !== undefined) {
            this.interruptMs = params.interruptMs;
        }
        if (params.appBgHandler !== undefined) {
            this.appBgHandler = params.appBgHandler;
        }
        if (params.appFgHandler !== undefined) {
            this.appFgHandler = params.appFgHandler;
        }
        if (params.playRetried !== undefined) {
            this.playRetried = params.playRetried;
        }
        if (params.surfaceWatch !== undefined) {
            this.surfaceWatch = params.surfaceWatch;
        }
        if (params.controlTimer !== undefined) {
            this.controlTimer = params.controlTimer;
        }
        if (params.hudTimer !== undefined) {
            this.hudTimer = params.hudTimer;
        }
        if (params.resumeMs !== undefined) {
            this.resumeMs = params.resumeMs;
        }
        if (params.surfaceWidth !== undefined) {
            this.surfaceWidth = params.surfaceWidth;
        }
        if (params.surfaceHeight !== undefined) {
            this.surfaceHeight = params.surfaceHeight;
        }
        if (params.portraitHistory !== undefined) {
            this.portraitHistory = params.portraitHistory;
        }
        if (params.portraitForward !== undefined) {
            this.portraitForward = params.portraitForward;
        }
        if (params.portraitEnterAt !== undefined) {
            this.portraitEnterAt = params.portraitEnterAt;
        }
        if (params.portraitPrefetch !== undefined) {
            this.portraitPrefetch = params.portraitPrefetch;
        }
        if (params.portraitPrefetching !== undefined) {
            this.portraitPrefetching = params.portraitPrefetching;
        }
        if (params.portraitPrefetchBvid !== undefined) {
            this.portraitPrefetchBvid = params.portraitPrefetchBvid;
        }
        if (params.danmakuResume !== undefined) {
            this.danmakuResume = params.danmakuResume;
        }
        if (params.pausedForPush !== undefined) {
            this.pausedForPush = params.pausedForPush;
        }
        if (params.userPaused !== undefined) {
            this.userPaused = params.userPaused;
        }
        if (params.screenOff !== undefined) {
            this.screenOff = params.screenOff;
        }
        if (params.screenOffHandler !== undefined) {
            this.screenOffHandler = params.screenOffHandler;
        }
        if (params.screenOnHandler !== undefined) {
            this.screenOnHandler = params.screenOnHandler;
        }
        if (params.displayDragBase !== undefined) {
            this.displayDragBase = params.displayDragBase;
        }
        if (params.arrowDragging !== undefined) {
            this.arrowDragging = params.arrowDragging;
        }
        if (params.danmakuCtx !== undefined) {
            this.danmakuCtx = params.danmakuCtx;
        }
        if (params.danmakuReady !== undefined) {
            this.danmakuReady = params.danmakuReady;
        }
        if (params.danmakuWidth !== undefined) {
            this.danmakuWidth = params.danmakuWidth;
        }
        if (params.danmakuHeight !== undefined) {
            this.danmakuHeight = params.danmakuHeight;
        }
        if (params.danmakuLogSig !== undefined) {
            this.danmakuLogSig = params.danmakuLogSig;
        }
        if (params.danmakuList !== undefined) {
            this.danmakuList = params.danmakuList;
        }
        if (params.danmakuActive !== undefined) {
            this.danmakuActive = params.danmakuActive;
        }
        if (params.danmakuEmit !== undefined) {
            this.danmakuEmit = params.danmakuEmit;
        }
        if (params.danmakuCid !== undefined) {
            this.danmakuCid = params.danmakuCid;
        }
        if (params.danmakuToken !== undefined) {
            this.danmakuToken = params.danmakuToken;
        }
        if (params.danmakuTimer !== undefined) {
            this.danmakuTimer = params.danmakuTimer;
        }
        if (params.danmakuLanes !== undefined) {
            this.danmakuLanes = params.danmakuLanes;
        }
        if (params.danmakuClockPos !== undefined) {
            this.danmakuClockPos = params.danmakuClockPos;
        }
        if (params.danmakuClockAt !== undefined) {
            this.danmakuClockAt = params.danmakuClockAt;
        }
        if (params.danmakuClockPlaying !== undefined) {
            this.danmakuClockPlaying = params.danmakuClockPlaying;
        }
        if (params.danmakuLastPos !== undefined) {
            this.danmakuLastPos = params.danmakuLastPos;
        }
        if (params.danmakuWasOn !== undefined) {
            this.danmakuWasOn = params.danmakuWasOn;
        }
        if (params.danmakuRatio !== undefined) {
            this.danmakuRatio = params.danmakuRatio;
        }
        if (params.danmakuFrameKey !== undefined) {
            this.danmakuFrameKey = params.danmakuFrameKey;
        }
        if (params.gestureMode !== undefined) {
            this.gestureMode = params.gestureMode;
        }
        if (params.seekBaseMs !== undefined) {
            this.seekBaseMs = params.seekBaseMs;
        }
        if (params.seekPreviewMs !== undefined) {
            this.seekPreviewMs = params.seekPreviewMs;
        }
        if (params.seekSteps !== undefined) {
            this.seekSteps = params.seekSteps;
        }
        if (params.startBrightness !== undefined) {
            this.startBrightness = params.startBrightness;
        }
        if (params.originalBrightness !== undefined) {
            this.originalBrightness = params.originalBrightness;
        }
        if (params.startVolume !== undefined) {
            this.startVolume = params.startVolume;
        }
        if (params.holdSpeedActive !== undefined) {
            this.holdSpeedActive = params.holdSpeedActive;
        }
        if (params.audioFallbackTried !== undefined) {
            this.audioFallbackTried = params.audioFallbackTried;
        }
        if (params.videoFallbackTried !== undefined) {
            this.videoFallbackTried = params.videoFallbackTried;
        }
        if (params.stallRecoveries !== undefined) {
            this.stallRecoveries = params.stallRecoveries;
        }
        if (params.pinnedComment !== undefined) {
            this.pinnedComment = params.pinnedComment;
        }
        if (params.playbackOwner !== undefined) {
            this.playbackOwner = params.playbackOwner;
        }
        if (params.pageVisible !== undefined) {
            this.pageVisible = params.pageVisible;
        }
        if (params.zombieTimer !== undefined) {
            this.zombieTimer = params.zombieTimer;
        }
        if (params.zombieMiss !== undefined) {
            this.zombieMiss = params.zombieMiss;
        }
        if (params.pageZombieDone !== undefined) {
            this.pageZombieDone = params.pageZombieDone;
        }
    }
    updateStateVars(params: VideoPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__detail.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__playError.purgeDependencyOnElmtId(rmElmtId);
        this.__playing.purgeDependencyOnElmtId(rmElmtId);
        this.__authorFollowed.purgeDependencyOnElmtId(rmElmtId);
        this.__started.purgeDependencyOnElmtId(rmElmtId);
        this.__videoBuffering.purgeDependencyOnElmtId(rmElmtId);
        this.__positionMs.purgeDependencyOnElmtId(rmElmtId);
        this.__durationMs.purgeDependencyOnElmtId(rmElmtId);
        this.__fullscreen.purgeDependencyOnElmtId(rmElmtId);
        this.__canvasHeight.purgeDependencyOnElmtId(rmElmtId);
        this.__portraitMode.purgeDependencyOnElmtId(rmElmtId);
        this.__portraitDescExpanded.purgeDependencyOnElmtId(rmElmtId);
        this.__portraitInfoVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__portraitDragY.purgeDependencyOnElmtId(rmElmtId);
        this.__videoAspect.purgeDependencyOnElmtId(rmElmtId);
        this.__stageH.purgeDependencyOnElmtId(rmElmtId);
        this.__portraitNextCover.purgeDependencyOnElmtId(rmElmtId);
        this.__portraitPrevCover.purgeDependencyOnElmtId(rmElmtId);
        this.__fullscreenFromPortrait.purgeDependencyOnElmtId(rmElmtId);
        this.__sheetComment.purgeDependencyOnElmtId(rmElmtId);
        this.__sheetCommentIsSub.purgeDependencyOnElmtId(rmElmtId);
        this.__controlsVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__infoTab.purgeDependencyOnElmtId(rmElmtId);
        this.__infoTabIndex.purgeDependencyOnElmtId(rmElmtId);
        this.__briefExpanded.purgeDependencyOnElmtId(rmElmtId);
        this.__commentSort.purgeDependencyOnElmtId(rmElmtId);
        this.__comments.purgeDependencyOnElmtId(rmElmtId);
        this.__commentPinned.purgeDependencyOnElmtId(rmElmtId);
        this.__commentsLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__commentsError.purgeDependencyOnElmtId(rmElmtId);
        this.__commentTotal.purgeDependencyOnElmtId(rmElmtId);
        this.__commentEnd.purgeDependencyOnElmtId(rmElmtId);
        this.__commentLoaded.purgeDependencyOnElmtId(rmElmtId);
        this.__commentRefreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__expandedRpid.purgeDependencyOnElmtId(rmElmtId);
        this.__focusedRpid.purgeDependencyOnElmtId(rmElmtId);
        this.__subComments.purgeDependencyOnElmtId(rmElmtId);
        this.__commentLikeTick.purgeDependencyOnElmtId(rmElmtId);
        this.__subLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__subEnd.purgeDependencyOnElmtId(rmElmtId);
        this.__subTotal.purgeDependencyOnElmtId(rmElmtId);
        this.__composerVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__composerText.purgeDependencyOnElmtId(rmElmtId);
        this.__composerSending.purgeDependencyOnElmtId(rmElmtId);
        this.__composerTarget.purgeDependencyOnElmtId(rmElmtId);
        this.__keyboardH.purgeDependencyOnElmtId(rmElmtId);
        this.__kbOffset.purgeDependencyOnElmtId(rmElmtId);
        this.__bottomInset.purgeDependencyOnElmtId(rmElmtId);
        this.__topInset.purgeDependencyOnElmtId(rmElmtId);
        this.__composerPanel.purgeDependencyOnElmtId(rmElmtId);
        this.__composerEmotes.purgeDependencyOnElmtId(rmElmtId);
        this.__composerEmotesLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__selStart.purgeDependencyOnElmtId(rmElmtId);
        this.__selEnd.purgeDependencyOnElmtId(rmElmtId);
        this.__mentionSearchVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__mentionKeyword.purgeDependencyOnElmtId(rmElmtId);
        this.__mentionUsers.purgeDependencyOnElmtId(rmElmtId);
        this.__mentionLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__composerPics.purgeDependencyOnElmtId(rmElmtId);
        this.__viewerVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__viewerImages.purgeDependencyOnElmtId(rmElmtId);
        this.__viewerIndex.purgeDependencyOnElmtId(rmElmtId);
        this.__focusedSubRpid.purgeDependencyOnElmtId(rmElmtId);
        this.__recommendList.purgeDependencyOnElmtId(rmElmtId);
        this.__recommendLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__sbEnabled.purgeDependencyOnElmtId(rmElmtId);
        this.__sbTick.purgeDependencyOnElmtId(rmElmtId);
        this.__sponsorSegments.purgeDependencyOnElmtId(rmElmtId);
        this.__prefs.purgeDependencyOnElmtId(rmElmtId);
        this.__hudText.purgeDependencyOnElmtId(rmElmtId);
        this.__hudVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__recommendCard.purgeDependencyOnElmtId(rmElmtId);
        this.__showRecommendCard.purgeDependencyOnElmtId(rmElmtId);
        this.__playEnded.purgeDependencyOnElmtId(rmElmtId);
        this.__displayExtra.purgeDependencyOnElmtId(rmElmtId);
        this.__topImmersive.purgeDependencyOnElmtId(rmElmtId);
        this.__topInsetColor.purgeDependencyOnElmtId(rmElmtId);
        this.__pipEnabled.purgeDependencyOnElmtId(rmElmtId);
        this.__pipAutoEnter.purgeDependencyOnElmtId(rmElmtId);
        this.__pipKeepPlaying.purgeDependencyOnElmtId(rmElmtId);
        this.__pipDanmaku.purgeDependencyOnElmtId(rmElmtId);
        this.__briefAutoExpand.purgeDependencyOnElmtId(rmElmtId);
        this.__briefCopy.purgeDependencyOnElmtId(rmElmtId);
        this.__autoPlay.purgeDependencyOnElmtId(rmElmtId);
        this.__mobileAutoPlay.purgeDependencyOnElmtId(rmElmtId);
        this.__autoAllowed.purgeDependencyOnElmtId(rmElmtId);
        this.__manualPending.purgeDependencyOnElmtId(rmElmtId);
        this.__tagList.purgeDependencyOnElmtId(rmElmtId);
        this.__liked.purgeDependencyOnElmtId(rmElmtId);
        this.__likeTextUi.purgeDependencyOnElmtId(rmElmtId);
        this.__favored.purgeDependencyOnElmtId(rmElmtId);
        this.__coined.purgeDependencyOnElmtId(rmElmtId);
        this.__coinGiven.purgeDependencyOnElmtId(rmElmtId);
        this.__coinWithLike.purgeDependencyOnElmtId(rmElmtId);
        this.__tripleHoldActive.purgeDependencyOnElmtId(rmElmtId);
        this.__tripleHoldPct.purgeDependencyOnElmtId(rmElmtId);
        this.__playerLocked.purgeDependencyOnElmtId(rmElmtId);
        this.__sheetVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__sheetKind.purgeDependencyOnElmtId(rmElmtId);
        this.__favFolders.purgeDependencyOnElmtId(rmElmtId);
        this.__favChecked.purgeDependencyOnElmtId(rmElmtId);
        this.__favLoading.purgeDependencyOnElmtId(rmElmtId);
        this.__danmakuComposerVisible.purgeDependencyOnElmtId(rmElmtId);
        this.__danmakuDraft.purgeDependencyOnElmtId(rmElmtId);
        this.__danmakuSending.purgeDependencyOnElmtId(rmElmtId);
        this.__sheetMaterialOn.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__detail.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__playError.aboutToBeDeleted();
        this.__playing.aboutToBeDeleted();
        this.__authorFollowed.aboutToBeDeleted();
        this.__started.aboutToBeDeleted();
        this.__videoBuffering.aboutToBeDeleted();
        this.__positionMs.aboutToBeDeleted();
        this.__durationMs.aboutToBeDeleted();
        this.__fullscreen.aboutToBeDeleted();
        this.__canvasHeight.aboutToBeDeleted();
        this.__portraitMode.aboutToBeDeleted();
        this.__portraitDescExpanded.aboutToBeDeleted();
        this.__portraitInfoVisible.aboutToBeDeleted();
        this.__portraitDragY.aboutToBeDeleted();
        this.__videoAspect.aboutToBeDeleted();
        this.__stageH.aboutToBeDeleted();
        this.__portraitNextCover.aboutToBeDeleted();
        this.__portraitPrevCover.aboutToBeDeleted();
        this.__fullscreenFromPortrait.aboutToBeDeleted();
        this.__sheetComment.aboutToBeDeleted();
        this.__sheetCommentIsSub.aboutToBeDeleted();
        this.__controlsVisible.aboutToBeDeleted();
        this.__infoTab.aboutToBeDeleted();
        this.__infoTabIndex.aboutToBeDeleted();
        this.__briefExpanded.aboutToBeDeleted();
        this.__commentSort.aboutToBeDeleted();
        this.__comments.aboutToBeDeleted();
        this.__commentPinned.aboutToBeDeleted();
        this.__commentsLoading.aboutToBeDeleted();
        this.__commentsError.aboutToBeDeleted();
        this.__commentTotal.aboutToBeDeleted();
        this.__commentEnd.aboutToBeDeleted();
        this.__commentLoaded.aboutToBeDeleted();
        this.__commentRefreshing.aboutToBeDeleted();
        this.__expandedRpid.aboutToBeDeleted();
        this.__focusedRpid.aboutToBeDeleted();
        this.__subComments.aboutToBeDeleted();
        this.__commentLikeTick.aboutToBeDeleted();
        this.__subLoading.aboutToBeDeleted();
        this.__subEnd.aboutToBeDeleted();
        this.__subTotal.aboutToBeDeleted();
        this.__composerVisible.aboutToBeDeleted();
        this.__composerText.aboutToBeDeleted();
        this.__composerSending.aboutToBeDeleted();
        this.__composerTarget.aboutToBeDeleted();
        this.__keyboardH.aboutToBeDeleted();
        this.__kbOffset.aboutToBeDeleted();
        this.__bottomInset.aboutToBeDeleted();
        this.__topInset.aboutToBeDeleted();
        this.__composerPanel.aboutToBeDeleted();
        this.__composerEmotes.aboutToBeDeleted();
        this.__composerEmotesLoading.aboutToBeDeleted();
        this.__selStart.aboutToBeDeleted();
        this.__selEnd.aboutToBeDeleted();
        this.__mentionSearchVisible.aboutToBeDeleted();
        this.__mentionKeyword.aboutToBeDeleted();
        this.__mentionUsers.aboutToBeDeleted();
        this.__mentionLoading.aboutToBeDeleted();
        this.__composerPics.aboutToBeDeleted();
        this.__viewerVisible.aboutToBeDeleted();
        this.__viewerImages.aboutToBeDeleted();
        this.__viewerIndex.aboutToBeDeleted();
        this.__focusedSubRpid.aboutToBeDeleted();
        this.__recommendList.aboutToBeDeleted();
        this.__recommendLoading.aboutToBeDeleted();
        this.__sbEnabled.aboutToBeDeleted();
        this.__sbTick.aboutToBeDeleted();
        this.__sponsorSegments.aboutToBeDeleted();
        this.__prefs.aboutToBeDeleted();
        this.__hudText.aboutToBeDeleted();
        this.__hudVisible.aboutToBeDeleted();
        this.__recommendCard.aboutToBeDeleted();
        this.__showRecommendCard.aboutToBeDeleted();
        this.__playEnded.aboutToBeDeleted();
        this.__displayExtra.aboutToBeDeleted();
        this.__topImmersive.aboutToBeDeleted();
        this.__topInsetColor.aboutToBeDeleted();
        this.__pipEnabled.aboutToBeDeleted();
        this.__pipAutoEnter.aboutToBeDeleted();
        this.__pipKeepPlaying.aboutToBeDeleted();
        this.__pipDanmaku.aboutToBeDeleted();
        this.__briefAutoExpand.aboutToBeDeleted();
        this.__briefCopy.aboutToBeDeleted();
        this.__autoPlay.aboutToBeDeleted();
        this.__mobileAutoPlay.aboutToBeDeleted();
        this.__autoAllowed.aboutToBeDeleted();
        this.__manualPending.aboutToBeDeleted();
        this.__tagList.aboutToBeDeleted();
        this.__liked.aboutToBeDeleted();
        this.__likeTextUi.aboutToBeDeleted();
        this.__favored.aboutToBeDeleted();
        this.__coined.aboutToBeDeleted();
        this.__coinGiven.aboutToBeDeleted();
        this.__coinWithLike.aboutToBeDeleted();
        this.__tripleHoldActive.aboutToBeDeleted();
        this.__tripleHoldPct.aboutToBeDeleted();
        this.__playerLocked.aboutToBeDeleted();
        this.__sheetVisible.aboutToBeDeleted();
        this.__sheetKind.aboutToBeDeleted();
        this.__favFolders.aboutToBeDeleted();
        this.__favChecked.aboutToBeDeleted();
        this.__favLoading.aboutToBeDeleted();
        this.__danmakuComposerVisible.aboutToBeDeleted();
        this.__danmakuDraft.aboutToBeDeleted();
        this.__danmakuSending.aboutToBeDeleted();
        this.__sheetMaterialOn.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private videoParam: VideoOpenParam;
    private __detail: ObservedPropertyObjectPU<VideoDetail>;
    get detail() {
        return this.__detail.get();
    }
    set detail(newValue: VideoDetail) {
        this.__detail.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __errorText: ObservedPropertySimplePU<string>;
    get errorText() {
        return this.__errorText.get();
    }
    set errorText(newValue: string) {
        this.__errorText.set(newValue);
    }
    private __playError: ObservedPropertySimplePU<string>;
    get playError() {
        return this.__playError.get();
    }
    set playError(newValue: string) {
        this.__playError.set(newValue);
    }
    private __playing: ObservedPropertySimplePU<boolean>;
    get playing() {
        return this.__playing.get();
    }
    set playing(newValue: boolean) {
        this.__playing.set(newValue);
    }
    /** 作者关注态：以 relation 接口为准，进出播放页 / 从 UP 主页返回都重新核对 */
    private __authorFollowed: ObservedPropertySimplePU<boolean>;
    get authorFollowed() {
        return this.__authorFollowed.get();
    }
    set authorFollowed(newValue: boolean) {
        this.__authorFollowed.set(newValue);
    }
    private authorFollowBusy: boolean;
    private __started: ObservedPropertySimplePU<boolean>;
    get started() {
        return this.__started.get();
    }
    set started(newValue: boolean) {
        this.__started.set(newValue);
    }
    /** V2.2.2 补充：画面正在等数据（起播等首帧 / 播放中缓冲 / 停帧自救），用于显示加载转圈 */
    private __videoBuffering: ObservedPropertySimplePU<boolean>;
    get videoBuffering() {
        return this.__videoBuffering.get();
    }
    set videoBuffering(newValue: boolean) {
        this.__videoBuffering.set(newValue);
    }
    private __positionMs: ObservedPropertySimplePU<number>;
    get positionMs() {
        return this.__positionMs.get();
    }
    set positionMs(newValue: number) {
        this.__positionMs.set(newValue);
    }
    private __durationMs: ObservedPropertySimplePU<number>;
    get durationMs() {
        return this.__durationMs.get();
    }
    set durationMs(newValue: number) {
        this.__durationMs.set(newValue);
    }
    /**
     * 精确进度（毫秒，不驱动 UI）。
     * positionMs 只在「显示的秒数变了」时更新，免得每秒重建整页；
     * 需要毫秒精度的逻辑（快进快退基准、写观看记录、播控中心快照）都读这个。
     */
    private positionRawMs: number;
    /** 上一次刷新 positionMs 时显示的秒数 */
    private lastShownSec: number;
    private __fullscreen: ObservedPropertySimplePU<boolean>;
    get fullscreen() {
        return this.__fullscreen.get();
    }
    set fullscreen(newValue: boolean) {
        this.__fullscreen.set(newValue);
    }
    private __canvasHeight: ObservedPropertySimplePU<number>;
    get canvasHeight() {
        return this.__canvasHeight.get();
    }
    set canvasHeight(newValue: number) {
        this.__canvasHeight.set(newValue);
    }
    /** 竖屏连播模式：视频铺满整屏 + 右侧竖排互动 + 底部浮层（参考 B 站竖屏沉浸） */
    private __portraitMode: ObservedPropertySimplePU<boolean>;
    get portraitMode() {
        return this.__portraitMode.get();
    }
    set portraitMode(newValue: boolean) {
        this.__portraitMode.set(newValue);
    }
    /** 竖屏模式下底部信息浮层是否展开（展开简介时浮层拉高） */
    private __portraitDescExpanded: ObservedPropertySimplePU<boolean>;
    get portraitDescExpanded() {
        return this.__portraitDescExpanded.get();
    }
    set portraitDescExpanded(newValue: boolean) {
        this.__portraitDescExpanded.set(newValue);
    }
    /** 竖屏连播：底部 up 信息 + 视频名称是否显示（点击屏幕切换，进度条与操作行固定显示） */
    private __portraitInfoVisible: ObservedPropertySimplePU<boolean>;
    get portraitInfoVisible() {
        return this.__portraitInfoVisible.get();
    }
    set portraitInfoVisible(newValue: boolean) {
        this.__portraitInfoVisible.set(newValue);
    }
    /** 竖屏连播：上下拖拽切换时，视频与浮层跟随手指的实时位移（vp，负值=向上滑出） */
    private __portraitDragY: ObservedPropertySimplePU<number>;
    get portraitDragY() {
        return this.__portraitDragY.get();
    }
    set portraitDragY(newValue: number) {
        this.__portraitDragY.set(newValue);
    }
    /** 竖屏连播：正在执行「滑出→切换→滑入」动画，动画期间忽略新手势 */
    private portraitSwitching: boolean;
    /** 视频真实比例（高 / 宽）：竖屏连播按它摆画面容器，避免画面居中后上方留一大片黑 */
    private __videoAspect: ObservedPropertySimplePU<number>;
    get videoAspect() {
        return this.__videoAspect.get();
    }
    set videoAspect(newValue: number) {
        this.__videoAspect.set(newValue);
    }
    /** 整屏高度（vp）：竖屏切换的滑出滑入距离基准 */
    private __stageH: ObservedPropertySimplePU<number>;
    get stageH() {
        return this.__stageH.get();
    }
    set stageH(newValue: number) {
        this.__stageH.set(newValue);
    }
    /** 竖屏连播：预取到的下一条封面（上滑时从底部露出，避免切换过程纯黑） */
    private __portraitNextCover: ObservedPropertySimplePU<string>;
    get portraitNextCover() {
        return this.__portraitNextCover.get();
    }
    set portraitNextCover(newValue: string) {
        this.__portraitNextCover.set(newValue);
    }
    /** 竖屏连播：下滑时要回到的上一条封面 */
    private __portraitPrevCover: ObservedPropertySimplePU<string>;
    get portraitPrevCover() {
        return this.__portraitPrevCover.get();
    }
    set portraitPrevCover(newValue: string) {
        this.__portraitPrevCover.set(newValue);
    }
    /** 从竖屏连播进的全屏：退出全屏要回到连播而不是普通播放页 */
    private __fullscreenFromPortrait: ObservedPropertySimplePU<boolean>;
    get fullscreenFromPortrait() {
        return this.__fullscreenFromPortrait.get();
    }
    set fullscreenFromPortrait(newValue: boolean) {
        this.__fullscreenFromPortrait.set(newValue);
    }
    /** 评论长按弹窗（内容由系统半模态承载，这里只存「长按的是哪条」） */
    private __sheetComment: ObservedPropertyObjectPU<VideoComment>;
    get sheetComment() {
        return this.__sheetComment.get();
    }
    set sheetComment(newValue: VideoComment) {
        this.__sheetComment.set(newValue);
    }
    private __sheetCommentIsSub: ObservedPropertySimplePU<boolean>;
    get sheetCommentIsSub() {
        return this.__sheetCommentIsSub.get();
    }
    set sheetCommentIsSub(newValue: boolean) {
        this.__sheetCommentIsSub.set(newValue);
    }
    /** 控制条（返回 / 中央播放键 / 进度条）是否可见 */
    private __controlsVisible: ObservedPropertySimplePU<boolean>;
    get controlsVisible() {
        return this.__controlsVisible.get();
    }
    set controlsVisible(newValue: boolean) {
        this.__controlsVisible.set(newValue);
    }
    /** 工具行当前选中的信息页：brief / comments / settings */
    private __infoTab: ObservedPropertySimplePU<string>;
    get infoTab() {
        return this.__infoTab.get();
    }
    set infoTab(newValue: string) {
        this.__infoTab.set(newValue);
    }
    /** 当前 Tabs 下标：与 infoTab 同步，支持左右滑动切换 */
    private __infoTabIndex: ObservedPropertySimplePU<number>;
    get infoTabIndex() {
        return this.__infoTabIndex.get();
    }
    set infoTabIndex(newValue: number) {
        this.__infoTabIndex.set(newValue);
    }
    /** 简介是否展开（参考图标题右侧箭头） */
    private __briefExpanded: ObservedPropertySimplePU<boolean>;
    get briefExpanded() {
        return this.__briefExpanded.get();
    }
    set briefExpanded(newValue: boolean) {
        this.__briefExpanded.set(newValue);
    }
    /** 评论：按时间 / 按热度（2 = 时间，3 = 热度；V2.1.7 默认热度） */
    private __commentSort: ObservedPropertySimplePU<number>;
    get commentSort() {
        return this.__commentSort.get();
    }
    set commentSort(newValue: number) {
        this.__commentSort.set(newValue);
    }
    private __comments: ObservedPropertyObjectPU<Array<VideoComment>>;
    get comments() {
        return this.__comments.get();
    }
    set comments(newValue: Array<VideoComment>) {
        this.__comments.set(newValue);
    }
    /** UP 主置顶评论：固定排在列表最前，不随排序切换而变化 */
    private __commentPinned: ObservedPropertyObjectPU<Array<VideoComment>>;
    get commentPinned() {
        return this.__commentPinned.get();
    }
    set commentPinned(newValue: Array<VideoComment>) {
        this.__commentPinned.set(newValue);
    }
    private __commentsLoading: ObservedPropertySimplePU<boolean>;
    get commentsLoading() {
        return this.__commentsLoading.get();
    }
    set commentsLoading(newValue: boolean) {
        this.__commentsLoading.set(newValue);
    }
    private __commentsError: ObservedPropertySimplePU<string>;
    get commentsError() {
        return this.__commentsError.get();
    }
    set commentsError(newValue: string) {
        this.__commentsError.set(newValue);
    }
    private __commentTotal: ObservedPropertySimplePU<number>;
    get commentTotal() {
        return this.__commentTotal.get();
    }
    set commentTotal(newValue: number) {
        this.__commentTotal.set(newValue);
    }
    private __commentEnd: ObservedPropertySimplePU<boolean>;
    get commentEnd() {
        return this.__commentEnd.get();
    }
    set commentEnd(newValue: boolean) {
        this.__commentEnd.set(newValue);
    }
    private __commentLoaded: ObservedPropertySimplePU<boolean>;
    get commentLoaded() {
        return this.__commentLoaded.get();
    }
    set commentLoaded(newValue: boolean) {
        this.__commentLoaded.set(newValue);
    }
    /** 评论下拉刷新中（Refresh 容器的绑定值，松手后由加载逻辑置回 false） */
    private __commentRefreshing: ObservedPropertySimplePU<boolean>;
    get commentRefreshing() {
        return this.__commentRefreshing.get();
    }
    set commentRefreshing(newValue: boolean) {
        this.__commentRefreshing.set(newValue);
    }
    /** 当前展开楼中楼的顶层评论 rpid（空 = 全部收起，一次只展开一条） */
    private __expandedRpid: ObservedPropertySimplePU<string>;
    get expandedRpid() {
        return this.__expandedRpid.get();
    }
    set expandedRpid(newValue: string) {
        this.__expandedRpid.set(newValue);
    }
    /** 定位高亮中的评论 rpid（消息中心点进来的那条，3.5 秒后自动取消高亮） */
    private __focusedRpid: ObservedPropertySimplePU<string>;
    get focusedRpid() {
        return this.__focusedRpid.get();
    }
    set focusedRpid(newValue: string) {
        this.__focusedRpid.set(newValue);
    }
    /** 当前楼中楼已加载的子回复 */
    private __subComments: ObservedPropertyObjectPU<Array<VideoComment>>;
    get subComments() {
        return this.__subComments.get();
    }
    set subComments(newValue: Array<VideoComment>) {
        this.__subComments.set(newValue);
    }
    /**
     * 点赞后自增，用来强制评论行重建。
     *
     * 楼中楼是挂在带参 @Builder 里画的，@Builder 传参不会登记依赖，
     * 只改 subComments 时那一层根本不会重新 build，看着就是「子回复点了赞没反应」。
     * 让每条评论的 key 带上这个计数，点赞后整行重建，父子两层都会刷新。
     */
    private __commentLikeTick: ObservedPropertySimplePU<number>;
    get commentLikeTick() {
        return this.__commentLikeTick.get();
    }
    set commentLikeTick(newValue: number) {
        this.__commentLikeTick.set(newValue);
    }
    private __subLoading: ObservedPropertySimplePU<boolean>;
    get subLoading() {
        return this.__subLoading.get();
    }
    set subLoading(newValue: boolean) {
        this.__subLoading.set(newValue);
    }
    private __subEnd: ObservedPropertySimplePU<boolean>;
    get subEnd() {
        return this.__subEnd.get();
    }
    set subEnd(newValue: boolean) {
        this.__subEnd.set(newValue);
    }
    private __subTotal: ObservedPropertySimplePU<number>;
    get subTotal() {
        return this.__subTotal.get();
    }
    set subTotal(newValue: number) {
        this.__subTotal.set(newValue);
    }
    /** 评论输入浮层 */
    private __composerVisible: ObservedPropertySimplePU<boolean>;
    get composerVisible() {
        return this.__composerVisible.get();
    }
    set composerVisible(newValue: boolean) {
        this.__composerVisible.set(newValue);
    }
    private __composerText: ObservedPropertySimplePU<string>;
    get composerText() {
        return this.__composerText.get();
    }
    set composerText(newValue: string) {
        this.__composerText.set(newValue);
    }
    private __composerSending: ObservedPropertySimplePU<boolean>;
    get composerSending() {
        return this.__composerSending.get();
    }
    set composerSending(newValue: boolean) {
        this.__composerSending.set(newValue);
    }
    /** 正在回复的目标昵称（空 = 发顶层评论） */
    private __composerTarget: ObservedPropertySimplePU<string>;
    get composerTarget() {
        return this.__composerTarget.get();
    }
    set composerTarget(newValue: string) {
        this.__composerTarget.set(newValue);
    }
    /** 键盘实际高度（vp），仅用于判断键盘是否弹出 */
    private __keyboardH: ObservedPropertySimplePU<number>;
    get keyboardH() {
        return this.__keyboardH.get();
    }
    set keyboardH(newValue: number) {
        this.__keyboardH.set(newValue);
    }
    /** 输入卡需要自己上移的距离：扣掉系统已经让出的高度，避免「页面被顶一次 + 卡片再抬一次」 */
    private __kbOffset: ObservedPropertySimplePU<number>;
    get kbOffset() {
        return this.__kbOffset.get();
    }
    set kbOffset(newValue: number) {
        this.__kbOffset.set(newValue);
    }
    /** 底部手势条高度（vp）：键盘收起时卡片内容要让开 */
    private __bottomInset: ObservedPropertySimplePU<number>;
    get bottomInset() {
        return this.__bottomInset.get();
    }
    set bottomInset(newValue: number) {
        this.__bottomInset.set(newValue);
    }
    /** 状态栏高度（vp）：本页铺满全屏（画布压到状态栏下面），顶部控件要自己让开 */
    private __topInset: ObservedPropertySimplePU<number>;
    get topInset() {
        return this.__topInset.get();
    }
    set topInset(newValue: number) {
        this.__topInset.set(newValue);
    }
    /** 输入卡下方的工具面板：'' = 收起，'emoji' = 表情 */
    private __composerPanel: ObservedPropertySimplePU<string>;
    get composerPanel() {
        return this.__composerPanel.get();
    }
    set composerPanel(newValue: string) {
        this.__composerPanel.set(newValue);
    }
    /** 表情面板数据（`[doge]` → 图片），首次打开表情面板时拉一次 */
    private __composerEmotes: ObservedPropertyObjectPU<Array<CommentEmote>>;
    get composerEmotes() {
        return this.__composerEmotes.get();
    }
    set composerEmotes(newValue: Array<CommentEmote>) {
        this.__composerEmotes.set(newValue);
    }
    private __composerEmotesLoading: ObservedPropertySimplePU<boolean>;
    get composerEmotesLoading() {
        return this.__composerEmotesLoading.get();
    }
    set composerEmotesLoading(newValue: boolean) {
        this.__composerEmotesLoading.set(newValue);
    }
    /** 编辑器当前选区，插入表情 / @ 时按光标位置拼接 */
    private __selStart: ObservedPropertySimplePU<number>;
    get selStart() {
        return this.__selStart.get();
    }
    set selStart(newValue: number) {
        this.__selStart.set(newValue);
    }
    private __selEnd: ObservedPropertySimplePU<number>;
    get selEnd() {
        return this.__selEnd.get();
    }
    set selEnd(newValue: number) {
        this.__selEnd.set(newValue);
    }
    /** V2.1.9 @功能：主输入框输入 @ 后，输入框上方弹出用户搜索框 */
    private __mentionSearchVisible: ObservedPropertySimplePU<boolean>;
    get mentionSearchVisible() {
        return this.__mentionSearchVisible.get();
    }
    set mentionSearchVisible(newValue: boolean) {
        this.__mentionSearchVisible.set(newValue);
    }
    private __mentionKeyword: ObservedPropertySimplePU<string>;
    get mentionKeyword() {
        return this.__mentionKeyword.get();
    }
    set mentionKeyword(newValue: string) {
        this.__mentionKeyword.set(newValue);
    }
    private __mentionUsers: ObservedPropertyObjectPU<Array<SearchUser>>;
    get mentionUsers() {
        return this.__mentionUsers.get();
    }
    set mentionUsers(newValue: Array<SearchUser>) {
        this.__mentionUsers.set(newValue);
    }
    private __mentionLoading: ObservedPropertySimplePU<boolean>;
    get mentionLoading() {
        return this.__mentionLoading.get();
    }
    set mentionLoading(newValue: boolean) {
        this.__mentionLoading.set(newValue);
    }
    /** 富文本编辑器控制器：@用户名用 StyledString 标红 */
    private composerController: RichEditorStyledStringController;
    private mentionSearchController: TextInputController;
    private mentionTick: number;
    /** 评论配图（V2.1.8）：相册选的本地图 + 上传后的网络地址 */
    private __composerPics: ObservedPropertyObjectPU<Array<ComposerPicture>>;
    get composerPics() {
        return this.__composerPics.get();
    }
    set composerPics(newValue: Array<ComposerPicture>) {
        this.__composerPics.set(newValue);
    }
    /** 评论配图全屏预览：图片列表 / 起始下标 / 是否显示 */
    private __viewerVisible: ObservedPropertySimplePU<boolean>;
    get viewerVisible() {
        return this.__viewerVisible.get();
    }
    set viewerVisible(newValue: boolean) {
        this.__viewerVisible.set(newValue);
    }
    private __viewerImages: ObservedPropertyObjectPU<Array<CommentPicture>>;
    get viewerImages() {
        return this.__viewerImages.get();
    }
    set viewerImages(newValue: Array<CommentPicture>) {
        this.__viewerImages.set(newValue);
    }
    private __viewerIndex: ObservedPropertySimplePU<number>;
    get viewerIndex() {
        return this.__viewerIndex.get();
    }
    set viewerIndex(newValue: number) {
        this.__viewerIndex.set(newValue);
    }
    /** 消息定位到楼中楼时高亮的子回复 rpid（顶层评论高亮由 focusedRpid 负责） */
    private __focusedSubRpid: ObservedPropertySimplePU<string>;
    get focusedSubRpid() {
        return this.__focusedSubRpid.get();
    }
    set focusedSubRpid(newValue: string) {
        this.__focusedSubRpid.set(newValue);
    }
    /** 播放页下方推荐列表 */
    private __recommendList: ObservedPropertyObjectPU<Array<VideoCard>>;
    get recommendList() {
        return this.__recommendList.get();
    }
    set recommendList(newValue: Array<VideoCard>) {
        this.__recommendList.set(newValue);
    }
    private __recommendLoading: ObservedPropertySimplePU<boolean>;
    get recommendLoading() {
        return this.__recommendLoading.get();
    }
    set recommendLoading(newValue: boolean) {
        this.__recommendLoading.set(newValue);
    }
    /** 空降助手总开关（V2.2.1）：关闭时整条链路不拉片段、不跳段 */
    private __sbEnabled: ObservedPropertyAbstractPU<boolean>;
    get sbEnabled() {
        return this.__sbEnabled.get();
    }
    set sbEnabled(newValue: boolean) {
        this.__sbEnabled.set(newValue);
    }
    /** 空降分类配置 tick（V2.2.1）：设置里改分类后广播，播放页重拉并重置跳过记录 */
    private __sbTick: ObservedPropertyAbstractPU<number>;
    get sbTick() {
        return this.__sbTick.get();
    }
    set sbTick(newValue: number) {
        this.__sbTick.set(newValue);
    }
    /** 当前视频的空降片段（按 startMs 升序，仅含启用分类） */
    private __sponsorSegments: ObservedPropertyObjectPU<Array<SponsorSegment>>;
    get sponsorSegments() {
        return this.__sponsorSegments.get();
    }
    set sponsorSegments(newValue: Array<SponsorSegment>) {
        this.__sponsorSegments.set(newValue);
    }
    /** 已自动跳过的片段 uuid：每个片段只跳一次，用户拖回不再强行拽走 */
    private sbSkipped: Set<string>;
    /** 玩家偏好（设置面板通过 $prefs 双向绑定） */
    private __prefs: ObservedPropertyObjectPU<PlayerPrefs>;
    get prefs() {
        return this.__prefs.get();
    }
    set prefs(newValue: PlayerPrefs) {
        this.__prefs.set(newValue);
    }
    /** 手势 HUD 文案 */
    private __hudText: ObservedPropertySimplePU<string>;
    get hudText() {
        return this.__hudText.get();
    }
    set hudText(newValue: string) {
        this.__hudText.set(newValue);
    }
    private __hudVisible: ObservedPropertySimplePU<boolean>;
    get hudVisible() {
        return this.__hudVisible.get();
    }
    set hudVisible(newValue: boolean) {
        this.__hudVisible.set(newValue);
    }
    /** 播完「停止推荐」时悬浮的推荐视频 */
    private __recommendCard: ObservedPropertyObjectPU<VideoCard>;
    get recommendCard() {
        return this.__recommendCard.get();
    }
    set recommendCard(newValue: VideoCard) {
        this.__recommendCard.set(newValue);
    }
    private __showRecommendCard: ObservedPropertySimplePU<boolean>;
    get showRecommendCard() {
        return this.__showRecommendCard.get();
    }
    set showRecommendCard(newValue: boolean) {
        this.__showRecommendCard.set(newValue);
    }
    /** 播放结束态（停止推荐）：视频区黑屏只留推荐内容 + 重播入口 */
    private __playEnded: ObservedPropertySimplePU<boolean>;
    get playEnded() {
        return this.__playEnded.get();
    }
    set playEnded(newValue: boolean) {
        this.__playEnded.set(newValue);
    }
    /** 竖屏化视频在横屏区被用户拉高的额外高度（vp，0 = 按 16:9 原尺寸） */
    private __displayExtra: ObservedPropertySimplePU<number>;
    get displayExtra() {
        return this.__displayExtra.get();
    }
    set displayExtra(newValue: number) {
        this.__displayExtra.set(newValue);
    }
    /** 播放区顶部是否沉浸到系统状态栏（设置页可关；关了就用增量色块补那一条） */
    private __topImmersive: ObservedPropertyAbstractPU<boolean>;
    get topImmersive() {
        return this.__topImmersive.get();
    }
    set topImmersive(newValue: boolean) {
        this.__topImmersive.set(newValue);
    }
    /** 关闭沉浸时增量条颜色：0 = 黑色，1 = 白色 */
    private __topInsetColor: ObservedPropertyAbstractPU<number>;
    get topInsetColor() {
        return this.__topInsetColor.get();
    }
    set topInsetColor(newValue: number) {
        this.__topInsetColor.set(newValue);
    }
    /**
     * 画中画四项（V2.1.3）：与「我的 - 设置 - 播放器」「播放区 - 设置 - 画中画」共用同一批
     * AppStorage key，两处开关从此永远同步；播放页按这里的值决定能不能进小窗、进小窗后停不停。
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
    /**
     * 快捷操作（V2.1.6）：简介默认展开 / 简介可复制。
     *
     * 两项都在「我的 - 设置 - 外观 · 通用设置 - 快捷操作」里，用 @StorageLink 订阅，
     * 设置页一改、回到播放页立刻按新值渲染，不需要重启或重进。
     */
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
    /** 视频自动播放（V2.2.3，我的 - 设置 - 播放设置）：关闭时进视频停在封面等用户手动点播放 */
    private __autoPlay: ObservedPropertyAbstractPU<boolean>;
    get autoPlay() {
        return this.__autoPlay.get();
    }
    set autoPlay(newValue: boolean) {
        this.__autoPlay.set(newValue);
    }
    /** 移动网络下允许播放（V2.2.3 二次补充）：默认关闭 */
    private __mobileAutoPlay: ObservedPropertyAbstractPU<boolean>;
    get mobileAutoPlay() {
        return this.__mobileAutoPlay.get();
    }
    set mobileAutoPlay(newValue: boolean) {
        this.__mobileAutoPlay.set(newValue);
    }
    /** 当前网络下是否允许自动播放：WiFi 走「视频自动播放」，移动网络还需「移动网络下允许播放」 */
    private __autoAllowed: ObservedPropertySimplePU<boolean>;
    get autoAllowed() {
        return this.__autoAllowed.get();
    }
    set autoAllowed(newValue: boolean) {
        this.__autoAllowed.set(newValue);
    }
    /**
     * 手动起播等待态（V2.2.3）：已 prepared 但用户还没点过播放。此时播放器不会出首帧，
     * videoBuffering 会一直为 true —— 用它把「等用户点播放」和「真的在缓冲」区分开，
     * 否则开头会一直转圈、封面又因为 started 被藏掉，变成黑屏。
     */
    private __manualPending: ObservedPropertySimplePU<boolean>;
    get manualPending() {
        return this.__manualPending.get();
    }
    set manualPending(newValue: boolean) {
        this.__manualPending.set(newValue);
    }
    /** 稿件标签（V2.1.6）：单独接口拉取，失败留空、不显示标签行 */
    private __tagList: ObservedPropertyObjectPU<Array<string>>;
    get tagList() {
        return this.__tagList.get();
    }
    set tagList(newValue: Array<string>) {
        this.__tagList.set(newValue);
    }
    /** 本地点赞态：relation 接口返回，未登录恒 false */
    private __liked: ObservedPropertySimplePU<boolean>;
    get liked() {
        return this.__liked.get();
    }
    set liked(newValue: boolean) {
        this.__liked.set(newValue);
    }
    /** 点赞文案（直接存展示值，避免「方法里算出来的字符串」不触发界面刷新） */
    private __likeTextUi: ObservedPropertySimplePU<string>;
    get likeTextUi() {
        return this.__likeTextUi.get();
    }
    set likeTextUi(newValue: string) {
        this.__likeTextUi.set(newValue);
    }
    /** 点赞数原值（本地点赞 / 取消后 ±1，再交给 shortCount 格式化） */
    private likeCount: number;
    /** 点赞请求进行中，避免连点重复提交 */
    private likeBusy: boolean;
    /** 本条视频是否已收藏（relation 的 favorite 字段） */
    private __favored: ObservedPropertySimplePU<boolean>;
    get favored() {
        return this.__favored.get();
    }
    set favored(newValue: boolean) {
        this.__favored.set(newValue);
    }
    /** 本条视频是否已投币（V2.2.1：relation 的 coin 字段，投过就不再亮币按钮的「可投」态） */
    private __coined: ObservedPropertySimplePU<boolean>;
    get coined() {
        return this.__coined.get();
    }
    set coined(newValue: boolean) {
        this.__coined.set(newValue);
    }
    /** 投币面板：已投枚数（0/1/2，决定 1 币按钮是否可点） */
    private __coinGiven: ObservedPropertySimplePU<number>;
    get coinGiven() {
        return this.__coinGiven.get();
    }
    set coinGiven(newValue: number) {
        this.__coinGiven.set(newValue);
    }
    /** 投币面板勾选「同时点赞」 */
    private __coinWithLike: ObservedPropertySimplePU<boolean>;
    get coinWithLike() {
        return this.__coinWithLike.get();
    }
    set coinWithLike(newValue: boolean) {
        this.__coinWithLike.set(newValue);
    }
    /** 投币请求进行中 */
    private coinBusy: boolean;
    /**
     * 长按点赞开始绕圈（V2.2.3 补充）：圈走满 TRIPLE_HOLD_MS 才真正触发三连，
     * 中途松手（onTouch Up / Cancel）取消；触发后那一次 onClick 要吞掉，避免又切换点赞。
     */
    private startTripleHold(): void {
        if (this.tripleBusy || this.likeBusy || this.tripleHoldTimer !== -1) {
            return;
        }
        this.tripleHoldActive = true;
        this.tripleHoldPct = 0;
        this.tripleHoldFired = false;
        const startAt: number = Date.now();
        this.tripleHoldTimer = setInterval(() => {
            const pct: number = Math.min(100, Math.round((Date.now() - startAt) * 100 / TRIPLE_HOLD_MS));
            this.tripleHoldPct = pct;
            if (pct >= 100) {
                this.tripleHoldActive = false;
                this.tripleHoldPct = 0;
                this.tripleHoldFired = true;
                this.suppressLikeClick = true;
                if (this.tripleHoldTimer !== -1) {
                    clearInterval(this.tripleHoldTimer);
                    this.tripleHoldTimer = -1;
                }
                this.tripleAction();
            }
        }, TRIPLE_TICK_MS);
    }
    /** 松手 / 取消长按：未走满就清掉绕圈；已触发则保留 suppressLikeClick 等 onClick 吞掉 */
    private cancelTripleHold(): void {
        if (this.tripleHoldTimer !== -1) {
            clearInterval(this.tripleHoldTimer);
            this.tripleHoldTimer = -1;
        }
        if (!this.tripleHoldFired) {
            this.tripleHoldActive = false;
            this.tripleHoldPct = 0;
        }
    }
    /** 一键三连进行中（长按点赞触发，三项一起提交） */
    private tripleBusy: boolean;
    /** 一键三连长按绕圈进行中（V2.2.3 补充）：圈满才真正触发三连 */
    private __tripleHoldActive: ObservedPropertySimplePU<boolean>;
    get tripleHoldActive() {
        return this.__tripleHoldActive.get();
    }
    set tripleHoldActive(newValue: boolean) {
        this.__tripleHoldActive.set(newValue);
    }
    private __tripleHoldPct: ObservedPropertySimplePU<number>;
    get tripleHoldPct() {
        return this.__tripleHoldPct.get();
    }
    set tripleHoldPct(newValue: number) {
        this.__tripleHoldPct.set(newValue);
    }
    private tripleHoldTimer: number;
    private tripleHoldFired: boolean;
    /** 全屏锁定（V2.2.3 补充）：锁定后视频区手势与手动控制全部失效，只留锁定图标可点 */
    private __playerLocked: ObservedPropertySimplePU<boolean>;
    get playerLocked() {
        return this.__playerLocked.get();
    }
    set playerLocked(newValue: boolean) {
        this.__playerLocked.set(newValue);
    }
    /** 长按三连触发后吞掉随后那一次点赞 click（V2.2.3 补充） */
    private suppressLikeClick: boolean;
    /**
     * 底部弹层统一走系统半模态（bindSheet）。
     *
     * 一个组件节点上只能挂一个 bindSheet，所以用「开关 + 面板类型」两个状态分发，
     * 和「我的」页换背景 / 等级经验的做法一致。系统弹层自带：拖拽下移关闭、
     * 蒙层点击关闭、返回键关闭、圆角与阴影、避让手势条——这些以前都要手写。
     */
    private __sheetVisible: ObservedPropertySimplePU<boolean>;
    get sheetVisible() {
        return this.__sheetVisible.get();
    }
    set sheetVisible(newValue: boolean) {
        this.__sheetVisible.set(newValue);
    }
    private __sheetKind: ObservedPropertySimplePU<string>;
    get sheetKind() {
        return this.__sheetKind.get();
    }
    set sheetKind(newValue: string) {
        this.__sheetKind.set(newValue);
    }
    /** 收藏夹选择面板：列表 / 加载中 / 本机勾选的夹 id（点「确定」才提交） */
    private __favFolders: ObservedPropertyObjectPU<Array<FavFolder>>;
    get favFolders() {
        return this.__favFolders.get();
    }
    set favFolders(newValue: Array<FavFolder>) {
        this.__favFolders.set(newValue);
    }
    private __favChecked: ObservedPropertyObjectPU<Array<number>>;
    get favChecked() {
        return this.__favChecked.get();
    }
    set favChecked(newValue: Array<number>) {
        this.__favChecked.set(newValue);
    }
    private __favLoading: ObservedPropertySimplePU<boolean>;
    get favLoading() {
        return this.__favLoading.get();
    }
    set favLoading(newValue: boolean) {
        this.__favLoading.set(newValue);
    }
    private favBusy: boolean;
    /** 本机观看记录的节流时间戳（毫秒） */
    private historySavedAt: number;
    /** 弹幕输入浮层 */
    private __danmakuComposerVisible: ObservedPropertySimplePU<boolean>;
    get danmakuComposerVisible() {
        return this.__danmakuComposerVisible.get();
    }
    set danmakuComposerVisible(newValue: boolean) {
        this.__danmakuComposerVisible.set(newValue);
    }
    private __danmakuDraft: ObservedPropertySimplePU<string>;
    get danmakuDraft() {
        return this.__danmakuDraft.get();
    }
    set danmakuDraft(newValue: string) {
        this.__danmakuDraft.set(newValue);
    }
    private __danmakuSending: ObservedPropertySimplePU<boolean>;
    get danmakuSending() {
        return this.__danmakuSending.get();
    }
    set danmakuSending(newValue: boolean) {
        this.__danmakuSending.set(newValue);
    }
    /** 拖动进度条期间暂停跟随播放进度 */
    private dragging: boolean;
    private player: VideoPlayer;
    private xController: XComponentController;
    /**
     * 画中画（PiP）：系统复用这颗 XComponent 的 surface 继续渲染画面，
     * 所以进画中画时应用会切到后台——后台暂停逻辑要放行，否则小窗里会立刻停住。
     */
    private pipController: PiPWindow.PiPController | undefined;
    /** 当前控制器绑定的画布 surfaceId：只有它没变时才能复用控制器，否则画面会冻在旧表面上 */
    private pipSurfaceId: string;
    private pipStarting: boolean;
    private pipActive: boolean;
    /** 小窗归属身份（PiPRegistry 用）：多份播放页实例同时存在时，只允许最新的一份持有小窗 */
    private pipPageId: string;
    /** 尺寸未知时推迟武装的重试计数（V2.1.6） */
    private pipArmTries: number;
    /** 起小窗的看门狗定时器：startPiP 不返回时要能自己收场（V2.1.5） */
    private pipStartTimer: number;
    /** 进小窗前是否正在播：退出小窗后照原样恢复，别自己开播也别把本该播的停掉 */
    private pipPlayingBefore: boolean;
    /**
     * 长时任务：进小窗时应用已经退到后台，系统会挂起进程，AVPlayer 跟着停住（小窗成静止画面）。
     * 申请音频播放长时任务后进程继续跑，画面与声音才连续。
     */
    private backgroundRunning: boolean;
    /**
     * 小窗被关掉（还原 / 拖进垃圾桶）后先别急着自动再进：
     * 否则「返回 → 进小窗 → 关小窗 → 返回」会一直循环，退不出播放页。
     */
    private pipSuppressed: boolean;
    /**
     * 「退到桌面 / 切到别的应用」由系统自动起小窗（V2.1.3 规格）。
     * setAutoStartEnabled(true) 之后，主窗口一进后台系统就拉起小窗，不需要用户先点小窗按钮。
     */
    private pipAutoArmed: boolean;
    /**
     * 本页是否「自己压栈打开了下一层」（推荐视频 / 随机连播 / UP 主页）。
     *
     * NavDestination 的 onHidden 在两种情况下都会来：被自己压的页面盖住、以及应用退到桌面 / 切到别的应用。
     * 只有前者该暂停播放并撤掉「自动进小窗」；后者必须保持播放、保留系统侧登记，
     * 否则「退到桌面自动进画中画」永远起不来（V2.1.3 回归修复）。
     */
    private pushedChild: boolean;
    /** 压栈时希望视频转小窗继续播（V2.1.7：从播放页进 UP 主页，视频浮在主页上方） */
    private pushWantsPiP: boolean;
    /** 本页正在被用户退掉（返回 / 手势返回）：onHidden 会先到，得立刻停，不能当成退到后台 */
    private leavingPage: boolean;
    /** 应用是否已退到后台（EntryAbility.onBackground 广播），用来复核 onHidden 的性质 */
    private appInBackground: boolean;
    /** 本页最后一次被隐藏的时刻（V2.1.7）：区分「刚退到桌面」和「早就被盖住的旧页面」 */
    private hiddenAtMs: number;
    /** 退后台看门狗已经延期的次数（V2.1.7）：小窗起得慢时多给一个周期，不要提前暂停 */
    private hiddenWatchdogStrikes: number;
    /** 兜底定时器：退后台后小窗迟迟没起来，别让声音留在后台空响 */
    private hiddenWatchdog: number;
    /** 系统上报的真实画面宽高（px）：画中画窗口与播控中心都按这个比例算，别再拿 @State 里的派生比例反推 */
    private videoPixelWidth: number;
    private videoPixelHeight: number;
    /** 播控中心 / 通知栏的媒体会话：音频长时任务要靠活跃的 AVSession 才校验通过 */
    private playbackSession: PlaybackSession;
    /** 播控状态同步的节流时间戳（毫秒）：进度每秒回调一次，不必每秒都发一次 IPC */
    private sessionSyncedAt: number;
    /** 底部弹层的系统级材质（与「我的」页换背景弹窗一致；能力不支持时为 undefined，退回普通半模态） */
    private sheetMaterial: uiMaterial.ImmersiveMaterial | undefined;
    private __sheetMaterialOn: ObservedPropertySimplePU<boolean>;
    get sheetMaterialOn() {
        return this.__sheetMaterialOn.get();
    }
    set sheetMaterialOn(newValue: boolean) {
        this.__sheetMaterialOn.set(newValue);
    }
    private scroller: Scroller;
    private commentScroller: Scroller;
    private settingsScroller: Scroller;
    private tabsController: TabsController;
    /** 评论游标（接口的 cursor.next，原样回传） */
    private commentCursor: string;
    /** 楼中楼：正在展开的 root 与页码 */
    private subRoot: string;
    private subPage: number;
    /** 评论输入的目标：root 为空 = 顶层评论，否则回复楼中楼 */
    private composerRoot: string;
    private composerParent: string;
    private mainWin: window.Window | undefined;
    private keyboardWatcher: ((height: number) => void) | undefined;
    /** 页面根容器当前高度 / 键盘弹出前的基准高度（vp）：两者之差 = 系统已让出的高度 */
    private pageH: number;
    private basePageH: number;
    /** 当前是否已开启屏幕常亮（避免重复下发） */
    private keepOn: boolean;
    /** 切后台前是否在播 + 中断时的进度：回前台按「中断继续播放」决定要不要自动接上 */
    private interrupted: boolean;
    private interruptMs: number;
    private appBgHandler: (() => void) | undefined;
    private appFgHandler: (() => void) | undefined;
    /** 播放失败是否已经自动重取过一次地址（避免无限重试） */
    private playRetried: boolean;
    private surfaceWatch: number;
    private controlTimer: number;
    private hudTimer: number;
    /** 续播目标位置（prepared 后 seek 才有效） */
    private resumeMs: number;
    /** 画布宽度 vp，用于判定左 / 右滑动区域 */
    private surfaceWidth: number;
    /** 画布高度 vp，竖屏连播下用于判定上半（亮度/音量）与下半（切换视频） */
    private surfaceHeight: number;
    /** 竖屏连播：下滑可回到的历史（进连播时开始记） */
    private portraitHistory: Array<PortraitEntry>;
    /** 竖屏连播：前进历史（V2.2.2 补充）——下滑回退时把被退掉的当前视频压进来，上滑时先取它 */
    private portraitForward: Array<PortraitEntry>;
    /** 当前这条视频进入的时刻（ms）：前进历史只在 PORTRAIT_FORWARD_TTL_MS 内有效 */
    private portraitEnterAt: number;
    /** 竖屏连播：预取好的下一条（null = 还没有） */
    private portraitPrefetch: PortraitPrefetch | null;
    private portraitPrefetching: boolean;
    /** 预取目标 bvid：避免同一条被重复预取 */
    private portraitPrefetchBvid: string;
    /** 打开弹幕输入框前是否在播：发送 / 关闭后自动续播 */
    private danmakuResume: boolean;
    /** 因为「压栈打开下一个视频」而临时暂停：返回本页时自动接上 */
    private pausedForPush: boolean;
    /**
     * V2.1.9：用户主动暂停意图。双击 / 播控暂停等都置位；
     * 回前台、进小窗、设置变更等所有「自动续播」路径必须先查它，
     * 否则「用户暂停 → 锁屏 → 系统把画面交给小窗」会被误判成「本来就该在播」而自动起播。
     */
    private userPaused: boolean;
    /**
     * V2.1.9：屏幕已锁（SCREEN_OFF）。锁屏一律暂停，且这次锁屏期间所有自动续播 /
     * 自动进小窗路径都必须让路；解锁（SCREEN_ON）由 onAppForeground 清掉，但绝不自动起播。
     */
    private screenOff: boolean;
    /** 锁屏事件订阅回调，退出时注销 */
    private screenOffHandler: (() => void) | undefined;
    /** 解锁事件订阅回调，退出时注销 */
    private screenOnHandler: (() => void) | undefined;
    /** 同步「用户主动暂停」意图到页面与播放器两层（播放器重建后也要记住） */
    private setUserPaused(paused: boolean): void {
        this.userPaused = paused;
        this.player.setUserPausedByIntent(paused);
    }
    /** 当前是否处于移动网络（蜂窝）；无法判断网络类型时按 WiFi 处理，不阻塞自动播放 */
    private isMobileNetwork(): boolean {
        try {
            if (!connection.hasDefaultNetSync()) {
                return false;
            }
            const caps: connection.NetCapabilities = connection.getNetCapabilitiesSync(connection.getDefaultNetSync());
            const bearers: Array<connection.NetBearType> = caps.bearerTypes ?? [];
            if (bearers.indexOf(connection.NetBearType.BEARER_CELLULAR) >= 0 &&
                bearers.indexOf(connection.NetBearType.BEARER_WIFI) < 0) {
                return true;
            }
        }
        catch (err) {
            // 网络能力查询失败时按 WiFi 处理
        }
        return false;
    }
    /** 自动播放 / 移动网络允许播放开关变化：按当前网络重新计算是否允许自动播放 */
    private onAutoPlayPrefChanged(): void {
        const mobile: boolean = this.isMobileNetwork();
        this.autoAllowed = this.autoPlay && (!mobile || this.mobileAutoPlay);
    }
    /**
     * 系统锁屏（V2.1.9）：当前正在播的这一页立刻暂停，并记下锁屏态。
     * 不区分用户是否主动暂停过——锁屏一律停；解锁后由用户手动点播放才恢复。
     */
    private onScreenOff(): void {
        this.screenOff = true;
        if (!this.isCurrentPage()) {
            return;
        }
        this.setUserPaused(true);
        this.interrupted = false;
        this.clearHiddenWatchdog();
        this.disarmPiPAutoStart();
        this.stopBackgroundTask();
        if (this.player.isPlaying) {
            this.player.pause();
        }
        this.syncPlaybackSession(true);
    }
    /** 竖屏化视频拖动时的起始额外高度 */
    private displayDragBase: number;
    /** 工具行那颗箭头这次按下是否已经变成「拖动」（true 时松手走拉伸收尾，不再当点击） */
    private arrowDragging: boolean;
    // 弹幕
    /** 弹幕画布上下文（全局只有一块，画在画面盒里，跟着画面一起平移） */
    private danmakuCtx: CanvasRenderingContext2D;
    private danmakuReady: boolean;
    private danmakuWidth: number;
    private danmakuHeight: number;
    /** 诊断用：上一套弹幕几何的签名，避免每帧刷日志 */
    private danmakuLogSig: string;
    /** 当前视频的全部弹幕（按时间升序） */
    private danmakuList: Array<DanmakuItem>;
    /** 屏幕上正在动的弹幕 */
    private danmakuActive: Array<ActiveDanmaku>;
    /** 下一条待上屏的弹幕下标（时间升序游标） */
    private danmakuEmit: number;
    /** 当前弹幕对应的 cid，切换视频后用于丢弃过期响应 */
    private danmakuCid: number;
    /** 加载请求序号：连播快速切换时只认最后一次 */
    private danmakuToken: number;
    private danmakuTimer: number;
    /** 轨道占用（每条轨道下一次可塞弹幕的时间轴时刻） */
    private danmakuLanes: Array<DanmakuLane>;
    /** 播放时钟锚点：position = pos + (now - at)，暂停时只取 pos */
    private danmakuClockPos: number;
    private danmakuClockAt: number;
    private danmakuClockPlaying: boolean;
    /** 上一帧的时间轴位置：用来识别「大跨度跳转」（拖进度 / 切集）并重置游标 */
    private danmakuLastPos: number;
    /** 上一帧弹幕是否开着：从关到开时把游标对齐到当前位置，避免一次性补出几百条 */
    private danmakuWasOn: boolean;
    /** 1vp 等于多少物理像素：Canvas 的 font 用 px，坐标用 vp，字号必须换算 */
    private danmakuRatio: number;
    /** 上一帧的画面签名：相同的帧直接跳过重绘（暂停时不再空转，V2.1.8） */
    private danmakuFrameKey: string;
    // 手势状态
    private gestureMode: string;
    private seekBaseMs: number;
    private seekPreviewMs: number;
    private seekSteps: number;
    private startBrightness: number;
    private originalBrightness: number;
    private startVolume: number;
    private holdSpeedActive: boolean;
    /** DASH 音轨失败后的单文件回落只做一次，避免反复重建播放器 */
    private audioFallbackTried: boolean;
    /** 「有进度没画面」时的单文件回落也只做一次（V2.1.6） */
    private videoFallbackTried: boolean;
    /** 小窗里「有进度没画面」的原地自救次数（V2.1.7）：两次还不行才回落换源 */
    private stallRecoveries: number;
    /**
     * 消息定位到的那条评论（V2.1.6）。
     *
     * 定位流程是「查 root 评论 → 插到评论列表首位 → 滚过去」，但评论列表是另一条并发请求：
     * 它一回来（reset）就整体替换 comments，刚插进去的那条会被冲掉 ——
     * 表现出来就是「进了视频、也提示定位成功，列表里却根本没有那条」。
     * 所以这里记住它，之后每次给 comments 赋值都重新贴回首位。
     */
    private pinnedComment: VideoComment | null;
    /** 单路播放守卫里的身份（V2.1.4 补充）：别的播放页起播时要能把本页按住 */
    private playbackOwner: string;
    /** 本页是否在栈顶可见：被盖住的页面不该反过来去抢正在看的这一路 */
    private pageVisible: boolean;
    /** 僵死页面自检：定时器句柄 / 连续未命中次数 / 是否已处理过 */
    private zombieTimer: number;
    private zombieMiss: number;
    private pageZombieDone: boolean;
    /**
     * 抢占播放权：同一时刻只允许一路出声。
     *
     * 被抢占时（别的播放页开始播了）无条件停住本页，不管 @State 里的 playing 是否同步 ——
     * 之前 onHidden 里用 `if (this.playing)` 决定要不要 pause，状态一旦漂了就会两路同时出声。
     */
    private claimPlayback(): void {
        if (!this.pageVisible) {
            return;
        }
        PlaybackGuard.claim(this.playbackOwner);
    }
    /**
     * 本页是否是「用户当前正在看的这一份」（V2.1.7）。
     *
     * 播放页可能有多份实例同时活着（竖屏连播、推荐跳转、返回后没销毁干净），
     * 它们都订阅了应用前后台事件、也都有各自的 PiPController / 长时任务。
     * 退到桌面时如果每一份都去起小窗、申请任务、恢复播放，就会互相顶掉：
     * 小窗冻住、旧视频的声音被放出来、长时任务互抢后失败。
     *
     * 判定：持有播放权（activeId）的才算；刚被隐藏 2 秒内的也算（退桌面的 onHidden
     * 与 onBackground 没有固定顺序，给一点宽限，避免把当前页误判成旧页面）。
     * 被自己压住（pushedChild）或正在退页（leavingPage）的页面一律不算。
     */
    private isCurrentPage(): boolean {
        if (this.pipActive || this.pipStarting) {
            return true;
        }
        if (this.pushedChild || this.leavingPage) {
            return false;
        }
        if (PlaybackGuard.isOwner(this.playbackOwner)) {
            return true;
        }
        if (PlaybackGuard.ownerId().length > 0) {
            // 播放权已经归别的页面了，本页只是残留实例
            return false;
        }
        if (this.pageVisible) {
            return true;
        }
        return this.hiddenAtMs > 0 && Date.now() - this.hiddenAtMs < 2000;
    }
    private pauseByGuard(): void {
        if (this.player.isPlaying) {
            console.info('MuLi playback stolen by another page: pause this one');
            this.pausedForPush = true;
            this.player.pause();
        }
        // 小窗里还在放也算「另一路」：把窗口一并收掉，别留一个没有主的画面。
        // 但只收自己名下的窗口：别的页面刚起的小窗不能被旧页面的抢占回调掐掉（V2.1.7）。
        if (this.pipActive && PiPRegistry.isOwner(this.pipPageId)) {
            this.pipSuppressed = true;
            this.stopPiP();
        }
    }
    /**
     * 「僵死页面」自检（V2.1.4 补充）。
     *
     * 偶发：从画中画还原回应用后再返回上一页，视图树里已经没有播放页的节点了（dumpLayout 也看不到），
     * 但这一份页面实例还活着、播放器还在后台继续出声 —— 用户在别的页面按暂停当然停不掉它，
     * 再播另一条就成了「两段视频同时在播」。
     *
     * 这里每隔几秒确认一次根节点是否还在树上：应用在前台、节点已经不在了，就说明这一页已经走了，
     * 只是销毁回调没来，自己把声音与小窗收掉。连续两次都确认不到才动手，避免转场的那一两帧误判。
     */
    private checkZombiePage(): void {
        if (this.pageZombieDone) {
            return;
        }
        /**
         * 小窗在的时候一律不判僵尸（V2.1.6）。
         *
         * 画面被系统搬进小窗渲染，或者本页被别的页面盖住，根节点都可能取不到 ——
         * 这不代表页面死了。以前只在「已进后台」时跳过检查，于是应用内手动起小窗、
         * 再去找别的页面，几秒后就会被自己误判成僵尸、把小窗掐掉，用户看到的就是
         * 「应用内开小窗存活不了几秒」。页面真被销毁时 aboutToDisappear 会收尾。
         */
        if (this.pipActive || this.pipStarting) {
            this.zombieMiss = 0;
            return;
        }
        let node: FrameNode | null = null;
        try {
            node = this.getUIContext().getFrameNodeById(PAGE_ROOT_ID);
        }
        catch (err) {
            return;
        }
        if (node !== null) {
            this.zombieMiss = 0;
            return;
        }
        this.zombieMiss++;
        if (this.zombieMiss < 2) {
            return;
        }
        this.pageZombieDone = true;
        this.stopZombieWatch();
        console.info(`MuLiVideo zombie page detected: stop playback page=${this.pipPageId} pip=${this.pipActive} starting=${this.pipStarting} bg=${this.appInBackground} visible=${this.pageVisible}`);
        this.pipSuppressed = true;
        if (this.pipActive || this.pipController !== undefined) {
            this.stopPiP();
        }
        this.player.pause();
        this.stopBackgroundTask();
    }
    private startZombieWatch(): void {
        this.stopZombieWatch();
        this.zombieTimer = setInterval(() => {
            this.checkZombiePage();
            // 诊断用（2.1.9）：小窗 / 退后台期间把「所有还活着的播放器」打出来，
            // 「回桌面后放出很早以前视频的声音」时，日志里能直接看到是哪个实例没释放
            if (this.pipActive || this.pipStarting || this.appInBackground) {
                console.info(`MuLiDiag pip=${this.pipActive}/${this.pipStarting} bg=${this.appInBackground} visible=${this.pageVisible} playing=${this.playing} :: ${VideoPlayer.dumpAll()}`);
            }
        }, ZOMBIE_CHECK_MS);
    }
    private stopZombieWatch(): void {
        if (this.zombieTimer !== -1) {
            clearInterval(this.zombieTimer);
            this.zombieTimer = -1;
        }
    }
    aboutToAppear(): void {
        // V2.1.9 @搜索：富文本编辑器内容变化时同步纯文本并检测 @ 触发
        this.composerController.onContentChanged({
            onDidChange: () => {
                this.syncComposerText();
                this.detectMentionTrigger();
            }
        });
        this.playbackOwner = PlaybackGuard.acquire(() => {
            this.pauseByGuard();
        });
        this.pipPageId = `pip-${Date.now()}-${Math.floor(Math.random() * 100000)}`;
        this.claimPlayback();
        this.startZombieWatch();
        this.player.onStateChange = (state: string) => {
            this.playing = state === 'playing';
            if (state === 'paused' || state === 'stopped' || state === 'completed') {
                this.videoBuffering = false;
            }
            if (state === 'playing') {
                // 真开始出声了就主张一次：把还留在后台 / 被盖住的那一路停掉
                this.claimPlayback();
                // V2.2.3：手动起播的等待态到此结束（双击、底部按钮、播控中心、重播都算）
                this.manualPending = false;
                // 画面已经正常在播：小窗自救的计数清零，下次卡住还能再试两次
                this.stallRecoveries = 0;
            }
            // 播放中常亮，暂停 / 播完 / 出错立刻还系统默认，避免用户放着不动就永远不息屏
            this.setKeepScreenOn(state === 'playing');
            // 弹幕时钟：开播重新锚定，暂停时把已走过的那段折成静态位置（弹幕停在原地）
            if (state === 'playing') {
                const current: number = this.player.positionMs;
                this.danmakuClockPos = current > 0 ? current : this.danmakuNow();
                this.danmakuClockAt = Date.now();
                this.danmakuClockPlaying = true;
            }
            else if (state === 'paused' || state === 'stopped' || state === 'completed') {
                this.danmakuClockPos = this.danmakuNow();
                this.danmakuClockAt = Date.now();
                this.danmakuClockPlaying = false;
            }
            if (state === 'prepared') {
                this.started = true;
                if (this.resumeMs > 0) {
                    this.player.seek(this.resumeMs);
                    this.resumeMs = 0;
                }
                // 起播后才接播控中心：这时画面尺寸与时长都已上报，元数据一次就是对的
                this.syncPlaybackSession(true);
                this.armPiPAutoStart();
                this.refreshAuthorFollow();
                // V2.2.3：手动起播模式下把底部控制条亮出来，用户一眼能看到左侧的播放按钮
                if (this.manualPending) {
                    this.showControls();
                }
            }
            else {
                this.syncPlaybackSession(true);
            }
            // 小窗按钮的图标跟着真实播放状态走：只在「切小窗 / 点按钮」时同步不够，
            // 播完自动连播、切集、播控中心操作都会改状态，漏一次图标就反了（V2.1.5）
            this.syncPiPControlStatus();
        };
        this.player.onBufferingChange = (buffering: boolean) => {
            this.videoBuffering = buffering;
        };
        this.player.onProgress = (positionMs: number, durationMs: number) => {
            if (this.dragging) {
                return;
            }
            // V2.2.3：进度真的在前进（位置变了）且已处于播放态，说明画面已经在走，
            // 缓冲提示必须收掉 —— 不依赖播放器再补一次 BUFFERING_END（某些机型会丢）
            if (this.videoBuffering && this.playing && Math.abs(positionMs - this.positionRawMs) >= 1) {
                this.videoBuffering = false;
            }
            /**
             * V2.1.8 长时播放掉帧：positionMs 是 @State，原先每来一次 timeUpdate 就赋值，
             * 而 timeUpdate 一秒能来好几次 —— 等于整页（含弹幕、评论、手势层）每秒被重建多次，
             * 播得越久越钝，弹幕也跟着一顿一顿。
             * 时间显示本来就只精确到秒，只有「秒数变了」才需要重绘。
             */
            const shownSec: number = Math.floor(positionMs / 1000);
            this.positionRawMs = positionMs;
            if (shownSec !== this.lastShownSec) {
                this.lastShownSec = shownSec;
                this.positionMs = positionMs;
            }
            if (durationMs > 0) {
                this.durationMs = durationMs;
            }
            // 以播放器上报的进度为准重新锚定，弹幕不会随时间漂走
            this.danmakuClockPos = positionMs;
            this.danmakuClockAt = Date.now();
            // 本机观看记录：每 5 秒落一次，避免每秒写盘；退出时再补最后一次
            const now: number = Date.now();
            if (now - this.historySavedAt > 5000) {
                this.historySavedAt = now;
                this.recordHistory(Math.floor(positionMs / 1000));
            }
            // 空降助手（V2.2.1）：进度 tick 里查片段命中，自动 seek 跳过
            this.sbAutoSkip(positionMs);
            // 播控中心的进度条靠这条推送跟手（内部按 1 秒节流）
            this.syncPlaybackSession(false);
        };
        this.player.onAudioFailed = () => {
            // 高清音轨挂了：回落单文件 mp4（有声音、720P），不要出现「1080P 但没声」
            if (this.audioFallbackTried) {
                return;
            }
            this.audioFallbackTried = true;
            this.toast('高清音轨不可用，已切回兼容播放');
            this.fallbackToSingleFile();
        };
        /**
         * 有进度、没画面（V2.1.6）：DASH 视频轨的时刻在走，首帧却一帧都没送到屏幕上。
         * 这时画面是黑的、声音还在响 —— 用户说的「音频已经开启，但是视频未播放」就是这一路。
         * 处理方式与音轨失败一致：退回单文件 mp4，并尽量守在原来的进度上。
         */
        this.player.onVideoStalled = () => {
            if (this.videoFallbackTried) {
                return;
            }
            /**
             * 小窗里先自救，不要直接换源（V2.1.7）。
             *
             * 小窗态下 fallbackToSingleFile 会重新走 prepare：窗口画面黑一下、声音断一截，
             * 而且换源期间窗口可能被系统判定异常直接回收 —— 用户看到的就是「小窗卡死」。
             * 先回到当前进度原地 play 一次，多数「有进度没新帧」都能拉回来；最多试两次。
             */
            if (this.pipActive || this.pipStarting) {
                if (this.stallRecoveries < 2) {
                    this.stallRecoveries++;
                    console.warn(`MuLiVideo video stalled in PiP, recover #${this.stallRecoveries} at ${this.positionMs}ms`);
                    this.player.recoverStall();
                    return;
                }
            }
            this.videoFallbackTried = true;
            console.warn(`MuLiVideo video stalled, fallback to single file at ${this.positionMs}ms`);
            this.toast('画面异常，已切回兼容播放');
            this.fallbackToSingleFile();
        };
        this.player.onError = (message: string) => {
            this.playError = message;
            // CDN 直链带时效签名，偶尔首次拉到的地址已过期：自动重取一次，不必用户手点重试
            if (!this.playRetried && this.videoParam.cid > 0) {
                this.playRetried = true;
                setTimeout(() => {
                    this.playError = '';
                    this.loadPlayUrl();
                }, 400);
            }
        };
        this.player.onCompleted = () => {
            this.onPlayCompleted();
        };
        this.player.onVideoSize = (width: number, height: number) => {
            // 真实像素宽高：画中画窗口比例、播控中心的画面比例都按它算
            if (width > 0 && height > 0) {
                this.videoPixelWidth = width;
                this.videoPixelHeight = height;
            }
            // 只在竖屏连播用得上：按真实比例给画面容器定高，画面才能贴着顶部排，不再居中留黑
            const aspect: number = height > 0 ? height / width : 0;
            if (aspect > 0 && Math.abs(aspect - this.videoAspect) > 0.001) {
                this.videoAspect = aspect;
            }
            this.syncPiPSize();
        };
        this.bindKeyboard();
        this.bindAppLifecycle();
        // 播控中心 / 通知栏的播放、暂停、拖动、快进快退都回落到本页
        this.bindPlaybackSession();
        this.initSheetMaterial();
        this.startDanmakuLoop();
        this.bootstrap();
    }
    /**
     * 应用前后台：后台记下进度并暂停，回前台按「中断继续播放」自动接上。
     * 用 eventHub（EntryAbility 的 onForeground / onBackground 发事件）而不是 window 事件，
     * 各机型表现一致，也不会和全屏 / 键盘的窗口监听抢。
     */
    private bindAppLifecycle(): void {
        try {
            const hub = this.context().eventHub;
            this.appBgHandler = () => {
                this.onAppBackground();
            };
            this.appFgHandler = () => {
                this.onAppForeground();
            };
            this.screenOffHandler = () => {
                this.onScreenOff();
            };
            this.screenOnHandler = () => {
                // 解锁只清锁屏态，不自动续播：userPaused 保持 true，等用户手动点播放
                this.screenOff = false;
            };
            hub.on('muli_app_background', this.appBgHandler);
            hub.on('muli_app_foreground', this.appFgHandler);
            hub.on('muli_screen_off', this.screenOffHandler);
            hub.on('muli_screen_on', this.screenOnHandler);
        }
        catch (err) {
            console.warn(`MuLiVideo app lifecycle bind failed: ${String(err)}`);
        }
    }
    private unbindAppLifecycle(): void {
        try {
            const hub = this.context().eventHub;
            if (this.appBgHandler !== undefined) {
                hub.off('muli_app_background', this.appBgHandler);
            }
            if (this.appFgHandler !== undefined) {
                hub.off('muli_app_foreground', this.appFgHandler);
            }
            if (this.screenOffHandler !== undefined) {
                hub.off('muli_screen_off', this.screenOffHandler);
            }
            if (this.screenOnHandler !== undefined) {
                hub.off('muli_screen_on', this.screenOnHandler);
            }
        }
        catch (err) {
            // context 已销毁时忽略
        }
        this.appBgHandler = undefined;
        this.appFgHandler = undefined;
        this.screenOffHandler = undefined;
        this.screenOnHandler = undefined;
    }
    private async onAppBackground(): Promise<void> {
        this.appInBackground = true;
        console.info(`MuLiVideo appBackground pip=${this.pipActive} starting=${this.pipStarting} playing=${this.player.isPlaying} page=${this.pipPageId} visible=${this.pageVisible} hiddenAgo=${this.hiddenAtMs > 0 ? Date.now() - this.hiddenAtMs : -1}`);
        console.info(`MuLi PiP prefs enabled=${this.pipEnabled} auto=${this.pipAutoEnter} sys=${PiPWindow.isPiPEnabled()} armed=${this.pipAutoArmed} want=${this.autoPiPWanted()}`);
        /**
         * 只有「用户当前在看的这一份播放页」才允许响应退后台（V2.1.7）。
         *
         * 栈里可能还留着多份播放页实例（竖屏连播 / 推荐跳转 / 返回没销毁干净），
         * 它们都订阅了这条广播。旧实现里每一份都会去 armPiPAutoStart + startBackgroundTask
         * + player.play()：小窗归属被旧页面反复接管、长时任务互抢失败、
         * 旧视频的声音被重新 play 出来 —— 正是「小窗卡死」和「小窗卡死后响上一段视频」。
         */
        if (!this.isCurrentPage()) {
            console.info(`MuLiVideo appBackground ignored: stale page=${this.pipPageId} owner=${PlaybackGuard.ownerId()}`);
            // 残留实例在后台不能继续出声：它既不该起小窗，也不该把旧视频续上
            if (this.player.isPlaying) {
                this.player.pause();
            }
            return;
        }
        // 新一轮后台：宽限重启，上一轮用掉的「再等一次」额度清掉
        this.hiddenWatchdogStrikes = 0;
        /**
         * V2.1.9 兜底：部分机型 / 系统版本锁屏时并不向三方应用派发 usual.event.SCREEN_OFF，
         * 只发 onBackground。此时若直接查不到广播，就会走下面的自动小窗 / 中断续播路径，
         * 表现就是「不双击暂停、直接锁屏依旧在播」。这里直接问系统当前是否亮屏：
         * 灭屏等同锁屏，一律按 onScreenOff 处理（暂停 + 断小窗 + 不续播）。
         * 必须在 pipActive / autoPiPWanted 之前判断，否则小窗会抢先把播放权接走。
         */
        try {
            const screenOn: boolean = await power.isScreenOn();
            if (!screenOn) {
                console.info('MuLiVideo appBackground screen off (fallback): treat as lock screen');
                this.onScreenOff();
                return;
            }
        }
        catch (err) {
            // 个别机型查询失败，退回广播 / 原有逻辑
            console.warn(`MuLiVideo isScreenOn failed: ${String(err)}`);
        }
        // 画中画里画面还在播，退到后台不能停——停了小窗就是一张静止画面
        if (this.pipActive) {
            return;
        }
        // V2.1.9：锁屏 / 用户主动暂停期间一律不进小窗、不后台续播
        // （onScreenOff 已置 userPaused；解锁只清 screenOff，userPaused 要等用户手动点播放才清）
        if (this.screenOff || this.userPaused) {
            this.player.pause();
            this.stopBackgroundTask();
            return;
        }
        // V2.1.3：已开启「退后台自动进小窗」，系统会紧接着把画面交给小窗。
        // 这里同样不能暂停，否则自动拉起的小窗里是冻住的第一帧（与手动进小窗同一个道理）。
        if (this.autoPiPWanted()) {
            // onHidden 可能抢在前面把播放停了 / 把登记撤了，这里补一次：登记要幂等重开，画面要接着走
            this.armPiPAutoStart();
            // V2.1.9：按真实播放状态记录「进小窗前是否在播」。
            // 用户主动暂停后锁屏时 isPlaying=false，这里不能再写死 true，
            // 否则小窗起来时会把用户暂停的视频又播起来（双击暂停→锁屏自动播放）。
            this.pipPlayingBefore = this.player.isPlaying && !this.userPaused;
            // 关键：先撤掉 onHidden 挂的那个短宽限看门狗，再按「等小窗」的宽限重挂一次，
            // 否则小窗建窗慢一点就被提前 pause，小窗出来就是一张冻图（「小窗卡死」的根因）
            this.armHiddenWatchdog();
            // V2.1.6：起门前先拿长时任务（与手动进小窗同一条路），否则自动小窗里播放器会被系统冻住
            this.startBackgroundTask();
            if (!this.player.isPlaying && this.pipKeepPlaying && this.pipPlayingBefore && !this.userPaused) {
                this.player.play();
            }
            return;
        }
        // 只有「正在播」才算中断：本来就是暂停状态，回来也不该自己动起来
        if (!this.player.isPlaying) {
            return;
        }
        this.interrupted = true;
        this.interruptMs = this.positionRawMs;
        this.player.pause();
    }
    private async onAppForeground(): Promise<void> {
        console.info(`MuLiVideo appForeground pip=${this.pipActive} interrupted=${this.interrupted} playing=${this.player.isPlaying} page=${this.pipPageId} visible=${this.pageVisible} screenOff=${this.screenOff}`);
        this.appInBackground = false;
        this.clearHiddenWatchdog();
        this.hiddenWatchdogStrikes = 0;
        // V2.1.9：解锁回前台只清锁屏态，绝不因为锁屏这一下自动续播（用户得手动点播放）
        if (this.screenOff) {
            this.screenOff = false;
            this.interrupted = false;
            return;
        }
        // 旧页面实例不许把「被中断的上一段视频」续播出来（V2.1.7）
        if (!this.isCurrentPage()) {
            return;
        }
        if (this.pipActive) {
            return;
        }
        if (!this.interrupted || this.userPaused) {
            // V2.1.9：用户主动暂停的，回前台不自动续播
            return;
        }
        this.interrupted = false;
        if (!this.prefs.continuePlay) {
            return;
        }
        const target: number = this.interruptMs > 0 ? this.interruptMs : this.positionRawMs;
        if (target > 0) {
            this.player.seek(target);
        }
        await this.player.play();
        this.player.ensureAudio();
        this.showControls();
        this.showHud('已从中断处继续播放');
    }
    /**
     * 底部弹层的系统级材质（与「我的 - 更换背景」弹窗同一套）。
     *
     * 系统材质只在部分机型/系统版本可用，isImmersiveMaterialSupported() 为假时保持 undefined，
     * bindSheet 退回普通半模态底色，功能不受影响。
     */
    private initSheetMaterial(): void {
        try {
            this.sheetMaterialOn = uiMaterial.isImmersiveMaterialSupported();
            if (this.sheetMaterialOn) {
                this.sheetMaterial = new uiMaterial.ImmersiveMaterial({ style: uiMaterial.ImmersiveStyle.REGULAR });
            }
            else {
                this.sheetMaterial = undefined;
            }
        }
        catch (err) {
            this.sheetMaterialOn = false;
            this.sheetMaterial = undefined;
        }
    }
    /**
     * 建好画中画控制器（幂等）：主动进小窗与「退后台自动进小窗」共用。
     *
     * 只有一版实现：直接复用页面里那颗 XComponent（id 'muli_video_canvas'）的 surface，
     * 系统把这块画面搬到小窗里，播放器完全不用换源，所以画质、弹幕、进度都是连续的。
     * 代价是画面所有权在小窗手上——此时原页面不可见，页面里的弹幕层也不会被看到（预期行为）。
     */
    private async ensurePiPController(): Promise<boolean> {
        const surface: string = this.currentSurfaceId();
        if (this.pipController !== undefined) {
            // 复用前提：还是同一颗画布。页面重建 / 画布换过就必须重绑，否则小窗出来了画面却冻在旧表面上。
            // 旧实现每次起窗都 stopPiP + 重建，反而把「本来好好的会话」也一起拆了（V2.1.6）
            if (surface.length === 0 || this.pipSurfaceId === surface) {
                return true;
            }
            await this.resetPiPController();
        }
        const config: PiPWindow.PiPConfiguration = {
            context: this.context(),
            componentController: this.xController,
            navigationId: NAV_ID,
            templateType: PiPWindow.PiPTemplateType.VIDEO_PLAY,
            // 宽高都按视频真实比例给（长边 1280）：只给高度，横屏视频会被系统塞成 9:16 竖窗，上下全是黑边
            contentWidth: this.pipContentWidth(),
            contentHeight: this.pipContentHeight(),
            // 「前进 / 后退 5 秒」：VIDEO_PLAY 模板里对应 FAST_FORWARD_BACKWARD 这一组
            controlGroups: [PiPWindow.VideoPlayControlGroup.FAST_FORWARD_BACKWARD],
            defaultWindowSizeType: 1,
            cornerAdsorptionEnabled: true
        };
        try {
            const controller: PiPWindow.PiPController = await PiPWindow.create(config);
            controller.on('stateChange', (state: PiPWindow.PiPState, reason: string) => {
                this.onPipStateChanged(state, reason);
            });
            controller.on('controlEvent', (event: PiPWindow.ControlEventParam) => {
                this.onPipControlEvent(event);
            });
            controller.on('controlPanelActionEvent', (event: PiPWindow.PiPActionEventType) => {
                this.onPipAction(event);
            });
            this.pipController = controller;
            this.pipSurfaceId = surface;
            return true;
        }
        catch (err) {
            this.pipController = undefined;
            console.warn(`MuLi PiP create failed: ${String(err)}`);
            return false;
        }
    }
    /**
     * 画中画三项开关的联动（V2.1.6）。
     *
     * 以前这里只管「自动进小窗」的登记：另外两项（后台画中画总开关、进小窗不暂停）
     * 只在起播那一刻读一次，所以用户在设置里改完总觉得「要重启才生效」。现在每一项
     * 改动都当场落到正在播的这一条上，不必重进播放页、更不必重启应用：
     * - 总开关关掉：撤掉系统自动拉起，正在放的小窗也一并收掉；
     * - 「不自动进小窗」关掉：撤掉系统登记，退到桌面不再弹窗；
     * - 「进小窗不暂停」：小窗正开着就按新值暂停 / 续播；
     * - 「画中画显示弹幕」：小窗正开着就当场停 / 启弹幕绘制循环。
     */
    private onPipPrefsChanged(): void {
        if (!this.pipEnabled) {
            // 总开关关掉：手动按钮已经拦住新请求，这里把已经在放的小窗也停掉
            this.disarmPiPAutoStart();
            if (this.pipActive || this.pipStarting) {
                this.pipSuppressed = true;
                this.stopPiP();
            }
            // 关掉总开关就别再占着小窗归属，否则下一条视频想开窗会被这条空归属挡住（V2.1.7）
            PiPRegistry.release(this.pipPageId);
            if (!this.pipActive) {
                this.stopBackgroundTask();
            }
            return;
        }
        if (this.autoPiPWanted()) {
            this.armPiPAutoStart();
        }
        else {
            this.disarmPiPAutoStart();
            // 只用不上自动小窗时不必常驻后台：前台把长时任务收掉，通知栏别一直挂着
            if (!this.pipActive) {
                this.stopBackgroundTask();
            }
        }
        if (!this.pipActive) {
            return;
        }
        // 小窗正在放：另外两项当场生效
        if (!this.pipKeepPlaying && this.player.isPlaying) {
            this.player.pause();
        }
        else if (this.pipKeepPlaying && !this.player.isPlaying && this.pipPlayingBefore && !this.userPaused) {
            this.player.play();
        }
        if (this.pipDanmaku) {
            this.startDanmakuLoop();
        }
        else {
            this.stopDanmakuLoop();
        }
        this.syncPiPControlStatus();
    }
    /** 规格里的「退到桌面 / 切到别的应用自动进小窗」是否具备条件（开关 + 系统支持） */
    private autoPiPWanted(): boolean {
        return this.pipEnabled && this.pipAutoEnter && PiPWindow.isPiPEnabled();
    }
    /**
     * 退后台兜底：小窗迟迟没起来时把画面停住。
     * 自动小窗在个别机型 / 系统开关下会静默失败，不停的话声音会留在后台空响。
     *
     * V2.1.7：
     * - 窗口已经登记在本页名下（PiPRegistry）时绝不暂停 —— pipActive 标志可能还没随
     *   STARTED 回调落地，旧实现会在这个空档把画面停掉，小窗起来就是冻图；
     * - 自动小窗只是起得慢（系统建窗 + 复制画布要 3~4 秒）时多给一个周期，
     *   并重新登记一次自动拉起，而不是提前 pause 造成「小窗卡死」。
     */
    private armHiddenWatchdog(): void {
        this.clearHiddenWatchdog();
        this.hiddenWatchdog = setTimeout(() => {
            this.hiddenWatchdog = -1;
            if (this.pipActive || this.pipStarting || !this.appInBackground) {
                return;
            }
            if (PiPRegistry.isOwner(this.pipPageId)) {
                console.info(`MuLi PiP owned, keep playing in background page=${this.pipPageId}`);
                return;
            }
            if (this.autoPiPWanted() && !this.pipSuppressed && this.player.isPlaying && this.hiddenWatchdogStrikes < 1) {
                this.hiddenWatchdogStrikes++;
                console.info(`MuLi PiP still starting: extend grace (${this.hiddenWatchdogStrikes}) page=${this.pipPageId}`);
                // 自动拉起可能被旧页面 disarm 过，或系统登记丢了：重开一次再等
                this.disarmPiPAutoStart();
                this.armPiPAutoStart();
                this.armHiddenWatchdog();
                return;
            }
            if (this.player.isPlaying) {
                console.info('MuLi PiP auto-start silent fail: pause in background');
                this.interrupted = true;
                this.interruptMs = this.positionRawMs;
                this.player.pause();
            }
            // 小窗没起来就不用后台跑了，把长时任务收掉，通知栏别留一条空任务
            this.stopBackgroundTask();
        }, PIP_WAIT_MS);
    }
    private clearHiddenWatchdog(): void {
        if (this.hiddenWatchdog !== -1) {
            clearTimeout(this.hiddenWatchdog);
            this.hiddenWatchdog = -1;
        }
    }
    /** 关掉「自动进小窗」：把系统侧的自动拉起撤掉 */
    private disarmPiPAutoStart(): void {
        if (!this.pipAutoArmed || this.pipController === undefined) {
            this.pipAutoArmed = false;
            return;
        }
        try {
            this.pipController.setAutoStartEnabled(false);
            this.pipAutoArmed = false;
            console.info('MuLi PiP auto-start disarmed');
        }
        catch (err) {
            this.pipAutoArmed = false;
            console.warn(`MuLi PiP auto-start disarm failed: ${String(err)}`);
        }
    }
    /**
     * 开启「回到桌面 / 切到别的应用时自动进画中画」（V2.1.3 规格）。
     *
     * 视频起播后调一次即可。系统在**第一次** setAutoStartEnabled(true) 时缓存当前 Navigation 栈顶，
     * 所以这里必须等播放页已经在栈顶、画面已经挂上 XComponent 之后再开，
     * 否则自动拉起的小窗背后会是别的页面。
     */
    private async armPiPAutoStart(): Promise<void> {
        if (this.pipAutoArmed || this.pipStarting || this.videoParam.bvid.length === 0) {
            return;
        }
        // 被盖住的旧页面不许登记自动小窗：否则退到桌面时系统拉起的是旧视频（V2.1.7）
        if (!this.isCurrentPage()) {
            console.info(`MuLi PiP arm skipped: stale page=${this.pipPageId}`);
            return;
        }
        // 只有持有播放权的这一页才能把系统级的「自动进小窗」登记在自己身上
        if (!PlaybackGuard.isOwner(this.playbackOwner) && !this.pipActive && !this.pipStarting) {
            console.info(`MuLi PiP arm skipped: not playback owner page=${this.pipPageId}`);
            return;
        }
        // 两个开关任一关掉都不该自动起小窗：默认「自动进小窗」是关的，只保留手动点小窗按钮
        if (!this.autoPiPWanted()) {
            return;
        }
        // 尺寸还没上报就等一下：竖屏视频此刻按 16:9 武装，系统会建成横窗（两侧大黑边）
        if (this.videoPixelWidth <= 0 && this.videoPixelHeight <= 0 && this.pipArmTries < 6) {
            this.pipArmTries++;
            console.info(`MuLi PiP arm deferred: size unknown (${this.pipArmTries})`);
            setTimeout(() => {
                this.armPiPAutoStart();
            }, 300);
            return;
        }
        this.pipArmTries = 0;
        const ready: boolean = await this.ensurePiPController();
        if (!ready) {
            return;
        }
        const controller: PiPWindow.PiPController | undefined = this.pipController;
        if (controller === undefined) {
            return;
        }
        // 自动小窗同样要接管归属：否则旧页面残留的小窗会一直挂在桌面上（V2.1.5）。
        // 放在拿到控制器之后：控制器都拿不到就接管，会留下一条永远不关的「空归属」（V2.1.7）
        PiPRegistry.takeOver(this.pipPageId, () => {
            this.yieldPiP();
        });
        try {
            // 真实比例可能比 create 那会儿才拿到（onVideoSize 晚于 prepared）：登记前按最新宽高对齐一次
            controller.updateContentSize(this.pipContentWidth(), this.pipContentHeight());
        }
        catch (err) {
            console.warn(`MuLi PiP content size update failed: ${String(err)}`);
        }
        try {
            controller.setAutoStartEnabled(true);
            this.pipAutoArmed = true;
            console.info(`MuLi PiP auto-start armed: ${this.pipContentWidth()}x${this.pipContentHeight()}`);
        }
        catch (err) {
            this.pipAutoArmed = false;
            PiPRegistry.release(this.pipPageId);
            console.warn(`MuLi PiP auto-start failed: ${String(err)}`);
        }
    }
    /**
     * 统一压栈入口：先记一笔「下一层是本页自己推的」。
     *
     * NavDestination 的 onHidden 分不清「被自己压的页面盖住」和「应用退到后台」，
     * 靠这一笔标记区分：自己压的才暂停 + 撤掉自动小窗，退后台则保留登记继续播。
     */
    private pushChild(name: string, param: Object): void {
        if (this.pathStack === undefined) {
            return;
        }
        this.pushedChild = true;
        // 进 UP 主页时视频不停：转小窗浮在主页上方（推荐视频等其它压栈仍按原逻辑暂停）
        this.pushWantsPiP = name === 'user';
        // 兜底：万一这次压栈没成（栈已变空等），别让标记一直挂着，
        // 否则下一次退到桌面会被误判成「被别的页面盖住」，自动小窗就又不起作用了
        setTimeout(() => {
            this.pushedChild = false;
            this.pushWantsPiP = false;
        }, 1500);
        pushParamPage(this.pathStack, name, param);
    }
    /**
     * 进入画中画（顶部小窗按钮 / 横竖屏连播按返回时调用）。
     */
    private async enterPiP(): Promise<void> {
        if (this.pipStarting || this.pipActive) {
            return;
        }
        if (this.videoParam.bvid.length === 0) {
            this.toast('视频还没加载好，稍后再试');
            return;
        }
        if (!this.pipEnabled) {
            this.toast('设置里已关闭「后台画中画」');
            return;
        }
        if (!PiPWindow.isPiPEnabled()) {
            this.toast('当前设备不支持画中画');
            return;
        }
        this.pipStarting = true;
        console.info(`MuLiPiP enter request page=${this.pipPageId} playing=${this.player.isPlaying} surface=${this.currentSurfaceId().length > 6 ? this.currentSurfaceId().slice(-6) : 'none'} armed=${this.pipAutoArmed}`);
        // 用户主动再开小窗，就取消「上次关窗后别自动再开」的抑制
        this.pipSuppressed = false;
        // 先乐观置位：startPiP 一返回系统就会把应用切到后台，
        // 'muli_app_background' 可能比 stateChange(STARTED) 先到，等它到了才置位就会把播放暂停，小窗成静止画面
        this.pipPlayingBefore = this.player.isPlaying;
        this.pipActive = true;
        try {
            /**
             * 长时任务保留（V2.1.6 复核结论）。
             *
             * 2.1.5 曾怀疑「挂着 AUDIO_PLAYBACK 会让应用被当成后台音频应用、小窗画面被停」，
             * 但这个长时任务从 2.1.2 就在、2.1.4 的小窗是正常的 —— 它不是这一轮卡死的新变量；
             * 去掉反而会让应用在后台真的被挂起（画面和声音一起停）。所以这里维持原样：
             * 起窗前先拿长时任务，保证小窗里的播放器不会被系统冻住。
             *
             * 真正的新变量是 DASH 双播放器：音轨单独一条、视频轨 HEVC 解码失败时首帧永远不来，
             * 表现就是「声音有了、画面没出」，小窗里同样只有声音、画面冻住。
             * 这一路的兜底在 VideoPlayer 的首帧看门狗（onVideoStalled → 回落单文件）。
             */
            await this.startBackgroundTask();
            // 控制器复用与否由 ensurePiPController 按画布 surface 判断，这里不再无条件重建
            const ready: boolean = await this.ensurePiPController();
            if (!ready) {
                throw new Error('PiP controller unavailable');
            }
            // 接管小窗归属：把之前那份播放页可能还挂着的小窗先关掉（V2.1.5）
            PiPRegistry.takeOver(this.pipPageId, () => {
                this.yieldPiP();
            });
            let started: boolean = await this.startPiPWithSize(false);
            if (!started && this.pipAspect() < 1) {
                /**
                 * 竖屏视频（9:16）单独一档兜底（V2.1.5）：
                 * 部分机型不接受「高 > 宽」的 contentSize，startPiP 既不成功也不回调。
                 * 这时退成 16:9 的横窗，画面按比例居中（左右留黑），至少小窗能出来、能继续播。
                 */
                console.warn(`MuLi PiP portrait fallback: aspect=${this.pipAspect().toFixed(3)}`);
                started = await this.startPiPWithSize(true);
            }
            if (!started) {
                throw new Error('PiP start timeout');
            }
        }
        catch (err) {
            this.pipActive = false;
            this.pipStarting = false;
            this.stopBackgroundTask();
            // 起不来就把控制器丢掉，下次重新建（留着会让后续每次尝试都被同一条坏会话拖住）
            this.dropPiPController();
            // 归属也要还回去：否则这条失败记录会把后面所有页面的小窗都挡在门外（V2.1.7）
            PiPRegistry.release(this.pipPageId);
            /**
             * 失败时**不能**再 restorePiPPlayState（它会重新 play）：
             * 起窗失败这一刻应用往往已经被系统切到后台，再 play 就是一段看不见画面、
             * 也关不掉的声音 —— 用户说的「回到桌面还能听见上一个视频」就是这条路径。
             * 前台失败（用户还看得见页面）则保持原状，不打断。
             */
            if (this.appInBackground) {
                this.player.pause();
            }
            this.pipPlayingBefore = false;
            this.toast(this.pipErrorText(err));
            return;
        }
        this.pipStarting = false;
    }
    /**
     * 按指定比例起小窗，带超时（V2.1.5）。
     *
     * `landscape` 为真时强制 16:9（竖屏视频的兜底档）。
     */
    private async startPiPWithSize(landscape: boolean): Promise<boolean> {
        const controller: PiPWindow.PiPController | undefined = this.pipController;
        if (controller === undefined) {
            return false;
        }
        try {
            if (landscape) {
                controller.updateContentSize(PIP_LONG_EDGE, Math.round(PIP_LONG_EDGE * 9 / 16));
            }
            else {
                controller.updateContentSize(this.pipContentWidth(), this.pipContentHeight());
            }
        }
        catch (err) {
            console.warn(`MuLi PiP content size update failed: ${String(err)}`);
        }
        return this.startPiPWithTimeout(controller);
    }
    /**
     * startPiP + 看门狗。
     *
     * 系统在个别比例 / 个别稿件上会「既不成功也不报错」，Promise 永远挂着；
     * 没有超时的话 pipStarting 一直是 true，用户之后每次点小窗都毫无反应（看起来就是小窗卡死）。
     */
    private startPiPWithTimeout(controller: PiPWindow.PiPController): Promise<boolean> {
        return new Promise<boolean>((resolve: (value: boolean) => void) => {
            let settled: boolean = false;
            const finish = (ok: boolean): void => {
                if (settled) {
                    return;
                }
                settled = true;
                if (this.pipStartTimer !== -1) {
                    clearTimeout(this.pipStartTimer);
                    this.pipStartTimer = -1;
                }
                resolve(ok);
            };
            this.pipStartTimer = setTimeout(() => {
                this.pipStartTimer = -1;
                if (!settled) {
                    console.warn('MuLi PiP start timeout, treat as failure');
                    finish(false);
                }
            }, PIP_START_TIMEOUT_MS);
            controller.startPiP().then(() => {
                console.info(`MuLi PiP started ${this.pipContentWidth()}x${this.pipContentHeight()}`);
                finish(true);
            }).catch((err: Error) => {
                console.warn(`MuLi PiP start failed: ${err.message}`);
                finish(false);
            });
        });
    }
    /** 当前画布的 surfaceId（没就绪时返回空串，不抛） */
    private currentSurfaceId(): string {
        try {
            const id: string = this.xController.getXComponentSurfaceId();
            return id === undefined || id === null ? '' : id;
        }
        catch (err) {
            return '';
        }
    }
    /** 丢掉当前控制器：解监听、关窗、清引用，下次重新 create */
    private dropPiPController(): void {
        const controller: PiPWindow.PiPController | undefined = this.pipController;
        this.pipController = undefined;
        this.pipSurfaceId = '';
        this.pipAutoArmed = false;
        if (controller === undefined) {
            return;
        }
        try {
            controller.off('stateChange');
            controller.off('controlEvent');
            controller.off('controlPanelActionEvent');
        }
        catch (err) {
            // 已回收时忽略
        }
        // 只关自己名下的窗口；别的页面已经接管时，这里关掉会把新小窗掐死（V2.1.7）
        if (PiPRegistry.isOwner(this.pipPageId) || PiPRegistry.ownerPage().length === 0) {
            controller.stopPiP().catch(() => {
                // 已经不在小窗态时会抛，忽略
            });
        }
    }
    /**
     * 让出小窗（别的播放页要接管，或自动小窗被顶掉）。
     *
     * 只 stopPiP 是不够的：窗口关掉后播放器还在跑，应用又在后台，
     * 用户听到的就是「上一个视频的声音，却看不到画面」——
     * 这条正是「小窗卡死 + 后台残留上一个视频声音」里那一路声音的来源。
     */
    private yieldPiP(): void {
        this.pipSuppressed = true;
        this.pipActive = false;
        this.pipPlayingBefore = false;
        this.player.pause();
        this.stopPiP();
    }
    /**
     * 重建控制器前的清理：**先真的停掉旧窗口，再解监听**。
     *
     * create 出来的控制器绑的是当次那颗 XComponent 的 surface；
     * 页面重建过、或上一次起窗失败过，复用旧会话就会把画面绑到已销毁的 surface 上，
     * 表现就是「小窗出来了但画面冻结」。每次起窗都重建，代价是几十毫秒，换来的是稳。
     */
    private async resetPiPController(): Promise<void> {
        const controller: PiPWindow.PiPController | undefined = this.pipController;
        this.pipController = undefined;
        this.pipSurfaceId = '';
        this.pipAutoArmed = false;
        if (controller === undefined) {
            return;
        }
        try {
            await controller.stopPiP();
        }
        catch (err) {
            // 窗口根本没建起来 / 已经销毁：忽略
        }
        try {
            controller.off('stateChange');
            controller.off('controlEvent');
            controller.off('controlPanelActionEvent');
        }
        catch (err) {
            // 已回收时忽略
        }
    }
    /** 主动退出画中画（顶栏按钮在小窗里不可见，这里主要给「还原原页面」和页面销毁兜底） */
    private async stopPiP(): Promise<void> {
        if (this.pipController === undefined) {
            return;
        }
        /**
         * 只关自己的窗口（V2.1.7）。
         *
         * 旧页面实例的僵尸自检 / 播放权抢占 / 设置变更也会走到这里；不加归属判断，
         * 它会把新页面刚起的小窗掐掉，用户看到的就是「小窗出来一下就冻住 / 消失」。
         */
        if (!PiPRegistry.isOwner(this.pipPageId) && PiPRegistry.ownerPage().length > 0) {
            console.info(`MuLiPiP stopPiP skipped: owner=${PiPRegistry.ownerPage()} page=${this.pipPageId}`);
            return;
        }
        console.info(`MuLiPiP stopPiP requested page=${this.pipPageId} active=${this.pipActive} stack=${this.pipCallerHint()}`);
        try {
            await this.pipController.stopPiP();
        }
        catch (err) {
            console.warn(`MuLi PiP stop failed: ${String(err)}`);
        }
    }
    /** 诊断用：谁在关小窗 */
    private pipCallerHint(): string {
        try {
            const stack: string | undefined = new Error().stack;
            if (stack === undefined) {
                return '';
            }
            const lines: string[] = stack.split('\n');
            return lines.length > 3 ? lines[3].trim().slice(0, 70) : '';
        }
        catch (err) {
            return '';
        }
    }
    private onPipStateChanged(state: PiPWindow.PiPState, reason: string): void {
        console.info(`MuLiPiP stateChange state=${state} reason=${reason} pipActive=${this.pipActive} pipStarting=${this.pipStarting} page=${this.pipPageId}`);
        if (state === PiPWindow.PiPState.STARTED) {
            this.pipActive = true;
            this.hiddenWatchdogStrikes = 0;
            this.clearHiddenWatchdog();
            // 系统把应用切后台时会触发 'muli_app_background'，pipActive 为真时那边直接放行，不会暂停
            // 「进入/退出画中画不自动暂停」关掉时，进小窗这一刻把画面停住（小窗里是当前帧，不再往下走）
            if (!this.pipKeepPlaying && this.player.isPlaying) {
                this.player.pause();
            }
            else if (this.pipKeepPlaying && this.pipPlayingBefore && !this.player.isPlaying && !this.userPaused) {
                // 开关是「不自动暂停」：进小窗这一下的竞态把播放停了就补回来，
                // 否则表现就是「开了不暂停，偶尔进小窗还是停住」（V2.1.5）
                // V2.1.9：用户主动暂停时不补播
                this.player.play();
            }
            // 「画中画显示弹幕」关掉时不再逐帧重绘弹幕层：小窗期间页面不可见，白跑 30fps 只费电
            if (!this.pipDanmaku) {
                this.stopDanmakuLoop();
            }
            this.syncPiPControlStatus();
            this.syncPlaybackSession(true);
            /**
             * 再补两次同步（V2.1.5）：STARTED 这一下控制层还没画出来，
             * 此时推的状态会被丢掉，小窗上的按钮停在默认的「播放」图标上——
             * 视频明明在播却显示 ▶，看起来就是「图标反了」。
             */
            setTimeout(() => {
                if (this.pipActive) {
                    this.syncPiPControlStatus();
                }
            }, 280);
            setTimeout(() => {
                if (this.pipActive) {
                    this.syncPiPControlStatus();
                }
            }, 900);
            /**
             * 进小窗这一刻把音轨接回来（V2.1.7）。
             *
             * 「进/出小窗偶尔没声音」：音轨是独立播放器，小窗 STARTED 时主播放器可能被暂停再补播，
             * 音轨却没人再调 play；另外旧页面实例的 play/pause 也会在切换瞬间把音轨摁掉。
             * 这里在小窗控制层真正画出来的两个时间点各确认一次。
             */
            this.player.ensureAudio();
            setTimeout(() => {
                if (this.pipActive) {
                    this.player.ensureAudio();
                }
            }, 300);
            setTimeout(() => {
                if (this.pipActive) {
                    this.player.ensureAudio();
                }
            }, 900);
            return;
        }
        if (state === PiPWindow.PiPState.STOPPED || state === PiPWindow.PiPState.ERROR) {
            this.pipActive = false;
            this.hiddenWatchdogStrikes = 0;
            this.pageVisible = true;
            this.hiddenAtMs = 0;
            // 窗口已经没了：释放归属，别让后来的页面被一条已经不存在的归属挡住（V2.1.7）
            PiPRegistry.release(this.pipPageId);
            // 回到原页面继续画弹幕（进小窗时可能被上面的开关停掉了）
            this.startDanmakuLoop();
            this.stopBackgroundTask();
            if (state === PiPWindow.PiPState.ERROR) {
                // 小窗异常退出（系统回收 / 渲染异常）：窗口已经不在，声音必须一起停，
                // 否则就是用户报的「桌面能听见上一个视频、却看不见画面」
                console.warn(`MuLi PiP error exit: ${reason}`);
                this.pipSuppressed = true;
                this.pipPlayingBefore = false;
                this.player.pause();
                this.syncPiPControlStatus();
                return;
            }
            /**
             * 小窗被关掉（拖进垃圾桶 / 点关闭）与「还原回原页面」必须分开处理：
             * 前者是用户不要这段播放了，一定得停 —— 之前这里统一走 restorePiPPlayState，
             * 进小窗前在播就把播放器重新 play 起来，应用还在后台，于是声音留在看不见的地方继续放，
             * 用户回到应用再播另一条，听起来就是「两段视频同时在播、还关不掉」。
             */
            if (reason === 'dragDelete' || reason === 'panelActionDelete') {
                this.pipSuppressed = true;
                this.pipPlayingBefore = false;
                this.player.pause();
                this.syncPiPControlStatus();
                this.syncPlaybackSession(true);
                return;
            }
            if (reason === 'panelActionRestore') {
                // 还原回原页面：按「进入/退出画中画不自动暂停」决定要不要动播放状态
                this.pipSuppressed = true;
                if (!this.pipKeepPlaying) {
                    this.player.pause();
                }
                else if (this.pipPlayingBefore && !this.player.isPlaying && !this.userPaused) {
                    // 语义是「退出时也不自动暂停」：中途被别的分支停掉就补一次续播（V2.1.5）
                    // V2.1.9：用户主动暂停时不补播
                    this.player.play();
                }
                this.syncPiPControlStatus();
                // 回到页面时音轨也可能停在 paused：补一次，避免「退出小窗后没声音」（V2.1.7）
                this.player.ensureAudio();
                return;
            }
            // 其它退出（系统回收 / 直接 stopPiP）：只把后台任务收掉，播放状态原样留着
            if (!this.pipKeepPlaying) {
                this.player.pause();
            }
            else if (this.appInBackground) {
                // 窗口没了、应用还在后台：没有任何可见画面，不能把声音留在后台（V2.1.7）
                console.info(`MuLi PiP stopped in background: pause to avoid ghost audio page=${this.pipPageId}`);
                this.player.pause();
            }
            else {
                this.player.ensureAudio();
            }
        }
    }
    private async onPipControlEvent(event: PiPWindow.ControlEventParam): Promise<void> {
        if (event.controlType === PiPWindow.PiPControlType.VIDEO_PLAY_PAUSE) {
            // 必须等 toggle 真的落地再同步：toggle 是异步的，立刻读 isPlaying 拿到的还是旧值，
            // 推给小窗的就是「反过来的图标」（V2.1.5）
            // V2.1.9：这是用户显式在小窗上点播放/暂停，同步记录暂停意图
            this.setUserPaused(this.player.isPlaying);
            await this.player.toggle();
            this.syncPiPControlStatus();
            this.syncPlaybackSession(true);
            return;
        }
        // V2.1.3：小窗上的「前进 / 后退」——按 5 秒相对跳，与播控中心、页面内快进快退同一套逻辑
        if (event.controlType === PiPWindow.PiPControlType.FAST_FORWARD) {
            this.seekBy(PIP_SEEK_STEP_MS);
            return;
        }
        if (event.controlType === PiPWindow.PiPControlType.FAST_BACKWARD) {
            this.seekBy(-PIP_SEEK_STEP_MS);
            return;
        }
        if (event.controlType === PiPWindow.PiPControlType.VIDEO_NEXT) {
            this.playRandomNext();
            this.syncPiPControlStatus();
            return;
        }
        if (event.controlType === PiPWindow.PiPControlType.VIDEO_PREVIOUS) {
            this.playRandomNext();
            this.syncPiPControlStatus();
        }
    }
    private onPipAction(event: PiPWindow.PiPActionEventType): void {
        if (event === 'playbackStateChanged') {
            this.syncPiPControlStatus();
            this.syncPlaybackSession(true);
        }
        else if (event === 'fastForward') {
            this.seekBy(PIP_SEEK_STEP_MS);
        }
        else if (event === 'fastBackward') {
            this.seekBy(-PIP_SEEK_STEP_MS);
        }
        else if (event === 'nextVideo' || event === 'previousVideo') {
            this.playRandomNext();
            this.syncPiPControlStatus();
        }
    }
    /** 把当前播放状态推给小窗的播放/暂停按钮，否则小窗按钮图标会和实际状态对不上 */
    private syncPiPControlStatus(): void {
        if (this.pipController === undefined) {
            return;
        }
        const playing: boolean = this.playing;
        /**
         * 图标取向（V2.1.7 实机定论）：status 描述的是「播放器当前是否在播」，
         * PLAY(1) = 在播 → 小窗画暂停图标；PAUSE(0) = 已暂停 → 画三角播放图标。
         *
         * 2.1.5 报「图标反了」不是映射错，而是同步时机：那时用 `player.isPlaying` 在 STARTED
         * 立刻取一次，DASH 视频轨还没进 playing，于是「在播」被当成「暂停」发出去。
         * 2.1.6 因此把映射反了过来（在播 → PAUSE），实机就成了「在播显示三角」——反而确认了
         * 正向映射本身是对的。现在改回正向，并用页面的 `playing`（由播放器状态回调维护）同步。
         */
        try {
            this.pipController.updatePiPControlStatus(PiPWindow.PiPControlType.VIDEO_PLAY_PAUSE, playing ? PiPWindow.PiPControlStatus.PLAY : PiPWindow.PiPControlStatus.PAUSE);
            console.info(`MuLi PiP control sync: playing=${playing}`);
        }
        catch (err) {
            // 小窗还没起来时忽略
        }
    }
    /** 退出画中画后按进入前的播停状态恢复（进小窗前暂停着，回来也不该自己开播） */
    private restorePiPPlayState(): void {
        if (!this.pipPlayingBefore || this.userPaused) {
            this.player.pause();
            return;
        }
        this.player.play();
    }
    /**
     * 申请「音频播放」长时任务。
     *
     * 进画中画 / 退到后台后，没有长时任务系统会挂起进程，AVPlayer 跟着停住 ——
     * 表现就是小窗里画面冻在第一帧、声音也没了，或者切到 QQ 再回来视频已经暂停。
     *
     * V2.1.3 修的两处：
     * 1. 先建好并激活 AVSession 再申请长时任务 —— 系统校验「音频播放」类长时任务时要求本应用
     *    有活跃的媒体会话，之前只申请长时任务、没有会话，校验不过（9800005），任务根本没起来；
     * 2. 有了会话才会出现通知栏 / 播控中心的播放卡片，也就是规格里说的「长时任务卡片」。
     *
     * 失败不阻塞：小窗照常起，只是退后台可能被挂起（部分机型还要在设置里允许后台活动）。
     */
    private async startBackgroundTask(): Promise<void> {
        if (this.backgroundRunning) {
            return;
        }
        try {
            const ctx: common.UIAbilityContext = this.context();
            // 长时任务 + 通知栏卡片的前提：媒体会话先激活
            await this.playbackSession.attach(ctx);
            this.syncPlaybackSession(true);
            /**
             * 长时任务收敛成进程内唯一一份（V2.1.7）。
             *
             * 旧实现每个页面实例各申请一次：旧页面先申请成功、新页面再申请就失败，
             * 而旧页面随后在 onHidden / 僵尸自检里又把任务停掉 —— 小窗还在，任务没了，
             * 进程被挂起就是用户看到的「小窗卡死」。现在按 owner 记账，只有最后一个 owner
             * 释放时才真的 stop（实现见 BackgroundPlaybackTask）。
             */
            this.backgroundRunning = await BackgroundPlaybackTask.ensure(this.pipPageId, ctx);
        }
        catch (err) {
            this.backgroundRunning = false;
            console.warn(`MuLi background task failed: ${String(err)}`);
        }
    }
    private async stopBackgroundTask(): Promise<void> {
        if (!this.backgroundRunning) {
            return;
        }
        this.backgroundRunning = false;
        await BackgroundPlaybackTask.release(this.pipPageId);
    }
    private pipErrorText(err: Error): string {
        const code: number = (err as BusinessError).code;
        if (code === 801) {
            return '当前设备不支持画中画';
        }
        if (code === 1300013) {
            return '画中画创建失败，请重试';
        }
        if (code === 1300034) {
            return '已有其他悬浮窗在运行，先关闭再试';
        }
        if (code === 401) {
            return '画中画参数异常';
        }
        if (err.message.indexOf('timeout') >= 0) {
            return '这个视频响应太慢，画中画没起来，稍后再试';
        }
        return '画中画打开失败';
    }
    /**
     * 视频真实宽高比（宽 / 高）。
     *
     * 优先用系统上报的像素宽高；拿不到时退回 videoAspect —— 注意它是 **height / width**，
     * 要取倒数（之前直接把 videoAspect 当「宽/高」乘进宽度，横屏视频就被算成了 405×720 的竖窗，
     * 这正是「横屏进小窗后变成 9:16、上下大片黑边」的根因）。
     */
    private pipAspect(): number {
        if (this.videoPixelWidth > 0 && this.videoPixelHeight > 0) {
            return this.videoPixelWidth / this.videoPixelHeight;
        }
        if (this.videoAspect > 0) {
            return 1 / this.videoAspect;
        }
        return 16 / 9;
    }
    /** 小窗内容宽（px）：长边固定 1280，短边由真实比例推出 */
    /**
     * 视频真实尺寸到手后，把画中画窗口比例对齐过来。
     *
     * 这一步不能省：`onVideoSize` 往往晚于「自动小窗武装」——
     * 竖屏视频（9:16）在武装那一刻尺寸还是 0，`pipAspect()` 退回 16:9，
     * 系统就按 1280×720 建了一个横窗，竖屏画面塞进去两侧全是黑边，
     * 看起来就是「竖屏进小窗不显示画面」。尺寸一到就补一次，并且把当时推掉的武装补上。
     */
    private syncPiPSize(): void {
        const width: number = this.pipContentWidth();
        const height: number = this.pipContentHeight();
        if (this.pipController !== undefined) {
            try {
                this.pipController.updateContentSize(width, height);
                console.info(`MuLi PiP size synced: ${width}x${height}`);
            }
            catch (err) {
                console.warn(`MuLi PiP size sync failed: ${String(err)}`);
            }
        }
        if (this.autoPiPWanted() && !this.pipAutoArmed && !this.pipActive && !this.pipStarting) {
            this.armPiPAutoStart();
        }
    }
    private pipContentWidth(): number {
        const aspect: number = this.pipAspect();
        const width: number = aspect >= 1 ? PIP_LONG_EDGE : Math.round(PIP_LONG_EDGE * aspect);
        // 必须对齐到偶数（V2.1.6）：9:16 竖屏原样算出来是 719x1280，
        // 奇数宽在 YUV420 上无法对齐，实测系统既不建窗也不报错 —— 就是「竖屏进小窗没反应」。
        return Math.max(2, Math.floor((width > 0 ? width : PIP_LONG_EDGE) / 2) * 2);
    }
    /** 小窗内容高（px）：与 pipContentWidth 成对，横屏视频得到的是「宽 > 高」的横向小窗 */
    private pipContentHeight(): number {
        const aspect: number = this.pipAspect();
        const height: number = aspect >= 1 ? Math.round(PIP_LONG_EDGE / aspect) : PIP_LONG_EDGE;
        return Math.max(2, Math.floor((height > 0 ? height : Math.round(PIP_LONG_EDGE * 9 / 16)) / 2) * 2);
    }
    /**
     * 相对跳转：小窗「前进 / 后退 5 秒」与播控中心快进快退共用。
     *
     * 尾部留 800ms 余量——跳到片尾会立刻触发自动连播，用户按的是「后退」却把视频切走了。
     */
    private seekBy(deltaMs: number): void {
        const total: number = this.durationMs > 0 ? this.durationMs : this.player.durationMs;
        let target: number = Math.floor(this.positionRawMs + deltaMs);
        if (target < 0) {
            target = 0;
        }
        if (total > 1200 && target > total - 800) {
            target = total - 800;
        }
        this.player.seek(target);
        this.positionRawMs = target;
        this.positionMs = target;
        this.lastShownSec = Math.floor(target / 1000);
        this.showHud(deltaMs > 0 ? `前进 ${Math.round(deltaMs / 1000)} 秒` : `后退 ${Math.round(-deltaMs / 1000)} 秒`);
        this.syncPlaybackSession(true);
    }
    /**
     * 把当前播放状态推给播控中心 / 通知栏（V2.1.3）。
     *
     * 进度回调每秒一次，所以 force=false 时按 1 秒节流；播放 / 暂停 / 切集这类「一次性事件」
     * 必须 force=true —— 否则刚拖完进度又立刻暂停，被节流吞掉的那次推送会让播控卡片一直显示「播放中」。
     * 会话建不起来（机型不支持 AVSession）时静默跳过，播放本身不受影响。
     */
    private async syncPlaybackSession(force: boolean): Promise<void> {
        if (this.videoParam.bvid.length === 0) {
            return;
        }
        if (!force && Date.now() - this.sessionSyncedAt < 900) {
            return;
        }
        this.sessionSyncedAt = Date.now();
        const ctx: common.UIAbilityContext = this.context();
        const attached: boolean = await this.playbackSession.attach(ctx);
        if (!attached) {
            return;
        }
        const snapshot: PlaybackSnapshot = new PlaybackSnapshot();
        snapshot.assetId = this.videoParam.bvid;
        snapshot.title = this.detail.title;
        snapshot.artist = this.detail.authorName;
        snapshot.cover = this.detail.cover;
        snapshot.playing = this.player.isPlaying;
        snapshot.positionMs = this.positionRawMs > 0 ? this.positionRawMs : this.player.positionMs;
        snapshot.durationMs = this.durationMs > 0 ? this.durationMs : this.player.durationMs;
        snapshot.width = this.videoPixelWidth;
        snapshot.height = this.videoPixelHeight;
        await this.playbackSession.sync(snapshot);
    }
    /** 播控中心的播放 / 暂停 / 停止 / 跳转 / 切集指令接线 */
    private bindPlaybackSession(): void {
        this.playbackSession.onPlay = () => {
            // V2.1.9：播控中心的播放是用户显式续播，清掉暂停意图，别再挡住自动续播
            this.setUserPaused(false);
            this.player.play();
            this.syncPlaybackSession(true);
        };
        this.playbackSession.onPause = () => {
            // V2.1.9：播控中心暂停也是用户主动暂停，置位防止后台自动起播
            this.setUserPaused(true);
            this.player.pause();
            this.syncPlaybackSession(true);
        };
        this.playbackSession.onStop = () => {
            this.player.pause();
            this.syncPlaybackSession(true);
        };
        this.playbackSession.onSeek = (ms: number) => {
            this.player.seek(Math.max(0, ms));
            this.positionMs = Math.max(0, ms);
            this.positionRawMs = Math.max(0, ms);
            this.lastShownSec = Math.floor(Math.max(0, ms) / 1000);
            this.syncPlaybackSession(true);
        };
        this.playbackSession.onFastForward = (deltaMs: number) => {
            this.seekBy(deltaMs);
        };
        this.playbackSession.onRewind = (deltaMs: number) => {
            this.seekBy(-deltaMs);
        };
        this.playbackSession.onNext = () => {
            this.playRandomNext();
            this.syncPlaybackSession(true);
        };
        this.playbackSession.onPrevious = () => {
            this.playRandomNext();
            this.syncPlaybackSession(true);
        };
    }
    /**
     * 监听键盘高度：输入卡要在键盘正上方。
     *
     * 这里不再「无条件上移键盘高度」——系统默认的 OFFSET 避让已经把整页顶上去一次，
     * 再叠一层 margin 就会把卡片顶到屏幕中间（中间空出一大块）。
     * 做法：先把本页切成 RESIZE 避让（页面被压矮，卡片自然贴住键盘），
     * 同时用「键盘高度 − 页面实际被压矮的高度」兜底——万一页面没被压矮，也能自己补足差额。
     */
    private bindKeyboard(): void {
        try {
            window.getLastWindow(this.context()).then((win: window.Window) => {
                this.mainWin = win;
                this.applyAvoidMode(1);
                this.readBottomInset(win);
                // 画布压到状态栏下面了，状态栏文字得用浅色（关闭沉浸 / 白色增量条时反过来）
                this.applyStatusBarContent(win, this.lightStatusBar());
                this.keyboardWatcher = (height: number) => {
                    this.keyboardH = height > 0 ? this.getUIContext().px2vp(height) : 0;
                    this.syncKbOffset();
                };
                win.on('keyboardHeightChange', this.keyboardWatcher);
            }).catch(() => {
                // 拿不到窗口就保持原位，浮层仍在页面内
            });
        }
        catch (err) {
            console.warn(`MuLiVideo keyboard watch failed: ${String(err)}`);
        }
    }
    private applyAvoidMode(mode: KeyboardAvoidMode): void {
        try {
            this.getUIContext().setKeyboardAvoidMode(mode);
        }
        catch (err) {
            console.warn(`MuLiVideo setKeyboardAvoidMode failed: ${String(err)}`);
        }
    }
    /**
     * 状态栏文字 / 图标的明暗：本页画布压在状态栏下面，只有浅色图标看得清；
     * 退出页面还原成深色，别把其它浅色页面的状态栏弄成白字。
     */
    private applyStatusBarContent(win: window.Window, light: boolean): void {
        win.setWindowSystemBarProperties({ statusBarContentColor: light ? '#FFFFFF' : '#000000' })
            .catch((err: Error) => {
            console.warn(`MuLiVideo statusBarContent failed: ${err.message}`);
        });
    }
    /**
     * 播放期间保持屏幕常亮。
     * 之前只看视频不点屏幕，系统的休眠计时照样走，看到一半就黑屏；
     * 这里跟随播放状态开关，暂停与退出页面都会立即关闭，不会白耗电。
     */
    private setKeepScreenOn(on: boolean): void {
        if (this.keepOn === on) {
            return;
        }
        this.keepOn = on;
        const apply = (win: window.Window): void => {
            win.setWindowKeepScreenOn(on).catch((err: Error) => {
                console.warn(`MuLiVideo keepScreenOn=${on} failed: ${err.message}`);
            });
        };
        if (this.mainWin !== undefined) {
            apply(this.mainWin);
            return;
        }
        window.getLastWindow(this.context()).then(apply).catch(() => {
            // 拿不到窗口时忽略
        });
    }
    /**
     * 读底部手势条高度，键盘收起时输入卡内容要让开这一条；
     * 顺带读状态栏高度——本页已经铺到屏幕最上沿（画布压在状态栏下面），顶部控件得自己让开。
     */
    private readBottomInset(win: window.Window): void {
        try {
            const area: window.AvoidArea = win.getWindowAvoidArea(window.AvoidAreaType.TYPE_NAVIGATION_INDICATOR);
            this.bottomInset = this.getUIContext().px2vp(area.bottomRect.height);
        }
        catch (err) {
            this.bottomInset = 0;
        }
        try {
            const sys: window.AvoidArea = win.getWindowAvoidArea(window.AvoidAreaType.TYPE_SYSTEM);
            this.topInset = this.getUIContext().px2vp(sys.topRect.height);
        }
        catch (err) {
            this.topInset = 0;
        }
    }
    /** 页面根容器尺寸变化：键盘弹出（RESIZE）时会变小，用它算系统已经让出了多少 */
    private onPageResize(height: number): void {
        if (height > 0) {
            this.pageH = height;
            // 竖屏连播的滑出/滑入位移与画面高度都按整屏算
            if (this.stageH !== height) {
                this.stageH = height;
            }
        }
        this.syncKbOffset();
    }
    private syncKbOffset(): void {
        if (this.keyboardH <= 0) {
            // 键盘收起时的高度就是基准高度
            if (this.pageH > 0) {
                this.basePageH = this.pageH;
            }
            this.kbOffset = 0;
            return;
        }
        const shrunk: number = this.basePageH > 0 ? Math.max(0, this.basePageH - this.pageH) : 0;
        this.kbOffset = Math.max(0, this.keyboardH - shrunk);
    }
    private async bootstrap(): Promise<void> {
        this.syncCanvasSize();
        try {
            const ctx = this.context();
            this.prefs = await PlayerPrefs.load(ctx);
            // 删隐名单先读出来：首屏评论落地时才能直接把隐掉的过滤掉
            await HiddenCommentStore.load(ctx);
        }
        catch (err) {
            console.warn(`MuLiVideo prefs load ignored: ${String(err)}`);
        }
        await this.loadDetail();
        this.showControls();
        this.applyFocusComment();
        this.applyFocusReply();
    }
    /**
     * 消息中心点「回复我的 / 收到的赞」进来：落到评论区并定位到那条评论（V2.1.4）。
     *
     * 消息页已经把顶层评论 rpid 放进 focusRpid（root_id 优先，其次 source_id / native_uri），
     * 这里等播放页与评论都就绪后消费一次，之后清空参数，避免返回再进来又跳一次。
     */
    private applyFocusReply(): void {
        const rpid: string = this.videoParam.focusRpid;
        if (rpid.length === 0) {
            return;
        }
        const sub: string = this.videoParam.focusSubRpid;
        const alt: string = this.videoParam.focusAltRpid;
        this.videoParam.focusRpid = '';
        this.videoParam.focusSubRpid = '';
        this.videoParam.focusAltRpid = '';
        console.info(`MuLiVideo locate from message: rpid=${rpid} alt=${alt} sub=${sub}`);
        setTimeout(() => {
            if (this.infoTabIndex !== 1) {
                this.switchTab(1);
            }
            this.locateComment(rpid, sub, alt);
        }, 320);
    }
    /**
     * 在评论区定位一条评论。
     *
     * 评论区是「顶层评论」的列表，所以先把 rpid 归到它所属的那一层（CommentService.focus），
     * 再看这一层在不在已加载的列表里：
     * - 在 → 直接滚到它并高亮；
     * - 不在（可能在后面的页 / 已被压到列表深处）→ 把这条插到列表最前面，保证一定能看到；
     * - 接口拿不到（已删除 / 风控）→ 换备选 id 再试一次，都失败才提示，不硬造一条假评论。
     *
     * V2.1.5：消息里的 id 有三个（root / source / target），语义不完全一样，
     * 单个 id 查不到是常态；这里按「主候选 → 备选候选」依次 resolve，
     * 并且滚动改成带重试（列表重建的第一帧 scrollToIndex 会被丢掉，之前只试一次就放弃）。
     */
    private async locateComment(rootRpid: string, subRpid: string, altRpid: string = ''): Promise<void> {
        if (!this.commentLoaded) {
            await this.loadComments(true);
        }
        let resolved: string = '';
        let target: VideoComment | undefined = this.comments.find((c: VideoComment) => c.rpid === rootRpid);
        if (target !== undefined) {
            resolved = rootRpid;
        }
        else {
            const candidates: Array<string> = altRpid.length > 0 ? [rootRpid, altRpid] : [rootRpid];
            for (let i = 0; i < candidates.length; i++) {
                const candidate: string = candidates[i];
                if (candidate.length === 0) {
                    continue;
                }
                const inList: VideoComment | undefined = this.comments.find((c: VideoComment) => c.rpid === candidate);
                if (inList !== undefined) {
                    target = inList;
                    resolved = candidate;
                    break;
                }
                let fetched: VideoComment | null = null;
                try {
                    fetched = await CommentService.focus(this.detail.aid, candidate);
                }
                catch (err) {
                    fetched = null;
                }
                console.info(`MuLiVideo locate try rpid=${candidate} hit=${fetched !== null}`);
                if (fetched === null) {
                    continue;
                }
                CommentService.resolveReplyTargets(fetched.preview, fetched);
                this.pinnedComment = fetched;
                this.comments = this.withPinned(this.comments);
                target = fetched;
                resolved = candidate;
                break;
            }
        }
        if (target === undefined || resolved.length === 0) {
            this.toast('这条评论可能已被删除');
            return;
        }
        console.info(`MuLiVideo locate done rpid=${resolved} user=${target.name} text=${target.message.slice(0, 24)}`);
        this.scrollToComment(resolved);
        this.focusedRpid = resolved;
        // 提示条：只高亮不解释的话，用户滚了一下就不知道自己在看哪条（高亮 8 秒，够读完一条）
        this.toast(`已定位到 ${target.name} 的评论`);
        setTimeout(() => {
            if (this.focusedRpid === resolved) {
                this.focusedRpid = '';
            }
        }, 8000);
        // 消息指向的是楼中楼里的某条回复：顺带把这层展开，用户能一眼看到是谁回的
        if (subRpid.length > 0) {
            await this.expandToSub(target, subRpid);
            // 楼中楼展开以后楼层变高，原来那次 scrollToIndex 的落点已经不准了，再滚一次
            this.scrollToComment(resolved);
        }
    }
    /**
     * 展开某一楼并确保 subRpid 这条子回复真的在列表里（V2.1.8）。
     *
     * 之前只调 toggleSub：它只拉楼中楼第 1 页（10 条），
     * 回复层级一深消息就定位不到——用户看到的是「楼层展开了，但没有我说的那条」。
     * 这里改成一直往后翻页直到翻到，翻不到就在末尾停下；页数封顶避免爆请求。
     */
    private async expandToSub(root: VideoComment, subRpid: string): Promise<void> {
        if (this.expandedRpid !== root.rpid) {
            this.toggleSub(root);
        }
        if (subRpid.length === 0) {
            return;
        }
        const MAX_PAGES: number = 10;
        for (let round = 0; round < MAX_PAGES; round++) {
            // 等这一页回来：loadSub 是异步的，靠 subLoading 轮询等它落下
            for (let waited = 0; waited < 40 && this.subLoading; waited++) {
                await new Promise<void>((resolve: () => void) => {
                    setTimeout(() => {
                        resolve();
                    }, 80);
                });
            }
            const hit: number = this.subComments.findIndex((c: VideoComment) => c.rpid === subRpid);
            if (hit >= 0) {
                console.info(`MuLiVideo locate sub hit rpid=${subRpid} round=${round} total=${this.subComments.length}`);
                break;
            }
            if (this.subEnd) {
                // 翻到底也没有：可能被删了，或接口没返回，提示但不再硬翻
                console.info(`MuLiVideo locate sub miss rpid=${subRpid} pages=${round + 1}`);
                this.toast('这条回复可能已被删除');
                return;
            }
            const nextPage: number = this.subPage + 1;
            await this.loadSub(false);
            if (this.subPage === nextPage && this.expandedRpid !== root.rpid) {
                break;
            }
        }
        this.focusedSubRpid = subRpid;
        setTimeout(() => {
            if (this.focusedSubRpid === subRpid) {
                this.focusedSubRpid = '';
            }
        }, 8000);
    }
    /**
     * 把某条评论滚到顶部并重试。
     *
     * 评论区在切 tab 之后会重建，第一帧调用 scrollToIndex 常常「调用成功但没动」；
     * 之前只延时 120ms 调一次，失败就只剩高亮，看起来就是「没定位到」。
     */
    private scrollToComment(rpid: string): void {
        let attempt: number = 0;
        const tick = (): void => {
            attempt++;
            const index: number = this.comments.findIndex((c: VideoComment) => c.rpid === rpid);
            if (index < 0) {
                return;
            }
            try {
                // 列表第 0 项是评论头（排序 / 条数），所以 +1；对齐到顶部，别只保证「露出来」
                this.commentScroller.scrollToIndex(index + 1, true, ScrollAlign.START);
                console.info(`MuLiVideo locate scroll rpid=${rpid} index=${index} attempt=${attempt}`);
            }
            catch (err) {
                console.warn(`MuLiVideo locate scroll failed: ${String(err)}`);
            }
            if (attempt < 3) {
                setTimeout(tick, 320);
            }
        };
        setTimeout(tick, 140);
        // 评论列表通常 0.5~1s 才回来，回来后会整体刷新一次位置：再补两枪，别只在首帧滚
        setTimeout(() => {
            const index: number = this.comments.findIndex((c: VideoComment) => c.rpid === rpid);
            if (index < 0) {
                return;
            }
            try {
                this.commentScroller.scrollToIndex(index + 1, true, ScrollAlign.START);
            }
            catch (err) {
                // 列表还在重建时忽略
            }
        }, 1200);
    }
    /**
     * 动态页（V2.1.2）点「评论」进来：直接落到评论区并展开输入框。
     *
     * 这个标记只在本次进入时消费一次，避免离开再回来又把评论区顶上来；
     * 延迟一点等布局落定，否则 requestFocus 会被随后的一次重建冲掉。
     */
    private applyFocusComment(): void {
        if (!this.videoParam.focusComment) {
            return;
        }
        this.videoParam.focusComment = false;
        setTimeout(() => {
            if (this.infoTabIndex !== 1) {
                this.switchTab(1);
            }
            this.openComposer('', '', '');
        }, 260);
    }
    private context(): common.UIAbilityContext {
        return this.getUIContext().getHostContext() as common.UIAbilityContext;
    }
    /** 按屏幕宽度算出 16:9 的内嵌画布高度 */
    private syncCanvasSize(): void {
        try {
            const widthPx: number = display.getDefaultDisplaySync().width;
            const widthVp: number = this.getUIContext().px2vp(widthPx);
            this.canvasHeight = Math.round(widthVp * 9 / 16);
        }
        catch (err) {
            console.warn(`MuLiVideo sync canvas size failed: ${String(err)}`);
        }
    }
    /**
     * 竖屏连播入口（工具行正中那颗向下箭头）。
     * 进入后画面向下铺满整屏、信息区变成贴底的浮层，退出即回到 16:9 常规排版。
     */
    private togglePortraitMode(): void {
        this.portraitMode = !this.portraitMode;
        // 进出连播都要把切换临时态（位移 / 预热 / 历史）清干净，避免上一条的封面串进来
        this.resetPortraitSwitchState();
        // 画布高度依赖模式，等布局落定再算一次，避免 16:9 的旧高度残留
        setTimeout(() => {
            this.syncCanvasSize();
        }, 60);
        if (this.portraitMode) {
            this.portraitInfoVisible = true;
            this.showControls();
            // 一进来就把下一条备好
            this.prefetchNextPortrait();
        }
    }
    /** 竖屏连播点「评论」：退出连播回到普通播放页，并直接把信息区切到评论区 */
    private exitPortraitToComments(): void {
        this.portraitMode = false;
        this.resetPortraitSwitchState();
        // 退出连播后画布回到 16:9，布局落定再校一次高度
        setTimeout(() => {
            this.syncCanvasSize();
        }, 60);
        // 强制切到评论 tab（即使当前下标已是 1，也要保证 Tabs controller 与高亮同步）
        this.infoTabIndex = 1;
        this.infoTab = TAB_KEYS[1];
        try {
            this.tabsController.changeIndex(1);
        }
        catch (err) {
            // Tabs 尚未挂载时忽略
        }
        if (!this.commentLoaded) {
            this.loadComments(true);
        }
        this.showControls();
    }
    aboutToDisappear(): void {
        this.stopDanmakuLoop();
        this.clearHiddenWatchdog();
        this.stopZombieWatch();
        // 长按三连绕圈定时器随页面销毁一起清掉
        this.cancelTripleHold();
        // 撤销播放守卫的登记：本页的播放器马上要释放，回调里引用的对象也会失效
        PlaybackGuard.release(this.playbackOwner);
        this.playbackOwner = '';
        if (this.controlTimer !== -1) {
            clearTimeout(this.controlTimer);
            this.controlTimer = -1;
        }
        if (this.hudTimer !== -1) {
            clearTimeout(this.hudTimer);
            this.hudTimer = -1;
        }
        // 页面都没了，小窗必须一起收掉，否则会留一个小窗对着已释放的 surface。
        // 例外：返回是「起小窗 + 退页」一步走的时候，窗口和播放器要交给 PiPHost 继续放，
        // 否则小窗会立刻冻在最后一帧、声音也断掉——那就等于没进小窗。
        const handoff: boolean = this.pipActive && this.pipController !== undefined;
        const ctrl: PiPWindow.PiPController | undefined = this.pipController;
        this.pipActive = false;
        this.pipController = undefined;
        if (handoff && ctrl !== undefined) {
            /**
             * 窗口与播放器交给 PiPHost：小窗归属也一起转过去（V2.1.7）。
             * 之前这里先 release 了归属，旧页面再接管时没有任何东西拦得住它，
             * 新小窗刚出来就被旧页面停掉 / 被旧视频顶掉。
             */
            PiPHost.adopt(this.pipPageId, ctrl, this.player, () => {
                this.stopBackgroundTask();
            });
        }
        else if (ctrl !== undefined) {
            try {
                ctrl.off('stateChange');
                ctrl.off('controlEvent');
                ctrl.off('controlPanelActionEvent');
            }
            catch (err) {
                // 监听已被系统回收时忽略
            }
            // 撤掉系统侧的自动进小窗：否则页面走了，退桌面仍会弹一个没有主的空小窗
            try {
                ctrl.setAutoStartEnabled(false);
            }
            catch (err) {
                // 控制器已失效时忽略
            }
            // 只关自己名下的窗口，别把新页面正在用的小窗一起关掉（V2.1.7）
            if (PiPRegistry.isOwner(this.pipPageId) || PiPRegistry.ownerPage().length === 0) {
                ctrl.stopPiP().catch((err: Error) => {
                    console.warn(`MuLi PiP release failed: ${err.message}`);
                });
            }
            PiPRegistry.release(this.pipPageId);
        }
        // 页面都没了，先把系统侧的「自动进小窗」撤掉，再收长时任务；
        // 交给 PiPHost 继续放的时候这两件事都不能做（撤了自动拉起没事，但长时任务一停，
        // 后台的音频立刻被系统掐掉，小窗就只剩一帧画面）。
        if (!handoff) {
            this.disarmPiPAutoStart();
            this.stopBackgroundTask();
            PiPRegistry.release(this.pipPageId);
        }
        // 播控中心 / 通知栏的卡片跟着页面一起收掉
        this.playbackSession.release();
        if (this.prefs.continuePlay && this.videoParam.bvid.length > 0 && this.positionRawMs > 0) {
            PlayerPrefs.saveProgress(this.context(), this.videoParam.bvid, this.positionRawMs);
        }
        // 关页前补一条本机观看记录（5 秒节流的那次可能刚过没多久）
        this.recordHistory(Math.floor(this.positionRawMs / 1000));
        this.restoreBrightness();
        this.setKeepScreenOn(false);
        this.unbindAppLifecycle();
        // 播放器在 handoff 时归 PiPHost 所有，页面这边不能释放它
        if (!handoff) {
            this.player.release();
        }
        this.restorePortrait();
        // 退出本页把避让模式还原，避免影响其它页面（搜索页等）的默认弹起行为
        this.applyAvoidMode(0);
        if (this.mainWin !== undefined) {
            this.applyStatusBarContent(this.mainWin, false);
        }
        if (this.mainWin !== undefined && this.keyboardWatcher !== undefined) {
            try {
                this.mainWin.off('keyboardHeightChange', this.keyboardWatcher);
            }
            catch (err) {
                // 窗口已销毁时忽略
            }
        }
    }
    /**
     * 载入视频详情 + 播放地址。
     *
     * prefetched 非空且 bvid 对得上时走「预热命中」分支：详情与播放地址都已经在手里，
     * 只做一次 setSource —— 竖屏连播上滑能立刻出画，靠的就是这条路径。
     */
    private async loadDetail(prefetched?: PortraitPrefetch | null, keepForward: boolean = false): Promise<void> {
        // 换视频（竖屏连播上滑 / 点推荐）：先把上一条的最终进度写进本机历史再重置
        this.recordHistory(Math.floor(this.positionRawMs / 1000));
        // V2.2.2 补充：除了「回退 / 前进」这两种连播导航，任何换片都让前进历史作废
        if (!keepForward) {
            this.portraitForward = [];
        }
        this.portraitEnterAt = Date.now();
        this.loading = true;
        this.errorText = '';
        this.showRecommendCard = false;
        this.playEnded = false;
        this.displayExtra = 0;
        this.started = false;
        this.videoBuffering = false;
        this.positionMs = 0;
        this.positionRawMs = 0;
        this.lastShownSec = -1;
        this.playError = '';
        this.playRetried = false;
        // V2.1.9：换视频是全新的播放，用户暂停意图随之清掉（否则新视频的 prepared 自动播会被挡住）
        // V2.2.3：关闭「视频自动播放」时反过来 —— 新视频 prepared 后只加载不自动起播，等用户手动点播放
        // V2.2.3 二次补充：移动网络下还需「移动网络下允许播放」开关，未开启时提示并停手动起播
        const mobile: boolean = this.isMobileNetwork();
        const allowed: boolean = this.autoPlay && (!mobile || this.mobileAutoPlay);
        this.autoAllowed = allowed;
        if (mobile && this.autoPlay && !this.mobileAutoPlay) {
            this.toast('请在我的-设置-播放设置-播放器开启移动网络允许播放');
        }
        else if (mobile && allowed && !mobileFirstTipShown) {
            mobileFirstTipShown = true;
            this.toast('移动网络播放中，请注意流量消耗！');
        }
        this.setUserPaused(!allowed);
        this.manualPending = !allowed;
        // 换视频后两类回落都重新计一次（音轨失败 / 有进度没画面）
        this.audioFallbackTried = false;
        this.videoFallbackTried = false;
        this.stallRecoveries = 0;
        this.resetComments();
        // 换视频：弹幕列表 / 时钟 / 点赞态都属于上一条，先全部清掉再按新视频拉
        this.resetDanmaku();
        this.audioFallbackTried = false;
        // 换视频了：上一条被定位的评论不该再贴在新视频的评论列表里
        this.pinnedComment = null;
        this.liked = false;
        this.likeCount = 0;
        this.likeTextUi = '';
        this.favored = false;
        try {
            const warm: PortraitPrefetch | null = prefetched !== undefined ? prefetched : null;
            if (warm !== null && warm.param.bvid === this.videoParam.bvid && warm.source.url.length > 0) {
                const ready: VideoDetail = warm.detail;
                this.detail = ready;
                RecommendProfile.recordView(ready.tname);
                this.applyBriefPrefs();
                this.loadTags(ready.bvid);
                this.videoParam.bvid = ready.bvid;
                this.videoParam.aid = ready.aid;
                if (ready.cid > 0) {
                    this.videoParam.cid = ready.cid;
                }
                this.likeCount = ready.likeCount;
                this.syncLikeText();
                this.loading = false;
                await this.player.setSource(warm.source.url, warm.source.audioUrl);
                this.waitForSurface();
                this.loadAuthorStat(ready.authorMid);
                this.loadRecommendList(ready.bvid);
                this.loadLikeState();
                this.loadDanmaku();
                this.loadSponsorSegments();
                if (this.infoTabIndex === 1 && !this.commentLoaded) {
                    this.loadComments(true);
                }
                this.prefetchNextPortrait();
                return;
            }
            const info: VideoDetail = await VideoService.detail(this.videoParam.bvid, this.videoParam.aid);
            this.detail = info;
            RecommendProfile.recordView(info.tname);
            this.applyBriefPrefs();
            this.loadTags(info.bvid);
            this.videoParam.bvid = info.bvid;
            this.videoParam.aid = info.aid;
            if (info.cid > 0) {
                this.videoParam.cid = info.cid;
            }
            this.likeCount = info.likeCount;
            this.syncLikeText();
            if (this.prefs.continuePlay) {
                this.resumeMs = await PlayerPrefs.loadProgress(this.context(), this.videoParam.bvid);
            }
            this.loading = false;
            this.loadSponsorSegments();
            await this.loadPlayUrl();
            // 作者粉丝/投稿与推荐列表都是「补充信息」，异步加载、失败静默，不能拖慢起播
            this.loadAuthorStat(info.authorMid);
            this.loadRecommendList(info.bvid);
            this.loadLikeState();
            this.loadDanmaku();
            // 连播 / 换集时若正停在评论版块，评论已随 resetComments 清空，这里补一次首屏
            if (this.infoTabIndex === 1 && !this.commentLoaded) {
                this.loadComments(true);
            }
            // 竖屏连播：这条刚开始播就把下一条备好
            this.prefetchNextPortrait();
        }
        catch (err) {
            this.loading = false;
            this.errorText = err instanceof Error ? err.message : '视频信息加载失败';
        }
    }
    /** DASH 音轨不可用时的回落：重新取单文件 mp4，尽量保持在原进度 */
    private async fallbackToSingleFile(): Promise<void> {
        const position: number = this.positionRawMs;
        try {
            const url: string = await VideoService.playUrl(this.videoParam.bvid, this.videoParam.cid, this.videoParam.aid, this.prefs.quality);
            // V2.2.2 补充：setSource 后 prepared 尚未到达，直接 seek() 会被丢弃 → 先预设恢复位置
            if (position > 1000) {
                this.player.setRestorePosition(position);
            }
            await this.player.setSource(url);
        }
        catch (err) {
            console.warn(`MuLiVideo single-file fallback failed: ${String(err)}`);
        }
    }
    private async loadPlayUrl(): Promise<void> {
        try {
            // V2.1.5：走 playSource —— 优先 DASH（视频轨 + 音轨），拿不到再回落单文件 mp4。
            // 之前一律单文件，服务端对未开大会员的账号基本只回 360P / 480P，设置里选 1080P 也没用。
            const source: PlaySource = await VideoService.playSource(this.videoParam.bvid, this.videoParam.cid, this.videoParam.aid, this.prefs.quality);
            console.info(`MuLiVideo playing source q=${source.quality}(${source.qualityText()}) audio=${source.audioUrl.length > 0}`);
            await this.player.setSource(source.url, source.audioUrl);
            // XComponent 的 onLoad 在部分机型/时序下不触发，这里补一个兜底轮询
            this.waitForSurface();
        }
        catch (err) {
            this.playError = err instanceof Error ? err.message : '播放地址获取失败';
        }
    }
    /** 作者粉丝 / 投稿：拉取失败只留空，不影响页面其它内容 */
    private async loadAuthorStat(mid: number): Promise<void> {
        try {
            const stat: AuthorStat = await VideoService.authorStat(mid);
            if (stat.followerText.length === 0 && stat.archiveText.length === 0) {
                return;
            }
            const next: VideoDetail = this.detail.clone();
            next.followerText = stat.followerText;
            next.archiveText = stat.archiveText;
            this.detail = next;
        }
        catch (err) {
            console.warn(`MuLiVideo author stat ignored: ${String(err)}`);
        }
    }
    /**
     * 换视频后按「快捷操作」设置复位简介区（V2.1.6）。
     *
     * 只在这里执行一次：之后用户手动折叠 / 展开就听用户的，不能在设置变化或
     * 每次重绘时又把它掰回去，否则用户收起简介、只要界面刷新一下又自己弹开。
     */
    private applyBriefPrefs(): void {
        this.briefExpanded = this.briefAutoExpand;
        this.tagList = [];
    }
    /**
     * 稿件标签（V2.1.6）：异步补一条请求，失败静默。
     *
     * 返回时如果已经换过视频，就把结果丢掉 —— 否则 A 的标签会贴到 B 的简介上。
     */
    private async loadTags(bvid: string): Promise<void> {
        try {
            const list: Array<string> = await VideoService.tags(bvid);
            if (this.videoParam.bvid !== bvid) {
                return;
            }
            this.tagList = list;
            RecommendProfile.recordTags(list);
        }
        catch (err) {
            console.warn(`MuLiVideo tags ignored: ${String(err)}`);
        }
    }
    /**
     * 播放页下方推荐列表。
     *
     * 走「相关推荐」而不是首页信息流：feed 是按账号口味随机出的，跟当前这条视频没关系，
     * 看完一个装机视频下面推美妆，观感就是「跳脱」。related 由服务端按分区 / 标签 / 共同观众算，
     * 顺序即相关度，这里只做去重、过滤当前视频与命中过滤词的条目，最多 12 条（V2.2.1）。
     */
    private async loadRecommendList(bvid: string): Promise<void> {
        this.recommendLoading = true;
        try {
            const cards: Array<VideoCard> = await RecommendService.relatedOrFeed(bvid, 20);
            const blocked: Array<string> = PlayerPrefs.keywords(this.prefs.filterRecommend);
            const list: Array<VideoCard> = [];
            for (let i = 0; i < cards.length; i++) {
                if (cards[i].bvid.length > 0 && cards[i].bvid !== bvid &&
                    !PlayerPrefs.hitKeyword(cards[i].title, blocked)) {
                    list.push(cards[i]);
                }
                // V2.2.1：相关推荐上限放宽到 12 条（原来 8 条），横竖屏同一份列表
                if (list.length >= 12) {
                    break;
                }
            }
            // 换视频后旧请求才回来：bvid 已经变了就别覆盖新的列表
            if (this.videoParam.bvid === bvid) {
                this.recommendList = list;
            }
        }
        catch (err) {
            this.recommendList = [];
            console.warn(`MuLiVideo recommend list failed: ${String(err)}`);
        }
        this.recommendLoading = false;
    }
    // ---------------- 空降助手（V2.2.1） ----------------
    /** 空降开关 / 分类变化：重置跳过记录并按新配置重拉片段 */
    private onSbPrefChanged(): void {
        this.sbSkipped = new Set<string>();
        this.loadSponsorSegments();
    }
    /** 拉当前视频的空降片段：总开关关、无 cid 或接口失败都清空，不影响播放 */
    private loadSponsorSegments(): void {
        const bvid: string = this.videoParam.bvid;
        const cid: number = this.videoParam.cid;
        if (!this.sbEnabled || bvid.length === 0 || cid <= 0) {
            this.sponsorSegments = [];
            return;
        }
        const enabled: Array<string> = PlayerPrefs.sbCategoryList(this.prefs.sbCategories);
        if (enabled.length === 0) {
            this.sponsorSegments = [];
            return;
        }
        SponsorBlockService.segments(bvid, cid).then((all: Array<SponsorSegment>) => {
            // 旧视频的响应晚到：丢弃，防止把上个视频的片段套到当前进度上
            if (this.videoParam.bvid !== bvid) {
                return;
            }
            // 只保留可自动执行的动作：skip（跳过片段）与 poi（跳到精彩点）
            this.sponsorSegments = all.filter((seg: SponsorSegment) => enabled.indexOf(seg.category) >= 0 &&
                (seg.actionType === 'skip' || seg.actionType === 'poi' || seg.actionType.length === 0));
        }).catch(() => {
            // 失败静默：空降助手是补充信息
        });
    }
    /**
     * 进度 tick 里的自动跳段：当前位置落在某片段内就 seek 到片段尾部。
     * 每个片段一次会话只跳一次（用户手动拖回去不强行拽走）；跳过记一次社区上报。
     */
    private sbAutoSkip(positionMs: number): void {
        if (!this.sbEnabled || this.dragging || this.sponsorSegments.length === 0) {
            return;
        }
        for (let i = 0; i < this.sponsorSegments.length; i++) {
            const seg: SponsorSegment = this.sponsorSegments[i];
            if (positionMs >= seg.startMs && positionMs < seg.endMs && !this.sbSkipped.has(seg.uuid)) {
                this.sbSkipped.add(seg.uuid);
                // poi（精彩看点）是「跳到该点看」，其余分类跳到片段尾部
                const target: number = seg.actionType === 'poi' ? seg.startMs : seg.endMs;
                this.player.seek(target);
                this.danmakuClockPos = target;
                this.danmakuClockAt = Date.now();
                SponsorBlockService.reportViewed(seg.uuid);
                this.toast(`空降助手：已跳过${SponsorCategory.shortTitle(seg.category)}片段`);
                break;
            }
        }
    }
    // ---------------- 点赞 ----------------
    /**
     * 读取当前账号对这条视频的点赞态。
     * 未登录 / 接口风控都按「未点赞」渲染，不弹错，也不影响播放。
     */
    private async loadLikeState(): Promise<void> {
        const aid: number = this.detail.aid;
        if (aid <= 0 || !BiliCookie.isLogin()) {
            this.liked = false;
            return;
        }
        try {
            const relation: VideoRelation = await InteractiveService.relation(aid);
            if (this.detail.aid === aid) {
                this.liked = relation.liked;
                this.favored = relation.favored;
                // V2.2.1 投币：接口只有「投没投过」，枚数拿不到——已投时按 2 枚占位（1 币按钮置灰）
                this.coined = relation.coined;
                this.coinGiven = relation.coined ? 2 : 0;
            }
        }
        catch (err) {
            console.warn(`MuLiVideo like state failed: ${String(err)}`);
        }
    }
    /**
     * 点赞 / 取消点赞。
     * 先乐观更新（点赞数字立刻 +1 或 -1、图标当场变色），失败再整体回滚并提示服务端原因。
     */
    private async toggleLike(): Promise<void> {
        if (this.likeBusy) {
            return;
        }
        if (!BiliCookie.isLogin()) {
            this.toast('请先登录后再点赞');
            return;
        }
        const aid: number = this.detail.aid;
        if (aid <= 0) {
            this.toast('视频信息还没就绪');
            return;
        }
        const target: boolean = !this.liked;
        const beforeLiked: boolean = this.liked;
        const beforeCount: number = this.likeCount;
        this.likeBusy = true;
        this.liked = target;
        this.likeCount = Math.max(0, beforeCount + (target ? 1 : -1));
        this.syncLikeText();
        try {
            await InteractiveService.setLike(aid, target);
            if (target) {
                RecommendProfile.boostTags(this.tagList);
            }
            this.toast(target ? '已点赞' : '已取消点赞');
        }
        catch (err) {
            if (this.detail.aid === aid) {
                this.liked = beforeLiked;
                this.likeCount = beforeCount;
                this.syncLikeText();
            }
            this.toast(err instanceof Error ? err.message : '点赞失败');
        }
        finally {
            this.likeBusy = false;
        }
    }
    /** 把点赞数同步成展示文案；@State 直接参与 UI，改动必定触发刷新 */
    private syncLikeText(): void {
        if (this.likeCount > 0) {
            this.likeTextUi = shortCount(this.likeCount);
            return;
        }
        this.likeTextUi = this.detail.likeText.length > 0 ? this.detail.likeText : '';
    }
    // ---------------- 投币（V2.2.1） ----------------
    /** 投币数展示文案：本地 ±n 后重新格式化，避免从「1.2万」反算 */
    private syncCoinText(delta: number): void {
        const parsed: number = parseInt(this.detail.coinText, 10);
        if (Number.isFinite(parsed) && parsed > 0) {
            this.detail.coinText = shortCount(Math.max(0, parsed + delta));
            return;
        }
        // 原文案是「1.2万」这类缩写，反算不出原值：投币成功后直接翻倍口径不合适，保持原文案即可
        // （接口统计稍有延迟，下次进页面会拿到新值）
    }
    /** 打开投币面板（系统半模态，横竖屏共用同一面板） */
    private openCoinSheet(): void {
        if (!BiliCookie.isLogin()) {
            this.toast('请先登录后再投币');
            return;
        }
        if (this.detail.aid <= 0) {
            this.toast('视频信息还没就绪');
            return;
        }
        // 只投过 1 币时面板里 1 币置灰；relation 拿不到枚数时按已投 2 枚占位
        this.coinWithLike = false;
        this.openSheet(SHEET_COIN);
    }
    /**
     * 提交投币：multiply 1 或 2。
     * 成功后更新本面板状态 + 顺带点赞时同步点赞态，失败 toast 服务端原因。
     */
    private async submitCoin(multiply: number): Promise<void> {
        if (this.coinBusy) {
            return;
        }
        const aid: number = this.detail.aid;
        const upMid: number = this.detail.authorMid;
        this.coinBusy = true;
        try {
            await InteractiveService.addCoin(aid, multiply, this.coinWithLike, upMid);
            RecommendProfile.boostTags(this.tagList);
            this.coined = true;
            this.coinGiven = Math.min(2, this.coinGiven + multiply);
            this.syncCoinText(multiply);
            if (this.coinWithLike && !this.liked) {
                this.liked = true;
                this.likeCount += 1;
                this.syncLikeText();
            }
            this.toast(`投币成功（${multiply} 币）`);
            this.closeSheet();
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '投币失败');
        }
        finally {
            this.coinBusy = false;
        }
    }
    /** 投币面板里的单个枚数按钮：已投满 / 余额不足的置灰逻辑交给面板自身状态 */
    coinOption(coin: number, image: Resource, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.padding({ left: 18, right: 18, top: 10, bottom: 10 });
            Column.borderRadius(12);
            Column.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.onClick(() => {
                if (this.coinGiven + coin > 2) {
                    this.toast('最多给这条视频投 2 枚币');
                    return;
                }
                this.submitCoin(coin);
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(image);
            Image.width(72);
            Image.height(72);
            Image.objectFit(ImageFit.Contain);
            Image.fillColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.draggable(false);
            Image.opacity(this.coinGiven + coin > 2 ? 0.4 : 1);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${coin} 币`);
            Text.fontSize(13);
            Text.fontColor(this.coinGiven + coin > 2
                ? { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
    }
    /** 投币面板（系统半模态）：两个枚数 + 同时点赞勾选（参考 B 站投币弹窗） */
    coinSheet(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding({ left: 16, right: 16, top: 2, bottom: 12 + this.bottomInset });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(40);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('投 2 枚币');
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.coinGiven >= 2 ? '已投满' : `${this.coinGiven}/2`);
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // V2.2.2：投币图标全应用统一用 toubi.svg，颜色由 fillColor 统一成品牌色
            Row.create({ space: 12 });
            // V2.2.2：投币图标全应用统一用 toubi.svg，颜色由 fillColor 统一成品牌色
            Row.width('100%');
            // V2.2.2：投币图标全应用统一用 toubi.svg，颜色由 fillColor 统一成品牌色
            Row.justifyContent(FlexAlign.Center);
        }, Row);
        this.coinOption.bind(this)(1, { "id": 16777263, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        this.coinOption.bind(this)(2, { "id": 16777263, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        // V2.2.2：投币图标全应用统一用 toubi.svg，颜色由 fillColor 统一成品牌色
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.justifyContent(FlexAlign.Center);
            Row.padding({ top: 10, bottom: 4 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Checkbox.create({ name: 'coinLike' });
            Checkbox.select(this.coinWithLike);
            Checkbox.selectedColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Checkbox.onChange((value: boolean) => {
                this.coinWithLike = value;
            });
        }, Checkbox);
        Checkbox.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('同时点赞');
            Text.fontSize(14);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
    }
    // ---------------- 收藏 / 稍后再看 ----------------
    /** 打开系统半模态：先定面板类型再点亮开关，bindSheet 才会拿到对应内容 */
    private openSheet(kind: string): void {
        this.sheetKind = kind;
        this.sheetVisible = true;
    }
    private closeSheet(): void {
        this.sheetVisible = false;
    }
    /** 系统半模态收起（下滑 / 点蒙层 / 返回键）后清掉面板类型 */
    private onSheetDismiss(): void {
        this.sheetKind = '';
    }
    /**
     * 打开收藏夹面板（系统半模态）。
     * 用带 rid 的 list-all：一次拿到「有哪些夹 + 这条在不在里面」，
     * 就不用收藏状态与夹列表分两次查、也不会出现勾选状态与实际情况不一致。
     * 勾选先落在本机（favChecked），点「确定」才一次性提交，方便一条视频同时收进多个夹。
     */
    private async openFavSheet(): Promise<void> {
        if (!BiliCookie.isLogin()) {
            this.toast('请先登录后再收藏');
            return;
        }
        const aid: number = this.detail.aid;
        if (aid <= 0) {
            this.toast('视频信息还没就绪');
            return;
        }
        this.favFolders = [];
        this.favChecked = [];
        this.favLoading = true;
        this.openSheet(SHEET_FAV);
        try {
            const folders: Array<FavFolder> = await LibraryService.foldersOf(aid);
            if (this.detail.aid === aid) {
                this.favFolders = folders;
                const checked: Array<number> = [];
                for (let i = 0; i < folders.length; i++) {
                    if (folders[i].contains) {
                        checked.push(folders[i].id);
                    }
                }
                this.favChecked = checked;
                // 夹封面后台补（接口不返回 cover）：不挡面板出现，取到一张换一张
                this.fillFolderCovers(folders);
            }
            if (folders.length === 0) {
                this.toast('还没有收藏夹，请先到网页端建一个');
            }
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '收藏夹加载失败');
        }
        finally {
            this.favLoading = false;
        }
    }
    /**
     * 收藏夹封面补齐。
     *
     * 列表接口不给 cover，只能逐夹取「最新一条视频」的封面当夹封面（b 站网页端同款做法）。
     * 一次并发 4 个，回一批刷一次；面板关掉或换片就停手。
     */
    private async fillFolderCovers(folders: Array<FavFolder>): Promise<void> {
        const pending: Array<FavFolder> = [];
        for (let i = 0; i < folders.length; i++) {
            if (folders[i].cover.length === 0 && folders[i].count > 0) {
                pending.push(folders[i]);
            }
        }
        const aid: number = this.detail.aid;
        for (let i = 0; i < pending.length; i += 4) {
            const slice: Array<FavFolder> = pending.slice(i, i + 4);
            const tasks: Array<Promise<void>> = [];
            for (let j = 0; j < slice.length; j++) {
                tasks.push(this.loadFolderCover(slice[j]));
            }
            await Promise.all(tasks);
            if (this.detail.aid !== aid || !this.sheetVisible || this.sheetKind !== SHEET_FAV) {
                return;
            }
            // 夹是普通对象，改字段不会触发刷新：整体换一份数组，ForEach 才重画
            this.favFolders = this.favFolders.slice();
        }
    }
    private async loadFolderCover(folder: FavFolder): Promise<void> {
        try {
            folder.cover = await LibraryService.folderCover(folder.id, folder.count);
        }
        catch (err) {
            console.warn(`MuLiVideo folder cover failed: ${String(err)}`);
        }
    }
    /** 本机切换某个夹的勾选（不请求，提交时统一处理） */
    private toggleFolderCheck(folder: FavFolder): void {
        const next: Array<number> = [];
        let hit: boolean = false;
        for (let i = 0; i < this.favChecked.length; i++) {
            if (this.favChecked[i] === folder.id) {
                hit = true;
            }
            else {
                next.push(this.favChecked[i]);
            }
        }
        if (!hit) {
            next.push(folder.id);
        }
        this.favChecked = next;
    }
    private isFolderChecked(folder: FavFolder): boolean {
        for (let i = 0; i < this.favChecked.length; i++) {
            if (this.favChecked[i] === folder.id) {
                return true;
            }
        }
        return false;
    }
    /**
     * 提交勾选：新增的夹一次请求收进去，取消勾选的夹一次请求移出。
     * 服务端成功后才改本地 contains —— 失败时面板保持原样，用户可以再点一次确定。
     */
    private async submitFavChecks(): Promise<void> {
        if (this.favBusy) {
            return;
        }
        const aid: number = this.detail.aid;
        const addIds: Array<number> = [];
        const delIds: Array<number> = [];
        for (let i = 0; i < this.favFolders.length; i++) {
            const folder: FavFolder = this.favFolders[i];
            const want: boolean = this.isFolderChecked(folder);
            if (want && !folder.contains) {
                addIds.push(folder.id);
            }
            else if (!want && folder.contains) {
                delIds.push(folder.id);
            }
        }
        if (addIds.length === 0 && delIds.length === 0) {
            this.closeSheet();
            return;
        }
        this.favBusy = true;
        try {
            await LibraryService.favDealMany(aid, addIds, delIds);
            RecommendProfile.boostTags(this.tagList);
            for (let i = 0; i < this.favFolders.length; i++) {
                const folder: FavFolder = this.favFolders[i];
                const want: boolean = this.isFolderChecked(folder);
                if (want !== folder.contains) {
                    folder.contains = want;
                    folder.count = Math.max(0, folder.count + (want ? 1 : -1));
                }
            }
            // 夹内对象是普通实例，改字段不会触发刷新：整体换一份数组
            this.favFolders = this.favFolders.slice();
            this.syncFavored();
            this.closeSheet();
            const added: number = addIds.length;
            const removed: number = delIds.length;
            if (added > 0 && removed > 0) {
                this.toast(`已更新 ${added + removed} 个收藏夹`);
            }
            else if (added > 0) {
                this.toast(added === 1 ? '已收藏' : `已收藏到 ${added} 个收藏夹`);
            }
            else {
                this.toast(removed === 1 ? '已取消收藏' : `已从 ${removed} 个收藏夹移除`);
            }
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '收藏操作失败');
        }
        finally {
            this.favBusy = false;
        }
    }
    /** 只要还在任一收藏夹里，星标就是亮的 */
    private syncFavored(): void {
        let any: boolean = false;
        for (let i = 0; i < this.favFolders.length; i++) {
            if (this.favFolders[i].contains) {
                any = true;
                break;
            }
        }
        this.favored = any;
    }
    /**
     * 一键三连（V2.2.2）：长按点赞按钮触发 —— 点赞 + 投 1 枚币 + 收进默认收藏夹。
     *
     * 已确认不需要自定义：币数固定 1 枚、收藏夹固定「默认」（列表里找不到含「默认」的
     * 名称时退回第一个收藏夹）。已经做过的项会跳过，不会重复投币 / 重复收藏，
     * 最后按「已点赞、投币；收藏已做过」这种口吻回一条 toast。
     */
    private async tripleAction(): Promise<void> {
        if (!BiliCookie.isLogin()) {
            this.toast('请先登录后再一键三连');
            return;
        }
        const aid: number = this.detail.aid;
        if (aid <= 0) {
            this.toast('视频信息还没就绪');
            return;
        }
        if (this.tripleBusy || this.likeBusy) {
            return;
        }
        this.tripleBusy = true;
        this.toast('正在一键三连…');
        const done: Array<string> = [];
        const skipped: Array<string> = [];
        try {
            // 1) 点赞
            if (this.liked) {
                skipped.push('点赞');
            }
            else {
                await InteractiveService.setLike(aid, true);
                this.liked = true;
                this.likeCount += 1;
                this.syncLikeText();
                RecommendProfile.boostTags(this.tagList);
                done.push('点赞');
            }
            // 2) 投币：默认 1 枚；已经投满 2 枚就跳过
            if (this.coinGiven >= 2) {
                skipped.push('投币');
            }
            else {
                await InteractiveService.addCoin(aid, 1, false, this.detail.authorMid);
                this.coined = true;
                this.coinGiven = Math.min(2, this.coinGiven + 1);
                this.syncCoinText(1);
                done.push('投币');
            }
            // 3) 收藏进默认收藏夹
            if (this.favored) {
                skipped.push('收藏');
            }
            else {
                const folders: Array<FavFolder> = await LibraryService.foldersOf(aid);
                if (folders.length === 0) {
                    skipped.push('收藏（没有可用收藏夹）');
                }
                else {
                    let target: FavFolder = folders[0];
                    for (let i = 0; i < folders.length; i++) {
                        if (folders[i].title.indexOf('默认') >= 0) {
                            target = folders[i];
                            break;
                        }
                    }
                    await LibraryService.favDeal(aid, target.id, 0);
                    target.contains = true;
                    target.count = target.count + 1;
                    this.favFolders = folders;
                    this.syncFavored();
                    done.push('收藏');
                }
            }
            const parts: Array<string> = [];
            if (done.length > 0) {
                parts.push(`已${done.join('、')}`);
            }
            if (skipped.length > 0) {
                parts.push(`${skipped.join('、')}已做过`);
            }
            this.toast(parts.length > 0 ? parts.join('；') : '三项都已经做过了');
        }
        catch (err) {
            const message: string = err instanceof Error ? err.message : '一键三连失败';
            this.toast(done.length > 0 ? `已完成${done.join('、')}，${message}` : message);
        }
        finally {
            this.tripleBusy = false;
        }
    }
    /** 加入稍后再看（在「我的 - 稍后再看」里查看） */
    private async addToWatchLater(): Promise<void> {
        if (!BiliCookie.isLogin()) {
            this.toast('请先登录后再加入稍后再看');
            return;
        }
        if (this.detail.aid <= 0) {
            this.toast('视频信息还没就绪');
            return;
        }
        try {
            await LibraryService.addToView(this.detail.aid);
            this.toast('已加入稍后再看');
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '加入稍后再看失败');
        }
    }
    /**
     * 写一条本机观看记录。
     * 本站播放不给 b 站发心跳，服务端历史里不会有本站的播放，
     * 所以「我的 - 观看历史」里能立刻看到刚看的这条，靠的就是它。
     */
    private recordHistory(seconds: number): void {
        if (this.detail.bvid.length === 0 || seconds <= 0) {
            return;
        }
        HistoryStore.record(this.context(), this.detail, seconds).catch(() => {
            // 本机记录失败不影响播放
        });
    }
    // ---------------- 弹幕 ----------------
    private startDanmakuLoop(): void {
        if (this.danmakuTimer !== -1) {
            return;
        }
        this.danmakuTimer = setInterval(() => {
            this.drawDanmakuFrame();
        }, DANMAKU_FRAME_MS);
    }
    private stopDanmakuLoop(): void {
        if (this.danmakuTimer === -1) {
            return;
        }
        clearInterval(this.danmakuTimer);
        this.danmakuTimer = -1;
    }
    /** 弹幕时钟：播放中按墙钟外推，暂停时停住；拖动进度条由界面直接改锚点 */
    private danmakuNow(): number {
        const base: number = this.danmakuClockPlaying
            ? this.danmakuClockPos + Math.max(0, Date.now() - this.danmakuClockAt)
            : this.danmakuClockPos;
        if (this.durationMs > 0) {
            return Math.min(base, this.durationMs);
        }
        return base;
    }
    private danmakuSetClock(positionMs: number): void {
        this.danmakuClockPos = Math.max(0, positionMs);
        this.danmakuClockAt = Date.now();
    }
    /** 换视频 / 离页：弹幕列表、轨道、时钟一起清掉，避免上一条的弹幕串到新视频上 */
    private resetDanmaku(): void {
        this.danmakuToken += 1;
        this.danmakuList = [];
        this.danmakuActive = [];
        this.danmakuEmit = 0;
        this.danmakuCid = 0;
        this.danmakuLanes = [];
        this.danmakuLastPos = -1;
        this.danmakuWasOn = this.prefs.danmakuOn;
        this.danmakuSetClock(0);
        this.danmakuClockPlaying = false;
    }
    /**
     * 拉当前视频的弹幕。
     * token 用于丢弃过期响应：竖屏连播快速上滑时，上一条的弹幕不能落到新视频上。
     */
    private async loadDanmaku(): Promise<void> {
        const cid: number = this.videoParam.cid;
        const token: number = this.danmakuToken + 1;
        this.danmakuToken = token;
        this.danmakuList = [];
        this.danmakuActive = [];
        this.danmakuEmit = 0;
        this.danmakuLanes = [];
        this.danmakuLastPos = -1;
        this.danmakuCid = cid;
        if (cid <= 0 || !this.prefs.danmakuOn) {
            return;
        }
        try {
            const list: Array<DanmakuItem> = await DanmakuService.list(cid);
            if (token !== this.danmakuToken) {
                return;
            }
            this.danmakuList = list;
            // 列表回来时进度可能已经走了几秒：游标直接对齐当前位置，不要把开头几百条一次性倒出来
            this.danmakuEmit = this.danmakuLowerBound(this.danmakuNow());
            this.danmakuLastPos = this.danmakuNow();
        }
        catch (err) {
            console.warn(`MuLiVideo danmaku load failed: ${String(err)}`);
        }
    }
    /** 二分找第一条「时间严格大于 timeMs」的弹幕下标 */
    private danmakuLowerBound(timeMs: number): number {
        let low: number = 0;
        let high: number = this.danmakuList.length;
        while (low < high) {
            const mid: number = (low + high) >> 1;
            if (this.danmakuList[mid].timeMs <= timeMs) {
                low = mid + 1;
            }
            else {
                high = mid;
            }
        }
        return low;
    }
    /**
     * 把时间轴走到 now 的弹幕放进轨道。
     * 识别「大跨度跳转」（拖进度 / 切集）：超过 1.2s 回退或 2.5s 前进就重建游标并清空屏幕。
     */
    private pumpDanmaku(now: number): void {
        if (this.danmakuList.length === 0) {
            return;
        }
        if (this.danmakuLastPos >= 0 &&
            (now < this.danmakuLastPos - 1200 || now > this.danmakuLastPos + 2500)) {
            this.danmakuEmit = this.danmakuLowerBound(now);
            this.danmakuActive = [];
            this.danmakuLanes = [];
        }
        this.danmakuLastPos = now;
        while (this.danmakuEmit < this.danmakuList.length) {
            const item: DanmakuItem = this.danmakuList[this.danmakuEmit];
            if (item.timeMs > now) {
                break;
            }
            this.danmakuEmit += 1;
            this.spawnDanmaku(item, now);
        }
    }
    /** 弹幕可绘制的顶部安全边（V2.2.3 补充）：显示区域一律从视频区顶部 0 向下延伸，不再让位状态栏 */
    private danmakuTopPad(): number {
        return 0;
    }
    /**
     * 画布坐标是 vp，但 `ctx.font` 的 px 是物理像素（实测 26px 只画出 7vp 高），
     * 所以字号要乘屏幕密度；measureText 返回的也是物理像素，量到宽度后要除回去。
     */
    private danmakuPixelRatio(): number {
        if (this.danmakuRatio > 0) {
            return this.danmakuRatio;
        }
        try {
            this.danmakuRatio = this.getUIContext().vp2px(1);
        }
        catch (err) {
            this.danmakuRatio = 3;
        }
        if (!(this.danmakuRatio > 0)) {
            this.danmakuRatio = 3;
        }
        return this.danmakuRatio;
    }
    /**
     * 算出当前显示区域对应的轨道几何（spawn 与逐帧绘制共用同一套，避免两处算出来的行高不一致）。
     *
     * 关键改动：轨道数按区域高度**均分**（round 而不是 floor），
     * 这样 25% 这种小区域也能分出 2~3 条轨道，弹幕铺满整段区域；
     * 轨道高 = 区域高 / 轨道数，所以「轨道数 × 轨道高」正好等于用户选的显示区域高度。
     */
    private danmakuLayout(): DanmakuLayout {
        const size: number = this.prefs.danmakuSize > 0 ? this.prefs.danmakuSize : PlayerPrefs.DANMAKU_SIZE_DEFAULT;
        // 单条弹幕的行高下限：字号 × 1.6（含上下留白），太小会上下贴字
        const baseLane: number = Math.max(18, Math.round(size * 1.6));
        let ratio: number = this.prefs.danmakuArea;
        if (!(ratio > 0)) {
            ratio = 1;
        }
        if (ratio > 1) {
            ratio = 1;
        }
        const topPad: number = this.danmakuTopPad();
        const usable: number = Math.max(baseLane, this.danmakuHeight - topPad);
        // 至少留一条轨道的高度：25% 在矮画面上也不至于算出 0 条
        const band: number = Math.max(baseLane, usable * ratio);
        let lanes: number = Math.round(band / baseLane);
        if (lanes < 1) {
            lanes = 1;
        }
        const layout: DanmakuLayout = new DanmakuLayout();
        layout.top = topPad;
        layout.height = band;
        layout.lanes = lanes;
        layout.laneHeight = band / lanes;
        // 诊断用（V2.1.7）：几何只在变化时打一行，便于对照「选了 25% 实际掉到 75%」
        const sig: string = `${size}|${ratio}|${topPad}|${this.danmakuHeight}|${band}|${lanes}`;
        if (sig !== this.danmakuLogSig) {
            this.danmakuLogSig = sig;
            console.info(`MuLiDanmaku layout size=${size} ratio=${ratio} topPad=${topPad} w=${this.danmakuWidth} h=${this.danmakuHeight} band=${band} lanes=${lanes} laneH=${layout.laneHeight} fs=${this.fullscreen} pm=${this.portraitMode}`);
        }
        return layout;
    }
    /** 按轨道分配位置；轨道全被占就丢弃这一条（弹幕海的正常处理方式） */
    private spawnDanmaku(item: DanmakuItem, now: number): void {
        if (this.danmakuActive.length >= DANMAKU_MAX_ACTIVE_CEILING) {
            return;
        }
        if (this.danmakuWidth <= 1 || this.danmakuHeight <= 1) {
            return;
        }
        // 弹幕过滤词：命中任一词的弹幕直接不上屏
        if (PlayerPrefs.hitKeyword(item.text, PlayerPrefs.keywords(this.prefs.filterDanmaku))) {
            return;
        }
        const size: number = this.prefs.danmakuSize > 0 ? this.prefs.danmakuSize : PlayerPrefs.DANMAKU_SIZE_DEFAULT;
        const layout: DanmakuLayout = this.danmakuLayout();
        const lanes: number = layout.lanes;
        this.ensureDanmakuLanes(lanes);
        const fixed: boolean = item.mode === 4 || item.mode === 5;
        const pixelRatio: number = this.danmakuPixelRatio();
        this.danmakuCtx.font = `${Math.round(size * pixelRatio)}px sans-serif`;
        const width: number = Math.max(16, this.danmakuCtx.measureText(item.text).width / pixelRatio);
        let lane: number = -1;
        if (fixed && item.mode === 4) {
            for (let i = lanes - 1; i >= 0; i--) {
                if (this.danmakuLanes[i].freeAt <= now) {
                    lane = i;
                    break;
                }
            }
        }
        else {
            for (let i = 0; i < lanes; i++) {
                if (this.danmakuLanes[i].freeAt <= now) {
                    lane = i;
                    break;
                }
            }
        }
        // V2.2.3 补充：所有轨道都被占时，挑最早空出来的一条；只差一点（≤260ms）
        // 就直接复用，避免密集片段里大量弹幕被白白丢掉（官方弹幕海也允许轻微重叠）
        if (lane < 0) {
            let bestLane: number = -1;
            let bestFreeAt: number = now + DANMAKU_REUSE_WINDOW_MS + 1;
            for (let i = 0; i < lanes; i++) {
                if (this.danmakuLanes[i].freeAt < bestFreeAt) {
                    bestFreeAt = this.danmakuLanes[i].freeAt;
                    bestLane = i;
                }
            }
            if (bestLane >= 0) {
                lane = bestLane;
            }
        }
        if (lane < 0) {
            return;
        }
        const speed: number = this.prefs.danmakuSpeed > 0 ? this.prefs.danmakuSpeed : 1;
        const duration: number = fixed ? DANMAKU_FIXED_MS : Math.round(DANMAKU_TRAVEL_MS / speed);
        const bullet: ActiveDanmaku = new ActiveDanmaku();
        bullet.text = item.text;
        bullet.color = item.color;
        bullet.lane = lane;
        bullet.fromBottom = fixed && item.mode === 4;
        bullet.fixed = fixed;
        bullet.bornMs = now;
        bullet.durationMs = duration;
        bullet.width = width;
        this.danmakuActive.push(bullet);
        // 轨道什么时候能再塞一条：滚动弹幕等到它整条进入画面（再留一点间距），固定弹幕等它整段停留结束
        const hold: number = fixed
            ? duration + 400
            : Math.round(duration * width / Math.max(1, this.danmakuWidth + width)) + 140;
        this.danmakuLanes[lane].freeAt = now + hold;
    }
    private ensureDanmakuLanes(lanes: number): void {
        if (this.danmakuLanes.length === lanes) {
            return;
        }
        const next: Array<DanmakuLane> = [];
        for (let i = 0; i < lanes; i++) {
            next.push(i < this.danmakuLanes.length ? this.danmakuLanes[i] : new DanmakuLane());
        }
        this.danmakuLanes = next;
    }
    /**
     * 每帧重绘。
     *
     * 用一块 Canvas 而不是几十个 Text 组件：位置全部按视频时间轴算，
     * 暂停、拖动、切集都能精确对上；30fps 重绘一次也比频繁增删组件便宜。
     */
    private drawDanmakuFrame(): void {
        if (!this.danmakuReady || this.danmakuWidth <= 1 || this.danmakuHeight <= 1) {
            return;
        }
        const ctx: CanvasRenderingContext2D = this.danmakuCtx;
        /**
         * 帧签名：暂停、弹幕关闭、画布尺寸没变的时候不重复重绘（V2.1.8）。
         *
         * 弹幕位置是按时间轴算的，暂停之后连续两帧的画面完全一样，此前仍然每 33ms 整块
         * clearRect + 逐条 fillText。手机 SoC 上这块开销跟播放解码抢同一个线程，
         * 播得越久越明显（用户反馈的「弹幕卡滞、画面发钝」）。签名相同就直接跳过。
         */
        const frameKey: string = `${this.prefs.danmakuOn ? 1 : 0}|${Math.round(this.danmakuNow())}|` +
            `${this.danmakuActive.length}|${this.danmakuWidth}x${this.danmakuHeight}|` +
            `${this.prefs.danmakuSize}|${this.prefs.danmakuOpacity}|${this.prefs.danmakuArea}`;
        if (frameKey === this.danmakuFrameKey) {
            return;
        }
        this.danmakuFrameKey = frameKey;
        /**
         * 画布上下文按 PX 单位构造（见 danmakuCtx 声明，V2.1.9）。
         *
         * CanvasRenderingContext2D 默认单位是 vp，而这里整套几何（清屏、x/y、measureText）都按
         * 物理像素算；单位不对齐时 y 会被放大一个屏幕密度，弹幕带就整体往画面下方坠——
         * 用户看到的就是「选 25%，弹幕却出现在 75% 那条线上」。显式指定 PX 之后三者同一坐标系。
         */
        // onAreaChange 报的是 vp，这里统一换算成 px：clearRect、x/y、measureText 都在同一坐标系。
        const ratio: number = this.danmakuPixelRatio();
        const canvasW: number = this.danmakuWidth * ratio;
        const canvasH: number = this.danmakuHeight * ratio;
        ctx.clearRect(0, 0, canvasW, canvasH);
        const now: number = this.danmakuNow();
        if (!this.prefs.danmakuOn) {
            if (this.danmakuWasOn) {
                this.danmakuWasOn = false;
                this.danmakuActive = [];
                this.danmakuLanes = [];
            }
            this.danmakuLastPos = now;
            return;
        }
        if (!this.danmakuWasOn) {
            this.danmakuWasOn = true;
            this.danmakuEmit = this.danmakuLowerBound(now);
            this.danmakuLastPos = now;
            if (this.danmakuList.length === 0 && this.danmakuCid > 0) {
                this.loadDanmaku();
            }
        }
        this.pumpDanmaku(now);
        if (this.danmakuActive.length === 0) {
            return;
        }
        const size: number = this.prefs.danmakuSize > 0 ? this.prefs.danmakuSize : PlayerPrefs.DANMAKU_SIZE_DEFAULT;
        // 轨道几何与 spawn 共用同一套算法：显示区域均分后行高、轨道数一起变，不再两处各算一遍
        const layout: DanmakuLayout = this.danmakuLayout();
        const laneHeight: number = layout.laneHeight;
        const opacity: number = this.prefs.danmakuOpacity > 0 ? this.prefs.danmakuOpacity : 1;
        // ratio / canvasW / canvasH 已在上面按 px 换算好，这里别重复声明。
        ctx.font = `${Math.round(size * ratio)}px sans-serif`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        /**
         * 不再给弹幕文字描边（V2.1.6）。
         *
         * 之前每帧都先 strokeText（1.2~2.6px 半透明黑边）再 fillText，本意是「浅色弹幕压在亮画面上也看得清」，
         * 实际在 30fps 逐帧重绘下，描边和填充的亚像素位置每帧都会挪一点：
         * 看起来就是字发虚、带一圈脏阴影，笔画密的地方还会裂成一条条细纹。
         * 现在的做法是只填一遍字，靠下面的 textShadow 做一次性轻微投影（只画一遍，不会抖）。
         */
        const alive: Array<ActiveDanmaku> = [];
        for (let i = 0; i < this.danmakuActive.length; i++) {
            const bullet: ActiveDanmaku = this.danmakuActive[i];
            if (bullet.durationMs <= 0) {
                continue;
            }
            const progress: number = (now - bullet.bornMs) / bullet.durationMs;
            if (progress >= 1 || progress < -0.5) {
                continue;
            }
            const p: number = Math.max(0, Math.min(1, progress));
            /**
             * 滚动弹幕的横坐标：从右侧完整划进、最后一个字平缓划过最左侧后整条出画。
             *
             * 坐标一律用 px（上面已换算）。此前把 vp 宽度直接当 px 用，弹幕只走了画布左侧
             * 约 1/密度那段就到边界、被 progress>=1 丢掉，看着像「飘到左边一半自己消失」。
             * 现在 x 从 canvasW（右边界外）匀速走到 -(bullet.width*ratio)（整条出左边界），
             * 最后一个字是慢慢划出去的，不做逐字渐隐。
             */
            const textW: number = bullet.width * ratio;
            const x: number = bullet.fixed ? 0 : canvasW - (canvasW + textW) * p;
            /**
             * 轨道号要夹在本次布局的轨道数内（V2.1.6）。
             *
             * 横竖屏切换 / 改显示区域后 lanes 会变少，而屏幕上还在飞的那些弹幕带的是旧轨道号；
             * 不夹的话它们会按旧行高画到区域之外（最典型的是落到 75% 那条线上），
             * 看上去就像「选了 25% 却只有一条线在显示」。
             */
            const lane: number = Math.max(0, Math.min(bullet.lane, layout.lanes - 1));
            /**
             * 所有弹幕（滚动 / 顶部固定 / 底部固定）都画在**用户选定的显示区域内**（V2.1.7）。
             *
             * 此前底部固定弹幕按整块画布底边定位（`canvasH - (lane+1)*laneHeight`），选了 25% 之后
             * 它们就落在画布底部：第一条正好是 `canvasH - band` —— 看起来就是「选了 25%，弹幕却出现在
             * 75% 那条线上」。底部固定弹幕的轨道号本来就是从轨道数组尾部往前分（见 spawnDanmaku），
             * 所以直接按区域顶边 + 轨道号排下来，落到区域最下面几行即可。
             */
            const y: number = (layout.top + lane * laneHeight) * ratio + 3 * ratio;
            // 顶部 / 底部固定弹幕停留到尾巴时整条淡出（它不出画，不淡会「啪」地消失）
            let fade: number = 1;
            if (bullet.fixed && p > 0.82) {
                fade = Math.max(0, (1 - p) / 0.18);
            }
            ctx.globalAlpha = Math.max(0, Math.min(1, opacity * fade));
            // 只填一遍：不再 strokeText 描边（描边在逐帧重绘时会抖成「阴影 + 裂纹」）
            if (bullet.fixed) {
                // 固定弹幕必须真居中：按文本中心对齐画布中线，不再依赖「画布宽 - 量出的文本宽」的估算
                // （之前偏右就是因为宽度估算与实际绘制宽度有差，误差全跑到了右边）
                ctx.textAlign = 'center';
                const centerX: number = canvasW / 2;
                ctx.fillStyle = bullet.color;
                ctx.fillText(bullet.text, centerX, y);
                ctx.textAlign = 'left';
            }
            else {
                ctx.fillStyle = bullet.color;
                ctx.fillText(bullet.text, x, y);
            }
            alive.push(bullet);
        }
        this.danmakuActive = alive;
        ctx.globalAlpha = 1;
    }
    /** 总开关（工具行 / 竖屏操作行 / 设置面板三处共用） */
    private toggleDanmaku(): void {
        this.prefs.danmakuOn = !this.prefs.danmakuOn;
        this.prefs.save(this.context(), 'danmakuOn', this.prefs.danmakuOn);
        if (this.prefs.danmakuOn && this.danmakuList.length === 0) {
            this.loadDanmaku();
        }
        this.toast(this.prefs.danmakuOn ? '弹幕已开启' : '弹幕已关闭');
    }
    private openDanmakuComposer(): void {
        if (!BiliCookie.isLogin()) {
            this.toast('请先登录后再发弹幕');
            return;
        }
        if (this.detail.cid <= 0) {
            this.toast('视频信息还没就绪');
            return;
        }
        this.danmakuDraft = '';
        // 发弹幕时自动暂停：输入 / 选表情期间画面不动，方便对时间点；发送或关闭后自动续播
        this.danmakuResume = this.playing;
        if (this.danmakuResume) {
            this.player.pause();
        }
        this.danmakuComposerVisible = true;
        setTimeout(() => {
            try {
                this.getUIContext().getFocusController().requestFocus(DANMAKU_INPUT_ID);
            }
            catch (err) {
                // 申请不到焦点也能手点输入框
            }
        }, 120);
    }
    private closeDanmakuComposer(): void {
        this.danmakuComposerVisible = false;
        this.danmakuDraft = '';
        this.resumeAfterDanmaku();
    }
    /** 关掉弹幕浮层后接着播（原本就是暂停态的不动） */
    private resumeAfterDanmaku(): void {
        if (!this.danmakuResume) {
            return;
        }
        this.danmakuResume = false;
        this.player.play();
    }
    private async sendDanmaku(): Promise<void> {
        const text: string = this.danmakuDraft.trim();
        if (text.length === 0) {
            this.toast('说点什么吧');
            return;
        }
        if (this.danmakuSending) {
            return;
        }
        this.danmakuSending = true;
        try {
            const now: number = this.danmakuNow();
            await DanmakuService.send(this.detail.cid, this.detail.bvid, text, now);
            // 自己发的弹幕立刻上屏（b 站同款体验），不必等服务端回刷
            this.spawnDanmaku(new DanmakuItem(now, 1, '#FFFFFF', text), now);
            this.closeDanmakuComposer();
            this.toast('弹幕已发送');
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '弹幕发送失败');
        }
        finally {
            this.danmakuSending = false;
        }
    }
    // ---------------- 评论 ----------------
    /** 换视频时清空评论，回到第一页 */
    private resetComments(): void {
        this.comments = [];
        this.commentPinned = [];
        this.commentCursor = '';
        this.commentEnd = false;
        this.commentLoaded = false;
        this.commentTotal = 0;
        this.commentsError = '';
        this.collapseSub();
        this.closeComposer();
    }
    // ---------------- 评论长按操作 ----------------
    /** 长按某条评论：弹出底部操作面板（复制评论 / 分享评论 / 举报评论 / 删隐评论） */
    private openCommentSheet(item: VideoComment, isSub: boolean): void {
        this.sheetComment = item;
        this.sheetCommentIsSub = isSub;
        this.openSheet(SHEET_COMMENT);
    }
    /** 自己的评论是「删除评论」，别人的是「删隐评论」（只对自己隐藏，本地记名单） */
    private sheetDeleteLabel(): string {
        return this.isMyComment() ? '删除评论' : '删隐评论';
    }
    private isMyComment(): boolean {
        const myMid: number = BiliCookie.mid();
        return myMid > 0 && this.sheetComment.mid === myMid;
    }
    /** 复制评论正文（表情在 clipboard 里就是原始 `[doge]` 标记，和 b 站一致） */
    private async copyComment(): Promise<void> {
        const text: string = this.sheetComment.message;
        if (text.length === 0) {
            this.toast('这条评论没有正文');
            return;
        }
        try {
            const data: pasteboard.PasteData = pasteboard.createData(pasteboard.MIMETYPE_TEXT_PLAIN, text);
            await pasteboard.getSystemPasteboard().setData(data);
            this.toast('已复制');
        }
        catch (err) {
            console.warn(`MuLiVideo copy failed: ${String(err)}`);
            this.toast('复制失败');
        }
    }
    /** V2.1.9：打开自由复制面板，正文可选中，用户自己决定复制范围 */
    private openFreeCopyComment(): void {
        if (this.sheetComment.message.length === 0) {
            this.toast('这条评论没有正文');
            return;
        }
        this.openSheet(SHEET_COPY_COMMENT);
    }
    // ---------------- 评论配图预览（V2.1.8） ----------------
    /** 点开某条评论里的某张图：整组图一起传给预览层，支持左右滑 */
    private openPictureViewer(item: VideoComment, index: number): void {
        if (item.pictures.length === 0) {
            return;
        }
        const list: Array<CommentPicture> = [];
        for (let i = 0; i < item.pictures.length; i++) {
            list.push(item.pictures[i]);
        }
        this.viewerImages = list;
        this.viewerIndex = Math.max(0, Math.min(index, list.length - 1));
        this.viewerVisible = true;
    }
    private closePictureViewer(): void {
        this.viewerVisible = false;
    }
    /**
     * 点赞 / 取消点赞评论（顶层与楼中楼共用）。
     *
     * 先本地翻状态再发请求：点赞是个高频轻动作，等一个来回才变色会像「点了没反应」；
     * 失败再原样回滚，并把服务端的原因提示出来。
     */
    private async toggleCommentLike(item: VideoComment, isSub: boolean): Promise<void> {
        if (!AuthService.isLogin()) {
            this.toast('登录后才能点赞');
            return;
        }
        const next: boolean = !item.liked;
        item.liked = next;
        item.like = Math.max(0, item.like + (next ? 1 : -1));
        this.commentLikeTick = this.commentLikeTick + 1;
        if (isSub) {
            this.subComments = this.subComments.slice();
            // 楼中楼列表挂在带参 @Builder 里，只改 subComments 不一定能重建那一层；
            // 顺带换掉 comments 的引用，让顶层的 ForEach 重新生成行，子回复才会跟着刷新。
            this.comments = this.comments.slice();
        }
        else {
            this.comments = this.comments.slice();
        }
        try {
            await CommentService.like(this.detail.aid, item.rpid, next);
        }
        catch (err) {
            item.liked = !next;
            item.like = Math.max(0, item.like + (next ? -1 : 1));
            this.commentLikeTick = this.commentLikeTick + 1;
            if (isSub) {
                this.subComments = this.subComments.slice();
                this.comments = this.comments.slice();
            }
            else {
                this.comments = this.comments.slice();
            }
            this.toast(err instanceof Error ? err.message : '点赞失败');
        }
    }
    /** 分享一条评论：文案 + 视频链接，和 b 站网页端「分享评论」的形态一致 */
    private async shareComment(): Promise<void> {
        const item: VideoComment = this.sheetComment;
        if (item.message.length === 0 && item.rpid.length === 0) {
            this.toast('这条评论没有可分享的内容');
            return;
        }
        try {
            const title: string = this.detail.title.length > 0 ? this.detail.title : '沐哩视频';
            const link: string = this.detail.bvid.length > 0
                ? `https://www.bilibili.com/video/${this.detail.bvid}` : '';
            const content: string = `${item.name}：${item.message}${link.length > 0 ? ` ${link}` : ''}`;
            const record: systemShare.SharedRecord = {
                utd: uniformTypeDescriptor.UniformDataType.PLAIN_TEXT,
                title: title,
                content: content
            };
            const data: systemShare.SharedData = new systemShare.SharedData(record);
            const controller: systemShare.ShareController = new systemShare.ShareController(data);
            await controller.show(this.context(), {
                previewMode: systemShare.SharePreviewMode.DEFAULT,
                selectionMode: systemShare.SelectionMode.SINGLE
            });
        }
        catch (err) {
            console.warn(`MuLiVideo share comment failed: ${String(err)}`);
            this.toast('分享未完成');
        }
    }
    // ---------------- 评论配图发送（V2.1.8） ----------------
    /** 从相册选图（最多补到 9 张），选完立即逐张上传；上传期间发送按钮会挡一下 */
    private async pickComposerPictures(): Promise<void> {
        if (!AuthService.isLogin()) {
            this.toast('登录后才能发表带图评论');
            return;
        }
        const remain: number = COMMENT_PICTURE_MAX - this.composerPics.length;
        if (remain <= 0) {
            this.toast(`最多只能发 ${COMMENT_PICTURE_MAX} 张图`);
            return;
        }
        try {
            const options: photoAccessHelper.PhotoSelectOptions = new photoAccessHelper.PhotoSelectOptions();
            options.MIMEType = photoAccessHelper.PhotoViewMIMETypes.IMAGE_TYPE;
            options.maxSelectNumber = remain;
            const picker: photoAccessHelper.PhotoViewPicker = new photoAccessHelper.PhotoViewPicker();
            const result: photoAccessHelper.PhotoSelectResult = await picker.select(options);
            if (result.photoUris.length === 0) {
                return;
            }
            const added: Array<ComposerPicture> = [];
            for (let i = 0; i < result.photoUris.length; i++) {
                const pic: ComposerPicture = new ComposerPicture();
                pic.uri = result.photoUris[i];
                pic.uploading = true;
                added.push(pic);
            }
            this.composerPics = this.composerPics.concat(added);
            for (let i = 0; i < added.length; i++) {
                this.uploadComposerPicture(added[i]);
            }
        }
        catch (err) {
            console.warn(`MuLiVideo pick pictures failed: ${String(err)}`);
            this.toast('选图未完成');
        }
    }
    /** 单张图上传：结果写回同一个对象，再整体重赋数组触发刷新 */
    private async uploadComposerPicture(pic: ComposerPicture): Promise<void> {
        try {
            const uploaded: CommentPicture = await CommentImageService.upload(pic.uri);
            pic.url = uploaded.url;
            pic.width = uploaded.width;
            pic.height = uploaded.height;
            pic.uploading = false;
            pic.failed = false;
        }
        catch (err) {
            pic.uploading = false;
            pic.failed = true;
            const message: string = err instanceof Error ? err.message : '图片上传失败';
            this.toast(message);
        }
        finally {
            this.composerPics = this.composerPics.slice();
        }
    }
    /** 移除一张待发送的图（上传中的也允许移除，只是结果不再采用） */
    private removeComposerPicture(index: number): void {
        if (index < 0 || index >= this.composerPics.length) {
            return;
        }
        const kept: Array<ComposerPicture> = [];
        for (let i = 0; i < this.composerPics.length; i++) {
            if (i !== index) {
                kept.push(this.composerPics[i]);
            }
        }
        this.composerPics = kept;
    }
    /** 待发送的图里还有没有在传 / 传失败的（挡住发送并给一句人话） */
    private composerPicturesBlocked(): boolean {
        for (let i = 0; i < this.composerPics.length; i++) {
            if (this.composerPics[i].uploading) {
                this.toast('图片还在上传，稍等一下');
                return true;
            }
            if (this.composerPics[i].failed || this.composerPics[i].url.length === 0) {
                this.toast('有图片没传上去，先删掉它再发');
                return true;
            }
        }
        return false;
    }
    /** 把已上传的图整理成发送用的列表 */
    private composerPicturePayload(): Array<CommentPicture> {
        const out: Array<CommentPicture> = [];
        for (let i = 0; i < this.composerPics.length; i++) {
            const pic: ComposerPicture = this.composerPics[i];
            if (pic.url.length === 0) {
                continue;
            }
            const item: CommentPicture = new CommentPicture();
            item.url = pic.url;
            item.width = pic.width;
            item.height = pic.height;
            out.push(item);
        }
        return out;
    }
    /** 删除自己的评论 / 把别人的评论删隐（仅自己不可见） */
    private async deleteOrHideComment(): Promise<void> {
        const item: VideoComment = this.sheetComment;
        if (item.rpid.length === 0) {
            return;
        }
        if (this.isMyComment()) {
            try {
                await CommentService.remove(this.detail.aid, item.rpid);
                this.dropCommentLocally(item.rpid, this.sheetCommentIsSub);
                this.toast('已删除');
            }
            catch (err) {
                this.toast(err instanceof Error ? err.message : '删除失败');
            }
            return;
        }
        await HiddenCommentStore.hide(this.context(), item.rpid);
        this.dropCommentLocally(item.rpid, this.sheetCommentIsSub);
        this.toast('已删隐，仅自己不可见');
    }
    /** 过滤掉被「删隐」的评论（本地黑名单，只影响自己） */
    private filterHidden(items: Array<VideoComment>): Array<VideoComment> {
        const out: Array<VideoComment> = [];
        for (let i = 0; i < items.length; i++) {
            if (!HiddenCommentStore.isHidden(items[i].rpid)) {
                out.push(items[i]);
            }
        }
        return out;
    }
    /** 从当前列表里摘掉一条（删除 / 删隐之后立刻生效，不必等刷新） */
    private dropCommentLocally(rpid: string, isSub: boolean): void {
        if (isSub) {
            this.subComments = this.subComments.filter((c: VideoComment) => c.rpid !== rpid);
            if (this.subTotal > 0) {
                this.subTotal -= 1;
            }
            return;
        }
        this.comments = this.comments.filter((c: VideoComment) => c.rpid !== rpid);
        if (this.commentTotal > 0) {
            this.commentTotal -= 1;
        }
        if (this.expandedRpid === rpid) {
            this.collapseSub();
        }
    }
    // ---------------- 楼中楼 ----------------
    /** 收起楼中楼 */
    private collapseSub(): void {
        this.expandedRpid = '';
        this.subRoot = '';
        this.subComments = [];
        this.subTotal = 0;
        this.subPage = 1;
        this.subEnd = true;
        this.subLoading = false;
    }
    /**
     * 展开 / 收起某条评论的楼中楼。
     * 展开时先用 reply/main 自带的预览顶上（避免空白等待），再拉第一页完整数据覆盖。
     */
    private toggleSub(item: VideoComment): void {
        if (this.expandedRpid === item.rpid) {
            this.collapseSub();
            return;
        }
        this.expandedRpid = item.rpid;
        this.subRoot = item.rpid;
        this.subPage = 1;
        this.subTotal = item.rcount;
        this.subEnd = false;
        this.subLoading = false;
        // 预览先上，接口回来再覆盖；预览里父级昵称同样需要解析
        const preview: Array<VideoComment> = item.preview.slice();
        CommentService.resolveReplyTargets(preview, item);
        this.subComments = preview;
        this.loadSub(true);
    }
    /** 载入楼中楼：reset = true 回到第 1 页，否则续接下一页 */
    private async loadSub(reset: boolean): Promise<void> {
        if (this.subLoading || this.subRoot.length === 0) {
            return;
        }
        if (!reset && this.subEnd) {
            return;
        }
        const rootRpid: string = this.subRoot;
        const nextPage: number = reset ? 1 : this.subPage + 1;
        this.subLoading = true;
        try {
            const feed: SubReplyFeed = await CommentService.subList(this.detail.aid, rootRpid, nextPage);
            // 请求期间用户可能已切到别的楼层：丢弃过期响应
            if (this.subRoot !== rootRpid) {
                return;
            }
            const items: Array<VideoComment> = this.filterHidden(CommentService.markUpper(feed.items, this.detail.authorMid));
            // 父评论可能在上一条楼层或更后面，这里把本楼层已知的 rpid -> 昵称补全
            const root: VideoComment | undefined = this.comments.find((c: VideoComment) => c.rpid === rootRpid);
            if (root !== undefined) {
                CommentService.resolveReplyTargets(items, root);
            }
            if (reset) {
                this.subComments = items;
            }
            else {
                const merged: Array<VideoComment> = this.subComments.slice();
                for (let i = 0; i < items.length; i++) {
                    merged.push(items[i]);
                }
                this.subComments = merged;
            }
            if (feed.total > 0) {
                this.subTotal = feed.total;
            }
            this.subPage = nextPage;
            this.subEnd = !feed.hasMore;
        }
        catch (err) {
            if (reset && this.subComments.length === 0) {
                this.toast(err instanceof Error ? err.message : '回复加载失败');
            }
            this.subEnd = true;
        }
        finally {
            this.subLoading = false;
        }
    }
    /** 刷新当前楼中楼（回复成功后用） */
    private refreshSub(): void {
        if (this.subRoot.length === 0) {
            return;
        }
        this.subPage = 1;
        this.subEnd = false;
        this.loadSub(true);
    }
    // ---------------- 评论输入 ----------------
    /** 打开输入浮层：target 为空 = 发顶层评论 */
    private openComposer(root: string, parent: string, target: string): void {
        this.composerRoot = root;
        this.composerParent = parent;
        this.composerTarget = target;
        this.composerText = '';
        this.composerPanel = '';
        this.mentionSearchVisible = false;
        this.mentionKeyword = '';
        this.mentionUsers = [];
        this.mentionTick++;
        this.composerVisible = true;
        // 卡片是这一帧才创建的，等挂载后把空 StyledString 灌进富文本编辑器再送焦点，键盘才会随之弹出
        setTimeout(() => {
            try {
                this.composerController.setStyledString(new StyledString(''));
                this.getUIContext().getFocusController().requestFocus(COMPOSER_INPUT_ID);
            }
            catch (err) {
                // 焦点申请失败不影响手动点输入框
            }
        }, 120);
    }
    private closeComposer(): void {
        this.composerVisible = false;
        this.composerText = '';
        this.composerTarget = '';
        this.composerRoot = '';
        this.composerParent = '';
        this.composerPanel = '';
        this.selStart = -1;
        this.selEnd = -1;
        this.mentionSearchVisible = false;
        this.mentionKeyword = '';
        this.mentionUsers = [];
        this.mentionTick++;
        // 配图跟着输入卡一起清：下次发评论不该继承上一次没发出去的图
        this.composerPics = [];
    }
    /** 打开 / 收起输入框下方的表情面板；打开面板时先收键盘，面板才不会和键盘抢位置 */
    private toggleComposerPanel(panel: string): void {
        if (this.composerPanel === panel) {
            this.composerPanel = '';
            return;
        }
        this.composerPanel = panel;
        if (panel === 'emoji') {
            this.loadComposerEmotes();
        }
        try {
            this.getUIContext().getFocusController().clearFocus();
        }
        catch (err) {
            // 取不到焦点控制器时忽略，面板照样展示
        }
    }
    /** 拉一次表情面板数据（图片版）；拿到空列表就保持 `[文字]` 兜底 */
    private async loadComposerEmotes(): Promise<void> {
        if (this.composerEmotesLoading || this.composerEmotes.length > 0) {
            return;
        }
        this.composerEmotesLoading = true;
        try {
            const list: Array<CommentEmote> = await CommentService.emotePanel();
            if (list.length > 0) {
                this.composerEmotes = list;
            }
        }
        catch (err) {
            // 面板接口偶发失败无妨，保留文字兜底
        }
        finally {
            this.composerEmotesLoading = false;
        }
    }
    /** 按光标位置插入片段（表情），没有光标就追加到末尾 */
    private insertChunk(chunk: string): void {
        const text: string = this.composerText;
        const hasSel: boolean = this.selStart >= 0 && this.selStart <= text.length;
        const from: number = hasSel ? this.selStart : text.length;
        const to: number = hasSel && this.selEnd >= this.selStart ? Math.min(this.selEnd, text.length) : from;
        this.composerText = text.substring(0, from) + chunk + text.substring(to);
        this.selStart = from + chunk.length;
        this.selEnd = this.selStart;
        // 富文本编辑器：用 StyledString 全量替换，保持输入卡内容与编辑器一致
        try {
            const ms: MutableStyledString = new MutableStyledString(this.composerText);
            this.composerController.setStyledString(ms);
            this.composerController.setCaretOffset(this.selStart);
        }
        catch (err) {
            // 编辑器未挂载时忽略，文本状态 already 更新
        }
    }
    // ---------------- V2.1.9 @ 搜索用户 ----------------
    /** 编辑器内容同步到 composerText（setStyledString 不触发内容回调，需手动同步） */
    private syncComposerText(): void {
        try {
            const styled: MutableStyledString = this.composerController.getStyledString();
            this.composerText = styled ? styled.getString() : '';
        }
        catch (err) {
            // 编辑器未绑定控制器时忽略
        }
    }
    /** 文本变化后检测光标前的 @ 查询串，命中则弹出搜索框 */
    private detectMentionTrigger(): void {
        const text: string = this.composerText;
        let caret: number = -1;
        try {
            caret = this.composerController.getCaretOffset();
        }
        catch (err) {
            caret = -1;
        }
        if (caret < 0) {
            caret = text.length;
        }
        const before: string = text.substring(0, caret);
        const at: number = before.lastIndexOf('@');
        if (at < 0) {
            this.mentionSearchVisible = false;
            return;
        }
        const keyword: string = before.substring(at + 1);
        // @ 后跟空白 / 换行，或超出 12 字，视作普通文本不弹搜索
        if (keyword.length > 12 || /[\s\n]/.test(keyword)) {
            this.mentionSearchVisible = false;
            return;
        }
        this.mentionKeyword = keyword;
        this.mentionSearchVisible = true;
        this.searchMentionUsers(keyword);
    }
    /** 按关键词异步搜索用户；mentionTick 防过期结果覆盖新查询 */
    private async searchMentionUsers(keyword: string): Promise<void> {
        const tick: number = ++this.mentionTick;
        this.mentionLoading = true;
        try {
            const batch: SearchBatch = await SearchService.search(SearchService.TYPE_USER, keyword, 1, '');
            if (tick !== this.mentionTick) {
                return;
            }
            this.mentionUsers = batch.users.slice(0, 8);
        }
        catch (err) {
            if (tick === this.mentionTick) {
                this.mentionUsers = [];
            }
        }
        finally {
            if (tick === this.mentionTick) {
                this.mentionLoading = false;
            }
        }
    }
    /** 点选搜索结果：把 @用户名（带尾空格）以品牌粉色替换进编辑器，位置落在光标所在 @ 处 */
    private pickMentionUser(user: SearchUser): void {
        const name: string = user.uname.replace(/[\s\n]/g, '');
        if (name.length === 0) {
            return;
        }
        try {
            let text: string = '';
            let caret: number = 0;
            const styled: MutableStyledString = this.composerController.getStyledString();
            if (styled) {
                text = styled.getString();
                caret = this.composerController.getCaretOffset();
                if (caret < 0) {
                    caret = text.length;
                }
            }
            else {
                text = this.composerText;
                caret = text.length;
            }
            const at: number = text.lastIndexOf('@', Math.max(0, caret));
            if (at < 0) {
                return;
            }
            const mentionText: string = `@${name} `;
            const red: MutableStyledString = new MutableStyledString(mentionText, [{
                    start: 0,
                    length: mentionText.length,
                    styledKey: StyledStringKey.FONT,
                    styledValue: new TextStyle({ fontColor: { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } })
                }]);
            const ms: MutableStyledString = styled ?? new MutableStyledString(text);
            ms.replaceStyledString(at, Math.max(0, caret - at), red);
            this.composerController.setStyledString(ms);
            this.composerText = ms.getString();
            const next: number = at + mentionText.length;
            this.composerController.setCaretOffset(next);
            this.selStart = next;
            this.selEnd = next;
        }
        catch (err) {
            // 编辑器异常时退回普通文本插入：替换光标前最后一个 @ 后的查询串
            const caret: number = this.selStart >= 0 ? this.selStart : this.composerText.length;
            const at: number = this.composerText.lastIndexOf('@', Math.max(0, caret));
            if (at >= 0) {
                this.composerText = this.composerText.substring(0, at) + `@${user.uname} ` +
                    this.composerText.substring(Math.min(this.composerText.length, caret));
            }
        }
        this.mentionSearchVisible = false;
        this.mentionUsers = [];
    }
    private async sendComment(): Promise<void> {
        const text: string = this.composerText.trim();
        if (this.composerPics.length > 0 && this.composerPicturesBlocked()) {
            return;
        }
        const pictures: Array<CommentPicture> = this.composerPicturePayload();
        if (text.length === 0 && pictures.length === 0) {
            this.toast('先说点什么吧');
            return;
        }
        if (this.composerSending) {
            return;
        }
        this.composerSending = true;
        try {
            await CommentService.post(this.detail.aid, text, this.composerRoot, this.composerParent, pictures);
            const isReply: boolean = this.composerRoot.length > 0;
            const rootRpid: string = this.composerRoot;
            const parentRpid: string = this.composerParent;
            const targetName: string = this.composerTarget;
            this.closeComposer();
            this.toast(isReply ? '回复已发布' : '评论已发布');
            /**
             * V2.1.8：发布成功后直接把这条插进列表，**不再整页 refresh**。
             *
             * 服务端的评论列表有缓存 / 审核延迟，刚发的回复经常要几秒才出现在 reply/reply 里；
             * 原先「回复完立刻 refreshSub」会把列表换回没有新回复的旧数据，看起来就是「回复后不显示」。
             * 现在先本地落一条（rpid 用 local_ 前缀，仅本次会话有效），下次手动刷新时自然被服务端数据替换。
             */
            if (isReply) {
                this.appendLocalReply(text, pictures, rootRpid, parentRpid, targetName);
            }
            else {
                this.appendLocalComment(text, pictures);
            }
        }
        catch (err) {
            this.toast(err instanceof Error ? err.message : '发布失败');
        }
        finally {
            this.composerSending = false;
        }
    }
    /** 本地构造「我」的一条评论（发布成功后的即时展示用） */
    private buildLocalComment(text: string, pictures: Array<CommentPicture>): VideoComment {
        const me: UserProfile = AuthService.current();
        const item: VideoComment = new VideoComment();
        item.rpid = `local_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
        item.mid = me.mid;
        item.name = me.name.length > 0 ? me.name : '我';
        item.face = me.face;
        item.level = me.level;
        item.message = text;
        item.ctime = Math.floor(Date.now() / 1000);
        item.pictures = pictures;
        item.fromUp = me.mid > 0 && me.mid === this.detail.authorMid;
        item.liked = false;
        return item;
    }
    /** 顶层评论即时插入：放在置顶之后、普通列表之前 */
    private appendLocalComment(text: string, pictures: Array<CommentPicture>): void {
        const item: VideoComment = this.buildLocalComment(text, pictures);
        const list: Array<VideoComment> = this.comments.slice();
        let at: number = 0;
        while (at < list.length) {
            const current: VideoComment = list[at];
            const pinnedTop: boolean = current.isUpTop ||
                (this.pinnedComment !== null && current.rpid === this.pinnedComment.rpid);
            if (!pinnedTop) {
                break;
            }
            at++;
        }
        list.splice(at, 0, item);
        this.comments = list;
        this.commentTotal = this.commentTotal + 1;
        this.commentLoaded = true;
        this.scrollToComment(item.rpid);
    }
    /** 楼中楼回复即时插入：挂在被回复的那条下面，回复数与总数同步 +1 */
    private appendLocalReply(text: string, pictures: Array<CommentPicture>, rootRpid: string, parentRpid: string, targetName: string): void {
        if (this.subRoot !== rootRpid) {
            // 用户发完已经收起 / 切了楼层：不硬塞，下次展开时服务端会带出来
            return;
        }
        const item: VideoComment = this.buildLocalComment(text, pictures);
        item.parentRpid = parentRpid.length > 0 ? parentRpid : rootRpid;
        item.replyToName = targetName;
        const list: Array<VideoComment> = this.subComments.slice();
        list.push(item);
        this.subComments = list;
        this.subTotal = this.subTotal + 1;
        this.subEnd = false;
        for (let i = 0; i < this.comments.length; i++) {
            if (this.comments[i].rpid === rootRpid) {
                this.comments[i].rcount = this.comments[i].rcount + 1;
            }
        }
        this.comments = this.comments.slice();
    }
    /** 载入评论：reset = true 从第一页重来，否则续接游标 */
    /**
     * 把消息定位到的那条评论贴回列表首位（V2.1.6）。
     *
     * 已存在就把它挪到最前（而不是复制一份），不存在才插入。
     */
    /**
     * 把置顶评论贴回列表首位（V2.1.7）。
     *
     * 排序只影响普通评论；UP 置顶始终在最前，且和分页、定位评论互不重复。
     * 优先级：消息定位评论 > UP 置顶 > 普通列表。
     */
    private withPinned(list: Array<VideoComment>): Array<VideoComment> {
        const out: Array<VideoComment> = [];
        const seen: Map<string, boolean> = new Map<string, boolean>();
        const pinned: VideoComment | null = this.pinnedComment;
        if (pinned !== null && pinned.rpid.length > 0 && !seen.has(pinned.rpid)) {
            seen.set(pinned.rpid, true);
            out.push(pinned);
        }
        for (let i = 0; i < this.commentPinned.length; i++) {
            const top: VideoComment = this.commentPinned[i];
            if (top.rpid.length === 0 || seen.has(top.rpid)) {
                continue;
            }
            seen.set(top.rpid, true);
            out.push(top);
        }
        for (let i = 0; i < list.length; i++) {
            const item: VideoComment = list[i];
            if (item.rpid.length === 0 || seen.has(item.rpid)) {
                continue;
            }
            seen.set(item.rpid, true);
            out.push(item);
        }
        return out;
    }
    private async loadComments(reset: boolean): Promise<void> {
        if (this.commentsLoading) {
            return;
        }
        if (!reset && this.commentEnd) {
            return;
        }
        this.commentsLoading = true;
        this.commentsError = '';
        try {
            const feed: CommentFeed = await CommentService.list(this.detail.aid, this.commentSort, reset ? '' : this.commentCursor);
            const items: Array<VideoComment> = this.filterHidden(CommentService.markUpper(feed.items, this.detail.authorMid));
            const pinnedItems: Array<VideoComment> = this.filterHidden(CommentService.markUpper(feed.pinned, this.detail.authorMid));
            if (reset) {
                this.commentPinned = pinnedItems;
            }
            else if (this.commentPinned.length === 0 && pinnedItems.length > 0) {
                // 首页请求失败后再翻页时也能补上置顶
                this.commentPinned = pinnedItems;
            }
            if (feed.total > 0) {
                this.commentTotal = feed.total;
            }
            this.commentCursor = feed.cursor;
            this.commentEnd = feed.isEnd || feed.items.length === 0;
            if (reset) {
                this.comments = this.withPinned(items);
            }
            else {
                const merged: Array<VideoComment> = this.comments.slice();
                for (let i = 0; i < items.length; i++) {
                    merged.push(items[i]);
                }
                this.comments = this.withPinned(merged);
            }
        }
        catch (err) {
            this.commentsError = err instanceof Error ? err.message : '评论加载失败';
        }
        finally {
            this.commentsLoading = false;
            this.commentLoaded = true;
        }
    }
    /** 下拉刷新：忽略已翻页状态，从第一页重拉（排序不变），方便看到最新评论 */
    private async refreshComments(): Promise<void> {
        if (this.commentsLoading) {
            // 已有请求在跑：别再叠一个，直接收起转圈，避免两份响应互相覆盖
            this.commentRefreshing = false;
            return;
        }
        this.commentCursor = '';
        this.commentEnd = false;
        this.commentLoaded = true;
        await this.loadComments(true);
        this.commentRefreshing = false;
        if (this.commentsError.length > 0) {
            this.toast(this.commentsError);
        }
    }
    /** 切换排序方式：换到新排序时重新从第一页拉取 */
    private switchSort(sort: number): void {
        if (this.commentSort === sort) {
            return;
        }
        this.commentSort = sort;
        this.resetComments();
        this.loadComments(true);
    }
    /** 工具行 / 滑动切换三版块：两者都改 tabIndex，保证文字高亮与 Tabs 同步 */
    private switchTab(index: number): void {
        const clamped: number = index < 0 ? 0 : (index > 2 ? 2 : index);
        if (this.infoTabIndex === clamped) {
            return;
        }
        this.infoTabIndex = clamped;
        this.infoTab = TAB_KEYS[clamped];
        try {
            this.tabsController.changeIndex(clamped);
        }
        catch (err) {
            // Tabs 尚未挂载时忽略
        }
        if (clamped === 1 && !this.commentLoaded) {
            this.loadComments(true);
        }
    }
    private onTabChanged(index: number): void {
        if (index === this.infoTabIndex && this.infoTab === TAB_KEYS[index]) {
            return;
        }
        this.infoTabIndex = index;
        this.infoTab = TAB_KEYS[index];
        if (index === 1 && !this.commentLoaded) {
            this.loadComments(true);
        }
    }
    /** 换视频后回到「简介」版块 */
    private resetTab(): void {
        this.infoTabIndex = 0;
        this.infoTab = TAB_KEYS[0];
        try {
            this.tabsController.changeIndex(0);
        }
        catch (err) {
            // Tabs 未挂载（加载中）时忽略
        }
    }
    /** 评论数：接口拿到总数用它，否则退回视频详情里的文案 */
    private commentCountText(): string {
        if (this.commentTotal > 0) {
            return plainCount(this.commentTotal);
        }
        const text: string = this.detail.replyText;
        return text.length > 0 ? text : '0';
    }
    private onSurfaceReady(): void {
        const surfaceId: string = this.xController.getXComponentSurfaceId();
        console.info(`MuLiVideo surface ready tail=${surfaceId.length > 6 ? surfaceId.slice(-6) : surfaceId} page=${this.pipPageId}`);
        if (surfaceId.length === 0) {
            this.waitForSurface();
            return;
        }
        this.player.attachSurface(surfaceId);
    }
    /** 兜底：每 100ms 试取一次 surfaceId，最多 30 次（约 3 秒） */
    private waitForSurface(): void {
        if (this.surfaceWatch >= 30) {
            return;
        }
        this.surfaceWatch += 1;
        setTimeout(() => {
            const surfaceId: string = this.xController.getXComponentSurfaceId();
            if (surfaceId.length > 0) {
                this.player.attachSurface(surfaceId);
            }
            else {
                this.waitForSurface();
            }
        }, 100);
    }
    private async togglePlay(): Promise<void> {
        if (this.playerLocked) {
            return;
        }
        if (this.playError.length === 0) {
            // V2.1.9：记录用户主动暂停意图，供所有自动续播路径判断是否该保持暂停
            this.setUserPaused(this.player.isPlaying);
            // V2.2.3：手动起播模式下，用户点了播放 / 双击播放，等待态立刻结束（不等 playing 回调）
            if (!this.player.isPlaying) {
                this.manualPending = false;
            }
            await this.player.toggle();
            this.showControls();
        }
    }
    private formatMs(ms: number): string {
        const total: number = Math.floor(ms / 1000);
        return durationText(total);
    }
    /** 控制条：显示并重置自动隐藏计时。手势 / 点按都会调用 */
    private showControls(): void {
        if (this.playerLocked) {
            this.controlsVisible = false;
            return;
        }
        this.controlsVisible = true;
        if (this.controlTimer !== -1) {
            clearTimeout(this.controlTimer);
        }
        this.controlTimer = setTimeout(() => {
            // 拖动 / 长按 / 滑动中不隐藏
            // V2.2.3：非自动播放模式下，等用户点播放（manualPending）和暂停态都保持控制条可见 ——
            // 否则左侧的播放 / 暂停按钮刚露一下就收走，用户想手动起播还得先点一下屏幕。
            const manualHold: boolean = !this.autoAllowed && this.started && this.playError.length === 0
                && (this.manualPending || !this.playing);
            if (!this.dragging && this.gestureMode.length === 0 && !this.holdSpeedActive && !manualHold) {
                this.controlsVisible = false;
            }
            this.controlTimer = -1;
        }, CONTROL_HIDE_MS);
    }
    private toggleControls(): void {
        if (this.playerLocked) {
            return;
        }
        if (this.controlsVisible) {
            if (this.controlTimer !== -1) {
                clearTimeout(this.controlTimer);
                this.controlTimer = -1;
            }
            this.controlsVisible = false;
        }
        else {
            this.showControls();
        }
    }
    private showHud(text: string): void {
        this.hudText = text;
        this.hudVisible = true;
        if (this.hudTimer !== -1) {
            clearTimeout(this.hudTimer);
        }
        this.hudTimer = setTimeout(() => {
            this.hudVisible = false;
            this.hudTimer = -1;
        }, HUD_HIDE_MS);
    }
    /** V2.2.3 补充：切换全屏锁定。锁定时隐藏控制条、屏蔽手势；只留锁定图标用于解锁 */
    private togglePlayerLock(): void {
        this.playerLocked = !this.playerLocked;
        if (this.playerLocked) {
            if (this.controlTimer !== -1) {
                clearTimeout(this.controlTimer);
                this.controlTimer = -1;
            }
            this.controlsVisible = false;
        }
        else {
            this.showControls();
        }
    }
    /** V2.2.3 补充：全屏锁定按钮（按设置里的「全屏模式锁定位置」贴左 / 右侧居中） */
    fullscreenLockButton(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.fullscreen && (this.controlsVisible || this.playerLocked)) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width(36);
                        Row.height(36);
                        Row.justifyContent(FlexAlign.Center);
                        Row.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Row.borderRadius(18);
                        Row.position({
                            x: this.prefs.lockPos === 1 ? this.surfaceWidth - 48 : 12,
                            y: Math.max(0, this.surfaceHeight / 2 - 18)
                        });
                        Row.onClick(() => {
                            this.togglePlayerLock();
                        });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create(this.playerLocked ? { "id": 125832253, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 125832249, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(18);
                        SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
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
    }
    private async enterFullscreen(): Promise<void> {
        this.fullscreen = true;
        this.playerLocked = false;
        try {
            const win: window.Window = await window.getLastWindow(this.context());
            await win.setPreferredOrientation(window.Orientation.LANDSCAPE);
            await win.setWindowSystemBarEnable([]);
        }
        catch (err) {
            console.warn(`MuLiVideo fullscreen failed: ${String(err)}`);
        }
    }
    /** 竖屏连播里点「全屏」：切成横屏全屏播放，退出时回到连播（而不是普通播放页） */
    private async enterFullscreenFromPortrait(): Promise<void> {
        if (this.fullscreen) {
            return;
        }
        this.fullscreenFromPortrait = true;
        // 全屏沿用普通播放页那套控制条，连播的浮层与拖动位移先收掉
        this.portraitMode = false;
        this.resetPortraitSwitchState();
        this.controlsVisible = true;
        await this.enterFullscreen();
        this.showControls();
    }
    private async restorePortrait(): Promise<void> {
        if (!this.fullscreen) {
            return;
        }
        this.fullscreen = false;
        this.playerLocked = false;
        const backToPortrait: boolean = this.fullscreenFromPortrait;
        this.fullscreenFromPortrait = false;
        try {
            const win: window.Window = await window.getLastWindow(this.context());
            await win.setWindowSystemBarEnable(['status']);
            await win.setPreferredOrientation(window.Orientation.PORTRAIT);
        }
        catch (err) {
            console.warn(`MuLiVideo restore failed: ${String(err)}`);
        }
        if (backToPortrait) {
            // 从连播进来的全屏：退出来要回到连播
            this.portraitMode = true;
            this.resetPortraitSwitchState();
            this.showControls();
            this.prefetchNextPortrait();
        }
        setTimeout(() => {
            this.syncCanvasSize();
        }, 320);
    }
    /**
     * 横屏（普通播放页）/ 横屏全屏里按返回：**一步到位**——起画中画小窗，同时把本页退掉，
     * 小窗和播放器交给 PiPHost 接着放（用户自己拖掉小窗即结束）。
     *
     * 小窗刚被用户关掉时（pipSuppressed）这一次返回必须真的退出，
     * 否则「返回 → 起小窗 → 关小窗 → 返回」会一直打转，退不出播放页。
     */
    private backToPiP(): void {
        // 小窗已经在放：直接退页，窗口由 PiPHost 接着托管
        if (this.pipActive || this.pipStarting) {
            this.pipSuppressed = false;
            this.popAfterPiP(6);
            return;
        }
        if (this.pipSuppressed) {
            this.pipSuppressed = false;
            if (this.fullscreen) {
                this.restorePortrait();
                return;
            }
            if (this.portraitMode) {
                this.portraitMode = false;
                this.syncCanvasSize();
                return;
            }
            // V2.2.3：普通播放页（横屏）里小窗被用户关掉过，这一次返回就是真的退出，不再反复起窗
            this.leaveNormally();
            return;
        }
        this.enterPiP();
        // 等窗口真正起来再退页：起窗只要几百毫秒，失败就留在本页，别把播放一起关掉
        this.popAfterPiP(10);
    }
    /** 不保留小窗、直接离开播放页：先停声再出栈 */
    private leaveNormally(): void {
        this.pauseForLeave();
        if (this.pathStack !== undefined) {
            this.pathStack.pop();
        }
    }
    /** 横屏（普通播放页）按返回：小窗可用就起小窗再退到上一页（推荐页），否则照旧直接退出 */
    private backFromNormalPage(): void {
        if (this.pipEnabled && PiPWindow.isPiPEnabled() && this.videoParam.bvid.length > 0) {
            this.backToPiP();
            return;
        }
        this.leaveNormally();
    }
    /**
     * 竖屏连播按返回（V2.2.3）：只退一级 —— 回到这条视频的「横屏」即普通播放页（16:9 常规排版），
     * 不退出页面、不起小窗；到了普通播放页再按返回才 backFromNormalPage() → 小窗 + 回推荐页。
     */
    private exitPortraitToNormal(): void {
        this.portraitMode = false;
        this.resetPortraitSwitchState();
        setTimeout(() => {
            this.syncCanvasSize();
        }, 60);
        this.showControls();
    }
    /** 等到小窗真的起来再退本页；起窗失败则原地不动 */
    private popAfterPiP(tries: number): void {
        if (this.pipStarting && tries > 0) {
            setTimeout(() => {
                this.popAfterPiP(tries - 1);
            }, 150);
            return;
        }
        if (!this.pipActive) {
            return;
        }
        if (this.pathStack !== undefined) {
            this.pathStack.pop();
        }
    }
    private onBack(): void {
        if (this.fullscreen) {
            // V2.2.3：全屏返回只退一级 —— 回到进入全屏前的普通播放页 / 竖屏连播，
            // 再按返回才走后续的「竖屏 → 普通页 → 小窗 + 推荐页」层次
            this.restorePortrait();
            return;
        }
        if (this.portraitMode) {
            // 设置面板开着时，返回键先收面板，再按一次才回到横屏（普通播放页）
            if (this.sheetVisible && this.sheetKind === SHEET_SETTINGS) {
                this.closeSheet();
                return;
            }
            // V2.2.3：竖屏模式的返回只退一级 —— 回到这条视频的横屏（普通播放页），不退出页面、不起小窗；
            // 到了横屏再按返回才走 backFromNormalPage()：退出到推荐页并打开小窗。
            this.exitPortraitToNormal();
            return;
        }
        // V2.2.3：横屏（普通播放页）返回 = 退出到推荐页并打开小窗（小窗不可用时仍直接退出）
        this.backFromNormalPage();
    }
    /** 离开播放页（回上一级）时立刻停声，别等页面销毁或兜底看门狗 */
    private pauseForLeave(): void {
        this.leavingPage = true;
        this.pageVisible = false;
        this.hiddenAtMs = Date.now();
        this.clearHiddenWatchdog();
        this.stopDanmakuLoop();
        // 小窗已经在放：这是「带着小窗退页」，播放器要交给 PiPHost 继续放，不能停
        if (this.pipActive || this.pipStarting) {
            return;
        }
        this.player.pause();
        this.disarmPiPAutoStart();
        this.stopBackgroundTask();
    }
    /** 竖屏偏好设置「减推视频」（V2.2.3 二次补充）：记录到首页减推列表并广播刷新，移出下方相关推荐 */
    private reduceCurrentVideo(): void {
        const bvid: string = this.videoParam.bvid;
        if (bvid.length === 0) {
            this.toast('暂无减推目标');
            return;
        }
        const raw: string = AppStorage.get<string>('muli_reducedVideos') ?? '';
        const all: Array<string> = raw.length > 0 ? raw.split(',') : [];
        if (all.indexOf(bvid) < 0) {
            all.push(bvid);
            AppStorage.setOrCreate('muli_reducedVideos', all.join(','));
        }
        AppStorage.setOrCreate('muli_reducedTick', (AppStorage.get<number>('muli_reducedTick') ?? 0) + 1);
        const rest: Array<VideoCard> = [];
        for (let i = 0; i < this.recommendList.length; i++) {
            if (this.recommendList[i].bvid !== bvid) {
                rest.push(this.recommendList[i]);
            }
        }
        this.recommendList = rest;
        this.toast('已减少这类推荐');
    }
    /** 竖屏顶部「分享」：调起系统分享面板，把标题 + b 站链接作为纯文本分享出去 */
    private async shareVideo(): Promise<void> {
        try {
            const title: string = this.detail.title.length > 0 ? this.detail.title : '沐哩视频';
            const bvid: string = this.detail.bvid;
            const content: string = bvid.length > 0
                ? `${title} https://www.bilibili.com/video/${bvid}` : title;
            const record: systemShare.SharedRecord = {
                utd: uniformTypeDescriptor.UniformDataType.PLAIN_TEXT,
                title: title,
                content: content
            };
            const data: systemShare.SharedData = new systemShare.SharedData(record);
            const controller: systemShare.ShareController = new systemShare.ShareController(data);
            await controller.show(this.context(), {
                previewMode: systemShare.SharePreviewMode.DEFAULT,
                selectionMode: systemShare.SelectionMode.SINGLE
            });
        }
        catch (err) {
            console.warn(`MuLiVideo share failed: ${String(err)}`);
            this.toast('分享未完成');
        }
    }
    private toast(text: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: text, duration: 1600 });
        }
        catch (err) {
            // 忽略
        }
    }
    // ---------------- 手势：亮度 / 音量 / 快进快退 / 长按倍速 ----------------
    private gestureZone(event: GestureEvent): string {
        const localX: number = event.fingerList.length > 0 ? event.fingerList[0].localX : this.surfaceWidth / 2;
        const localY: number = event.fingerList.length > 0 ? event.fingerList[0].localY : this.surfaceHeight / 2;
        // 竖屏连播：视频区固定铺满，按上下半分区。
        // 下半 50%（全宽）：上下切换视频；上半 50%：左 20% 亮度 / 右 20% 音量，中间盲区。
        if (this.portraitMode && !this.fullscreen) {
            if (localY >= this.surfaceHeight / 2) {
                return 'portraitSwitch';
            }
            const portraitBound: number = this.surfaceWidth * PORTRAIT_SIDE_ZONE_RATIO;
            if (localX < portraitBound) {
                return 'brightness';
            }
            if (localX > this.surfaceWidth - portraitBound) {
                return 'volume';
            }
            return 'center';
        }
        // 全屏锁定图标所在的那条边留 52vp 不接亮度 / 音量手势，避免拖到图标时误触发（V2.2.3 补充）
        if (this.fullscreen) {
            const lockEdge: number = 52;
            if (this.prefs.lockPos === 1 ? localX > this.surfaceWidth - lockEdge : localX < lockEdge) {
                return 'center';
            }
        }
        // 其它模式（普通竖屏 / 全屏）保持原判定：左 35% 亮度 / 右 35% 音量，中间盲区。
        const bound: number = this.surfaceWidth * SIDE_ZONE_RATIO;
        if (localX < bound) {
            return 'brightness';
        }
        if (localX > this.surfaceWidth - bound) {
            return 'volume';
        }
        return 'center';
    }
    private async onVerticalStart(event: GestureEvent): Promise<void> {
        // 切换动画进行中忽略新手势，避免动画未完又叠加位移
        if (!this.prefs.quickGestures || this.portraitSwitching || this.playerLocked) {
            return;
        }
        const zone: string = this.gestureZone(event);
        // 竖屏连播下半屏由 gestureZone 直接判为 portraitSwitch（上下拖动切换视频），
        // 不初始化亮度/音量；上半屏左右两侧仍走原亮度/音量，中间盲区空处理。
        // 与水平快进、单击双击、长按都互不干扰。
        if (zone === 'portraitSwitch') {
            this.gestureMode = 'portraitSwitch';
            this.portraitDragY = 0;
            // 预取没备好就现场补一次：多数情况下换完上一条就已经备好了
            if (this.portraitPrefetch === null) {
                this.prefetchNextPortrait();
            }
            return;
        }
        this.gestureMode = zone;
        try {
            const manager: audio.AudioManager = audio.getAudioManager();
            this.startVolume = await manager.getVolume(audio.AudioVolumeType.MEDIA);
        }
        catch (err) {
            this.startVolume = 8;
        }
        try {
            const win: window.Window = await window.getLastWindow(this.context());
            const brightness: number = win.getWindowProperties().brightness;
            if (brightness > 0) {
                this.startBrightness = brightness;
                if (this.originalBrightness < 0) {
                    this.originalBrightness = brightness;
                }
            }
        }
        catch (err) {
            this.startBrightness = 0.5;
        }
        this.showControls();
    }
    private async onVerticalUpdate(event: GestureEvent): Promise<void> {
        if (!this.prefs.quickGestures || this.gestureMode.length === 0 || this.gestureMode === 'center') {
            return;
        }
        const dy: number = event.offsetY;
        // 竖屏下半屏：视频与浮层跟随手指上下移动（跟手），松手再决定切换或回弹。
        // 向下拖动只给 0.35 阻尼并限制在较小范围，作为「取消切换」的反馈。
        if (this.gestureMode === 'portraitSwitch') {
            const limit: number = this.switchShift();
            // 上滑：全程跟手（下一支）；下滑：有历史记录才能跟手回上一条，
            // 已经到头了就只给 0.35 阻尼，手感上是「拉不动」而不是完全没反应。
            if (dy > 0 && this.portraitHistory.length === 0) {
                this.portraitDragY = Math.min(limit * 0.35, dy * 0.35);
            }
            else {
                this.portraitDragY = Math.max(-limit, Math.min(limit, dy));
            }
            return;
        }
        if (this.gestureMode === 'brightness') {
            const brightness: number = Math.max(0.05, Math.min(1, this.startBrightness - dy / 500));
            try {
                const win: window.Window = await window.getLastWindow(this.context());
                await win.setWindowBrightness(brightness);
            }
            catch (err) {
                // 部分设备不允许改窗口亮度
            }
            this.showHud(`亮度 ${Math.round(brightness * 100)}%`);
        }
        else if (this.gestureMode === 'volume') {
            const manager: audio.AudioManager = audio.getAudioManager();
            const maxVolume: number = await manager.getMaxVolume(audio.AudioVolumeType.MEDIA);
            const ceiling: number = maxVolume > 0 ? maxVolume : 15;
            const volume: number = Math.max(0, Math.min(ceiling, Math.round(this.startVolume - dy / 500 * ceiling)));
            try {
                await manager.setVolume(audio.AudioVolumeType.MEDIA, volume);
            }
            catch (err) {
                // 忽略
            }
            this.showHud(`音量 ${volume}/${ceiling}`);
        }
    }
    private onVerticalEnd(event?: GestureEvent): void {
        // 竖屏下半屏：松手按「位移 + 甩动速度」决定——向上滑到下一个、向下滑回上一个，
        // 都不够就回弹。位移基准是画面盒高度（≈210~470vp），取 22%、夹在 30~60vp，
        // 短滑几十 vp 就能切换；位移不够但甩得快（≥780 vp/s）同样算数。
        if (this.gestureMode === 'portraitSwitch') {
            const dy: number = event !== undefined ? event.offsetY : 0;
            const velocity: number = event !== undefined ? event.velocityY : 0;
            this.gestureMode = '';
            this.hudVisible = false;
            const limit: number = this.switchShift();
            const trigger: number = Math.max(30, Math.min(PORTRAIT_SWITCH_TRIGGER_VP, limit * 0.22));
            const flick: boolean = Math.abs(velocity) >= PORTRAIT_SWITCH_VELOCITY;
            const goUp: boolean = dy < 0 && (dy <= -trigger || flick);
            const goDown: boolean = dy > 0 && this.portraitHistory.length > 0 && (dy >= trigger || flick);
            if (goUp) {
                this.runPortraitSwitch(-1);
            }
            else if (goDown) {
                this.runPortraitSwitch(1);
            }
            else {
                this.animatePortraitY(0, PORTRAIT_SLIDE_OUT_MS);
            }
            return;
        }
        this.gestureMode = '';
        this.showControls();
    }
    /** 竖屏连播：把视频/浮层位移动画到目标值，返回 Promise 便于串联滑出 → 切换 → 滑入 */
    private animatePortraitY(target: number, duration: number): Promise<void> {
        return new Promise<void>((resolve: () => void) => {
            try {
                this.getUIContext().animateTo({
                    duration: duration,
                    curve: Curve.EaseOut,
                    onFinish: () => {
                        resolve();
                    }
                }, () => {
                    this.portraitDragY = target;
                });
            }
            catch (err) {
                this.portraitDragY = target;
                resolve();
            }
        });
    }
    /**
     * 竖屏连播：画面盒里的内容滑出去 → 换源 → 新画面就地接上。
     *
     * direction = -1 上滑（下一个），+1 下滑（上一个）。
     * 换源前先把旧视频暂停：否则旧视频的音频会跟着漂在新画面上（用户反馈的「音频还是上一个视频的」）。
     * 换源优先用预热好的结果，正常情况松手后几百毫秒就能出画。
     *
     * 位移基准是「画面盒高度」而不是整屏：滑到底时目标封面正好落进画面盒，
     * 这时把位移归零、换成新视频就行，不需要再反向滑一遍，也不会整屏闪一张封面。
     */
    private async runPortraitSwitch(direction: number, auto: boolean = false): Promise<void> {
        if (this.portraitSwitching) {
            return;
        }
        this.portraitSwitching = true;
        const h: number = this.switchShift();
        const before: PortraitEntry = new PortraitEntry(new VideoOpenParam(this.videoParam.bvid, this.videoParam.aid, this.videoParam.cid), this.detail.cover);
        const beforeBvid: string = this.videoParam.bvid;
        // 1) 先停掉旧视频：静音比画面晚一步会让人以为切错片
        this.player.pause();
        // 2) 当前画面滑出画面盒（目标封面正好滑进来）
        // V2.2.2 补充：要前进回刚才那条时，滑出期间先亮出它的封面（applyPrevPortrait 清过 next cover）
        if (direction < 0 && this.portraitForward.length > 0 &&
            Date.now() - this.portraitEnterAt <= PORTRAIT_FORWARD_TTL_MS) {
            const forwardCover: string = this.portraitForward[this.portraitForward.length - 1].cover;
            if (forwardCover.length > 0) {
                this.portraitNextCover = forwardCover;
            }
        }
        await this.animatePortraitY(direction < 0 ? -h : h, PORTRAIT_SLIDE_OUT_MS);
        // 3) 换源（画面盒里此刻露的是目标视频的封面，不是黑屏）
        let switched: boolean = false;
        if (direction < 0) {
            switched = await this.applyNextPortrait(before, auto);
        }
        else {
            switched = await this.applyPrevPortrait();
        }
        // 4) 失败：把原视频拉回画面盒
        if (!switched) {
            if (this.videoParam.bvid !== beforeBvid) {
                this.videoParam = before.param;
                await this.loadDetail();
            }
            else {
                this.player.play();
            }
            await this.animatePortraitY(0, PORTRAIT_SLIDE_IN_MS);
            this.toast('切换失败，已返回');
            this.portraitSwitching = false;
            return;
        }
        // 5) 新视频就地接上：位移归零，画面盒里换成的正是刚才那张封面（detail.cover），像素级无缝
        this.portraitDragY = 0;
        this.portraitNextCover = '';
        this.portraitPrevCover = this.portraitHistory.length > 0
            ? this.portraitHistory[this.portraitHistory.length - 1].cover : '';
        this.portraitSwitching = false;
        // 换完立刻预热下一条，下一次上滑才不会又等几秒
        this.prefetchNextPortrait();
    }
    /** 上滑切到下一条：优先用预取结果，没有就现场随机取一条 */
    private async applyNextPortrait(before: PortraitEntry, auto: boolean = false): Promise<boolean> {
        /**
         * V2.2.2 补充：前进历史优先。
         *
         * 旧逻辑上滑只认「预取的新一条」：A→B→C 下滑回 B 后，预取在回退时被作废，
         * 再上滑只能现场抽新视频（D）——用户看到的 B 被跳过去了。
         * 现在：回退时把被退掉的视频压入前进栈；5 秒内再上滑就弹栈回到它。
         */
        if (!auto && this.portraitForward.length > 0 &&
            Date.now() - this.portraitEnterAt <= PORTRAIT_FORWARD_TTL_MS) {
            const target: PortraitEntry | undefined = this.portraitForward.pop();
            if (target !== undefined && target.param.bvid.length > 0 && target.param.bvid !== before.param.bvid) {
                this.portraitPrefetch = null;
                this.portraitPrefetchBvid = '';
                this.portraitNextCover = target.cover;
                this.portraitHistory.push(before);
                this.portraitPrevCover = before.cover;
                this.videoParam = new VideoOpenParam(target.param.bvid, target.param.aid, target.param.cid);
                await this.loadDetail(null, true);
                return this.videoParam.bvid === target.param.bvid && this.detail.bvid.length > 0 &&
                    this.playError.length === 0;
            }
        }
        // 自动连播 / 前进历史已过期：之后上滑一律取新视频
        this.portraitForward = [];
        let prefetched: PortraitPrefetch | null = this.portraitPrefetch;
        this.portraitPrefetch = null;
        this.portraitPrefetchBvid = '';
        // V2.1.9 合集循环：手动上滑(auto=false)要跳出合集进新视频，
        // 但预热里备的是合集下一集——作废它，走现场随机的新视频。
        if (!auto && this.prefs.portraitPlayMode === 3 && prefetched !== null && prefetched.kind === 'season') {
            prefetched = null;
        }
        // 注意：这里不清 portraitNextCover —— 换源期间画面盒里正显示着这张封面，清了会闪黑
        if (prefetched !== null) {
            this.portraitHistory.push(before);
            this.portraitPrevCover = before.cover;
            this.videoParam = prefetched.param;
            await this.loadDetail(prefetched);
            return this.videoParam.bvid === prefetched.param.bvid && this.detail.bvid.length > 0 &&
                this.playError.length === 0;
        }
        const beforeBvid: string = this.videoParam.bvid;
        await this.playRandomNext();
        if (this.videoParam.bvid === beforeBvid) {
            return false;
        }
        this.portraitHistory.push(before);
        this.portraitPrevCover = before.cover;
        return this.playError.length === 0;
    }
    /** 下滑回到上一条 */
    private async applyPrevPortrait(): Promise<boolean> {
        if (this.portraitHistory.length === 0) {
            return false;
        }
        const entry: PortraitEntry | undefined = this.portraitHistory.pop();
        if (entry === undefined || entry.param.bvid.length === 0) {
            return false;
        }
        // V2.2.2 补充：被回退掉的当前视频压入前进栈——短时间内再上滑要回到它，而不是抽新的
        if (this.videoParam.bvid.length > 0 && this.videoParam.bvid !== entry.param.bvid) {
            this.portraitForward.push(new PortraitEntry(new VideoOpenParam(this.videoParam.bvid, this.videoParam.aid, this.videoParam.cid), this.detail.cover));
        }
        // 预热的是「随机下一条」，回退后已经不成立了，直接作废
        this.portraitPrefetch = null;
        this.portraitPrefetchBvid = '';
        this.portraitNextCover = '';
        // portraitPrevCover 留给切换动画当预览，切完由 runPortraitSwitch 重置为新的历史栈顶
        this.videoParam = entry.param;
        await this.loadDetail(null, true);
        return this.videoParam.bvid === entry.param.bvid && this.playError.length === 0;
    }
    /**
     * 竖屏连播：后台预热下一条（详情 + 取流）。
     *
     * 上滑黑屏的根因是「松手之后才去请求详情和播放地址」，网络 + prepare 三五秒就过去了。
     * 这里在当前视频开始播之后就先把下一条备好，松手时只剩一次 setSource。
     */
    private async prefetchNextPortrait(): Promise<void> {
        if (!this.portraitMode || this.fullscreen) {
            return;
        }
        if (this.portraitPrefetching || this.portraitPrefetch !== null) {
            return;
        }
        const pmode: number = this.prefs.portraitPlayMode;
        // V2.1.9：合集连播(2)/合集循环(3)优先取合集的下一集；其余（含默认随机连播1）走信息流随机。
        let seasonEp: SeasonEpisode | null = null;
        if ((pmode === 2 || pmode === 3) && this.detail.season !== null) {
            const eps: Array<SeasonEpisode> = this.detail.season.episodes;
            const idx: number = this.detail.season.indexOf(this.videoParam.bvid);
            if (eps.length > 1 && idx >= 0) {
                if (idx + 1 < eps.length) {
                    seasonEp = eps[idx + 1];
                }
                else if (pmode === 3) {
                    // 合集循环：末集之后回到第 0 集（用户手动上滑跳过合集，走 applyNextPortrait 的 breakout）
                    seasonEp = eps[0];
                }
                // 合集连播在末集：seasonEp 保持 null → 落到随机新视频，即「播完后自动进入下一个新视频」
            }
        }
        this.portraitPrefetching = true;
        try {
            let bvid: string = '';
            let aid: number = 0;
            let cid: number = 0;
            let kind: string = 'random';
            if (seasonEp !== null) {
                bvid = seasonEp.bvid;
                aid = seasonEp.aid;
                cid = seasonEp.cid;
                kind = 'season';
            }
            else {
                // 竖屏是刷视频的场景：下一条从首页信息流里随机挑（什么分区都可能），
                // 不再跟着当前视频找相似——那样会越刷越窄，和「竖屏连播」的预期相反
                const cards: Array<VideoCard> = await RecommendService.feedPool(20);
                const blocked: Array<string> = PlayerPrefs.keywords(this.prefs.filterRecommend);
                const pool: Array<VideoCard> = [];
                for (let i = 0; i < cards.length; i++) {
                    if (cards[i].bvid.length > 0 && cards[i].bvid !== this.videoParam.bvid &&
                        !PlayerPrefs.hitKeyword(cards[i].title, blocked)) {
                        pool.push(cards[i]);
                    }
                }
                const picked: VideoCard | null = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : null;
                if (picked === null) {
                    return;
                }
                bvid = picked.bvid;
                aid = picked.aid;
                cid = picked.cid;
            }
            if (bvid.length === 0) {
                return;
            }
            const info: VideoDetail = await VideoService.detail(bvid, aid);
            if (info.bvid.length === 0) {
                return;
            }
            const useCid: number = cid > 0 ? cid : info.cid;
            const source: PlaySource = await VideoService.playSource(info.bvid, useCid, info.aid, this.prefs.quality);
            if (source.url.length === 0) {
                return;
            }
            // 期间可能已经退出连播 / 已经切走：目标还成立才收下
            if (!this.portraitMode || this.fullscreen || this.portraitPrefetch !== null) {
                return;
            }
            const target: PortraitPrefetch = new PortraitPrefetch(new VideoOpenParam(info.bvid, info.aid, useCid), info, source);
            target.kind = kind;
            this.portraitPrefetch = target;
            this.portraitPrefetchBvid = info.bvid;
            this.portraitNextCover = info.cover.length > 0 ? info.cover
                : (seasonEp !== null ? seasonEp.cover : '');
        }
        catch (err) {
            console.warn(`MuLiVideo prefetch ignored: ${String(err)}`);
        }
        finally {
            this.portraitPrefetching = false;
        }
    }
    /** 退出连播 / 换片时把预热与切换相关的临时状态清干净 */
    private resetPortraitSwitchState(): void {
        // 退出连播 / 换片：设置面板一并收起，避免下次进连播还挂着
        if (this.sheetVisible && this.sheetKind === SHEET_SETTINGS) {
            this.closeSheet();
        }
        this.portraitDragY = 0;
        this.portraitPrefetch = null;
        this.portraitPrefetchBvid = '';
        this.portraitPrefetching = false;
        this.portraitHistory = [];
        this.portraitForward = [];
        this.portraitEnterAt = 0;
        this.portraitNextCover = '';
        this.portraitPrevCover = '';
    }
    private restoreBrightness(): void {
        if (this.originalBrightness < 0) {
            return;
        }
        const brightness: number = this.originalBrightness;
        this.originalBrightness = -1;
        window.getLastWindow(this.context()).then((win: window.Window): void => {
            win.setWindowBrightness(brightness).catch((): void => {
                // 忽略
            });
        }).catch((): void => {
            // 忽略
        });
    }
    /** 左右滑动：每 60vp 一档 5s，松手（离开屏幕）才真正跳转 */
    private onSeekStart(): void {
        if (!this.prefs.quickGestures || this.playerLocked) {
            return;
        }
        this.gestureMode = 'seek';
        this.seekBaseMs = this.positionRawMs;
        this.seekPreviewMs = this.positionRawMs;
        this.seekSteps = 0;
        this.showControls();
    }
    private onSeekUpdate(event: GestureEvent): void {
        if (!this.prefs.quickGestures || this.gestureMode !== 'seek') {
            return;
        }
        const steps: number = Math.trunc(event.offsetX / SEEK_STEP_VP);
        if (steps === this.seekSteps) {
            return;
        }
        this.seekSteps = steps;
        const duration: number = this.durationMs;
        this.seekPreviewMs = Math.max(0, Math.min(this.seekBaseMs + steps * SEEK_STEP_MS, duration > 0 ? duration : this.seekBaseMs + steps * SEEK_STEP_MS));
        const forward: boolean = steps > 0;
        this.showHud(`${forward ? '快进' : '快退'} ${this.formatMs(Math.abs(steps * SEEK_STEP_MS))}`);
    }
    private onSeekEnd(): void {
        if (this.gestureMode === 'seek') {
            if (this.seekSteps !== 0) {
                this.player.seek(this.seekPreviewMs);
                this.positionMs = this.seekPreviewMs;
                this.positionRawMs = this.seekPreviewMs;
            }
            this.showControls();
        }
        this.gestureMode = '';
    }
    /** 长按：用设置里的默认倍速播放，松手恢复原倍速 */
    private onHoldSpeed(): void {
        if (!this.prefs.quickGestures || !this.started || this.playerLocked) {
            return;
        }
        if (!this.holdSpeedActive) {
            this.holdSpeedActive = true;
            this.player.setSpeed(this.prefs.longPressSpeed);
            this.showHud(`${this.prefs.longPressSpeed.toFixed(2)}x 倍速播放`);
        }
    }
    private onHoldSpeedEnd(): void {
        if (this.holdSpeedActive) {
            this.holdSpeedActive = false;
            this.player.setSpeed(1);
        }
    }
    // ---------------- 播放模式：循环 / 随机连播 / 停止推荐 ----------------
    private onPlayCompleted(): void {
        // V2.1.9：竖屏 / 横屏播放模式各自独立（横屏保持原状）。
        // 竖屏：0 单集循环；1 随机连播（默认，菜单不显示）；2 合集连播；3 合集循环。
        // 合集连播/循环的下一条由 prefetchNextPortrait 按模式预取（末集进新视频或回到第 0 集）。
        if (this.portraitMode) {
            const pmode: number = this.prefs.portraitPlayMode;
            if (pmode === 0) {
                this.playEnded = false;
                // 用串行的「从头重播」而不是 seek(0)+play()：completed 终态下两者会抢时序，进度回不到 0
                this.player.replay();
                this.showHud('单集循环');
                return;
            }
            // 随机连播 / 合集连播 / 合集循环：都按预取好的下一条滑过去。
            // auto=true 让合集循环在「播完自动」时按合集走；手动上滑(auto=false)则跳出合集进新视频。
            this.playEnded = false;
            this.runPortraitSwitch(-1, true);
            return;
        }
        // 横屏原状：0 单集循环 → 从头再放；1 随机连播 → 压栈下一条；2 停止推荐 → 黑屏只留推荐。
        const mode: number = this.prefs.playMode;
        if (mode === 0) {
            this.playEnded = false;
            this.player.replay();
            this.showHud('单集循环');
            return;
        }
        if (mode === 1) {
            this.playEnded = false;
            this.playRandomNext();
            return;
        }
        // 停止推荐：视频区黑屏，只展示推荐内容与「重播视频」
        this.playEnded = true;
        this.showRecommendCard = true;
        this.controlsVisible = true;
        this.loadRecommendCard();
        this.loadRecommendList(this.videoParam.bvid);
    }
    /** 重播刚刚播完的这条：清掉结束态，从头开始 */
    private replayVideo(): void {
        this.playEnded = false;
        this.showRecommendCard = false;
        this.positionMs = 0;
        this.positionRawMs = 0;
        this.lastShownSec = -1;
        this.danmakuSetClock(0);
        this.player.replay();
        this.showControls();
    }
    /** 播完后的推荐卡：取相关推荐里第一条（相关度最高），不再从首页信息流随机抽 */
    private async loadRecommendCard(): Promise<void> {
        try {
            const cards: Array<VideoCard> = await RecommendService.relatedOrFeed(this.videoParam.bvid, 20);
            const blocked: Array<string> = PlayerPrefs.keywords(this.prefs.filterRecommend);
            let picked: VideoCard | null = null;
            for (let i = 0; i < cards.length; i++) {
                if (cards[i].bvid.length > 0 && cards[i].bvid !== this.videoParam.bvid &&
                    !PlayerPrefs.hitKeyword(cards[i].title, blocked)) {
                    picked = cards[i];
                    break;
                }
            }
            if (picked !== null) {
                this.recommendCard = picked;
            }
        }
        catch (err) {
            console.warn(`MuLiVideo recommend card failed: ${String(err)}`);
        }
    }
    private async playRandomNext(): Promise<void> {
        try {
            // 竖屏的「随机」就是真随机：从首页信息流里抽（什么类型都可能）。
            // 横屏播完的连播仍走相关推荐，避免压栈出来的下一条跟当前毫无关系。
            const cards: Array<VideoCard> = this.portraitMode
                ? await RecommendService.feedPool(24)
                : await RecommendService.relatedOrFeed(this.videoParam.bvid, 20);
            const blocked: Array<string> = PlayerPrefs.keywords(this.prefs.filterRecommend);
            const pool: Array<VideoCard> = [];
            for (let i = 0; i < cards.length; i++) {
                if (cards[i].bvid.length > 0 && cards[i].bvid !== this.videoParam.bvid &&
                    !PlayerPrefs.hitKeyword(cards[i].title, blocked)) {
                    pool.push(cards[i]);
                }
            }
            const picked: VideoCard | null = pool.length > 0 ? pool[Math.floor(Math.random() * pool.length)] : null;
            if (picked === null || picked.bvid.length === 0) {
                this.toast('暂无可连播的推荐视频');
                return;
            }
            // 竖屏连播：先在盒子里滑出再换源，无法压栈（要保持跟手连续），仍走原地换源
            if (!this.portraitMode && this.pathStack !== undefined) {
                // 横屏：压一个新播放页，覆盖在当前视频上——返回就能回到上一条，不会直接退到首页
                this.holdSpeedActive = false;
                this.pushChild('video', new VideoOpenParam(picked.bvid, picked.aid, picked.cid));
                return;
            }
            // 竖屏连播：先把目标封面挂到切换垫层上，即使取流慢也不会是一屏纯黑
            if (this.portraitMode && picked.cover.length > 0) {
                this.portraitNextCover = picked.cover;
            }
            this.videoParam = new VideoOpenParam(picked.bvid, picked.aid, picked.cid);
            this.holdSpeedActive = false;
            await this.loadDetail();
        }
        catch (err) {
            this.toast('连播加载失败，请重试');
        }
    }
    /** 点击推荐卡：横屏压栈打开新视频（返回回到当前这条），竖屏连播内原地换源 */
    private openCard(card: VideoCard): void {
        if (card.bvid.length === 0) {
            return;
        }
        this.holdSpeedActive = false;
        if (!this.portraitMode && this.pathStack !== undefined) {
            this.pushChild('video', new VideoOpenParam(card.bvid, card.aid, card.cid));
            return;
        }
        this.briefExpanded = false;
        this.resetTab();
        this.videoParam = new VideoOpenParam(card.bvid, card.aid, card.cid);
        this.loadDetail();
        this.scroller.scrollTo({ xOffset: 0, yOffset: 0 });
    }
    private async onSettingsChanged(key: string, value: number | boolean | string): Promise<void> {
        if (key === 'quality') {
            this.showHud('清晰度已切换，正在重载');
            await this.loadPlayUrl();
        }
        else if (key === 'longPressSpeed' && typeof value === 'number') {
            this.showHud(`长按倍速 ${value.toFixed(2)}x`);
        }
        else if (key === 'danmakuOn') {
            // 设置面板里重新打开：之前关着时没拉列表，这里补一次
            if (value === true && this.danmakuList.length === 0 && this.videoParam.cid > 0) {
                this.loadDanmaku();
            }
        }
        else if (key === 'filterRecommend') {
            // 过滤词改了：下方推荐与结束态推荐卡都按新词重拉
            this.loadRecommendList(this.videoParam.bvid);
            if (this.showRecommendCard) {
                this.loadRecommendCard();
            }
            this.showHud('推荐过滤已更新');
        }
        else if (key === 'filterDanmaku') {
            // 弹幕过滤词是逐帧读取的，清一下屏上已存在的即可立即见效
            this.danmakuActive = [];
            this.showHud('弹幕过滤已更新');
        }
        this.showControls();
    }
    // ---------------- UI ----------------
    topBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.height(PLAYER_BAR_HEIGHT + this.topSafe());
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING, top: 4 + this.topSafe() });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(34);
            Row.height(34);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor(TOP_ICON_CHIP_BG ? { "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            Row.borderRadius(17);
            Row.onClick(() => {
                this.onBack();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125833534, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(20);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 一键回首页：推荐视频层层压栈后，不必一层层返回
            Row.create();
            // 一键回首页：推荐视频层层压栈后，不必一层层返回
            Row.width(34);
            // 一键回首页：推荐视频层层压栈后，不必一层层返回
            Row.height(34);
            // 一键回首页：推荐视频层层压栈后，不必一层层返回
            Row.justifyContent(FlexAlign.Center);
            // 一键回首页：推荐视频层层压栈后，不必一层层返回
            Row.backgroundColor(TOP_ICON_CHIP_BG ? { "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            // 一键回首页：推荐视频层层压栈后，不必一层层返回
            Row.borderRadius(17);
            // 一键回首页：推荐视频层层压栈后，不必一层层返回
            Row.onClick(() => {
                this.goHome();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831533, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(17);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 一键回首页：推荐视频层层压栈后，不必一层层返回
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 分享（调起系统分享面板）
            Row.create();
            // 分享（调起系统分享面板）
            Row.width(34);
            // 分享（调起系统分享面板）
            Row.height(34);
            // 分享（调起系统分享面板）
            Row.justifyContent(FlexAlign.Center);
            // 分享（调起系统分享面板）
            Row.backgroundColor(TOP_ICON_CHIP_BG ? { "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            // 分享（调起系统分享面板）
            Row.borderRadius(17);
            // 分享（调起系统分享面板）
            Row.onClick(() => {
                this.shareVideo();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831499, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(17);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 分享（调起系统分享面板）
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 悬浮窗（xfcb 白色填充，与其他按钮同用 scrim 半透明圆底）
            Row.create();
            // 悬浮窗（xfcb 白色填充，与其他按钮同用 scrim 半透明圆底）
            Row.width(34);
            // 悬浮窗（xfcb 白色填充，与其他按钮同用 scrim 半透明圆底）
            Row.height(34);
            // 悬浮窗（xfcb 白色填充，与其他按钮同用 scrim 半透明圆底）
            Row.justifyContent(FlexAlign.Center);
            // 悬浮窗（xfcb 白色填充，与其他按钮同用 scrim 半透明圆底）
            Row.backgroundColor(TOP_ICON_CHIP_BG ? { "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            // 悬浮窗（xfcb 白色填充，与其他按钮同用 scrim 半透明圆底）
            Row.borderRadius(17);
            // 悬浮窗（xfcb 白色填充，与其他按钮同用 scrim 半透明圆底）
            Row.onClick(() => {
                this.enterPiP();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777265, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.width(18);
            Image.height(18);
            Image.objectFit(ImageFit.Contain);
            Image.draggable(false);
        }, Image);
        // 悬浮窗（xfcb 白色填充，与其他按钮同用 scrim 半透明圆底）
        Row.pop();
        Row.pop();
    }
    /** 状态栏占位：全屏时系统栏已隐藏；不沉浸时那一条由增量色块本身占住，控件不用再让 */
    private topSafe(): number {
        if (this.fullscreen) {
            return 0;
        }
        return this.topImmersive ? this.topInset : 0;
    }
    /** 关闭沉浸时顶部增量条的颜色 */
    private insetColor(): ResourceColor {
        return this.topInsetColor === 1 ? Color.White : Color.Black;
    }
    /** 状态栏文字 / 图标的明暗：压在黑底上用浅色，白色增量条上用深色 */
    private lightStatusBar(): boolean {
        return this.topImmersive || this.topInsetColor === 0;
    }
    /** 设置页改了沉浸 / 增量颜色：立刻同步状态栏图标明暗（窗口属性只在下发时生效） */
    private onTopStyleChanged(): void {
        if (this.fullscreen || this.mainWin === undefined) {
            return;
        }
        this.applyStatusBarContent(this.mainWin, this.lightStatusBar());
    }
    /**
     * 空降片段刻度（V2.2.1）：把片段画在滑轨上。slider 的 selected 色不支持下钻，
     * 所以在 Slider 下方叠一条 2px 的刻度线，按百分比定位到片段区间。
     */
    sbSegmentMarks(trackWidthPercent: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.sbEnabled && this.sponsorSegments.length > 0 && this.durationMs > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const seg = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.width(`${((seg.endMs - seg.startMs) / this.durationMs * 100).toFixed(2)}%`);
                                Column.height(2);
                                Column.backgroundColor(SponsorCategory.color(seg.category));
                                Column.margin({ left: `${(seg.startMs / this.durationMs * 100).toFixed(2)}%` });
                            }, Column);
                            Column.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.sponsorSegments, forEachItemGenFunction, (seg: SponsorSegment) => seg.uuid, false, false);
                    }, ForEach);
                    ForEach.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
    }
    bottomBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // V2.2.3：非自动播放（手动起播）模式下底部控制条改走紧凑样式：少留一行间距、总高收窄，
            // 并在起始时间左侧加「暂停 / 播放」按钮，方便用户手动起播与暂停；双击等原手势不变。
            Column.create({ space: this.autoAllowed ? 4 : 0 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 空降刻度线：叠在滑轨正下方，宽度与滑轨一致（两端时间文本占位各 ~34vp，用 layoutWeight 补齐）
            Row.create();
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.formatMs(this.positionMs));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.opacity(0);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Start });
            Stack.layoutWeight(1);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.layoutWeight(1);
        }, Row);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.layoutWeight(1);
        }, Row);
        this.sbSegmentMarks.bind(this)(100);
        Row.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.formatMs(this.durationMs));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.opacity(0);
        }, Text);
        Text.pop();
        // 空降刻度线：叠在滑轨正下方，宽度与滑轨一致（两端时间文本占位各 ~34vp，用 layoutWeight 补齐）
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: this.autoAllowed ? 8 : 6 });
            Row.width('100%');
            Row.height(this.autoAllowed ? PLAYER_CTRL_HEIGHT + 20 : PLAYER_CTRL_HEIGHT + 10);
            Row.padding({
                left: this.autoAllowed ? PAGE_PADDING : 12,
                right: this.autoAllowed ? PAGE_PADDING : 12
            });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // V2.2.3：手动起播模式的播放 / 暂停按钮（暂停中显示播放三角，播放中显示暂停双竖线）；
            // 补充需求：全屏播放模式下进度条最左侧也要常驻一份手动暂停按钮
            if (!this.autoAllowed || this.fullscreen) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create(this.playing ? { "id": 125834191, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 125831175, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(18);
                        SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                        SymbolGlyph.onClick(() => {
                            this.togglePlay();
                        });
                    }, SymbolGlyph);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.formatMs(this.positionMs));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Slider.create({
                value: this.positionMs,
                min: 0,
                max: this.durationMs > 0 ? this.durationMs : 1,
                style: SliderStyle.OutSet
            });
            Slider.selectedColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Slider.trackColor({ "id": 16777237, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Slider.blockColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Slider.trackThickness(2);
            Slider.layoutWeight(1);
            Slider.onChange((value: number, mode: SliderChangeMode) => {
                this.dragging = mode !== SliderChangeMode.End;
                this.positionMs = value;
                this.positionRawMs = value;
                this.lastShownSec = Math.floor(value / 1000);
                // 弹幕跟着进度条走：拖动时立刻按新位置重排，松手 seek 后不用再等一次同步
                this.danmakuSetClock(value);
                if (mode === SliderChangeMode.End) {
                    this.player.seek(value);
                    this.showControls();
                }
            });
        }, Slider);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.formatMs(this.durationMs));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 播完后（停止推荐模式）控制条右侧出现「重播视频」，不必回到顶部再点一次播放
            if (this.playEnded) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('重播视频');
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 10, right: 10, top: 4, bottom: 4 });
                        Text.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(12);
                        Text.margin({ right: 4 });
                        Text.onClick(() => {
                            this.replayVideo();
                        });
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
            SymbolGlyph.create(this.fullscreen || this.portraitMode
                ? { "id": 125832701, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 125832700, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(17);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
            SymbolGlyph.onClick(() => {
                if (this.fullscreen) {
                    this.restorePortrait();
                }
                else if (this.portraitMode) {
                    this.portraitMode = false;
                    this.syncCanvasSize();
                }
                else {
                    this.enterFullscreen();
                }
            });
        }, SymbolGlyph);
        Row.pop();
        // V2.2.3：非自动播放（手动起播）模式下底部控制条改走紧凑样式：少留一行间距、总高收窄，
        // 并在起始时间左侧加「暂停 / 播放」按钮，方便用户手动起播与暂停；双击等原手势不变。
        Column.pop();
    }
    /**
     * 竖屏连播的画面盒几何。
     *
     * - 竖屏视频（高 > 宽）：宽度直接铺满屏幕，高度按真实比例算（`width * aspect`），从顶栏下方起排。
     *   不再按「顶栏下方 ~ 信息区上方」那段空间去压缩 —— 一压缩，9:16 的画面只剩约七成宽，
     *   两侧留出黑边，看起来像视频被缩小了；超出底部的那截由底部浮层（渐变转黑）盖住，与常见竖屏流的观感一致。
     * - 横屏视频：仍按 16:9 自然高度算，再把「顶栏下方 ~ 信息区上方」的剩余空间上下平分，避免贴在顶部晾一大片黑。
     */
    private portraitFrame(): PortraitFrame {
        const stage: number = this.stageH > 0 ? this.stageH : 780;
        const width: number = this.surfaceWidth > 0 ? this.surfaceWidth : 360;
        const aspect: number = this.videoAspect > 0 ? this.videoAspect : 9 / 16;
        const topLimit: number = this.topInset + PLAYER_BAR_HEIGHT + PORTRAIT_TOP_GAP;
        const natural: number = Math.round(width * aspect);
        if (aspect > 1.02) {
            // 屏宽定宽、等比定高：9:16 的片子高度会接近整屏，底部那一截自然落到浮层（渐变转黑）下面，
            // 顶部仍从顶栏下方起算，状态栏 / 返回图标不会压在亮画面上。
            const height: number = Math.min(natural, Math.round(stage));
            return new PortraitFrame(topLimit, height);
        }
        const room: number = Math.max(160, stage - PORTRAIT_BOTTOM_RESERVE - topLimit);
        const height: number = Math.min(Math.max(natural, 120), room);
        const top: number = topLimit + Math.max(0, Math.round((room - height) / 2));
        return new PortraitFrame(top, height);
    }
    /** 竖屏连播的画面盒高度；其它模式仍然铺满父容器 */
    private videoBoxHeight(): Length {
        if (!this.portraitMode || this.fullscreen) {
            return '100%';
        }
        return this.portraitFrame().height;
    }
    /** 竖屏连播画面盒距屏幕顶部的距离；其它模式不偏移 */
    private portraitVideoTop(): number {
        if (!this.portraitMode || this.fullscreen) {
            return 0;
        }
        return this.portraitFrame().top;
    }
    /** 画布 + 叠层控制（尺寸由外层决定，竖屏 16:9 / 竖屏摆放铺满 / 全屏铺满） */
    playerLayer(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: this.portraitMode && !this.fullscreen ? Alignment.Top : Alignment.Center });
            Stack.width('100%');
            Stack.height('100%');
            globalThis.Gesture.create(GesturePriority.Low);
            GestureGroup.create(GestureMode.Exclusive);
            TapGesture.create({ count: 2 });
            TapGesture.onAction(() => {
                this.togglePlay();
            });
            TapGesture.pop();
            TapGesture.create();
            TapGesture.onAction(() => {
                // 竖屏连播：控制条已移除，单击只切换 up 信息 + 视频名称的显隐；
                // 顶栏、固定进度条、操作行不受影响。其余模式仍切控制条。
                if (this.portraitMode && !this.fullscreen) {
                    this.portraitInfoVisible = !this.portraitInfoVisible;
                }
                else {
                    this.toggleControls();
                }
            });
            TapGesture.pop();
            GestureGroup.pop();
            globalThis.Gesture.pop();
            globalThis.Gesture.create(GesturePriority.Low);
            PanGesture.create({ fingers: 1, direction: PanDirection.Horizontal, distance: 20 });
            PanGesture.onActionStart(() => {
                this.onSeekStart();
            });
            PanGesture.onActionUpdate((event: GestureEvent) => {
                this.onSeekUpdate(event);
            });
            PanGesture.onActionEnd(() => {
                this.onSeekEnd();
            });
            PanGesture.pop();
            globalThis.Gesture.pop();
            globalThis.Gesture.create(GesturePriority.Low);
            PanGesture.create({ fingers: 1, direction: PanDirection.Vertical, distance: 10 });
            PanGesture.onActionStart((event: GestureEvent) => {
                this.onVerticalStart(event);
            });
            PanGesture.onActionUpdate((event: GestureEvent) => {
                this.onVerticalUpdate(event);
            });
            PanGesture.onActionEnd((event: GestureEvent) => {
                this.onVerticalEnd(event);
            });
            PanGesture.pop();
            globalThis.Gesture.pop();
            globalThis.Gesture.create(GesturePriority.Low);
            LongPressGesture.create({ repeat: true, duration: 500 });
            LongPressGesture.onAction(() => {
                this.onHoldSpeed();
            });
            LongPressGesture.onActionEnd(() => {
                this.onHoldSpeedEnd();
            });
            LongPressGesture.pop();
            globalThis.Gesture.pop();
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 画面视口：竖屏连播时它就是一个「画面盒」，上下切换的当前画面与上/下一条封面
            // 都在盒子里滑动，并被裁在盒内——不会再整屏铺一张封面，也不会冲进顶栏/底栏。
            // 其它模式视口就是整块画布，行为与原来一致。
            Stack.create({ alignContent: Alignment.Top });
            // 画面视口：竖屏连播时它就是一个「画面盒」，上下切换的当前画面与上/下一条封面
            // 都在盒子里滑动，并被裁在盒内——不会再整屏铺一张封面，也不会冲进顶栏/底栏。
            // 其它模式视口就是整块画布，行为与原来一致。
            Stack.width('100%');
            // 画面视口：竖屏连播时它就是一个「画面盒」，上下切换的当前画面与上/下一条封面
            // 都在盒子里滑动，并被裁在盒内——不会再整屏铺一张封面，也不会冲进顶栏/底栏。
            // 其它模式视口就是整块画布，行为与原来一致。
            Stack.height(this.videoBoxHeight());
            // 画面视口：竖屏连播时它就是一个「画面盒」，上下切换的当前画面与上/下一条封面
            // 都在盒子里滑动，并被裁在盒内——不会再整屏铺一张封面，也不会冲进顶栏/底栏。
            // 其它模式视口就是整块画布，行为与原来一致。
            Stack.margin({ top: this.portraitVideoTop() });
            // 画面视口：竖屏连播时它就是一个「画面盒」，上下切换的当前画面与上/下一条封面
            // 都在盒子里滑动，并被裁在盒内——不会再整屏铺一张封面，也不会冲进顶栏/底栏。
            // 其它模式视口就是整块画布，行为与原来一致。
            Stack.backgroundColor(Color.Black);
            // 画面视口：竖屏连播时它就是一个「画面盒」，上下切换的当前画面与上/下一条封面
            // 都在盒子里滑动，并被裁在盒内——不会再整屏铺一张封面，也不会冲进顶栏/底栏。
            // 其它模式视口就是整块画布，行为与原来一致。
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 上一条的封面：下滑时从盒子上方滑进来
            if (this.portraitMode && !this.fullscreen && this.portraitDragY > 0 &&
                this.portraitPrevCover.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.portraitPrevCover);
                        Image.width('100%');
                        Image.height('100%');
                        Image.objectFit(ImageFit.Contain);
                        Image.draggable(false);
                        Image.translate({ y: this.portraitDragY - this.switchShift() });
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
            Column.create();
            Column.width('100%');
            Column.height('100%');
            Column.translate({ y: this.portraitMode && !this.fullscreen ? this.portraitDragY : 0 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.width('100%');
            Stack.height('100%');
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            XComponent.create({
                id: 'muli_video_canvas',
                type: XComponentType.SURFACE,
                controller: this.xController
            }, "com.muli.player/entry");
            XComponent.width('100%');
            XComponent.height('100%');
            XComponent.onLoad(() => {
                this.onSurfaceReady();
            });
        }, XComponent);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 画布首帧之前用封面占位，避免黑屏。
            // 这里用 Contain 而不是 Cover：b 站封面多是 16:10，Cover 会上下裁掉一截，
            // 叠在底部工具行上方时看起来就像「视频被白条盖住了」。
            // V2.2.3：手动起播等待态（已 prepared 但用户还没点播放）没有首帧，继续用封面占位，
            // 用户点了播放才让位给画布。
            if (!this.started || this.manualPending || this.playError.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.detail.cover);
                        Image.width('100%');
                        Image.height('100%');
                        Image.objectFit(ImageFit.Contain);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            // 弹幕层已移到外层 Stack（V2.2.3 补充）：竖屏连播时它要显示在视频区上方空白，
            // 不能跟着画面盒一起被裁剪 / 平移，见下方 Canvas 节点。
            // V2.2.2 补充：加载 / 缓冲提示。换片拉详情、起播等首帧、播放中网络缓冲、
            // 画面停帧自救期间都给出转圈，让用户分得清「在加载」还是「卡死了」。
            // 不拦截手势（点击 / 长按 / 滑动照常生效），出错时让位给错误层。
            // V2.2.3：manualPending 时播放器停在 prepared、不出首帧，videoBuffering 会一直为 true，
            // 那不是「在缓冲」—— 这一段交给封面 + 底部播放按钮，不要转圈。
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 弹幕层已移到外层 Stack（V2.2.3 补充）：竖屏连播时它要显示在视频区上方空白，
            // 不能跟着画面盒一起被裁剪 / 平移，见下方 Canvas 节点。
            // V2.2.2 补充：加载 / 缓冲提示。换片拉详情、起播等首帧、播放中网络缓冲、
            // 画面停帧自救期间都给出转圈，让用户分得清「在加载」还是「卡死了」。
            // 不拦截手势（点击 / 长按 / 滑动照常生效），出错时让位给错误层。
            // V2.2.3：manualPending 时播放器停在 prepared、不出首帧，videoBuffering 会一直为 true，
            // 那不是「在缓冲」—— 这一段交给封面 + 底部播放按钮，不要转圈。
            if (this.playError.length === 0 && (this.loading || !this.started || (this.videoBuffering && !this.manualPending))) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 8 });
                        Column.padding({ left: 16, right: 16, top: 12, bottom: 10 });
                        Column.borderRadius(12);
                        Column.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Column.hitTestBehavior(HitTestMode.None);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.width(32);
                        LoadingProgress.height(32);
                        LoadingProgress.color({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, LoadingProgress);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.loading || !this.started ? '正在加载…' : '缓冲中…');
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    Column.pop();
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
            if (this.playError.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 8 });
                        Column.width('100%');
                        Column.height('100%');
                        Column.justifyContent(FlexAlign.Center);
                        Column.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125832650, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(26);
                        SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.playError);
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('点击重试');
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 14, right: 14, top: 6, bottom: 6 });
                        Text.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(14);
                        Text.onClick(() => {
                            this.playError = '';
                            this.loadPlayUrl();
                        });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        Stack.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 下一条的封面：上滑时从盒子下方滑进来
            if (this.portraitMode && !this.fullscreen && this.portraitDragY < 0 &&
                this.portraitNextCover.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.portraitNextCover);
                        Image.width('100%');
                        Image.height('100%');
                        Image.objectFit(ImageFit.Contain);
                        Image.draggable(false);
                        Image.translate({ y: this.portraitDragY + this.switchShift() });
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        // 画面视口：竖屏连播时它就是一个「画面盒」，上下切换的当前画面与上/下一条封面
        // 都在盒子里滑动，并被裁在盒内——不会再整屏铺一张封面，也不会冲进顶栏/底栏。
        // 其它模式视口就是整块画布，行为与原来一致。
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 弹幕层（V2.2.3 补充）：竖屏连播时画布放在视频区上方的空白里 —— 从状态栏下沿
            // 起算（0）到视频区顶部（100%），不再跟着画面盒被裁剪；其余模式仍铺满画面区域。
            // 不拦截手势。
            Canvas.create(this.danmakuCtx);
            // 弹幕层（V2.2.3 补充）：竖屏连播时画布放在视频区上方的空白里 —— 从状态栏下沿
            // 起算（0）到视频区顶部（100%），不再跟着画面盒被裁剪；其余模式仍铺满画面区域。
            // 不拦截手势。
            Canvas.width('100%');
            // 弹幕层（V2.2.3 补充）：竖屏连播时画布放在视频区上方的空白里 —— 从状态栏下沿
            // 起算（0）到视频区顶部（100%），不再跟着画面盒被裁剪；其余模式仍铺满画面区域。
            // 不拦截手势。
            Canvas.height(this.portraitMode && !this.fullscreen
                ? Math.max(1, this.portraitVideoTop() - this.topInset) : '100%');
            // 弹幕层（V2.2.3 补充）：竖屏连播时画布放在视频区上方的空白里 —— 从状态栏下沿
            // 起算（0）到视频区顶部（100%），不再跟着画面盒被裁剪；其余模式仍铺满画面区域。
            // 不拦截手势。
            Canvas.margin({ top: this.portraitMode && !this.fullscreen ? this.topInset : 0 });
            // 弹幕层（V2.2.3 补充）：竖屏连播时画布放在视频区上方的空白里 —— 从状态栏下沿
            // 起算（0）到视频区顶部（100%），不再跟着画面盒被裁剪；其余模式仍铺满画面区域。
            // 不拦截手势。
            Canvas.onReady(() => {
                this.danmakuReady = true;
            });
            // 弹幕层（V2.2.3 补充）：竖屏连播时画布放在视频区上方的空白里 —— 从状态栏下沿
            // 起算（0）到视频区顶部（100%），不再跟着画面盒被裁剪；其余模式仍铺满画面区域。
            // 不拦截手势。
            Canvas.onAreaChange((oldValue: Area, newValue: Area) => {
                const width: number = Number(newValue.width);
                const height: number = Number(newValue.height);
                if (width > 0 && height > 0) {
                    this.danmakuWidth = width;
                    this.danmakuHeight = height;
                    this.danmakuReady = true;
                    console.info(`MuLiDanmaku area w=${width} h=${height} pos=${newValue.position.x},${newValue.position.y} global=${newValue.globalPosition.x},${newValue.globalPosition.y} fs=${this.fullscreen} pm=${this.portraitMode} inset=${this.topInset}`);
                }
            });
            // 弹幕层（V2.2.3 补充）：竖屏连播时画布放在视频区上方的空白里 —— 从状态栏下沿
            // 起算（0）到视频区顶部（100%），不再跟着画面盒被裁剪；其余模式仍铺满画面区域。
            // 不拦截手势。
            Canvas.hitTestBehavior(HitTestMode.None);
        }, Canvas);
        // 弹幕层（V2.2.3 补充）：竖屏连播时画布放在视频区上方的空白里 —— 从状态栏下沿
        // 起算（0）到视频区顶部（100%），不再跟着画面盒被裁剪；其余模式仍铺满画面区域。
        // 不拦截手势。
        Canvas.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 控制层：4s 无操作自动隐藏。竖屏连播模式不再复用这套控制条，
            // 顶栏 / 进度条 / 操作行改由独立的底部浮层承载，避免两套进度条和顶栏重复。
            if (this.controlsVisible && !this.portraitMode) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                        Column.transition({ type: TransitionType.Insert, opacity: 0 });
                        Column.transition({ type: TransitionType.Delete, opacity: 0 });
                    }, Column);
                    this.topBar.bind(this)();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 中央播放图标只作暂停态视觉提示，不绑 onClick：
                        // 暂停/继续统一交给 GestureGroup 的双击分支，单击只切换控制条（隐藏/显示 UP 区），
                        // 否则单击空白想收起 UP 区时会被这里的 onClick 判成暂停（手势冲突）。
                        Column.create();
                        // 中央播放图标只作暂停态视觉提示，不绑 onClick：
                        // 暂停/继续统一交给 GestureGroup 的双击分支，单击只切换控制条（隐藏/显示 UP 区），
                        // 否则单击空白想收起 UP 区时会被这里的 onClick 判成暂停（手势冲突）。
                        Column.width('100%');
                        // 中央播放图标只作暂停态视觉提示，不绑 onClick：
                        // 暂停/继续统一交给 GestureGroup 的双击分支，单击只切换控制条（隐藏/显示 UP 区），
                        // 否则单击空白想收起 UP 区时会被这里的 onClick 判成暂停（手势冲突）。
                        Column.layoutWeight(1);
                        // 中央播放图标只作暂停态视觉提示，不绑 onClick：
                        // 暂停/继续统一交给 GestureGroup 的双击分支，单击只切换控制条（隐藏/显示 UP 区），
                        // 否则单击空白想收起 UP 区时会被这里的 onClick 判成暂停（手势冲突）。
                        Column.justifyContent(FlexAlign.Center);
                        // 中央播放图标只作暂停态视觉提示，不绑 onClick：
                        // 暂停/继续统一交给 GestureGroup 的双击分支，单击只切换控制条（隐藏/显示 UP 区），
                        // 否则单击空白想收起 UP 区时会被这里的 onClick 判成暂停（手势冲突）。
                        Column.hitTestBehavior(HitTestMode.None);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        // V2.2.3：开头加载 / 手动起播等待（未点过播放）时不显示中央播放图标 ——
                        // 它原本会和开头的加载转圈叠在一起；开始播过之后，暂停 / 缓冲再显示它作暂停态提示。
                        if (!this.playing && this.started && this.playError.length === 0 && !this.loading
                            && !this.manualPending && !this.videoBuffering) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    SymbolGlyph.create({ "id": 125831134, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    SymbolGlyph.fontSize(54);
                                    SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                                }, SymbolGlyph);
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    // 中央播放图标只作暂停态视觉提示，不绑 onClick：
                    // 暂停/继续统一交给 GestureGroup 的双击分支，单击只切换控制条（隐藏/显示 UP 区），
                    // 否则单击空白想收起 UP 区时会被这里的 onClick 判成暂停（手势冲突）。
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.started) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.bottomBar.bind(this)();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create();
                                    Row.width('100%');
                                    Row.height(PLAYER_CTRL_HEIGHT + 20);
                                }, Row);
                                Row.pop();
                            });
                        }
                    }, If);
                    If.pop();
                    Column.pop();
                });
            }
            // 迷你进度条：无操作把界面收干净后，只在视频区域最低边留这一条。
            // 竖屏连播模式由独立底部浮层的固定进度条承载，不需要这条迷你进度条。
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 迷你进度条：无操作把界面收干净后，只在视频区域最低边留这一条。
            // 竖屏连播模式由独立底部浮层的固定进度条承载，不需要这条迷你进度条。
            if (!this.controlsVisible && this.prefs.miniProgress && this.started && !this.portraitMode && !this.playerLocked) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                        Column.hitTestBehavior(HitTestMode.None);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Progress.create({
                            value: this.positionMs,
                            total: this.durationMs > 0 ? this.durationMs : 1,
                            type: ProgressType.Linear
                        });
                        Progress.width('100%');
                        Progress.height(2);
                        Progress.color({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Progress.backgroundColor({ "id": 16777237, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Progress);
                    Column.pop();
                });
            }
            // 手势 HUD
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 手势 HUD
            if (this.hudVisible) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Row.borderRadius(16);
                        Row.margin({ top: this.portraitMode && !this.fullscreen ? this.portraitFrame().top + 12 : 0 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.hudText);
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 16, right: 16, top: 8, bottom: 8 });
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
    }
    /**
     * 竖屏连播切换的位移距离：就是画面盒的高度。
     *
     * 切换时只有画面盒里的内容上下滑一屏，上一条正好滑出盒子、下一条正好滑进来；
     * 原来用整屏高度，等于让整页（含底栏）一起飞出屏幕，才会出现「一拖动就整屏黑/闪封面」。
     */
    private switchShift(): number {
        if (this.portraitMode && !this.fullscreen) {
            return Math.max(60, this.portraitFrame().height);
        }
        return this.stageH > 0 ? this.stageH : (this.pageH > 0 ? this.pageH : 1000);
    }
    // ---------------- 竖屏化视频（9:16）在横屏区的展示 ----------------
    /** 当前这条是不是竖屏视频（高 > 宽） */
    private isVerticalVideo(): boolean {
        return this.videoAspect > 1.02;
    }
    /**
     * 是否允许把画面往下拉、撑高后进竖屏。
     *
     * V2.1.0 修正：这里不再看「竖屏视频展示」开关。那个开关只负责推荐流里要不要混排竖屏视频，
     * 和「这条视频能不能拉进竖屏」无关；之前挂在开关上，关着开关时任何竖屏视频都拖不动
     * 工具行那颗箭头，从搜索进来看竖屏视频就永远进不了竖屏模式。
     */
    private canExpandVertical(): boolean {
        return !this.fullscreen && !this.portraitMode && this.isVerticalVideo();
    }
    /** 拉伸上限：整屏的 80%，把下方推荐压下去但不吃掉 */
    private displayMax(): number {
        const stage: number = this.stageH > 0 ? this.stageH : 780;
        return Math.max(this.canvasHeight, Math.round(stage * VERTICAL_MAX_STAGE_RATIO));
    }
    /** 横屏区画布高度：16:9 基准 + 用户拉高的量，夹在基准与上限之间 */
    private normalCanvasHeight(): number {
        if (!this.canExpandVertical()) {
            return this.canvasHeight;
        }
        const target: number = this.canvasHeight + Math.max(0, this.displayExtra);
        return Math.min(Math.max(target, this.canvasHeight), this.displayMax());
    }
    private onDisplayDragUpdate(dy: number): void {
        const max: number = this.displayMax();
        this.displayExtra = Math.min(Math.max(0, this.displayDragBase + dy), max - this.canvasHeight);
    }
    /** 松手：拉到底直接进竖屏模式，否则停手位置就地保留（最小回落到 16:9） */
    private onDisplayDragEnd(): void {
        const height: number = this.normalCanvasHeight();
        const stage: number = this.stageH > 0 ? this.stageH : 780;
        if (height >= stage * VERTICAL_ENTER_RATIO) {
            this.displayExtra = 0;
            this.toast('已进入竖屏模式');
            this.togglePortraitMode();
            return;
        }
        if (height < this.canvasHeight + 24) {
            this.displayExtra = 0;
            return;
        }
        this.showHud(`画面已放大到 ${Math.round(height)}`);
    }
    /** 一键回首页：整条播放栈清掉（连点多个推荐视频后不用一层层返回） */
    private goHome(): void {
        if (this.pathStack !== undefined) {
            this.pathStack.clear();
        }
    }
    /**
     * 竖屏连播浮层：盖在视频区上方的独立图层（视频在下、浮层在上）。
     * - 顶栏固定显示，不随点击隐藏；
     * - 底部四块：up 信息 + 视频名称点击屏幕时隐藏/恢复，固定进度条 + 操作行始终显示；
     * - 顶栏与底部之间不渲染任何组件（SpaceBetween 留空），点击可穿透到视频手势。
     */
    portraitOverlay(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.height('100%');
            Column.padding({ top: this.fullscreen ? 0 : this.topInset });
            Column.justifyContent(FlexAlign.SpaceBetween);
            Column.hitTestBehavior(HitTestMode.Transparent);
        }, Column);
        this.portraitTopBar.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 播完（停止推荐）：画面里已经是「结束态推荐卡」，底部这几块（up 信息 / 进度条 / 操作行）
            // 一起让位，否则两套按钮会叠在一起；顶栏保留，返回与回首页仍然可点。
            if (!this.playEnded) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.portraitInfoVisible) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.portraitInfoOverlay.bind(this)();
                            });
                        }
                        // 进度条固定显示，位于简介区与操作行之间（与普通播放区同款可拖动 Slider）
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    // 进度条固定显示，位于简介区与操作行之间（与普通播放区同款可拖动 Slider）
                    this.portraitProgressBar.bind(this)();
                    this.portraitActionBar.bind(this)();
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
    /** 工具行的页签文字：选中态用品牌色 + 加粗，与参考图一致 */
    infoTabText(label: string, key: string, index: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.fontSize(14);
            Text.fontWeight(this.infoTab === key ? FontWeight.Medium : FontWeight.Normal);
            Text.fontColor(this.infoTab === key ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.onClick(() => {
                this.switchTab(index);
            });
        }, Text);
        Text.pop();
    }
    // ==================== 竖屏连播沉浸模式（参考 Pilihos verticalExpanded） ====================
    /** 竖屏顶部操作栏：返回 / 悬浮窗(占位) / 分享(系统分享) / 设置(底部弹窗) */
    portraitTopBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(PLAYER_BAR_HEIGHT);
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 返回
            Row.create();
            // 返回
            Row.width(36);
            // 返回
            Row.height(36);
            // 返回
            Row.justifyContent(FlexAlign.Center);
            // 返回
            Row.backgroundColor(TOP_ICON_CHIP_BG ? { "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            // 返回
            Row.borderRadius(18);
            // 返回
            Row.onClick(() => {
                this.onBack();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125833534, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(20);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 返回
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 一键回首页：连播一路滑下来以后直接清栈回去
            Row.create();
            // 一键回首页：连播一路滑下来以后直接清栈回去
            Row.width(36);
            // 一键回首页：连播一路滑下来以后直接清栈回去
            Row.height(36);
            // 一键回首页：连播一路滑下来以后直接清栈回去
            Row.justifyContent(FlexAlign.Center);
            // 一键回首页：连播一路滑下来以后直接清栈回去
            Row.backgroundColor(TOP_ICON_CHIP_BG ? { "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            // 一键回首页：连播一路滑下来以后直接清栈回去
            Row.borderRadius(18);
            // 一键回首页：连播一路滑下来以后直接清栈回去
            Row.onClick(() => {
                this.goHome();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831533, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(18);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 一键回首页：连播一路滑下来以后直接清栈回去
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 全屏（横屏）：与普通播放页的展开按钮同一个入口，退出全屏回到连播
            Row.create();
            // 全屏（横屏）：与普通播放页的展开按钮同一个入口，退出全屏回到连播
            Row.width(36);
            // 全屏（横屏）：与普通播放页的展开按钮同一个入口，退出全屏回到连播
            Row.height(36);
            // 全屏（横屏）：与普通播放页的展开按钮同一个入口，退出全屏回到连播
            Row.justifyContent(FlexAlign.Center);
            // 全屏（横屏）：与普通播放页的展开按钮同一个入口，退出全屏回到连播
            Row.backgroundColor(TOP_ICON_CHIP_BG ? { "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            // 全屏（横屏）：与普通播放页的展开按钮同一个入口，退出全屏回到连播
            Row.borderRadius(18);
            // 全屏（横屏）：与普通播放页的展开按钮同一个入口，退出全屏回到连播
            Row.onClick(() => {
                this.enterFullscreenFromPortrait();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832700, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(17);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 全屏（横屏）：与普通播放页的展开按钮同一个入口，退出全屏回到连播
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 悬浮窗（进系统画中画；图标用素材 xfcb.svg，白色填充；与其他按钮同用半透明圆底，不再单独铺白底）
            Row.create();
            // 悬浮窗（进系统画中画；图标用素材 xfcb.svg，白色填充；与其他按钮同用半透明圆底，不再单独铺白底）
            Row.width(36);
            // 悬浮窗（进系统画中画；图标用素材 xfcb.svg，白色填充；与其他按钮同用半透明圆底，不再单独铺白底）
            Row.height(36);
            // 悬浮窗（进系统画中画；图标用素材 xfcb.svg，白色填充；与其他按钮同用半透明圆底，不再单独铺白底）
            Row.justifyContent(FlexAlign.Center);
            // 悬浮窗（进系统画中画；图标用素材 xfcb.svg，白色填充；与其他按钮同用半透明圆底，不再单独铺白底）
            Row.backgroundColor(TOP_ICON_CHIP_BG ? { "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            // 悬浮窗（进系统画中画；图标用素材 xfcb.svg，白色填充；与其他按钮同用半透明圆底，不再单独铺白底）
            Row.borderRadius(18);
            // 悬浮窗（进系统画中画；图标用素材 xfcb.svg，白色填充；与其他按钮同用半透明圆底，不再单独铺白底）
            Row.onClick(() => {
                this.enterPiP();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777265, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.width(20);
            Image.height(20);
            Image.objectFit(ImageFit.Contain);
            Image.draggable(false);
        }, Image);
        // 悬浮窗（进系统画中画；图标用素材 xfcb.svg，白色填充；与其他按钮同用半透明圆底，不再单独铺白底）
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 分享（调起系统分享面板）
            Row.create();
            // 分享（调起系统分享面板）
            Row.width(36);
            // 分享（调起系统分享面板）
            Row.height(36);
            // 分享（调起系统分享面板）
            Row.justifyContent(FlexAlign.Center);
            // 分享（调起系统分享面板）
            Row.backgroundColor(TOP_ICON_CHIP_BG ? { "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            // 分享（调起系统分享面板）
            Row.borderRadius(18);
            // 分享（调起系统分享面板）
            Row.onClick(() => {
                this.shareVideo();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831499, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(18);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 分享（调起系统分享面板）
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 设置（底部弹窗，内容与播放区设置面板一致）
            Row.create();
            // 设置（底部弹窗，内容与播放区设置面板一致）
            Row.width(36);
            // 设置（底部弹窗，内容与播放区设置面板一致）
            Row.height(36);
            // 设置（底部弹窗，内容与播放区设置面板一致）
            Row.justifyContent(FlexAlign.Center);
            // 设置（底部弹窗，内容与播放区设置面板一致）
            Row.backgroundColor(TOP_ICON_CHIP_BG ? { "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            // 设置（底部弹窗，内容与播放区设置面板一致）
            Row.borderRadius(18);
            // 设置（底部弹窗，内容与播放区设置面板一致）
            Row.onClick(() => {
                this.openSheet(SHEET_SETTINGS);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831493, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(18);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 设置（底部弹窗，内容与播放区设置面板一致）
        Row.pop();
        Row.pop();
    }
    /** 系统半模态的内容分发：一个 bindSheet 按 sheetKind 承载面板（收藏夹 / 投币 / 播放设置 / 评论长按 / 合集选集） */
    sheetContent(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.sheetKind === SHEET_FAV) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.favoriteSheet.bind(this)();
                });
            }
            else if (this.sheetKind === SHEET_COIN) {
                this.ifElseBranchUpdateFunction(1, () => {
                    // V2.2.1 投币面板：横竖屏共用
                    this.coinSheet.bind(this)();
                });
            }
            else if (this.sheetKind === SHEET_SETTINGS) {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.portraitSettingsSheet.bind(this)();
                });
            }
            else if (this.sheetKind === SHEET_COMMENT) {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.commentActionSheet.bind(this)();
                });
            }
            else if (this.sheetKind === SHEET_COPY_COMMENT) {
                this.ifElseBranchUpdateFunction(4, () => {
                    this.freeCopyCommentSheet.bind(this)();
                });
            }
            else if (this.sheetKind === SHEET_SEASON) {
                this.ifElseBranchUpdateFunction(5, () => {
                    this.seasonSheet.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(6, () => {
                });
            }
        }, If);
        If.pop();
    }
    /**
     * 收藏夹选择面板（横竖屏共用，由系统半模态承载）。
     *
     * 参考 Pilihub / b 站 App 的收藏面板：两列封面墙 + 右上角勾选圈。
     * 勾选先记在本机，点「确定」才一次提交——一条视频可以同时收进好几个夹，
     * 取消某个夹的勾选就是把它移出，不像以前那样点一下立刻发一次请求。
     */
    favoriteSheet(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.height('100%');
            Column.padding({ left: 16, right: 16, top: 2, bottom: 16 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(46);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('收藏到');
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.favSummary());
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.favFolders.length > 0 && !this.favLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.allFavChecked() ? '全不选' : '全选');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 10, right: 2, top: 6, bottom: 6 });
                        Text.onClick(() => {
                            this.toggleAllFav();
                        });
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.favLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 8 });
                        Column.width('100%');
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        LoadingProgress.create();
                        LoadingProgress.width(24);
                        LoadingProgress.height(24);
                        LoadingProgress.color({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, LoadingProgress);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('正在读取收藏夹');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else if (this.favFolders.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 6 });
                        Column.width('100%');
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831605, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(30);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('还没有收藏夹');
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('先到网页端创建一个收藏夹，再回来收藏');
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Grid.create();
                        Grid.columnsTemplate('1fr 1fr');
                        Grid.columnsGap(10);
                        Grid.rowsGap(12);
                        Grid.scrollBar(BarState.Off);
                        Grid.edgeEffect(EdgeEffect.Spring);
                        Grid.layoutWeight(1);
                        Grid.width('100%');
                    }, Grid);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const folder = _item;
                            {
                                const itemCreation2 = (elmtId, isInitialRender) => {
                                    GridItem.create(() => { }, false);
                                };
                                const observedDeepRender = () => {
                                    this.observeComponentCreation2(itemCreation2, GridItem);
                                    this.favFolderCard.bind(this)(folder);
                                    GridItem.pop();
                                };
                                observedDeepRender();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.favFolders, forEachItemGenFunction, (folder: FavFolder) => `fav_${folder.id}_${folder.cover.length > 0 ? 1 : 0}`, false, false);
                    }, ForEach);
                    ForEach.pop();
                    Grid.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 10 });
                        Row.width('100%');
                        Row.margin({ top: 12 });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('取消');
                        Text.fontSize(15);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.textAlign(TextAlign.Center);
                        Text.height(44);
                        Text.layoutWeight(1);
                        Text.borderRadius(22);
                        Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.onClick(() => {
                            this.closeSheet();
                        });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.favBusy ? '保存中…' : '确定');
                        Text.fontSize(15);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.textAlign(TextAlign.Center);
                        Text.height(44);
                        Text.layoutWeight(1);
                        Text.borderRadius(22);
                        Text.backgroundColor(this.favBusy ? { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.onClick(() => {
                            this.submitFavChecks();
                        });
                    }, Text);
                    Text.pop();
                    Row.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    /** 收藏面板里的一张夹卡片：封面 + 右上角勾选圈 + 名称 / 数量 */
    favFolderCard(folder: FavFolder, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.onClick(() => {
                this.toggleFolderCheck(folder);
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.TopEnd });
            Stack.width('100%');
            Stack.height(FOLDER_COVER_H);
            Stack.borderRadius(10);
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (folder.cover.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(folder.cover);
                        Image.width('100%');
                        Image.height(FOLDER_COVER_H);
                        Image.objectFit(ImageFit.Cover);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 没设过封面的夹：用夹名首字 + 按 id 取的渐变色块，比一块灰底好看，也一眼能分开
                        Column.create();
                        // 没设过封面的夹：用夹名首字 + 按 id 取的渐变色块，比一块灰底好看，也一眼能分开
                        Column.width('100%');
                        // 没设过封面的夹：用夹名首字 + 按 id 取的渐变色块，比一块灰底好看，也一眼能分开
                        Column.height(FOLDER_COVER_H);
                        // 没设过封面的夹：用夹名首字 + 按 id 取的渐变色块，比一块灰底好看，也一眼能分开
                        Column.justifyContent(FlexAlign.Center);
                        // 没设过封面的夹：用夹名首字 + 按 id 取的渐变色块，比一块灰底好看，也一眼能分开
                        Column.linearGradient({
                            angle: 135,
                            colors: [[this.folderTint(folder.id, false), 0.0], [this.folderTint(folder.id, true), 1.0]]
                        });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.folderInitial(folder));
                        Text.fontSize(26);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor(Color.White);
                        Text.opacity(0.92);
                    }, Text);
                    Text.pop();
                    // 没设过封面的夹：用夹名首字 + 按 id 取的渐变色块，比一块灰底好看，也一眼能分开
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(20);
            Row.height(20);
            Row.justifyContent(FlexAlign.Center);
            Row.borderRadius(10);
            Row.backgroundColor(this.isFolderChecked(folder) ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : '#66FFFFFF');
            Row.border({
                width: this.isFolderChecked(folder) ? 0 : 1.5,
                color: Color.White
            });
            Row.margin({ top: 6, right: 6 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.isFolderChecked(folder)) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831490, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(12);
                        SymbolGlyph.fontColor([{ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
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
            Column.create({ space: 1 });
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Start);
            Column.padding({ left: 2, right: 2, top: 6 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(folder.title);
            Text.fontSize(12.5);
            Text.fontWeight(this.isFolderChecked(folder) ? FontWeight.Medium : FontWeight.Normal);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`${folder.count} 个视频`);
            Text.fontSize(10);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Column.pop();
        Column.pop();
    }
    /**
     * 空封面卡片的主色。
     * 收藏夹接口（created/list-all）根本不返回封面字段，所以只能自绘：
     * 按夹 id 散列到一组柔和色里，同一账号每次进来颜色固定。
     * 注意不能直接 id % n——这些 id 末位高度相似，取模会全部落到同一个颜色上。
     */
    private folderTint(id: number, deep: boolean): string {
        const light: Array<string> = ['#FF8FB0', '#9A88FF', '#6BA6FF', '#4FD2B4', '#FFB273'];
        const dark: Array<string> = ['#F2547F', '#6B4FE0', '#2F72D8', '#1E9B84', '#E8802F'];
        const pool: Array<string> = deep ? dark : light;
        // 用「各位数字之和」散列：相邻收藏夹的 id 只差最后几位，取模容易撞色
        let sum: number = 0;
        let value: number = Math.abs(id);
        while (value > 0) {
            sum += value % 10;
            value = Math.floor(value / 10);
        }
        return pool[sum % pool.length];
    }
    /** 空封面卡片上显示的首字（中文一个字、英文取前两个字符） */
    private folderInitial(folder: FavFolder): string {
        const title: string = folder.title.trim();
        if (title.length === 0) {
            return '收';
        }
        return title.substring(0, 1);
    }
    /** 收藏面板副标题：已选几个 */
    private favSummary(): string {
        const picked: number = this.favChecked.length;
        return picked > 0 ? `已选 ${picked} 个收藏夹` : '选择要收进的收藏夹';
    }
    private allFavChecked(): boolean {
        return this.favFolders.length > 0 && this.favChecked.length >= this.favFolders.length;
    }
    private toggleAllFav(): void {
        if (this.allFavChecked()) {
            this.favChecked = [];
            return;
        }
        const ids: Array<number> = [];
        for (let i = 0; i < this.favFolders.length; i++) {
            ids.push(this.favFolders[i].id);
        }
        this.favChecked = ids;
    }
    /**
     * 竖屏「设置」：系统半模态承载（内容与播放区设置面板一致）。
     *
     * module.json5 已声明 ohos.arkui.UIMaterial.state = enable，bindSheet 属于默认吃沉浸光感的组件：
     * 面板由系统绘制（圆角、拖动条、蒙层、材质都在系统侧），所以这里既不铺背景色、也不加底部安全区。
     */
    portraitSettingsSheet(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding({ left: 16, right: 16, top: 2, bottom: 12 + this.bottomInset });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 只留标题：V2.1.3 按规格去掉右上角关闭按钮，收起靠下拉手势 / 点面板外空白
            Row.create();
            // 只留标题：V2.1.3 按规格去掉右上角关闭按钮，收起靠下拉手势 / 点面板外空白
            Row.width('100%');
            // 只留标题：V2.1.3 按规格去掉右上角关闭按钮，收起靠下拉手势 / 点面板外空白
            Row.height(40);
            // 只留标题：V2.1.3 按规格去掉右上角关闭按钮，收起靠下拉手势 / 点面板外空白
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('播放设置');
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        // 只留标题：V2.1.3 按规格去掉右上角关闭按钮，收起靠下拉手势 / 点面板外空白
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.scrollBar(BarState.Off);
            Scroll.width('100%');
            Scroll.constraintSize({ maxHeight: 470 });
            Scroll.align(Alignment.Top);
        }, Scroll);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new PlayerSettingsPanel(this, {
                        prefs: this.__prefs,
                        // V2.1.9：竖屏面板用竖屏口径——播放模式显示 3 项，默认随机连播不显示
                        isPortrait: true,
                        onChanged: (key: string, value: number | boolean | string): void => {
                            this.onSettingsChanged(key, value);
                        },
                        onShare: (): void => {
                            this.shareVideo();
                        },
                        onReduce: (): void => {
                            this.reduceCurrentVideo();
                        },
                        // V2.2.1：空降助手「去配置」跳 我的-设置-辅助功能
                        onOpenAccessibility: (): void => {
                            this.pathStack?.pushPathByName('settings_accessibility', '');
                        }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 6962, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            __prefs__Link__Internal: this.__prefs,
                            prefs: this.prefs,
                            // V2.1.9：竖屏面板用竖屏口径——播放模式显示 3 项，默认随机连播不显示
                            isPortrait: true,
                            onChanged: (key: string, value: number | boolean | string): void => {
                                this.onSettingsChanged(key, value);
                            },
                            onShare: (): void => {
                                this.shareVideo();
                            },
                            onReduce: (): void => {
                                this.reduceCurrentVideo();
                            },
                            // V2.2.1：空降助手「去配置」跳 我的-设置-辅助功能
                            onOpenAccessibility: (): void => {
                                this.pathStack?.pushPathByName('settings_accessibility', '');
                            }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {});
                }
            }, { name: "PlayerSettingsPanel" });
        }
        Scroll.pop();
        Column.pop();
    }
    /**
     * 评论长按操作面板（底部弹窗）。
     *
     * 复制评论 = 把正文放进系统剪贴板（表情保留 `[doge]` 原始标记，和 b 站一致）；
     * 分享评论 / 举报评论 先做占位；
     * 最后一项「删隐评论」按作者判断：自己发的是走服务端删除，别人的是只写本地黑名单（仅自己不可见）。
     * V2.1.8 反馈：所有项统一为「xx评论」格式。
     */
    commentActionSheet(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding({ bottom: 6 });
            Column.clip(true);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 评论预览：让人确认自己长按的是哪一条
            Text.create(this.sheetComment.message.length > 0 ? this.sheetComment.message : '（无正文）');
            // 评论预览：让人确认自己长按的是哪一条
            Text.width('100%');
            // 评论预览：让人确认自己长按的是哪一条
            Text.fontSize(12);
            // 评论预览：让人确认自己长按的是哪一条
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 评论预览：让人确认自己长按的是哪一条
            Text.maxLines(2);
            // 评论预览：让人确认自己长按的是哪一条
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            // 评论预览：让人确认自己长按的是哪一条
            Text.padding({ left: 16, right: 16, top: 12, bottom: 12 });
        }, Text);
        // 评论预览：让人确认自己长按的是哪一条
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Divider.strokeWidth(0.5);
        }, Divider);
        // V2.1.8 反馈：文案统一为「xx评论」格式，与「删隐评论」一致，
        // 不再出现「复制 / 分享 / 举报」这类不带「评论」后缀的项。
        // V2.1.9：复制拆成「复制全部」与「自由复制」——后者让用户自己框选要复制的内容与长度。
        this.commentSheetAction.bind(this)('复制全部评论', false, () => {
            this.copyComment();
        });
        this.commentSheetAction.bind(this)('自由复制评论', false, () => {
            this.openFreeCopyComment();
        });
        this.commentSheetAction.bind(this)('分享评论', false, () => {
            this.shareComment();
        });
        this.commentSheetAction.bind(this)('举报评论', false, () => {
            this.toast('举报入口待接入');
        });
        this.commentSheetAction.bind(this)('删隐评论', true, () => {
            this.deleteOrHideComment();
        });
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Divider.strokeWidth(0.5);
            Divider.margin({ top: 4 });
        }, Divider);
        this.commentSheetAction.bind(this)('取消', false, () => {
            // 只关面板
        });
        Column.pop();
    }
    /**
     * V2.1.9：自由复制评论面板。
     * 正文用 .copyOption(LocalDevice) 打开系统选词菜单，用户长按后自己拖动把手选择要复制的内容与长度；
     * 应用不直接写剪贴板，选中内容由系统复制/分享菜单处理，做到「用户自定义复制文本内容和长度」。
     */
    freeCopyCommentSheet(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding({ bottom: 6 });
            Column.clip(true);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('自由复制评论');
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.width('100%');
            Text.textAlign(TextAlign.Center);
            Text.padding({ top: 16, bottom: 10 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('长按下方文字，拖动选择要复制的内容');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.width('100%');
            Text.textAlign(TextAlign.Center);
            Text.padding({ bottom: 12 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.scrollBar(BarState.Auto);
            Scroll.constraintSize({ maxHeight: '50%' });
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.sheetComment.message);
            Text.fontSize(15);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.copyOption(CopyOptions.LocalDevice);
            Text.textAlign(TextAlign.Start);
            Text.width('100%');
            Text.padding(16);
        }, Text);
        Text.pop();
        Scroll.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Divider.strokeWidth(0.5);
        }, Divider);
        this.commentSheetAction.bind(this)('完成', false, () => {
            // 只关面板，复制已由系统选词菜单完成
        });
        Column.pop();
    }
    /** 长按面板里的一行操作 */
    commentSheetAction(label: string, danger: boolean, action: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.width('100%');
            Text.textAlign(TextAlign.Center);
            Text.fontSize(15);
            Text.fontColor(danger ? { "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ top: 15, bottom: 15 });
            Text.onClick(() => {
                this.closeSheet();
                action();
            });
        }, Text);
        Text.pop();
    }
    /** 竖屏视频下方独立信息区：UP 信息 + 简介（占据视频与操作栏之间的空位） */
    portraitInfoOverlay(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 8 });
            Column.width('100%');
            Column.padding({ left: 16, right: 16, top: 30, bottom: 10 });
            Column.linearGradient({
                angle: 180,
                colors: [['#00000000', 0.0], ['#99000000', 0.28], ['#CC000000', 0.58], ['#E6000000', 1.0]]
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.detail.authorFace.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.detail.authorFace);
                        Image.width(38);
                        Image.height(38);
                        Image.borderRadius(19);
                        Image.objectFit(ImageFit.Cover);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                        Image.onClick(() => {
                            this.openAuthor();
                        });
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width(38);
                        Column.height(38);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831250, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(38);
                        SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.detail.authorName.length > 0 ? this.detail.authorName : 'UP 主');
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Bold);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.detail.followerText.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${this.detail.followerText} 粉丝`);
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.opacity(0.72);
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
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 3 });
            Row.padding({ left: 10, right: 14, top: 6, bottom: 6 });
            Row.backgroundColor(this.authorFollowed ? { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(15);
            Row.onClick(() => {
                this.toggleAuthorFollow();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(this.authorFollowed ? { "id": 125831490, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 125831481, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(12);
            SymbolGlyph.fontColor([this.authorFollowed ? { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.authorFollowed ? '已关注' : '关注');
            Text.fontSize(13);
            Text.fontColor(this.authorFollowed ? { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.detail.title.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.detail.title);
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.opacity(0.88);
                        Text.maxLines(this.portraitDescExpanded ? 12 : 1);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                        Text.width('100%');
                        Text.onClick(() => {
                            this.portraitDescExpanded = !this.portraitDescExpanded;
                        });
                    }, Text);
                    Text.pop();
                });
            }
            // V2.1.6：竖屏简介下方挂同一张合集卡，点开还是那个选集面板
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        // V2.1.6：竖屏简介下方挂同一张合集卡，点开还是那个选集面板
        this.portraitSeasonCard.bind(this)();
        Column.pop();
    }
    /**
     * 竖屏点赞项。
     *
     * 单独写一个 Builder 而不是复用 portraitActionCount：@Builder 的值传参不会随状态刷新，
     * 点赞态与数字必须在 Builder 内部直接读 @State，点完才会立刻变色。
     */
    likePortraitItem(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.width(40);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(() => {
                if (this.suppressLikeClick) {
                    this.suppressLikeClick = false;
                    return;
                }
                this.toggleLike();
            });
            globalThis.Gesture.create(GesturePriority.Low);
            LongPressGesture.create({ repeat: false, duration: 300 });
            LongPressGesture.onAction(() => {
                this.startTripleHold();
            });
            LongPressGesture.onActionEnd(() => {
                this.cancelTripleHold();
            });
            LongPressGesture.onActionCancel(() => {
                this.cancelTripleHold();
            });
            LongPressGesture.pop();
            globalThis.Gesture.pop();
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832147, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(24);
            SymbolGlyph.fontColor([this.liked ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // V2.2.3 补充：长按三连的绕圈进度环，圈满触发，中途松手取消
            if (this.tripleHoldActive) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Progress.create({ value: this.tripleHoldPct, total: 100, type: ProgressType.Ring });
                        Progress.width(36);
                        Progress.height(36);
                        Progress.style({ strokeWidth: 2 });
                        Progress.color({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Progress);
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
            Text.create(this.likeTextUi.length > 0 ? this.bareCount(this.likeTextUi) : '赞');
            Text.fontSize(9);
            Text.fontColor(this.liked ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.opacity(this.liked ? 1 : 0.85);
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Column.pop();
    }
    /** 竖屏操作行里的收藏项：与横屏同源，已收藏时常亮 */
    favPortraitItem(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.width(40);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(() => {
                this.openFavSheet();
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831520, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(24);
            SymbolGlyph.fontColor([this.favored ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.detail.favText.length > 0 ? this.bareCount(this.detail.favText) : '藏');
            Text.fontSize(9);
            Text.fontColor(this.favored ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.opacity(this.favored ? 1 : 0.85);
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Column.pop();
    }
    /** 竖屏底部操作行：弹幕输入 + 互动图标横排 + 底部细进度线（黑底，参考 Pilihos） */
    portraitActionBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 0 });
            Column.width('100%');
            Column.backgroundColor(Color.Black);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.padding({ left: 12, right: 12, top: 6, bottom: 8 + this.bottomInset });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 弹幕输入框（弹幕开关并入最右侧）
            Row.create();
            // 弹幕输入框（弹幕开关并入最右侧）
            Row.height(38);
            // 弹幕输入框（弹幕开关并入最右侧）
            Row.layoutWeight(1);
            // 弹幕输入框（弹幕开关并入最右侧）
            Row.padding({ left: 12, right: 10 });
            // 弹幕输入框（弹幕开关并入最右侧）
            Row.backgroundColor({ "id": 16777237, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 弹幕输入框（弹幕开关并入最右侧）
            Row.borderRadius(17);
            // 弹幕输入框（弹幕开关并入最右侧）
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831778, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(15);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('发弹幕');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.layoutWeight(1);
            Text.margin({ left: 6 });
            Text.onClick(() => {
                this.openDanmakuComposer();
            });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831778, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([this.prefs.danmakuOn
                    ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
            SymbolGlyph.onClick(() => {
                this.toggleDanmaku();
            });
        }, SymbolGlyph);
        // 弹幕输入框（弹幕开关并入最右侧）
        Row.pop();
        this.likePortraitItem.bind(this)();
        this.portraitActionCount.bind(this)({ "id": 125832344, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, this.detail.coinText.length > 0 ? this.bareCount(this.detail.coinText) : '币', () => {
            // V2.2.1：竖屏操作行的币按钮同样打开投币面板
            this.openCoinSheet();
        }, { "id": 16777263, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        this.favPortraitItem.bind(this)();
        // 评论：退出竖屏连播，回到普通播放页并直接切到评论区
        this.portraitActionCount.bind(this)({ "id": 125831766, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, this.detail.replyText.length > 0 ? this.bareCount(this.detail.replyText) : '评', () => {
            this.exitPortraitToComments();
        });
        Row.pop();
        Column.pop();
    }
    /** 竖屏连播进度条：与普通播放区 bottomBar 同款可拖动 Slider，夹在简介区与操作行之间 */
    portraitProgressBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.height(PLAYER_CTRL_HEIGHT);
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Row.backgroundColor(Color.Black);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.formatMs(this.positionMs));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Slider.create({
                value: this.positionMs,
                min: 0,
                max: this.durationMs > 0 ? this.durationMs : 1,
                style: SliderStyle.OutSet
            });
            Slider.selectedColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Slider.trackColor({ "id": 16777237, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Slider.blockColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Slider.trackThickness(2);
            Slider.layoutWeight(1);
            Slider.onChange((value: number, mode: SliderChangeMode) => {
                this.dragging = mode !== SliderChangeMode.End;
                this.positionMs = value;
                this.positionRawMs = value;
                this.lastShownSec = Math.floor(value / 1000);
                // 弹幕跟着进度条走：拖动时立刻按新位置重排，松手 seek 后不用再等一次同步
                this.danmakuSetClock(value);
                if (mode === SliderChangeMode.End) {
                    this.player.seek(value);
                    this.showControls();
                }
            });
        }, Slider);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.formatMs(this.durationMs));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
    }
    /** 竖屏底部单个互动项（图标 + 数字）。action 传入则替换默认的占位 toast */
    portraitActionCount(icon: Resource, label: string, action?: () => void, imageIcon?: Resource, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.width(40);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(() => {
                if (action !== undefined) {
                    action();
                }
                else {
                    this.toast(`${label} 功能待接入`);
                }
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (imageIcon !== undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(imageIcon);
                        Image.width(24);
                        Image.height(24);
                        Image.objectFit(ImageFit.Contain);
                        Image.fillColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create(icon);
                        SymbolGlyph.fontSize(24);
                        SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.fontSize(9);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.opacity(0.85);
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Column.pop();
    }
    /** 工具行：左侧简介 / 评论 / 设置 · 正中竖屏连播入口 · 右侧弹幕输入（总开关并入其中） */
    actionBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
            Stack.width('100%');
            Stack.height(ACTION_BAR_HEIGHT);
            Stack.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Stack.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Stack.border({ width: { bottom: 1 }, color: { "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 18 });
        }, Row);
        this.infoTabText.bind(this)('简介', 'brief', 0);
        this.infoTabText.bind(this)('评论', 'comments', 1);
        this.infoTabText.bind(this)('设置', 'settings', 2);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 弹幕输入与总开关合成一颗胶囊：开关就贴在输入框最右侧，不再单独占一个图标位
            Row.create();
            // 弹幕输入与总开关合成一颗胶囊：开关就贴在输入框最右侧，不再单独占一个图标位
            Row.width(132);
            // 弹幕输入与总开关合成一颗胶囊：开关就贴在输入框最右侧，不再单独占一个图标位
            Row.height(30);
            // 弹幕输入与总开关合成一颗胶囊：开关就贴在输入框最右侧，不再单独占一个图标位
            Row.padding({ left: 12, right: 10 });
            // 弹幕输入与总开关合成一颗胶囊：开关就贴在输入框最右侧，不再单独占一个图标位
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 弹幕输入与总开关合成一颗胶囊：开关就贴在输入框最右侧，不再单独占一个图标位
            Row.borderRadius(15);
            // 弹幕输入与总开关合成一颗胶囊：开关就贴在输入框最右侧，不再单独占一个图标位
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('发一条弹幕');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
            Text.onClick(() => {
                this.openDanmakuComposer();
            });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831778, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([this.prefs.danmakuOn
                    ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
            SymbolGlyph.onClick(() => {
                this.toggleDanmaku();
            });
        }, SymbolGlyph);
        // 弹幕输入与总开关合成一颗胶囊：开关就贴在输入框最右侧，不再单独占一个图标位
        Row.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 这一行的正中间：竖屏连播入口（下箭头 = 画面向下铺满，进入后变上箭头收起）。
            // V2.1.0：原「画面下方那条横线把手」已并入这颗箭头 ——
            //   轻点：立刻进出竖屏；按住往下拖：像拉把手一样把画面逐步撑高，拖到 76% 屏高松手即进竖屏。
            // 用互斥手势组（不是同时挂 onClick + PanGesture）：Tap 与 Pan 谁先成立谁生效，不会一下点两次。
            Row.create();
            // 这一行的正中间：竖屏连播入口（下箭头 = 画面向下铺满，进入后变上箭头收起）。
            // V2.1.0：原「画面下方那条横线把手」已并入这颗箭头 ——
            //   轻点：立刻进出竖屏；按住往下拖：像拉把手一样把画面逐步撑高，拖到 76% 屏高松手即进竖屏。
            // 用互斥手势组（不是同时挂 onClick + PanGesture）：Tap 与 Pan 谁先成立谁生效，不会一下点两次。
            Row.width(30);
            // 这一行的正中间：竖屏连播入口（下箭头 = 画面向下铺满，进入后变上箭头收起）。
            // V2.1.0：原「画面下方那条横线把手」已并入这颗箭头 ——
            //   轻点：立刻进出竖屏；按住往下拖：像拉把手一样把画面逐步撑高，拖到 76% 屏高松手即进竖屏。
            // 用互斥手势组（不是同时挂 onClick + PanGesture）：Tap 与 Pan 谁先成立谁生效，不会一下点两次。
            Row.height(30);
            // 这一行的正中间：竖屏连播入口（下箭头 = 画面向下铺满，进入后变上箭头收起）。
            // V2.1.0：原「画面下方那条横线把手」已并入这颗箭头 ——
            //   轻点：立刻进出竖屏；按住往下拖：像拉把手一样把画面逐步撑高，拖到 76% 屏高松手即进竖屏。
            // 用互斥手势组（不是同时挂 onClick + PanGesture）：Tap 与 Pan 谁先成立谁生效，不会一下点两次。
            Row.justifyContent(FlexAlign.Center);
            // 这一行的正中间：竖屏连播入口（下箭头 = 画面向下铺满，进入后变上箭头收起）。
            // V2.1.0：原「画面下方那条横线把手」已并入这颗箭头 ——
            //   轻点：立刻进出竖屏；按住往下拖：像拉把手一样把画面逐步撑高，拖到 76% 屏高松手即进竖屏。
            // 用互斥手势组（不是同时挂 onClick + PanGesture）：Tap 与 Pan 谁先成立谁生效，不会一下点两次。
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 这一行的正中间：竖屏连播入口（下箭头 = 画面向下铺满，进入后变上箭头收起）。
            // V2.1.0：原「画面下方那条横线把手」已并入这颗箭头 ——
            //   轻点：立刻进出竖屏；按住往下拖：像拉把手一样把画面逐步撑高，拖到 76% 屏高松手即进竖屏。
            // 用互斥手势组（不是同时挂 onClick + PanGesture）：Tap 与 Pan 谁先成立谁生效，不会一下点两次。
            Row.borderRadius(15);
            globalThis.Gesture.create(GesturePriority.Low);
            GestureGroup.create(GestureMode.Exclusive);
            TapGesture.create({ count: 1 });
            TapGesture.onAction(() => {
                this.togglePortraitMode();
            });
            TapGesture.pop();
            PanGesture.create({ fingers: 1, direction: PanDirection.Vertical, distance: 6 });
            PanGesture.onActionStart(() => {
                this.arrowDragging = false;
                this.displayDragBase = this.displayExtra;
            });
            PanGesture.onActionUpdate((event: GestureEvent) => {
                // 只有竖屏化视频、且不在全屏 / 连播里，往下拖才有撑高画面的含义；其余情况只当点击
                if (!this.canExpandVertical() || this.playEnded) {
                    return;
                }
                if (!this.arrowDragging && Math.abs(event.offsetY) >= 6) {
                    this.arrowDragging = true;
                }
                if (this.arrowDragging) {
                    this.onDisplayDragUpdate(event.offsetY);
                }
            });
            PanGesture.onActionEnd(() => {
                if (!this.arrowDragging) {
                    return;
                }
                this.arrowDragging = false;
                this.onDisplayDragEnd();
            });
            PanGesture.onActionCancel(() => {
                if (this.arrowDragging) {
                    this.arrowDragging = false;
                    this.onDisplayDragEnd();
                }
            });
            PanGesture.pop();
            GestureGroup.pop();
            globalThis.Gesture.pop();
            // 这一行的正中间：竖屏连播入口（下箭头 = 画面向下铺满，进入后变上箭头收起）。
            // V2.1.0：原「画面下方那条横线把手」已并入这颗箭头 ——
            //   轻点：立刻进出竖屏；按住往下拖：像拉把手一样把画面逐步撑高，拖到 76% 屏高松手即进竖屏。
            // 用互斥手势组（不是同时挂 onClick + PanGesture）：Tap 与 Pan 谁先成立谁生效，不会一下点两次。
            Row.accessibilityText(this.portraitMode
                ? '轻点退出竖屏模式' : '轻点进入竖屏模式，按住向下拖可逐步放大画面');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(this.portraitMode
                ? { "id": 125832665, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([!this.portraitMode && this.displayExtra > 0
                    ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 这一行的正中间：竖屏连播入口（下箭头 = 画面向下铺满，进入后变上箭头收起）。
        // V2.1.0：原「画面下方那条横线把手」已并入这颗箭头 ——
        //   轻点：立刻进出竖屏；按住往下拖：像拉把手一样把画面逐步撑高，拖到 76% 屏高松手即进竖屏。
        // 用互斥手势组（不是同时挂 onClick + PanGesture）：Tap 与 Pan 谁先成立谁生效，不会一下点两次。
        Row.pop();
        Stack.pop();
    }
    /** service 层的计数带「播放 / 弹幕」后缀，参考图只要数字 */
    private bareCount(text: string): string {
        return text.replace('播放', '').replace('弹幕', '');
    }
    private two(value: number): string {
        return value < 10 ? `0${value}` : `${value}`;
    }
    /** 参考图的绝对发布时间：2026-11-21 11:47 */
    private publishAbsolute(ts: number): string {
        if (!Number.isFinite(ts) || ts <= 0) {
            return '';
        }
        const date: Date = new Date(Math.floor(ts) * 1000);
        return `${date.getFullYear()}-${this.two(date.getMonth() + 1)}-${this.two(date.getDate())}`
            + ` ${this.two(date.getHours())}:${this.two(date.getMinutes())}`;
    }
    /** 作者副标题：粉丝 / 投稿（接口没拿到就退回评论数，避免出现空行） */
    private authorSubText(): string {
        const parts: Array<string> = [];
        if (this.detail.followerText.length > 0) {
            parts.push(`${this.detail.followerText} 粉丝`);
        }
        if (this.detail.archiveText.length > 0) {
            parts.push(`${this.detail.archiveText} 投稿`);
        }
        if (parts.length === 0) {
            const reply: string = this.detail.replyText.length > 0 ? this.detail.replyText : '0';
            return `${reply} 条评论`;
        }
        return parts.join(' · ');
    }
    /** 向关系接口核对作者关注态：未登录 / 失败时保持原值，不闪 */
    private async refreshAuthorFollow(): Promise<void> {
        const mid: number = this.detail.authorMid;
        if (mid <= 0) {
            return;
        }
        try {
            const followed: boolean = await SpaceService.isFollowing(mid);
            // 查询期间可能已经切到别的视频，旧结果不能盖掉新作者的状态
            if (mid === this.detail.authorMid) {
                this.authorFollowed = followed;
            }
        }
        catch (err) {
            console.info(`MuLiVideo author follow refresh failed: ${err}`);
        }
    }
    /** 作者栏关注 / 取关：乐观更新，失败回滚 */
    private async toggleAuthorFollow(): Promise<void> {
        const mid: number = this.detail.authorMid;
        if (mid <= 0) {
            this.toast('UP 主信息还没就绪');
            return;
        }
        if (this.authorFollowBusy) {
            return;
        }
        if (!AuthService.isLogin()) {
            this.toast('请先登录后再关注');
            return;
        }
        const next: boolean = !this.authorFollowed;
        this.authorFollowBusy = true;
        this.authorFollowed = next;
        try {
            await SpaceService.setFollow(mid, next);
            this.toast(next ? '已关注' : '已取消关注');
        }
        catch (err) {
            this.authorFollowed = !next;
            this.toast(err instanceof Error ? err.message : '关注操作失败');
        }
        finally {
            this.authorFollowBusy = false;
        }
    }
    /** 进作者的个人主页（头像 / 昵称可点，关注按钮单独响应） */
    private openAuthor(): void {
        if (this.detail.authorMid <= 0) {
            this.toast('UP 主信息还没就绪');
            return;
        }
        if (this.pathStack !== undefined) {
            this.pushChild('user', new UserOpenParam(this.detail.authorMid));
        }
    }
    /** 作者行：头像 + 昵称 + 粉丝/投稿 + 关注（参考图） */
    authorBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.padding({ top: 12, bottom: 10 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.detail.authorFace.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.detail.authorFace);
                        Image.width(42);
                        Image.height(42);
                        Image.borderRadius(21);
                        Image.objectFit(ImageFit.Cover);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                        Image.onClick(() => {
                            this.openAuthor();
                        });
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width(42);
                        Column.height(42);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831250, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(42);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
            Column.onClick(() => {
                this.openAuthor();
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.detail.authorName.length > 0 ? `@${this.detail.authorName}` : 'UP 主');
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.authorSubText());
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 3 });
            Row.padding({ left: 10, right: 14, top: 6, bottom: 6 });
            Row.backgroundColor(this.authorFollowed ? { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(15);
            Row.onClick(() => {
                this.toggleAuthorFollow();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(this.authorFollowed ? { "id": 125831490, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 125831481, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(12);
            SymbolGlyph.fontColor([this.authorFollowed ? { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.authorFollowed ? '已关注' : '关注');
            Text.fontSize(13);
            Text.fontColor(this.authorFollowed ? { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        Row.pop();
    }
    /** 标题行：右侧箭头控制简介展开 */
    titleRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Top);
            Row.padding({ bottom: 8 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.detail.title);
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Medium);
            Text.lineHeight(24);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(this.briefExpanded ? 8 : 2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(this.briefExpanded
                ? { "id": 125832665, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
            SymbolGlyph.onClick(() => {
                this.briefExpanded = !this.briefExpanded;
            });
        }, SymbolGlyph);
        Row.pop();
    }
    /** 元信息：播放量 · 弹幕数 · 发布时间（参考图顺序） */
    metaRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
            Row.padding({ bottom: 12 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831826, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.bareCount(this.detail.viewText));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.margin({ left: 3 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('·');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.margin({ left: 7, right: 7 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831778, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(13);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.detail.danmuText);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.margin({ left: 3 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`发布于 ${this.publishAbsolute(this.detail.pubTs)}`);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.margin({ left: 12 });
        }, Text);
        Text.pop();
        Row.pop();
    }
    /** 单个互动项：图标在上、数字或动作名在下。action 传入则替换默认的占位 toast */
    actionItem(icon: Resource, label: string, action?: () => void, imageIcon?: Resource, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 5 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(() => {
                if (action !== undefined) {
                    action();
                }
                else {
                    this.toast(`${label} 功能待接入`);
                }
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (imageIcon !== undefined) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(imageIcon);
                        Image.width(23);
                        Image.height(23);
                        Image.objectFit(ImageFit.Contain);
                        Image.fillColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create(icon);
                        SymbolGlyph.fontSize(23);
                        SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Column.pop();
    }
    /** 互动行里的点赞项：同上，直接在 Builder 内读 @State，点完立刻变色 / 变数字 */
    likeActionItem(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 5 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(() => {
                if (this.suppressLikeClick) {
                    this.suppressLikeClick = false;
                    return;
                }
                this.toggleLike();
            });
            globalThis.Gesture.create(GesturePriority.Low);
            LongPressGesture.create({ repeat: false, duration: 300 });
            LongPressGesture.onAction(() => {
                this.startTripleHold();
            });
            LongPressGesture.onActionEnd(() => {
                this.cancelTripleHold();
            });
            LongPressGesture.onActionCancel(() => {
                this.cancelTripleHold();
            });
            LongPressGesture.pop();
            globalThis.Gesture.pop();
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.Center });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832147, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(23);
            SymbolGlyph.fontColor([this.liked ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // V2.2.3 补充：长按三连的绕圈进度环，圈满触发，中途松手取消
            if (this.tripleHoldActive) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Progress.create({ value: this.tripleHoldPct, total: 100, type: ProgressType.Ring });
                        Progress.width(36);
                        Progress.height(36);
                        Progress.style({ strokeWidth: 2 });
                        Progress.color({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Progress);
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
            Text.create(this.likeTextUi.length > 0 ? this.likeTextUi : '点赞');
            Text.fontSize(11);
            Text.fontColor(this.liked ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Column.pop();
    }
    /** 互动行里的收藏项：已在收藏夹里就常亮，点开选择收藏夹 */
    favActionItem(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 5 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(() => {
                this.openFavSheet();
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831520, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(23);
            SymbolGlyph.fontColor([this.favored ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.detail.favText.length > 0 ? this.detail.favText : '收藏');
            Text.fontSize(11);
            Text.fontColor(this.favored ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Column.pop();
    }
    /** 六项互动：点赞 / 点踩 / toubi / 收藏 / 再看 / 分享（参考图） */
    actionRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ top: 4, bottom: 10 });
        }, Row);
        this.likeActionItem.bind(this)();
        this.actionItem.bind(this)({ "id": 125832149, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, '点踩');
        this.actionItem.bind(this)({ "id": 125832344, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, this.detail.coinText.length > 0 ? this.detail.coinText : '投币', () => {
            // V2.2.1：接投币面板（参考 PiliNara，web 端 coin/add）
            this.openCoinSheet();
        }, { "id": 16777263, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        this.favActionItem.bind(this)();
        this.actionItem.bind(this)({ "id": 125831551, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, '再看', () => {
            this.addToWatchLater();
        });
        this.actionItem.bind(this)({ "id": 125831499, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, this.detail.shareText.length > 0 ? this.detail.shareText : '分享', () => {
            this.shareVideo();
        });
        Row.pop();
    }
    /**
     * 简介标签（V2.1.6）：接口单独拉取，包裹在简介区内。
     *
     * 一个标签都没拉到时整段不渲染 —— 不给空行留白。
     */
    tagRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.tagList.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Flex.create({ wrap: FlexWrap.Wrap });
                        Flex.width('100%');
                        Flex.padding({ top: 2 });
                    }, Flex);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = (_item, index: number) => {
                            const tag = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(tag);
                                Text.fontSize(11);
                                Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                Text.padding({ left: 8, right: 8, top: 3, bottom: 3 });
                                Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                Text.borderRadius(9);
                                Text.margin({ right: 6, bottom: 6 });
                                Text.maxLines(1);
                                Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                            }, Text);
                            Text.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.tagList, forEachItemGenFunction, (tag: string, index: number) => `${index}-${tag}`, true, true);
                    }, ForEach);
                    ForEach.pop();
                    Flex.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
    }
    /** 简介：标题右侧箭头展开后，在互动行下方直接向下铺开 */
    briefBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.width('100%');
            Column.alignItems(HorizontalAlign.Start);
            Column.padding({ top: 4, bottom: 12 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.detail.desc.length > 0 ? this.detail.desc : '该视频没有简介');
            Text.width('100%');
            Text.fontSize(13);
            Text.lineHeight(20);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(10);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.copyOption(this.briefCopy ? CopyOptions.LocalDevice : CopyOptions.None);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`BV号 ${this.detail.bvid}`);
            Text.width('100%');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.copyOption(this.briefCopy ? CopyOptions.LocalDevice : CopyOptions.None);
        }, Text);
        Text.pop();
        Column.pop();
    }
    /**
     * 视频合集（V2.1.6）。
     *
     * 稿件属于某个合集时 view 接口会带 `ugc_season`。这里只放一张**单卡片**：
     * 左边合集名、右边下拉箭头，点开走系统半模态的选集面板（`seasonSheet`）。
     * 选集直接在本页视频区换源播放，不再压一个新的二级页。
     */
    seasonBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.detail.season !== null && this.detail.season.episodes.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 8 });
                        Row.width('100%');
                        Row.padding({ left: 12, right: 12, top: 9, bottom: 9 });
                        Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Row.borderRadius(12);
                        Row.margin({ top: 4, bottom: 12 });
                        Row.onClick(() => {
                            this.openSheet(SHEET_SEASON);
                        });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 2 });
                        Column.layoutWeight(1);
                        Column.alignItems(HorizontalAlign.Start);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('合集');
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.detail.season.title);
                        Text.fontSize(13);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(1);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                    }, Text);
                    Text.pop();
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`共 ${this.detail.season.total} 集`);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(13);
                        SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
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
    }
    /** 竖屏沉浸态里的合集卡：压在简介（标题）下方，半透明底不要抢画面 */
    portraitSeasonCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.detail.season !== null && this.detail.season.episodes.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 6 });
                        Row.width('100%');
                        Row.padding({ left: 9, right: 9, top: 5, bottom: 5 });
                        Row.backgroundColor('#33FFFFFF');
                        Row.borderRadius(9);
                        Row.margin({ top: 6 });
                        Row.onClick(() => {
                            this.openSheet(SHEET_SEASON);
                        });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('合集');
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.opacity(0.72);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.detail.season.title);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(1);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                        Text.layoutWeight(1);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`共 ${this.detail.season.total} 集`);
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.opacity(0.6);
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(11);
                        SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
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
    }
    /** 合集里全部集数（面板用），无合集时给空数组 */
    private seasonList(): Array<SeasonEpisode> {
        return this.detail.season !== null ? this.detail.season.episodes : [];
    }
    /**
     * 合集选集面板（系统半模态）：左封面、右信息，上滑浏览全部。
     * 点一条直接在本页视频区换源，并切进竖屏沉浸模式。
     */
    seasonSheet(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 0 });
            Column.width('100%');
            Column.height('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.padding({ left: 18, right: 18, top: 4, bottom: 10 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 2 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.detail.season !== null ? `合集 · ${this.detail.season.title}` : '合集');
            Text.fontSize(17);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`共 ${this.seasonList().length} 集 · 点一集直接在本页播放`);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create({ space: 2 });
            List.layoutWeight(1);
            List.width('100%');
            List.padding({ left: 10, right: 10 });
            List.scrollBar(BarState.Off);
            List.edgeEffect(EdgeEffect.Spring);
        }, List);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const ep = _item;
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
                        this.seasonSheetRow.bind(this)(ep, index);
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(itemCreation2, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(elmtId, this.seasonList(), forEachItemGenFunction, (ep: SeasonEpisode, index: number) => `${index}-${ep.bvid}`, true, true);
        }, ForEach);
        ForEach.pop();
        List.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(this.bottomInset + 8);
        }, Row);
        Row.pop();
        Column.pop();
    }
    /** 选集面板里的一行：左封面、右标题与时长/播放量，当前集用主题色 */
    seasonSheetRow(ep: SeasonEpisode, index: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.padding({ left: 8, right: 8, top: 7, bottom: 7 });
            Row.borderRadius(10);
            Row.onClick(() => {
                this.playSeasonEpisode(ep, index);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (ep.cover.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(ep.cover);
                        Image.width(112);
                        Image.height(63);
                        Image.borderRadius(8);
                        Image.objectFit(ImageFit.Cover);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width(112);
                        Column.height(63);
                        Column.borderRadius(8);
                        Column.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Column);
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(ep.title.length > 0 ? ep.title : '未命名');
            Text.fontSize(13);
            Text.fontColor(ep.bvid === this.detail.bvid
                ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.seasonRowMeta(ep, index));
            Text.fontSize(10);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.width('100%');
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (ep.bvid === this.detail.bvid) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('正在播放');
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
    }
    /** 选集行副标题：第 N 集 · 时长 · 播放量 */
    private seasonRowMeta(ep: SeasonEpisode, index: number): string {
        const parts: Array<string> = [`第 ${index + 1} 集`];
        if (ep.duration > 0) {
            parts.push(durationText(ep.duration));
        }
        if (ep.viewText.length > 0) {
            parts.push(`${ep.viewText} 播放`);
        }
        return parts.join(' · ');
    }
    /**
     * 选集播放：**不压新页面**，直接在本页视频区换源；并切进竖屏沉浸模式。
     * 封面先挂到切换垫层，取流慢也不会是一屏纯黑。
     */
    private playSeasonEpisode(ep: SeasonEpisode, index: number): void {
        if (ep.bvid.length === 0) {
            return;
        }
        this.closeSheet();
        this.holdSpeedActive = false;
        if (ep.cover.length > 0) {
            this.portraitNextCover = ep.cover;
        }
        this.briefExpanded = false;
        this.resetTab();
        this.videoParam = new VideoOpenParam(ep.bvid, ep.aid, ep.cid);
        // 选集不再强制切竖屏沉浸：就在当前的横屏播放页里换源播放，
        // 想沉浸观看仍然可以自己点竖屏按钮。
        if (this.portraitMode) {
            this.portraitMode = false;
            setTimeout(() => {
                this.syncCanvasSize();
            }, 60);
        }
        this.loadDetail();
        this.scroller.scrollTo({ xOffset: 0, yOffset: 0 });
        this.toast(`正在播放第 ${index + 1} 集`);
    }
    /** 设置页签：内联向下列表，不占用侧边栏 */
    settingsBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('播放设置');
            Text.width('100%');
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ top: 14 });
        }, Text);
        Text.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new PlayerSettingsPanel(this, {
                        prefs: this.__prefs,
                        onChanged: (key: string, value: number | boolean | string): void => {
                            this.onSettingsChanged(key, value);
                        },
                        onShare: (): void => {
                            this.shareVideo();
                        },
                        onReduce: (): void => {
                            this.reduceCurrentVideo();
                        }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 8114, col: 7 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            __prefs__Link__Internal: this.__prefs,
                            prefs: this.prefs,
                            onChanged: (key: string, value: number | boolean | string): void => {
                                this.onSettingsChanged(key, value);
                            },
                            onShare: (): void => {
                                this.shareVideo();
                            },
                            onReduce: (): void => {
                                this.reduceCurrentVideo();
                            }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {});
                }
            }, { name: "PlayerSettingsPanel" });
        }
        Column.pop();
    }
    /** 推荐列表项：左封面右文案（参考图） */
    recommendRow(card: VideoCard, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.padding({ top: 8, bottom: 8 });
            Row.alignItems(VerticalAlign.Top);
            Row.onClick(() => {
                this.openCard(card);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.BottomEnd });
            Stack.width(132);
            Stack.height(74);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(card.cover);
            Image.width(132);
            Image.height(74);
            Image.objectFit(ImageFit.Cover);
            Image.borderRadius(6);
            Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (card.duration > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(durationText(card.duration));
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 4, right: 4, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777237, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
            // 右侧信息区三行（V2.2.2）：
            //   第一行 视频名称（两行截断）
            //   第二行 (已关注) UP 主——去掉 @ 前缀，已关注时给同款标记
            //   第三行 播放量 + 弹幕数 + 投币数（图标 + 数字）
            Column.create({ space: 4 });
            // 右侧信息区三行（V2.2.2）：
            //   第一行 视频名称（两行截断）
            //   第二行 (已关注) UP 主——去掉 @ 前缀，已关注时给同款标记
            //   第三行 播放量 + 弹幕数 + 投币数（图标 + 数字）
            Column.layoutWeight(1);
            // 右侧信息区三行（V2.2.2）：
            //   第一行 视频名称（两行截断）
            //   第二行 (已关注) UP 主——去掉 @ 前缀，已关注时给同款标记
            //   第三行 播放量 + 弹幕数 + 投币数（图标 + 数字）
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(card.title);
            Text.fontSize(14);
            Text.lineHeight(19);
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
            if (card.followed) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('已关注');
                        Text.fontSize(9);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 3, right: 3, top: 1, bottom: 1 });
                        Text.border({ width: 0.5, color: { "id": 16777226, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } });
                        Text.borderRadius(3);
                        Text.flexShrink(0);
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
            Text.create(this.recommendAuthor(card));
            Text.fontSize(11);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        Row.pop();
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new VideoStats(this, {
                        play: card.viewText,
                        danmu: card.danmuText,
                        coin: card.coinText ?? '',
                        iconSize: 11,
                        textSize: 11,
                        tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 8184, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            play: card.viewText,
                            danmu: card.danmuText,
                            coin: card.coinText ?? '',
                            iconSize: 11,
                            textSize: 11,
                            tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }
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
                        tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }
                    });
                }
            }, { name: "VideoStats" });
        }
        // 右侧信息区三行（V2.2.2）：
        //   第一行 视频名称（两行截断）
        //   第二行 (已关注) UP 主——去掉 @ 前缀，已关注时给同款标记
        //   第三行 播放量 + 弹幕数 + 投币数（图标 + 数字）
        Column.pop();
        Row.pop();
    }
    /** 推荐行第二行：UP 主名（没有 @ 前缀；没有 UP 名时退回分区名，免得整行空着） */
    private recommendAuthor(card: VideoCard): string {
        if (card.author.length > 0) {
            return card.author;
        }
        return card.tname !== undefined ? card.tname : '';
    }
    recommendBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Divider);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ top: 12, bottom: 4 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('相关推荐');
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.recommendLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('加载中…');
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
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.recommendList.length === 0 && !this.recommendLoading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('暂无推荐内容');
                        Text.width('100%');
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ top: 8, bottom: 16 });
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const card = _item;
                            this.recommendRow.bind(this)(card);
                        };
                        this.forEachUpdateFunction(elmtId, this.recommendList, forEachItemGenFunction, (card: VideoCard) => `rcmd_${card.bvid}`, false, false);
                    }, ForEach);
                    ForEach.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    /** 评论头部：总数 + 排序（按时间 / 按热度，用系统菜单切换） */
    commentHeader(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(46);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(`评论 ${this.commentCountText()}`);
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 3 });
            Row.padding({ left: 8, right: 4, top: 4, bottom: 4 });
            Row.onClick(() => {
                // 点击整体在「时间 / 热度」之间来回切，保持交互一步到位
                this.switchSort(this.commentSort === CommentService.MODE_TIME
                    ? CommentService.MODE_HOT : CommentService.MODE_TIME);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.commentSort === CommentService.MODE_TIME ? '按时间' : '按热度');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(11);
            SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        Row.pop();
    }
    /** 单条评论：头像 + 昵称 / 等级 + 正文 + 时间与互动 */
    /**
     * 把评论正文按「表情标记」切成 文本 / 图片 片段。
     * 接口 content.emote 给出 `[doge]` → 图片地址，渲染时用 ImageSpan 内联成图，
     * 避免正文直接露出 `[doge]` 这种文字标记。
     */
    private splitComment(message: string, emotes: Array<CommentEmote>): Array<CommentSegment> {
        const segments: Array<CommentSegment> = [];
        if (message.length === 0) {
            return segments;
        }
        if (emotes.length === 0) {
            this.pushTextSegments(segments, message);
            return segments;
        }
        let rest: string = message;
        let guard: number = 0;
        while (rest.length > 0 && guard < 500) {
            guard += 1;
            // 在剩余串里找位置最靠前的表情标记（多个表情都在场时按出现顺序切）
            let hitIndex: number = -1;
            let hitUrl: string = '';
            let hitLen: number = 0;
            for (let i = 0; i < emotes.length; i++) {
                if (emotes[i].text.length === 0) {
                    continue;
                }
                const pos: number = rest.indexOf(emotes[i].text);
                if (pos >= 0 && (hitIndex < 0 || pos < hitIndex)) {
                    hitIndex = pos;
                    hitUrl = emotes[i].url;
                    hitLen = emotes[i].text.length;
                }
            }
            if (hitIndex < 0) {
                this.pushTextSegments(segments, rest);
                break;
            }
            if (hitIndex > 0) {
                this.pushTextSegments(segments, rest.substring(0, hitIndex));
            }
            segments.push(new CommentSegment('', hitUrl));
            rest = rest.substring(hitIndex + hitLen);
        }
        if (segments.length === 0) {
            this.pushTextSegments(segments, message);
        }
        return segments;
    }
    /** 把一段纯文本按 @昵称 / URL 再切一次，命中片段单独上色并支持点击 */
    private pushTextSegments(out: Array<CommentSegment>, text: string): void {
        if (text.length === 0) {
            return;
        }
        const parts: Array<CommentSegment> = this.splitRichText(text);
        for (let i = 0; i < parts.length; i++) {
            out.push(parts[i]);
        }
    }
    /** 切分纯文本：mention = true 为「@ + 昵称」，link 非空为超链接，其余为普通文本 */
    private splitRichText(text: string): Array<CommentSegment> {
        const out: Array<CommentSegment> = [];
        const total: number = text.length;
        let cursor: number = 0;
        let i: number = 0;
        while (i < total) {
            // 链接优先（URL 里可能含 @，避免被 @ 分支截断）
            const link: string = this.matchUrlAt(text, i);
            if (link.length > 0) {
                if (i > cursor) {
                    out.push(new CommentSegment(text.substring(cursor, i), ''));
                }
                out.push(new CommentSegment(link, '', false, link));
                i += link.length;
                cursor = i;
                continue;
            }
            if (text.charAt(i) === '@') {
                let end: number = i + 1;
                while (end < total && this.isNameChar(text.charAt(end))) {
                    end += 1;
                }
                // 光一个 @ 后面没有昵称字符：当普通文本
                if (end > i + 1) {
                    if (i > cursor) {
                        out.push(new CommentSegment(text.substring(cursor, i), ''));
                    }
                    out.push(new CommentSegment(text.substring(i, end), '', true));
                    cursor = end;
                    i = end;
                    continue;
                }
            }
            i += 1;
        }
        if (cursor < total) {
            out.push(new CommentSegment(text.substring(cursor), ''));
        }
        return out;
    }
    /** 从 start 起尝试识别 URL（http/https/www），命中返回完整串，否则空串 */
    private matchUrlAt(text: string, start: number): string {
        const total: number = text.length;
        const probe: string = text.substring(start, Math.min(total, start + 8)).toLowerCase();
        let prefixLen: number = 0;
        if (probe.startsWith('https://')) {
            prefixLen = 8;
        }
        else if (probe.startsWith('http://')) {
            prefixLen = 7;
        }
        else if (probe.startsWith('www.')) {
            prefixLen = 4;
        }
        else {
            return '';
        }
        let end: number = start + prefixLen;
        while (end < total && !this.isUrlStopChar(text.charAt(end))) {
            end += 1;
        }
        let url: string = text.substring(start, end);
        // 去掉结尾常见标点
        const trailing: string = '.,!?;:，。！？；：、）)】]}"\'”’';
        while (url.length > prefixLen && trailing.indexOf(url.charAt(url.length - 1)) >= 0) {
            url = url.substring(0, url.length - 1);
        }
        return url;
    }
    /** URL 内容停止字符：空白与中文（中文多作正文标点，非链接本体） */
    private isUrlStopChar(ch: string): boolean {
        if (ch.length === 0) {
            return true;
        }
        if (ch === ' ' || ch === '\n' || ch === '\r' || ch === '\t') {
            return true;
        }
        return ch.charCodeAt(0) > 0x2e80;
    }
    /** 点击评论里的链接：打开通用网页二级页 */
    private openCommentLink(url: string): void {
        if (url.length === 0) {
            return;
        }
        let full: string = url;
        if (full.startsWith('www.')) {
            full = 'https://' + full;
        }
        const param: WebLinkParam = new WebLinkParam();
        param.url = full;
        param.title = '';
        this.pushChild('webLink', param);
    }
    /** @昵称 里允许出现的字符：中英数字、下划线、连字符 */
    private isNameChar(ch: string): boolean {
        if (ch.length === 0) {
            return false;
        }
        const code: number = ch.charCodeAt(0);
        if (code >= 48 && code <= 57) {
            return true;
        }
        if (code >= 65 && code <= 90) {
            return true;
        }
        if (code >= 97 && code <= 122) {
            return true;
        }
        if (code === 95 || code === 45) {
            return true;
        }
        // 中文（含扩展 A）、日文假名：b 站昵称常见
        return code >= 0x3040 && code <= 0x9fa5;
    }
    /** 评论正文：纯文本与表情图片在 Text 内混排（Span / ImageSpan），尺寸随字号自适应 */
    commentRichText(message: string, emotes: Array<CommentEmote>, fontSize: number, lineHeight: number, maxLines: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create();
            Text.width('100%');
            Text.fontSize(fontSize);
            Text.lineHeight(lineHeight);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(maxLines);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const seg = _item;
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (seg.url.length > 0) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                ImageSpan.create(seg.url);
                                ImageSpan.width(fontSize + 5);
                                ImageSpan.height(fontSize + 5);
                                ImageSpan.objectFit(ImageFit.Contain);
                                ImageSpan.verticalAlign(ImageSpanAlignment.CENTER);
                            }, ImageSpan);
                        });
                    }
                    else if (seg.link.length > 0) {
                        this.ifElseBranchUpdateFunction(1, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // 链接文本：品牌粉 + 下划线 + 点击打开网页二级页
                                Span.create(seg.text);
                                // 链接文本：品牌粉 + 下划线 + 点击打开网页二级页
                                Span.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                // 链接文本：品牌粉 + 下划线 + 点击打开网页二级页
                                Span.fontWeight(FontWeight.Medium);
                                // 链接文本：品牌粉 + 下划线 + 点击打开网页二级页
                                Span.decoration({ type: TextDecorationType.Underline, color: { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } });
                                // 链接文本：品牌粉 + 下划线 + 点击打开网页二级页
                                Span.onClick(() => this.openCommentLink(seg.link));
                            }, Span);
                        });
                    }
                    else if (seg.mention) {
                        this.ifElseBranchUpdateFunction(2, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // @某人：品牌粉 + 中等字重，和正文区分开（后续接点击跳主页）
                                Span.create(seg.text);
                                // @某人：品牌粉 + 中等字重，和正文区分开（后续接点击跳主页）
                                Span.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                // @某人：品牌粉 + 中等字重，和正文区分开（后续接点击跳主页）
                                Span.fontWeight(FontWeight.Medium);
                            }, Span);
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(3, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Span.create(seg.text);
                            }, Span);
                        });
                    }
                }, If);
                If.pop();
            };
            this.forEachUpdateFunction(elmtId, this.splitComment(message, emotes), forEachItemGenFunction, (seg: CommentSegment, index: number) => `cseg_${index}_${seg.text.length}_${seg.url.length}_${seg.link.length}`, true, true);
        }, ForEach);
        ForEach.pop();
        Text.pop();
    }
    /** 评论配图缩略图边长（vp）：统一方形，横排一条，超出横向滑动 */
    private commentThumbSize(): number {
        return 104;
    }
    /**
     * 评论配图（V2.1.8）。
     *
     * 由「两列自动换行」改成「一个框内横排 + 横向滑动」：
     * 一条评论最多 9 张，铺开会把楼层撑得很高、也挤掉正文；横排只占一条高度，
     * 想看全的左右滑即可。点任意一张进全屏预览（左上角页码、右上角分享 / 下载）。
     */
    commentPictures(item: VideoComment, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.pictures.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.scrollable(ScrollDirection.Horizontal);
                        Scroll.scrollBar(BarState.Off);
                        Scroll.width('100%');
                        Scroll.height(this.commentThumbSize());
                        Scroll.margin({ top: 6 });
                        Scroll.align(Alignment.Start);
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 6 });
                        Row.height(this.commentThumbSize());
                        Row.alignItems(VerticalAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = (_item, index: number) => {
                            const pic = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(pic.url);
                                Image.width(this.commentThumbSize());
                                Image.height(this.commentThumbSize());
                                Image.objectFit(ImageFit.Cover);
                                Image.borderRadius(6);
                                Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                Image.draggable(false);
                                Image.onClick(() => {
                                    this.openPictureViewer(item, index);
                                });
                            }, Image);
                        };
                        this.forEachUpdateFunction(elmtId, item.pictures, forEachItemGenFunction, (pic: CommentPicture, index: number) => `cpic_${item.rpid}_${index}`, true, true);
                    }, ForEach);
                    ForEach.pop();
                    Row.pop();
                    Scroll.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
    }
    commentRow(item: VideoComment, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor(this.focusedRpid === item.rpid ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            Column.borderRadius(this.focusedRpid === item.rpid ? 10 : 0);
            Column.padding({ left: this.focusedRpid === item.rpid ? 8 : 0, right: this.focusedRpid === item.rpid ? 8 : 0 });
            globalThis.Gesture.create(GesturePriority.Low);
            LongPressGesture.create({ repeat: false, duration: 420 });
            LongPressGesture.onAction(() => {
                this.openCommentSheet(item, false);
            });
            LongPressGesture.pop();
            globalThis.Gesture.pop();
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Top);
            Row.padding({ top: 12, bottom: 12 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.face.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(item.face);
                        Image.width(38);
                        Image.height(38);
                        Image.borderRadius(19);
                        Image.objectFit(ImageFit.Cover);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width(38);
                        Column.height(38);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831250, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(38);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 5 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 5 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.name.length > 0 ? item.name : '匿名用户');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.constraintSize({ maxWidth: '62%' });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.level > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new LevelBadge(this, { level: item.level, badgeHeight: 18 }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 8562, col: 15 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        level: item.level,
                                        badgeHeight: 18
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "LevelBadge" });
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
            If.create();
            if (item.fromUp) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('UP');
                        Text.fontSize(9);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 3, right: 3, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
            If.create();
            if (item.isUpTop) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('置顶');
                        Text.fontSize(9);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 3, right: 3, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777228, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
        Row.pop();
        this.commentRichText.bind(this)(item.message, item.emotes, 14, 21, 8);
        this.commentPictures.bind(this)(item);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 16 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
            Row.margin({ top: 1 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(item.timeText());
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 3 });
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.toggleCommentLike(item, false);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832147, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(14);
            SymbolGlyph.fontColor([item.liked ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (item.like > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${item.like}`);
                        Text.fontSize(11);
                        Text.fontColor(item.liked ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 共 N 条回复：移到时间 | 点赞同一行（时间|点赞|共N条回复|回复）
            if (item.rcount > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 3 });
                        Row.alignItems(VerticalAlign.Center);
                        Row.onClick(() => {
                            this.toggleSub(item);
                        });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`共 ${item.rcount} 条回复`);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125832666, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(10);
                        SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                        SymbolGlyph.rotate({ angle: this.expandedRpid === item.rpid ? 180 : 0 });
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('回复');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.onClick(() => {
                this.openComposer(item.rpid, '', item.name);
            });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        Row.pop();
        Column.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 楼中楼：缩进展示，从属于当前楼层
            if (this.expandedRpid === item.rpid) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.subReplyArea.bind(this)(item);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Divider.strokeWidth(0.5);
        }, Divider);
        Column.pop();
    }
    /**
     * 把扁平的楼中楼重排成「谁回复谁」的嵌套结构。
     *
     * 接口返回的回复是平铺的，只带 parent rpid：直接铺开会让「回复 B 的内容」和 B 平级，
     * 看起来像是回复楼主 A。这里按 parent 建树、深度优先输出，保证子回复紧跟在自己回的那条下面。
     * 找不到父级（父在更深的分页、已删除）当作直接回复楼主处理；depth 上限 2，避免缩进挤成一列。
     */
    private nestedSubRows(): Array<SubRow> {
        const rows: Array<SubRow> = [];
        if (this.subComments.length === 0) {
            return rows;
        }
        const known: Map<string, boolean> = new Map<string, boolean>();
        for (let i = 0; i < this.subComments.length; i++) {
            known.set(this.subComments[i].rpid, true);
        }
        const children: Map<string, Array<VideoComment>> = new Map<string, Array<VideoComment>>();
        const tops: Array<VideoComment> = [];
        for (let i = 0; i < this.subComments.length; i++) {
            const item: VideoComment = this.subComments[i];
            const parent: string = item.parentRpid;
            const isTop: boolean = parent.length === 0 || parent === this.subRoot || parent === item.rpid ||
                !known.has(parent);
            if (isTop) {
                tops.push(item);
                continue;
            }
            let kids: Array<VideoComment> | undefined = children.get(parent);
            if (kids === undefined) {
                kids = [];
                children.set(parent, kids);
            }
            kids.push(item);
        }
        // 深度优先：先输出父，紧接着输出它的子，再回到下一个兄弟——子回复才不会跑到列表末尾去
        const stack: Array<SubRow> = [];
        for (let i = tops.length - 1; i >= 0; i--) {
            stack.push(new SubRow(tops[i], 0));
        }
        const visited: Map<string, boolean> = new Map<string, boolean>();
        while (stack.length > 0) {
            const row: SubRow | undefined = stack.pop();
            if (row === undefined) {
                break;
            }
            if (visited.has(row.item.rpid)) {
                continue;
            }
            visited.set(row.item.rpid, true);
            rows.push(row);
            const kids: Array<VideoComment> | undefined = children.get(row.item.rpid);
            if (kids === undefined) {
                continue;
            }
            const nextDepth: number = row.depth >= 2 ? 2 : row.depth + 1;
            // 逆序压栈，出栈时才是原来的先后顺序
            for (let i = kids.length - 1; i >= 0; i--) {
                if (!visited.has(kids[i].rpid)) {
                    stack.push(new SubRow(kids[i], nextDepth));
                }
            }
        }
        // 兜底：parent 指向自己形成环的，原序补在末尾，别让人看不见
        for (let i = 0; i < this.subComments.length; i++) {
            if (!visited.has(this.subComments[i].rpid)) {
                rows.push(new SubRow(this.subComments[i], 0));
            }
        }
        return rows;
    }
    /** 楼中楼区域：缩进 + 子回复列表 + 展开更多 */
    subReplyArea(root: VideoComment, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 0 });
            Column.width('100%');
            Column.padding({ left: 48, top: 2, bottom: 6 });
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.subComments.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.height(32);
                        Row.alignItems(VerticalAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.subLoading) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('正在加载回复…');
                                    Text.fontSize(11);
                                    Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                }, Text);
                                Text.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('暂无回复');
                                    Text.fontSize(11);
                                    Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                }, Text);
                                Text.pop();
                            });
                        }
                    }, If);
                    If.pop();
                    Row.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const row = _item;
                            this.subCommentRow.bind(this)(row.item, root, row.depth);
                        };
                        this.forEachUpdateFunction(elmtId, this.nestedSubRows(), forEachItemGenFunction, (row: SubRow) => `sub_${row.item.rpid}_${row.depth}_${row.item.liked ? 1 : 0}_${row.item.like}`, false, false);
                    }, ForEach);
                    ForEach.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.subLoading) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create();
                                    Row.width('100%');
                                    Row.height(32);
                                    Row.alignItems(VerticalAlign.Center);
                                }, Row);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('正在加载…');
                                    Text.fontSize(11);
                                    Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                }, Text);
                                Text.pop();
                                Row.pop();
                            });
                        }
                        else if (!this.subEnd) {
                            this.ifElseBranchUpdateFunction(1, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create(`展开更多回复（${this.subTotal}）`);
                                    Text.fontSize(11);
                                    Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    Text.padding({ top: 8, bottom: 8 });
                                    Text.onClick(() => {
                                        this.loadSub(false);
                                    });
                                }, Text);
                                Text.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(2, () => {
                            });
                        }
                    }, If);
                    If.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    /** 单条子回复：头像 + 昵称 + 等级 / 「回复 @某人」+ 正文 + 时间与互动；depth 决定缩进层级 */
    subCommentRow(sub: VideoComment, root: VideoComment, depth: number, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.padding({ left: depth * 20 + (this.focusedSubRpid === sub.rpid ? 6 : 0),
                right: this.focusedSubRpid === sub.rpid ? 6 : 0, top: 6, bottom: 6 });
            Row.backgroundColor(this.focusedSubRpid === sub.rpid ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            Row.borderRadius(this.focusedSubRpid === sub.rpid ? 8 : 0);
            Row.alignItems(VerticalAlign.Top);
            globalThis.Gesture.create(GesturePriority.Low);
            LongPressGesture.create({ repeat: false, duration: 420 });
            LongPressGesture.onAction(() => {
                this.openCommentSheet(sub, true);
            });
            LongPressGesture.pop();
            globalThis.Gesture.pop();
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (sub.face.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(sub.face);
                        Image.width(26);
                        Image.height(26);
                        Image.borderRadius(13);
                        Image.objectFit(ImageFit.Cover);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width(26);
                        Column.height(26);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831250, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(26);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 5 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(sub.name.length > 0 ? sub.name : '匿名用户');
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.constraintSize({ maxWidth: '50%' });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (sub.fromUp) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('UP');
                        Text.fontSize(8);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 3, right: 3, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(3);
                    }, Text);
                    Text.pop();
                });
            }
            // 嵌套位置已经表明回的是谁，昵称后面不再重复「回复 @某人」；
            // 等级徽章始终显示（之前被那串前缀顶掉，导致自己的回复看不到 Lv）
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 嵌套位置已经表明回的是谁，昵称后面不再重复「回复 @某人」；
            // 等级徽章始终显示（之前被那串前缀顶掉，导致自己的回复看不到 Lv）
            if (sub.level > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new LevelBadge(this, { level: sub.level, badgeHeight: 17 }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 8824, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        level: sub.level,
                                        badgeHeight: 17
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {});
                            }
                        }, { name: "LevelBadge" });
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
            Blank.create();
        }, Blank);
        Blank.pop();
        Row.pop();
        this.commentRichText.bind(this)(sub.message, sub.emotes, 13, 19, 6);
        this.commentPictures.bind(this)(sub);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 14 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(sub.timeText());
            Text.fontSize(10);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 2 });
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.toggleCommentLike(sub, true);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832147, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(11);
            SymbolGlyph.fontColor([sub.liked ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (sub.like > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${sub.like}`);
                        Text.fontSize(10);
                        Text.fontColor(sub.liked ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('回复');
            Text.fontSize(10);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.onClick(() => {
                this.openComposer(root.rpid, sub.rpid, sub.name);
            });
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
        Row.pop();
    }
    /** 评论版块：头部 + 列表（下拉刷新 / 滚到底自动续页）+ 右下角发评论悬浮键 */
    commentsBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.BottomEnd });
            Stack.width('100%');
            Stack.height('100%');
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 下拉刷新：松手后从第一页重拉（排序不变），转圈由 commentRefreshing 控制
            Refresh.create({ refreshing: { value: this.commentRefreshing, changeEvent: newValue => { this.commentRefreshing = newValue; } } });
            // 下拉刷新：松手后从第一页重拉（排序不变），转圈由 commentRefreshing 控制
            Refresh.width('100%');
            // 下拉刷新：松手后从第一页重拉（排序不变），转圈由 commentRefreshing 控制
            Refresh.height('100%');
            // 下拉刷新：松手后从第一页重拉（排序不变），转圈由 commentRefreshing 控制
            Refresh.onRefreshing(() => {
                this.refreshComments();
            });
        }, Refresh);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create({ scroller: this.commentScroller });
            List.width('100%');
            List.height('100%');
            List.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            List.scrollBar(BarState.Off);
            List.edgeEffect(EdgeEffect.Spring);
            List.onReachEnd(() => {
                this.loadComments(false);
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
                this.commentHeader.bind(this)();
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            ListItem.pop();
        }
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.commentsLoading && this.comments.length === 0) {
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
                                        let componentCall = new StateView(this, { kind: 'loading', message: '正在加载评论' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 8892, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'loading',
                                                message: '正在加载评论'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'loading', message: '正在加载评论'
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
            else if (this.commentsError.length > 0 && this.comments.length === 0) {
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
                                            message: this.commentsError,
                                            hint: '评论接口偶发风控，稍后重试',
                                            onRetry: () => {
                                                this.loadComments(true);
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 8896, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'error',
                                                message: this.commentsError,
                                                hint: '评论接口偶发风控，稍后重试',
                                                onRetry: () => {
                                                    this.loadComments(true);
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'error',
                                            message: this.commentsError,
                                            hint: '评论接口偶发风控，稍后重试'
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
            else if (this.comments.length === 0) {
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
                                        let componentCall = new StateView(this, { kind: 'empty', message: '还没有评论', hint: '来抢个沙发吧' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 8907, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'empty',
                                                message: '还没有评论',
                                                hint: '来抢个沙发吧'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'empty', message: '还没有评论', hint: '来抢个沙发吧'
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
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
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
                                    this.commentRow.bind(this)(item);
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.comments, forEachItemGenFunction, (item: VideoComment) => `cmt_${item.rpid}_${item.liked ? 1 : 0}_${item.like}_${this.commentLikeTick}`, false, false);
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
                                If.create();
                                if (this.commentsLoading) {
                                    this.ifElseBranchUpdateFunction(0, () => {
                                        {
                                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                if (isInitialRender) {
                                                    let componentCall = new ListFooter(this, { text: '正在加载更多评论' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 8922, col: 17 });
                                                    ViewPU.create(componentCall);
                                                    let paramsLambda = () => {
                                                        return {
                                                            text: '正在加载更多评论'
                                                        };
                                                    };
                                                    componentCall.paramsGenerator_ = paramsLambda;
                                                }
                                                else {
                                                    this.updateStateVarsOfChildByElmtId(elmtId, {
                                                        text: '正在加载更多评论'
                                                    });
                                                }
                                            }, { name: "ListFooter" });
                                        }
                                    });
                                }
                                else if (this.commentEnd) {
                                    this.ifElseBranchUpdateFunction(1, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Row.create();
                                            Row.width('100%');
                                            Row.height(52);
                                            Row.justifyContent(FlexAlign.Center);
                                        }, Row);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Text.create(`已显示全部 ${this.comments.length} 条评论`);
                                            Text.fontSize(11);
                                            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                        }, Text);
                                        Text.pop();
                                        Row.pop();
                                    });
                                }
                                else {
                                    this.ifElseBranchUpdateFunction(2, () => {
                                        {
                                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                if (isInitialRender) {
                                                    let componentCall = new ListFooter(this, { text: '上滑加载更多', showProgress: false }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 8933, col: 17 });
                                                    ViewPU.create(componentCall);
                                                    let paramsLambda = () => {
                                                        return {
                                                            text: '上滑加载更多',
                                                            showProgress: false
                                                        };
                                                    };
                                                    componentCall.paramsGenerator_ = paramsLambda;
                                                }
                                                else {
                                                    this.updateStateVarsOfChildByElmtId(elmtId, {
                                                        text: '上滑加载更多', showProgress: false
                                                    });
                                                }
                                            }, { name: "ListFooter" });
                                        }
                                    });
                                }
                            }, If);
                            If.pop();
                            ListItem.pop();
                        };
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        ListItem.pop();
                    }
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
                    Row.height(BOTTOM_PAD_PHONE);
                }, Row);
                Row.pop();
                ListItem.pop();
            };
            this.observeComponentCreation2(itemCreation2, ListItem);
            ListItem.pop();
        }
        List.pop();
        // 下拉刷新：松手后从第一页重拉（排序不变），转圈由 commentRefreshing 控制
        Refresh.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 发评论：打开输入浮层（顶层评论）
            Row.create();
            // 发评论：打开输入浮层（顶层评论）
            Row.width(44);
            // 发评论：打开输入浮层（顶层评论）
            Row.height(44);
            // 发评论：打开输入浮层（顶层评论）
            Row.justifyContent(FlexAlign.Center);
            // 发评论：打开输入浮层（顶层评论）
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 发评论：打开输入浮层（顶层评论）
            Row.borderRadius(22);
            // 发评论：打开输入浮层（顶层评论）
            Row.shadow({ radius: 10, color: { "id": 16777239, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, offsetY: 2 });
            // 发评论：打开输入浮层（顶层评论）
            Row.margin({ right: 16, bottom: 96 });
            // 发评论：打开输入浮层（顶层评论）
            Row.onClick(() => {
                this.openComposer('', '', '');
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831624, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(20);
            SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        // 发评论：打开输入浮层（顶层评论）
        Row.pop();
        Stack.pop();
    }
    /** 输入卡工具条上的圆形图标入口（表情 / 图片 / @ / 插入） */
    composerToolIcon(symbol: Resource, active: boolean, action: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(34);
            Row.height(34);
            Row.justifyContent(FlexAlign.Center);
            Row.borderRadius(17);
            Row.backgroundColor(active ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : Color.Transparent);
            Row.onClick(action);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(symbol);
            SymbolGlyph.fontSize(19);
            SymbolGlyph.fontColor([active ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
    }
    /**
     * 输入卡里的待发配图条（V2.1.8）。
     *
     * 缩略图用本地 uri 先显示（不等上传），上传中转圈、失败标红并可点掉重选；
     * 右端固定一个「+」补图位，满 9 张后消失（b 站一条评论最多 9 图）。
     */
    composerPictureStrip(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.composerPics.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Scroll.create();
                        Scroll.scrollable(ScrollDirection.Horizontal);
                        Scroll.scrollBar(BarState.Off);
                        Scroll.width('100%');
                        Scroll.height(60);
                        Scroll.align(Alignment.Start);
                    }, Scroll);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 8 });
                        Row.alignItems(VerticalAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = (_item, index: number) => {
                            const pic = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Stack.create({ alignContent: Alignment.TopEnd });
                                Stack.width(56);
                                Stack.height(56);
                            }, Stack);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(pic.url.length > 0 ? pic.url : pic.uri);
                                Image.width(56);
                                Image.height(56);
                                Image.objectFit(ImageFit.Cover);
                                Image.borderRadius(8);
                                Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                Image.draggable(false);
                            }, Image);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                If.create();
                                if (pic.uploading) {
                                    this.ifElseBranchUpdateFunction(0, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Column.create();
                                            Column.width(56);
                                            Column.height(56);
                                            Column.justifyContent(FlexAlign.Center);
                                            Column.backgroundColor('#66000000');
                                            Column.borderRadius(8);
                                        }, Column);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            LoadingProgress.create();
                                            LoadingProgress.width(20);
                                            LoadingProgress.height(20);
                                            LoadingProgress.color(Color.White);
                                        }, LoadingProgress);
                                        Column.pop();
                                    });
                                }
                                else if (pic.failed) {
                                    this.ifElseBranchUpdateFunction(1, () => {
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            Column.create();
                                            Column.width(56);
                                            Column.height(56);
                                            Column.justifyContent(FlexAlign.Center);
                                            Column.backgroundColor('#99000000');
                                            Column.borderRadius(8);
                                        }, Column);
                                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                                            SymbolGlyph.create({ "id": 125832652, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                            SymbolGlyph.fontSize(18);
                                            SymbolGlyph.fontColor([Color.White]);
                                        }, SymbolGlyph);
                                        Column.pop();
                                    });
                                }
                                // 右上角删除角标：上传中也允许点，只是结果不再采用
                                else {
                                    this.ifElseBranchUpdateFunction(2, () => {
                                    });
                                }
                            }, If);
                            If.pop();
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                // 右上角删除角标：上传中也允许点，只是结果不再采用
                                Row.create();
                                // 右上角删除角标：上传中也允许点，只是结果不再采用
                                Row.width(18);
                                // 右上角删除角标：上传中也允许点，只是结果不再采用
                                Row.height(18);
                                // 右上角删除角标：上传中也允许点，只是结果不再采用
                                Row.justifyContent(FlexAlign.Center);
                                // 右上角删除角标：上传中也允许点，只是结果不再采用
                                Row.backgroundColor('#99000000');
                                // 右上角删除角标：上传中也允许点，只是结果不再采用
                                Row.borderRadius(9);
                                // 右上角删除角标：上传中也允许点，只是结果不再采用
                                Row.offset({ x: 5, y: -5 });
                                // 右上角删除角标：上传中也允许点，只是结果不再采用
                                Row.onClick(() => {
                                    this.removeComposerPicture(index);
                                });
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                SymbolGlyph.create({ "id": 125831487, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                SymbolGlyph.fontSize(10);
                                SymbolGlyph.fontColor([Color.White]);
                            }, SymbolGlyph);
                            // 右上角删除角标：上传中也允许点，只是结果不再采用
                            Row.pop();
                            Stack.pop();
                        };
                        this.forEachUpdateFunction(elmtId, this.composerPics, forEachItemGenFunction, (pic: ComposerPicture, index: number) => `cpick_${index}_${pic.url.length}_${pic.uploading}_${pic.failed}`, true, true);
                    }, ForEach);
                    ForEach.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.composerPics.length < COMMENT_PICTURE_MAX) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create();
                                    Row.width(56);
                                    Row.height(56);
                                    Row.justifyContent(FlexAlign.Center);
                                    Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    Row.borderRadius(8);
                                    Row.onClick(() => {
                                        this.pickComposerPictures();
                                    });
                                }, Row);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    SymbolGlyph.create({ "id": 125831481, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    SymbolGlyph.fontSize(18);
                                    SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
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
                    Row.pop();
                    Scroll.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
    }
    /** 输入卡下方的面板：表情，点选后按光标插入文本（V2.1.9：取消 @ 候选面板） */
    composerPanelArea(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create();
            Scroll.width('100%');
            Scroll.height(126);
            Scroll.scrollBar(BarState.Off);
            Scroll.align(Alignment.Top);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Flex.create({ wrap: FlexWrap.Wrap });
            Flex.width('100%');
        }, Flex);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.composerEmotes.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 图片版表情：接口 / 评论里拿到的地址，点一下插入 `[名称]`
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const em = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(em.url);
                                Image.width(32);
                                Image.height(32);
                                Image.objectFit(ImageFit.Contain);
                                Image.draggable(false);
                                Image.margin({ right: 8, bottom: 8 });
                                Image.onClick(() => {
                                    this.insertChunk(em.text);
                                });
                            }, Image);
                        };
                        this.forEachUpdateFunction(elmtId, this.composerEmotes, forEachItemGenFunction, (em: CommentEmote) => `emote_${em.text}`, false, false);
                    }, ForEach);
                    // 图片版表情：接口 / 评论里拿到的地址，点一下插入 `[名称]`
                    ForEach.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const item = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(`[${item}]`);
                                Text.fontSize(13);
                                Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                Text.padding({ left: 10, right: 10, top: 6, bottom: 6 });
                                Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                Text.borderRadius(8);
                                Text.margin({ right: 6, bottom: 6 });
                                Text.onClick(() => {
                                    this.insertChunk(`[${item}]`);
                                });
                            }, Text);
                            Text.pop();
                        };
                        this.forEachUpdateFunction(elmtId, COMPOSER_EMOJIS, forEachItemGenFunction, (item: string) => `emoji_${item}`, false, false);
                    }, ForEach);
                    ForEach.pop();
                });
            }
        }, If);
        If.pop();
        Flex.pop();
        Scroll.pop();
    }
    /** 评论输入浮层：遮罩 + 底部输入卡（顶层评论与楼中楼回复共用） */
    commentComposer(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.composerVisible) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Stack.create({ alignContent: Alignment.Bottom });
                        Stack.width('100%');
                        Stack.height('100%');
                    }, Stack);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                        Column.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Column.onClick(() => {
                            this.closeComposer();
                        });
                    }, Column);
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 8 });
                        Column.width('100%');
                        Column.padding({
                            left: 14,
                            right: 14,
                            top: 10,
                            bottom: this.keyboardH > 0 ? 8 : 10 + this.bottomInset
                        });
                        Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Column.borderRadius({ topLeft: 18, topRight: 18 });
                        Column.shadow({ radius: 16, color: { "id": 16777240, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, offsetY: -2 });
                        Column.margin({ bottom: this.kbOffset });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.alignItems(VerticalAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.composerTarget.length > 0 ? `回复 @${this.composerTarget}` : '发一条评论');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        // V2.1.9 @ 搜索：搜索框浮在输入框上方，用户头像在搜索框与输入框之间
                        if (this.mentionSearchVisible) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Column.create({ space: 6 });
                                    Column.width('100%');
                                    Column.padding(8);
                                    Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    Column.borderRadius(10);
                                }, Column);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    TextInput.create({ text: this.mentionKeyword, placeholder: '搜索要 @ 的用户', controller: this.mentionSearchController });
                                    TextInput.fontSize(14);
                                    TextInput.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    TextInput.borderRadius(8);
                                    TextInput.height(38);
                                    TextInput.onChange((value: string) => {
                                        this.mentionKeyword = value;
                                        this.searchMentionUsers(value);
                                    });
                                }, TextInput);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    If.create();
                                    if (this.mentionLoading && this.mentionUsers.length === 0) {
                                        this.ifElseBranchUpdateFunction(0, () => {
                                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                Text.create('搜索中…');
                                                Text.fontSize(12);
                                                Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                                Text.padding({ top: 4, bottom: 4 });
                                            }, Text);
                                            Text.pop();
                                        });
                                    }
                                    else if (this.mentionUsers.length > 0) {
                                        this.ifElseBranchUpdateFunction(1, () => {
                                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                Scroll.create();
                                                Scroll.scrollable(ScrollDirection.Horizontal);
                                                Scroll.scrollBar(BarState.Off);
                                                Scroll.height(72);
                                            }, Scroll);
                                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                Row.create({ space: 12 });
                                                Row.alignItems(VerticalAlign.Top);
                                            }, Row);
                                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                ForEach.create();
                                                const forEachItemGenFunction = _item => {
                                                    const user = _item;
                                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                        Column.create({ space: 4 });
                                                        Column.onClick(() => this.pickMentionUser(user));
                                                    }, Column);
                                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                        If.create();
                                                        if (user.face.length > 0) {
                                                            this.ifElseBranchUpdateFunction(0, () => {
                                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                                    Image.create(user.face);
                                                                    Image.width(40);
                                                                    Image.height(40);
                                                                    Image.borderRadius(20);
                                                                    Image.objectFit(ImageFit.Cover);
                                                                }, Image);
                                                            });
                                                        }
                                                        else {
                                                            this.ifElseBranchUpdateFunction(1, () => {
                                                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                                    Text.create(user.uname.substring(0, 1));
                                                                    Text.fontSize(18);
                                                                    Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                                                    Text.width(40);
                                                                    Text.height(40);
                                                                    Text.borderRadius(20);
                                                                    Text.textAlign(TextAlign.Center);
                                                                    Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                                                }, Text);
                                                                Text.pop();
                                                            });
                                                        }
                                                    }, If);
                                                    If.pop();
                                                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                        Text.create(user.uname);
                                                        Text.fontSize(11);
                                                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                                        Text.maxLines(1);
                                                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                                                        Text.width(48);
                                                        Text.textAlign(TextAlign.Center);
                                                    }, Text);
                                                    Text.pop();
                                                    Column.pop();
                                                };
                                                this.forEachUpdateFunction(elmtId, this.mentionUsers, forEachItemGenFunction, (user: SearchUser) => `mention_${user.mid}`, false, false);
                                            }, ForEach);
                                            ForEach.pop();
                                            Row.pop();
                                            Scroll.pop();
                                        });
                                    }
                                    else {
                                        this.ifElseBranchUpdateFunction(2, () => {
                                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                                Text.create('无匹配用户');
                                                Text.fontSize(12);
                                                Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                                Text.padding({ top: 4, bottom: 4 });
                                            }, Text);
                                            Text.pop();
                                        });
                                    }
                                }, If);
                                If.pop();
                                Column.pop();
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        RichEditor.create({ controller: this.composerController });
                        RichEditor.id(COMPOSER_INPUT_ID);
                        RichEditor.placeholder('善语结善缘，恶言伤人心', {
                            font: { size: 14 },
                            fontColor: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }
                        });
                        RichEditor.caretColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        RichEditor.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        RichEditor.borderRadius(10);
                        RichEditor.height(84);
                        RichEditor.padding({ left: 10, right: 10, top: 8, bottom: 8 });
                        RichEditor.onFocus(() => {
                            // 键盘起来时面板必须让位，否则两者叠在一起
                            this.composerPanel = '';
                        });
                        RichEditor.onSelectionChange((range: RichEditorRange) => {
                            this.selStart = range.start ?? -1;
                            this.selEnd = range.end ?? -1;
                            // V2.1.9 @搜索：用户 IME 输入不触发 onContentChanged（仅 backend 改文本触发），
                            // 但 caret 移动会触发 onSelectionChange，因此在这里同步纯文本并检测 @ 触发。
                            this.syncComposerText();
                            this.detectMentionTrigger();
                        });
                        RichEditor.onAppear(() => {
                            try {
                                this.composerController.setStyledString(new StyledString(''));
                            }
                            catch (err) {
                                // 编辑器已挂载时可忽略
                            }
                        });
                    }, RichEditor);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.composerPanel.length > 0) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.composerPanelArea.bind(this)();
                            });
                        }
                        // 待发配图：横排缩略图（上传中转圈 / 失败标红 / 右上角删除）
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    // 待发配图：横排缩略图（上传中转圈 / 失败标红 / 右上角删除）
                    this.composerPictureStrip.bind(this)();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 工具条：左侧三个入口（表情 / 图片 / 插入内容），右侧发送
                        // V2.1.9：参考 pilinara，取消 @ 的底部候选提示词面板，@ 作为普通文本直接输入
                        Row.create({ space: 2 });
                        // 工具条：左侧三个入口（表情 / 图片 / 插入内容），右侧发送
                        // V2.1.9：参考 pilinara，取消 @ 的底部候选提示词面板，@ 作为普通文本直接输入
                        Row.width('100%');
                        // 工具条：左侧三个入口（表情 / 图片 / 插入内容），右侧发送
                        // V2.1.9：参考 pilinara，取消 @ 的底部候选提示词面板，@ 作为普通文本直接输入
                        Row.alignItems(VerticalAlign.Center);
                    }, Row);
                    this.composerToolIcon.bind(this)({ "id": 125832166, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, this.composerPanel === 'emoji', () => {
                        this.toggleComposerPanel('emoji');
                    });
                    this.composerToolIcon.bind(this)({ "id": 125832430, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, this.composerPics.length > 0, () => {
                        this.pickComposerPictures();
                    });
                    this.composerToolIcon.bind(this)({ "id": 125831481, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, false, () => {
                        this.toast('插入内容待接入');
                    });
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.composerSending ? '发送中…' : '发送');
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 20, right: 20, top: 8, bottom: 8 });
                        Text.backgroundColor(this.composerText.trim().length === 0 || this.composerSending
                            ? { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(17);
                        Text.onClick(() => {
                            this.sendComment();
                        });
                    }, Text);
                    Text.pop();
                    // 工具条：左侧三个入口（表情 / 图片 / 插入内容），右侧发送
                    // V2.1.9：参考 pilinara，取消 @ 的底部候选提示词面板，@ 作为普通文本直接输入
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
    /** 弹幕输入浮层：复用评论输入卡的键盘避让（系统已让出的高度 + 卡片自身补偿） */
    danmakuComposer(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.danmakuComposerVisible) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Stack.create({ alignContent: Alignment.Bottom });
                        Stack.width('100%');
                        Stack.height('100%');
                    }, Stack);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                        Column.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Column.onClick(() => {
                            this.closeDanmakuComposer();
                        });
                    }, Column);
                    Column.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 10 });
                        Column.width('100%');
                        Column.padding({
                            left: 14,
                            right: 14,
                            top: 12,
                            bottom: this.keyboardH > 0 ? 8 : 10 + this.bottomInset
                        });
                        Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Column.borderRadius({ topLeft: 18, topRight: 18 });
                        Column.shadow({ radius: 16, color: { "id": 16777240, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, offsetY: -2 });
                        Column.margin({ bottom: this.kbOffset });
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.alignItems(VerticalAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`弹幕 · ${this.formatMs(this.danmakuNow())}`);
                        Text.fontSize(12);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Blank.create();
                    }, Blank);
                    Blank.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`${this.danmakuDraft.length}/100`);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 10 });
                        Row.width('100%');
                        Row.alignItems(VerticalAlign.Center);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TextInput.create({ text: this.danmakuDraft, placeholder: '发个弹幕见证当下' });
                        TextInput.id(DANMAKU_INPUT_ID);
                        TextInput.layoutWeight(1);
                        TextInput.height(42);
                        TextInput.maxLength(100);
                        TextInput.fontSize(14);
                        TextInput.placeholderColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        TextInput.placeholderFont({ size: 14 });
                        TextInput.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        TextInput.borderRadius(10);
                        TextInput.padding({ left: 12, right: 12 });
                        TextInput.onChange((value: string) => {
                            this.danmakuDraft = value;
                        });
                        TextInput.onSubmit(() => {
                            this.sendDanmaku();
                        });
                    }, TextInput);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.danmakuSending ? '发送中…' : '发送');
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 18, right: 18, top: 10, bottom: 10 });
                        Text.backgroundColor(this.danmakuDraft.trim().length === 0 || this.danmakuSending
                            ? { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(18);
                        Text.onClick(() => {
                            this.sendDanmaku();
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
    /**
     * 播放结束（「停止推荐」模式）：视频区黑屏，居中一块推荐卡（上下两部分，横竖屏通用）。
     */
    endedOverlay(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.height('100%');
            Column.padding({ left: 18, right: 18 });
            Column.justifyContent(FlexAlign.Center);
            Column.backgroundColor(Color.Black);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding(12);
            Column.backgroundColor({ "id": 16777232, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(14);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 上部分：左侧推荐封面 + 右侧两行（视频名称 / UP 主 · 播放量 · 弹幕数）
            Row.create({ space: 10 });
            // 上部分：左侧推荐封面 + 右侧两行（视频名称 / UP 主 · 播放量 · 弹幕数）
            Row.width('100%');
            // 上部分：左侧推荐封面 + 右侧两行（视频名称 / UP 主 · 播放量 · 弹幕数）
            Row.alignItems(VerticalAlign.Center);
            // 上部分：左侧推荐封面 + 右侧两行（视频名称 / UP 主 · 播放量 · 弹幕数）
            Row.onClick(() => {
                this.openCard(ObservedObject.GetRawObject(this.recommendCard));
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.width(104);
            Stack.height(59);
            Stack.borderRadius(7);
            Stack.backgroundColor({ "id": 16777237, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.recommendCard.cover.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.recommendCard.cover);
                        Image.width('100%');
                        Image.height('100%');
                        Image.objectFit(ImageFit.Cover);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831826, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(22);
                        SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                        SymbolGlyph.opacity(0.45);
                    }, SymbolGlyph);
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
            Text.create(this.recommendCard.title.length > 0 ? this.recommendCard.title : '正在为你挑选推荐视频');
            Text.width('100%');
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(2);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.recommendCard.author.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.recommendCard.author);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.opacity(0.7);
                        Text.maxLines(1);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                        Text.constraintSize({ maxWidth: '46%' });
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
            __Common__.create();
            __Common__.opacity(0.7);
        }, __Common__);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new VideoStats(this, {
                        play: this.recommendCard.viewText,
                        danmu: this.recommendCard.danmuText,
                        coin: this.recommendCard.coinText ?? '',
                        iconSize: 11,
                        textSize: 11,
                        tint: { "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                        gap: 8
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 9424, col: 15 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            play: this.recommendCard.viewText,
                            danmu: this.recommendCard.danmuText,
                            coin: this.recommendCard.coinText ?? '',
                            iconSize: 11,
                            textSize: 11,
                            tint: { "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                            gap: 8
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        play: this.recommendCard.viewText,
                        danmu: this.recommendCard.danmuText,
                        coin: this.recommendCard.coinText ?? '',
                        iconSize: 11,
                        textSize: 11,
                        tint: { "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                        gap: 8
                    });
                }
            }, { name: "VideoStats" });
        }
        __Common__.pop();
        Row.pop();
        Column.pop();
        // 上部分：左侧推荐封面 + 右侧两行（视频名称 / UP 主 · 播放量 · 弹幕数）
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 下部分：两个按钮平分整块宽度（合起来正好占满上部分）
            Row.create({ space: 10 });
            // 下部分：两个按钮平分整块宽度（合起来正好占满上部分）
            Row.width('100%');
            // 下部分：两个按钮平分整块宽度（合起来正好占满上部分）
            Row.margin({ top: 14 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 5 });
            Row.layoutWeight(1);
            Row.height(38);
            Row.justifyContent(FlexAlign.Center);
            Row.border({ width: 1, color: { "id": 16777233, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } });
            Row.borderRadius(19);
            Row.onClick(() => {
                this.replayVideo();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831551, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(14);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('视频重播');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.layoutWeight(1);
            Row.height(38);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(19);
            Row.opacity(this.recommendCard.bvid.length > 0 ? 1 : 0.45);
            Row.onClick(() => {
                this.openCard(ObservedObject.GetRawObject(this.recommendCard));
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('立即播放');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        // 下部分：两个按钮平分整块宽度（合起来正好占满上部分）
        Row.pop();
        Column.pop();
        Column.pop();
    }
    /** 简介版块：作者 → 标题 → 元信息 → （展开的简介）→ 六项互动 → 推荐 */
    briefTab(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create(this.scroller);
            Scroll.width('100%');
            Scroll.height('100%');
            Scroll.scrollBar(BarState.Off);
            Scroll.edgeEffect(EdgeEffect.Spring);
            Scroll.align(Alignment.Top);
        }, Scroll);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 0 });
            Column.width('100%');
            Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
        }, Column);
        this.authorBlock.bind(this)();
        this.titleRow.bind(this)();
        this.metaRow.bind(this)();
        // V2.1.6：标签挂在简介区里，随简介一起（不展开时也看得到，省得标签被折叠藏起来）
        this.tagRow.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 简介紧跟在「播放量 · 弹幕数」这一行下面展开，不再压到互动行之后
            if (this.briefExpanded) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.briefBlock.bind(this)();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Divider.create();
                        Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Divider);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.actionRow.bind(this)();
        // V2.1.6：合集排在互动行下面、相关推荐上面
        this.seasonBlock.bind(this)();
        this.recommendBlock.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(BOTTOM_PAD_PHONE);
        }, Row);
        Row.pop();
        Column.pop();
        Scroll.pop();
    }
    /** 设置版块：播放器偏好内联列表 */
    settingsTab(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Scroll.create(this.settingsScroller);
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
        }, Column);
        this.settingsBlock.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(BOTTOM_PAD_PHONE);
        }, Row);
        Row.pop();
        Column.pop();
        Scroll.pop();
    }
    infoArea(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.layoutWeight(1);
            Column.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Column);
        this.actionBar.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.loading) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.layoutWeight(1);
                        Column.width('100%');
                    }, Column);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { kind: 'loading', message: '正在获取视频信息' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 9555, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        kind: 'loading',
                                        message: '正在获取视频信息'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    kind: 'loading', message: '正在获取视频信息'
                                });
                            }
                        }, { name: "StateView" });
                    }
                    Column.pop();
                });
            }
            else if (this.errorText.length > 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.layoutWeight(1);
                        Column.width('100%');
                    }, Column);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, {
                                    kind: 'error',
                                    message: this.errorText,
                                    hint: '检查网络后重试',
                                    onRetry: () => {
                                        this.loadDetail();
                                    }
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 9561, col: 11 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        kind: 'error',
                                        message: this.errorText,
                                        hint: '检查网络后重试',
                                        onRetry: () => {
                                            this.loadDetail();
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
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 三个版块装在 Tabs 里，barHeight 0 隐藏自带页签条（页签由工具行自绘）：
                        // 这样既能点文字切换，也能在内容区左右滑动随时切换，且各版块各自保留滚动位置。
                        Tabs.create({ barPosition: BarPosition.Start, controller: this.tabsController });
                        // 三个版块装在 Tabs 里，barHeight 0 隐藏自带页签条（页签由工具行自绘）：
                        // 这样既能点文字切换，也能在内容区左右滑动随时切换，且各版块各自保留滚动位置。
                        Tabs.barHeight(0);
                        // 三个版块装在 Tabs 里，barHeight 0 隐藏自带页签条（页签由工具行自绘）：
                        // 这样既能点文字切换，也能在内容区左右滑动随时切换，且各版块各自保留滚动位置。
                        Tabs.scrollable(true);
                        // 三个版块装在 Tabs 里，barHeight 0 隐藏自带页签条（页签由工具行自绘）：
                        // 这样既能点文字切换，也能在内容区左右滑动随时切换，且各版块各自保留滚动位置。
                        Tabs.animationDuration(220);
                        // 三个版块装在 Tabs 里，barHeight 0 隐藏自带页签条（页签由工具行自绘）：
                        // 这样既能点文字切换，也能在内容区左右滑动随时切换，且各版块各自保留滚动位置。
                        Tabs.layoutWeight(1);
                        // 三个版块装在 Tabs 里，barHeight 0 隐藏自带页签条（页签由工具行自绘）：
                        // 这样既能点文字切换，也能在内容区左右滑动随时切换，且各版块各自保留滚动位置。
                        Tabs.width('100%');
                        // 三个版块装在 Tabs 里，barHeight 0 隐藏自带页签条（页签由工具行自绘）：
                        // 这样既能点文字切换，也能在内容区左右滑动随时切换，且各版块各自保留滚动位置。
                        Tabs.onChange((index: number) => {
                            this.onTabChanged(index);
                        });
                    }, Tabs);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TabContent.create(() => {
                            this.briefTab.bind(this)();
                        });
                        TabContent.tabBar('简介');
                    }, TabContent);
                    TabContent.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TabContent.create(() => {
                            this.commentsBlock.bind(this)();
                        });
                        TabContent.tabBar('评论');
                    }, TabContent);
                    TabContent.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        TabContent.create(() => {
                            this.settingsTab.bind(this)();
                        });
                        TabContent.tabBar('设置');
                    }, TabContent);
                    TabContent.pop();
                    // 三个版块装在 Tabs 里，barHeight 0 隐藏自带页签条（页签由工具行自绘）：
                    // 这样既能点文字切换，也能在内容区左右滑动随时切换，且各版块各自保留滚动位置。
                    Tabs.pop();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            NavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create({ alignContent: Alignment.Top });
                    Stack.width('100%');
                    Stack.height('100%');
                    Stack.id(PAGE_ROOT_ID);
                    Stack.bindSheet({ value: this.sheetVisible, changeEvent: newValue => { this.sheetVisible = newValue; } }, { builder: () => {
                            this.sheetContent.call(this);
                        } }, {
                        // 收藏夹是两列封面墙、合集是一长串选集，都给固定高度内部滚动；
                        // 播放设置与评论操作按内容自适应——设置面板里的滚动区自己限了 470vp，撑不到整屏
                        height: this.sheetKind === SHEET_FAV ? '72%'
                            : (this.sheetKind === SHEET_SEASON ? '76%' : SheetSize.FIT_CONTENT),
                        dragBar: true,
                        showClose: false,
                        preferType: SheetType.BOTTOM,
                        // 与「我的 - 更换背景」同一套系统级材质：能力不支持时是 undefined，退回普通半模态底色
                        systemMaterial: this.sheetMaterialOn ? this.sheetMaterial : undefined,
                        onDisappear: () => {
                            this.onSheetDismiss();
                        }
                    });
                    Stack.expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP]);
                    Stack.backgroundColor(this.topImmersive ? Color.Black : this.insetColor());
                    Stack.onAreaChange((oldValue: Area, newValue: Area) => {
                        this.onPageResize(Number(newValue.height));
                    });
                }, Stack);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 单一结构：画布始终是 Column 的第一个子节点，全屏/竖屏摆放只改高度、不切分支。
                    // 若用 if/else 两套分支，XComponent 会被销毁重建 → 重新 prepare → 播放回到 0 秒。
                    Column.create();
                    // 单一结构：画布始终是 Column 的第一个子节点，全屏/竖屏摆放只改高度、不切分支。
                    // 若用 if/else 两套分支，XComponent 会被销毁重建 → 重新 prepare → 播放回到 0 秒。
                    Column.width('100%');
                    // 单一结构：画布始终是 Column 的第一个子节点，全屏/竖屏摆放只改高度、不切分支。
                    // 若用 if/else 两套分支，XComponent 会被销毁重建 → 重新 prepare → 播放回到 0 秒。
                    Column.height('100%');
                    // 单一结构：画布始终是 Column 的第一个子节点，全屏/竖屏摆放只改高度、不切分支。
                    // 若用 if/else 两套分支，XComponent 会被销毁重建 → 重新 prepare → 播放回到 0 秒。
                    Column.padding({ top: (this.fullscreen || this.portraitMode) ? 0 : (this.topImmersive ? 0 : this.topInset) });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Stack.create({ alignContent: Alignment.Center });
                    Stack.width('100%');
                    Stack.height(this.fullscreen || this.portraitMode ? '100%' : this.normalCanvasHeight());
                    Stack.backgroundColor(Color.Black);
                    Stack.clip(true);
                    Stack.onAreaChange((oldValue: Area, newValue: Area) => {
                        const width: number = Number(newValue.width);
                        const height: number = Number(newValue.height);
                        if (width > 0) {
                            this.surfaceWidth = width;
                            this.surfaceHeight = height;
                            // 按真实宽度重算 16:9：display 宽度在折叠屏 / 分屏下可能与内容区不一致，
                            // 差几 vp 就会让画面上下被裁掉一小条，看起来像被底部白条压住。
                            if (!this.fullscreen && !this.portraitMode) {
                                const target: number = Math.round(width * 9 / 16);
                                if (target > 0 && Math.abs(target - this.canvasHeight) > 1) {
                                    this.canvasHeight = target;
                                }
                            }
                        }
                    });
                }, Stack);
                this.playerLayer.bind(this)();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    // 播放结束态：黑屏 + 重播 + 推荐（只盖住视频区）
                    if (this.playEnded) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.endedOverlay.bind(this)();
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
                    If.create();
                    if (!this.fullscreen && !this.portraitMode) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.infoArea.bind(this)();
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
                // 单一结构：画布始终是 Column 的第一个子节点，全屏/竖屏摆放只改高度、不切分支。
                // 若用 if/else 两套分支，XComponent 会被销毁重建 → 重新 prepare → 播放回到 0 秒。
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    // 竖屏连播浮层：顶栏固定 + 底部四块（up 信息/名称可隐藏，进度条/操作行固定），
                    // 盖在视频之上、与视频分属不同图层。中间空白用 Transparent 让点击穿透到视频手势。
                    if (this.portraitMode && !this.fullscreen) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.portraitOverlay.bind(this)();
                        });
                    }
                    // 全屏锁定按钮（V2.2.3 补充）
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
                // 全屏锁定按钮（V2.2.3 补充）
                this.fullscreenLockButton.bind(this)();
                // 评论输入浮层：盖住整页，含标题栏区域（本页 hideTitleBar）
                this.commentComposer.bind(this)();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    // 评论配图全屏预览（V2.1.8）：黑底 + 左右滑 + 页码 / 分享 / 下载
                    if (this.viewerVisible) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new CommentImageViewer(this, {
                                            images: this.viewerImages,
                                            startIndex: this.viewerIndex,
                                            topInset: this.topInset,
                                            onClose: () => {
                                                this.closePictureViewer();
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/VideoPage.ets", line: 9670, col: 11 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                images: this.viewerImages,
                                                startIndex: this.viewerIndex,
                                                topInset: this.topInset,
                                                onClose: () => {
                                                    this.closePictureViewer();
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            images: this.viewerImages,
                                            startIndex: this.viewerIndex,
                                            topInset: this.topInset
                                        });
                                    }
                                }, { name: "CommentImageViewer" });
                            }
                        });
                    }
                    // 弹幕输入浮层（独立于评论区，竖屏连播里也能直接发）
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
                // 弹幕输入浮层（独立于评论区，竖屏连播里也能直接发）
                this.danmakuComposer.bind(this)();
                Stack.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/VideoPage" });
            NavDestination.hideTitleBar(true);
            NavDestination.hideBackButton(true);
            NavDestination.onBackPressed(() => {
                if (this.fullscreen) {
                    // V2.2.3：全屏返回只退一级（回普通播放页 / 竖屏连播），不直接起小窗退页
                    this.restorePortrait();
                    return true;
                }
                if (this.portraitMode) {
                    if (this.sheetVisible && this.sheetKind === SHEET_SETTINGS) {
                        this.closeSheet();
                        return true;
                    }
                    this.exitPortraitToNormal();
                    return true;
                }
                // 普通播放页：小窗可用时由本页自己起窗并出栈；不可用时停声后自行出栈
                this.backFromNormalPage();
                return true;
            });
            NavDestination.onHidden(() => {
                console.info(`MuLiVideo onHidden pip=${this.pipActive} pushed=${this.pushedChild} playing=${this.player.isPlaying} page=${this.pipPageId}`);
                // 记下隐藏时刻：退桌面的 onHidden 可能早于/晚于 onBackground，两者都算「当前页」（V2.1.7）
                this.hiddenAtMs = Date.now();
                // 进画中画时页面同样会 hidden：小窗里画面还得继续，不能在这儿暂停
                if (this.pipActive) {
                    this.pageVisible = false;
                    return;
                }
                if (this.pushedChild) {
                    // 被本页压栈的下一页盖住（推荐视频 / 随机连播 / UP 主页）
                    this.pushedChild = false;
                    this.pageVisible = false;
                    if (this.pushWantsPiP && this.player.isPlaying && this.autoPiPWanted() && !this.pipSuppressed) {
                        // 进 UP 主页：视频继续播，转成小窗浮在主页上方（V2.1.7）
                        this.pushWantsPiP = false;
                        this.pipPlayingBefore = true;
                        this.enterPiP();
                        return;
                    }
                    this.pushWantsPiP = false;
                    // 暂停，并把「自动进小窗」撤掉 —— 否则旧页面虽然已经不可见，
                    // 系统仍会在退到桌面时把它拉进小窗，用户看到的就是「明明在播 B，小窗里却是 A」。
                    this.disarmPiPAutoStart();
                    // 一律按播放器真实状态停：@State 里的 playing 有可能没跟上，
                    // 一旦漏停，被盖住的这一路就会在下面继续出声（两段视频同时播的另一个来源）
                    if (this.player.isPlaying) {
                        this.pausedForPush = true;
                    }
                    this.player.pause();
                    return;
                }
                /**
                 * 走到这里说明不是本页压的栈：要么应用退到桌面，要么本页被退掉（返回 / 手势返回）。
                 * NavDestination 的 onHidden 对这两种情况一视同仁，所以先按「可能是退后台」处理
                 * （不能暂停、不能撤自动小窗，否则退桌面时画中画起不来），
                 * 再用一次延迟复核：应用还在前台就说明是「退页」，立刻停声。
                 */
                if (this.leavingPage) {
                    this.pageVisible = false;
                    return;
                }
                // 真正的「退到后台」由 EntryAbility 的 onBackground 广播（onAppBackground）负责，
                // 这里不再自行置位：onHidden 已经分不清退页和退后台，先挂看门狗，再延迟复核。
                this.armHiddenWatchdog();
                setTimeout(() => {
                    if (this.leavingPage || this.appInBackground || this.pipActive || this.pipStarting) {
                        return;
                    }
                    // 应用仍在前台、小窗也没起：这是被手势返回退掉的页面，别让声音留在推荐页上
                    console.info(`MuLiVideo page left (no pip): stop playback page=${this.pipPageId}`);
                    this.pauseForLeave();
                }, 800);
            });
            NavDestination.onShown(() => {
                console.info(`MuLiVideo onShown pip=${this.pipActive} page=${this.pipPageId}`);
                if (this.pipActive) {
                    // 小窗状态下点回应用 / 从 UP 主页返回：同一个播放器回到全屏，停小窗但不停播（V2.1.7）
                    console.info(`MuLiVideo onShown restore fullscreen page=${this.pipPageId}`);
                    this.pipActive = false;
                    this.pipStarting = false;
                    this.pipSuppressed = false;
                    this.pipPlayingBefore = false;
                    this.stopPiP();
                    this.pausedForPush = false;
                    this.player.ensureAudio();
                }
                this.pushedChild = false;
                this.leavingPage = false;
                this.appInBackground = false;
                this.pageVisible = true;
                this.hiddenAtMs = 0;
                this.hiddenWatchdogStrikes = 0;
                this.clearHiddenWatchdog();
                // 回到栈顶就接管播放权：万一下面那一路还留着，这里一并按住
                this.claimPlayback();
                if (this.pausedForPush) {
                    this.pausedForPush = false;
                    this.player.play();
                }
                // 回到栈顶：按当前设置重新登记自动进小窗（设置里关掉时 armPiPAutoStart 自己会跳过）
                this.armPiPAutoStart();
                // 从 UP 主页返回时关注态可能已经变了，重新核对一次作者栏
                this.refreshAuthorFollow();
            });
            NavDestination.ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM]);
            NavDestination.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, NavDestination);
        NavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
