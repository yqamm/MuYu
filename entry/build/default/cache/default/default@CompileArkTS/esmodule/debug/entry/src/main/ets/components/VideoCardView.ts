if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface VideoCardView_Params {
    card?: VideoCard;
    compact?: boolean;
    authorNameMode?: number;
    /** 点击卡片：进入播放页 */
    onCardTap?: (card: VideoCard) => void;
    /** 点击「更多」三点：弹出操作菜单 */
    onMoreTap?: (card: VideoCard) => void;
    /**
     * 长按卡片：弹出操作菜单（V2.1.3）。
     * 默认空实现，搜索页 / 用户主页等调用点不传也不报错。
     */
    onCardLongPress?: (card: VideoCard) => void;
}
import { emptyVideoCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { VideoCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { durationText, pubDateText } from "@normalized:N&&&entry/src/main/ets/common/Format&";
import { AppPrefs } from "@normalized:N&&&entry/src/main/ets/services/AppPrefs&";
import { VideoStats } from "@normalized:N&&&entry/src/main/ets/components/VideoStats&";
export class VideoCardView extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__card = new SynchedPropertyObjectOneWayPU(params.card, this, "card");
        this.__compact = new SynchedPropertySimpleOneWayPU(params.compact, this, "compact");
        this.__authorNameMode = this.createStorageLink(AppPrefs.KEY_AUTHOR_NAME_MODE, 0, "authorNameMode");
        this.onCardTap = () => {
        };
        this.onMoreTap = () => {
        };
        this.onCardLongPress = () => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: VideoCardView_Params) {
        if (params.card === undefined) {
            this.__card.set(emptyVideoCard());
        }
        if (params.compact === undefined) {
            this.__compact.set(false);
        }
        if (params.onCardTap !== undefined) {
            this.onCardTap = params.onCardTap;
        }
        if (params.onMoreTap !== undefined) {
            this.onMoreTap = params.onMoreTap;
        }
        if (params.onCardLongPress !== undefined) {
            this.onCardLongPress = params.onCardLongPress;
        }
    }
    updateStateVars(params: VideoCardView_Params) {
        this.__card.reset(params.card);
        this.__compact.reset(params.compact);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__card.purgeDependencyOnElmtId(rmElmtId);
        this.__compact.purgeDependencyOnElmtId(rmElmtId);
        this.__authorNameMode.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__card.aboutToBeDeleted();
        this.__compact.aboutToBeDeleted();
        this.__authorNameMode.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __card: SynchedPropertySimpleOneWayPU<VideoCard>;
    get card() {
        return this.__card.get();
    }
    set card(newValue: VideoCard) {
        this.__card.set(newValue);
    }
    /** 多列紧凑模式 */
    private __compact: SynchedPropertySimpleOneWayPU<boolean>;
    get compact() {
        return this.__compact.get();
    }
    set compact(newValue: boolean) {
        this.__compact.set(newValue);
    }
    /** 0 = 过长隐藏，1 = 循环滚动（设置页写入，这里订阅即时生效） */
    private __authorNameMode: ObservedPropertyAbstractPU<number>;
    get authorNameMode() {
        return this.__authorNameMode.get();
    }
    set authorNameMode(newValue: number) {
        this.__authorNameMode.set(newValue);
    }
    /** 点击卡片：进入播放页 */
    private onCardTap: (card: VideoCard) => void;
    /** 点击「更多」三点：弹出操作菜单 */
    private onMoreTap: (card: VideoCard) => void;
    /**
     * 长按卡片：弹出操作菜单（V2.1.3）。
     * 默认空实现，搜索页 / 用户主页等调用点不传也不报错。
     */
    private onCardLongPress: (card: VideoCard) => void;
    private titleSize(): number {
        return this.compact ? 13 : 14;
    }
    private subSize(): number {
        return this.compact ? 10 : 11;
    }
    private authorText(): string {
        return this.card.author.length > 0 ? this.card.author : '未知 UP';
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding(this.compact
                ? { left: 0, right: 0 }
                : { left: PAGE_PADDING, right: PAGE_PADDING });
            Column.margin({ bottom: this.compact ? 14 : 16 });
            Column.alignItems(HorizontalAlign.Start);
            globalThis.Gesture.create(GesturePriority.Low);
            LongPressGesture.create({ repeat: false, duration: 420 });
            LongPressGesture.onAction(() => {
                this.onCardLongPress(ObservedObject.GetRawObject(this.card));
            });
            LongPressGesture.pop();
            globalThis.Gesture.pop();
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 封面容器自身定死 16:9：若把比例给 Image、而角标层又是 height('100%')，
            // Stack 会自动尺寸化并与百分比子层互相等待，实测会把封面压成 5.5:1 的扁条。
            Stack.create({ alignContent: Alignment.Bottom });
            // 封面容器自身定死 16:9：若把比例给 Image、而角标层又是 height('100%')，
            // Stack 会自动尺寸化并与百分比子层互相等待，实测会把封面压成 5.5:1 的扁条。
            Stack.width('100%');
            // 封面容器自身定死 16:9：若把比例给 Image、而角标层又是 height('100%')，
            // Stack 会自动尺寸化并与百分比子层互相等待，实测会把封面压成 5.5:1 的扁条。
            Stack.aspectRatio(16 / 9);
            // 封面容器自身定死 16:9：若把比例给 Image、而角标层又是 height('100%')，
            // Stack 会自动尺寸化并与百分比子层互相等待，实测会把封面压成 5.5:1 的扁条。
            Stack.clip(true);
            // 封面容器自身定死 16:9：若把比例给 Image、而角标层又是 height('100%')，
            // Stack 会自动尺寸化并与百分比子层互相等待，实测会把封面压成 5.5:1 的扁条。
            Stack.onClick(() => {
                this.onCardTap(ObservedObject.GetRawObject(this.card));
            });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(this.card.cover);
            Image.width('100%');
            Image.height('100%');
            Image.objectFit(ImageFit.Cover);
            Image.borderRadius(this.compact ? 8 : 10);
            Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 角标（排行榜名次 / 推荐理由）：左上角
            Column.create();
            // 角标（排行榜名次 / 推荐理由）：左上角
            Column.width('100%');
            // 角标（排行榜名次 / 推荐理由）：左上角
            Column.height('100%');
            // 角标（排行榜名次 / 推荐理由）：左上角
            Column.padding(8);
            // 角标（排行榜名次 / 推荐理由）：左上角
            Column.alignItems(HorizontalAlign.Start);
            // 角标（排行榜名次 / 推荐理由）：左上角
            Column.hitTestBehavior(HitTestMode.Transparent);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.card.cornerText.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.card.cornerText);
                        Text.fontSize(11);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 7, right: 7, top: 2, bottom: 2 });
                        Text.backgroundColor(this.isRankCorner() ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(6);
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        // 角标（排行榜名次 / 推荐理由）：左上角
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 右下角时长：播放量已挪到第二行，这里只留时长避免重复
            Row.create();
            // 右下角时长：播放量已挪到第二行，这里只留时长避免重复
            Row.width('100%');
            // 右下角时长：播放量已挪到第二行，这里只留时长避免重复
            Row.padding({ left: 8, right: 8, bottom: 7 });
            // 右下角时长：播放量已挪到第二行，这里只留时长避免重复
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.card.duration > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(durationText(this.card.duration));
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 5, right: 5, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777238, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(4);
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
        // 右下角时长：播放量已挪到第二行，这里只留时长避免重复
        Row.pop();
        // 封面容器自身定死 16:9：若把比例给 Image、而角标层又是 height('100%')，
        // Stack 会自动尺寸化并与百分比子层互相等待，实测会把封面压成 5.5:1 的扁条。
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // a. 标题
            Text.create(this.card.title);
            // a. 标题
            Text.fontSize(this.titleSize());
            // a. 标题
            Text.fontWeight(FontWeight.Medium);
            // a. 标题
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // a. 标题
            Text.maxLines(1);
            // a. 标题
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            // a. 标题
            Text.lineHeight(this.compact ? 19 : 20);
            // a. 标题
            Text.width('100%');
            // a. 标题
            Text.margin({ top: this.compact ? 6 : 8 });
            // a. 标题
            Text.onClick(() => {
                this.onCardTap(ObservedObject.GetRawObject(this.card));
            });
        }, Text);
        // a. 标题
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // b. 竖屏提示 + 播放量 / 弹幕数 / 投币数（V2.2.2 起一律图标 + 数字）
            Row.create({ space: 5 });
            // b. 竖屏提示 + 播放量 / 弹幕数 / 投币数（V2.2.2 起一律图标 + 数字）
            Row.width('100%');
            // b. 竖屏提示 + 播放量 / 弹幕数 / 投币数（V2.2.2 起一律图标 + 数字）
            Row.margin({ top: 3 });
            // b. 竖屏提示 + 播放量 / 弹幕数 / 投币数（V2.2.2 起一律图标 + 数字）
            Row.alignItems(VerticalAlign.Center);
            // b. 竖屏提示 + 播放量 / 弹幕数 / 投币数（V2.2.2 起一律图标 + 数字）
            Row.onClick(() => {
                this.onCardTap(ObservedObject.GetRawObject(this.card));
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.card.vertical) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('竖屏');
                        Text.fontSize(9);
                        Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 4, right: 4, top: 1, bottom: 1 });
                        Text.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
            __Common__.create();
            __Common__.layoutWeight(1);
        }, __Common__);
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new VideoStats(this, {
                        play: this.card.viewText,
                        danmu: this.card.danmuText,
                        coin: this.card.coinText ?? '',
                        iconSize: this.compact ? 10 : 11,
                        textSize: this.subSize(),
                        tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                        gap: 6
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/components/VideoCardView.ets", line: 135, col: 9 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            play: this.card.viewText,
                            danmu: this.card.danmuText,
                            coin: this.card.coinText ?? '',
                            iconSize: this.compact ? 10 : 11,
                            textSize: this.subSize(),
                            tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                            gap: 6
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        play: this.card.viewText,
                        danmu: this.card.danmuText,
                        coin: this.card.coinText ?? '',
                        iconSize: this.compact ? 10 : 11,
                        textSize: this.subSize(),
                        tint: { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" },
                        gap: 6
                    });
                }
            }, { name: "VideoStats" });
        }
        __Common__.pop();
        // b. 竖屏提示 + 播放量 / 弹幕数 / 投币数（V2.2.2 起一律图标 + 数字）
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // c. 已关注标记 + UP 主 + 发布日期 + 更多
            Row.create();
            // c. 已关注标记 + UP 主 + 发布日期 + 更多
            Row.width('100%');
            // c. 已关注标记 + UP 主 + 发布日期 + 更多
            Row.margin({ top: 4 });
            // c. 已关注标记 + UP 主 + 发布日期 + 更多
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: this.compact ? 3 : 4 });
            Row.layoutWeight(1);
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.onCardTap(ObservedObject.GetRawObject(this.card));
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 标记放最前：UP 名再长也挤不掉它
            if (this.card.followed) {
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
            If.create();
            if (this.authorNameMode === 1) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 循环滚动：只要名字比可用宽度长就自己滚，「已关注」不会跟着动
                        Marquee.create({
                            start: true,
                            step: 4,
                            loop: -1,
                            fromStart: true,
                            src: this.authorText()
                        });
                        // 循环滚动：只要名字比可用宽度长就自己滚，「已关注」不会跟着动
                        Marquee.fontSize(this.subSize());
                        // 循环滚动：只要名字比可用宽度长就自己滚，「已关注」不会跟着动
                        Marquee.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        // 循环滚动：只要名字比可用宽度长就自己滚，「已关注」不会跟着动
                        Marquee.height(this.compact ? 15 : 16);
                        // 循环滚动：只要名字比可用宽度长就自己滚，「已关注」不会跟着动
                        Marquee.layoutWeight(1);
                        // 循环滚动：只要名字比可用宽度长就自己滚，「已关注」不会跟着动
                        Marquee.margin({ right: 2 });
                    }, Marquee);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.authorText());
                        Text.fontSize(this.subSize());
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(1);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                        Text.layoutWeight(1);
                    }, Text);
                    Text.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.card.pubTs > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(pubDateText(this.card.pubTs));
                        Text.fontSize(this.subSize());
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(1);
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
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 三点是独立热区：只弹更多操作，不进播放页（父级不再整体挂 click，靠分区点击）
            Row.create();
            // 三点是独立热区：只弹更多操作，不进播放页（父级不再整体挂 click，靠分区点击）
            Row.width(this.compact ? 20 : 22);
            // 三点是独立热区：只弹更多操作，不进播放页（父级不再整体挂 click，靠分区点击）
            Row.height(this.compact ? 20 : 22);
            // 三点是独立热区：只弹更多操作，不进播放页（父级不再整体挂 click，靠分区点击）
            Row.justifyContent(FlexAlign.Center);
            // 三点是独立热区：只弹更多操作，不进播放页（父级不再整体挂 click，靠分区点击）
            Row.onClick(() => {
                this.onMoreTap(ObservedObject.GetRawObject(this.card));
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create({ "id": 16777258, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.width(this.compact ? 15 : 16);
            Image.height(this.compact ? 15 : 16);
            Image.objectFit(ImageFit.Contain);
            Image.fillColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        // 三点是独立热区：只弹更多操作，不进播放页（父级不再整体挂 click，靠分区点击）
        Row.pop();
        // c. 已关注标记 + UP 主 + 发布日期 + 更多
        Row.pop();
        Column.pop();
    }
    private isRankCorner(): boolean {
        const text: string = this.card.cornerText;
        if (text.length === 0 || text.length > 3) {
            return false;
        }
        for (let i = 0; i < text.length; i++) {
            const code: number = text.charCodeAt(i);
            if (code < 48 || code > 57) {
                return false;
            }
        }
        return true;
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
