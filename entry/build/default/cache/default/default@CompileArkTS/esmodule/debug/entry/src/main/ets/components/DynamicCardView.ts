if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface DynamicCardView_Params {
    card?: DynamicCard;
    showIpLocation?: boolean;
    /** 点封面 / 正文：视频动态进播放页，其余进动态详情（暂为提示） */
    onCardTap?: (card: DynamicCard) => void;
    /** 点作者头像 / 昵称：进该 UP 的个人主页 */
    onAuthorTap?: (mid: number) => void;
    /** 点赞（页面负责乐观更新与失败回滚） */
    onLike?: (card: DynamicCard) => void;
    /** 评论：视频动态进播放页评论区并展开输入框 */
    onComment?: (card: DynamicCard) => void;
    /** 转发（个人动态发布页未接入，先占位） */
    onForward?: (card: DynamicCard) => void;
    /** 分享 */
    onShare?: (card: DynamicCard) => void;
}
import { emptyDynamicCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { DynamicCard, VideoCard } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { shortCount } from "@normalized:N&&&entry/src/main/ets/common/Format&";
import { AppPrefs } from "@normalized:N&&&entry/src/main/ets/services/AppPrefs&";
/** 封面卡内部压暗高度比例 */
const COVER_SCRIM_HEIGHT: string = '46%';
export class DynamicCardView extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__card = new SynchedPropertyObjectOneWayPU(params.card, this, "card");
        this.__showIpLocation = this.createStorageLink(AppPrefs.KEY_SHOW_IP, true, "showIpLocation");
        this.onCardTap = () => {
        };
        this.onAuthorTap = () => {
        };
        this.onLike = () => {
        };
        this.onComment = () => {
        };
        this.onForward = () => {
        };
        this.onShare = () => {
        };
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: DynamicCardView_Params) {
        if (params.card === undefined) {
            this.__card.set(emptyDynamicCard());
        }
        if (params.onCardTap !== undefined) {
            this.onCardTap = params.onCardTap;
        }
        if (params.onAuthorTap !== undefined) {
            this.onAuthorTap = params.onAuthorTap;
        }
        if (params.onLike !== undefined) {
            this.onLike = params.onLike;
        }
        if (params.onComment !== undefined) {
            this.onComment = params.onComment;
        }
        if (params.onForward !== undefined) {
            this.onForward = params.onForward;
        }
        if (params.onShare !== undefined) {
            this.onShare = params.onShare;
        }
    }
    updateStateVars(params: DynamicCardView_Params) {
        this.__card.reset(params.card);
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__card.purgeDependencyOnElmtId(rmElmtId);
        this.__showIpLocation.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__card.aboutToBeDeleted();
        this.__showIpLocation.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __card: SynchedPropertySimpleOneWayPU<DynamicCard>;
    get card() {
        return this.__card.get();
    }
    set card(newValue: DynamicCard) {
        this.__card.set(newValue);
    }
    /** 全局 IP 属地开关（我的 → 设置 → 外观 → 全局显示 IP 属地） */
    private __showIpLocation: ObservedPropertyAbstractPU<boolean>;
    get showIpLocation() {
        return this.__showIpLocation.get();
    }
    set showIpLocation(newValue: boolean) {
        this.__showIpLocation.set(newValue);
    }
    /** 点封面 / 正文：视频动态进播放页，其余进动态详情（暂为提示） */
    private onCardTap: (card: DynamicCard) => void;
    /** 点作者头像 / 昵称：进该 UP 的个人主页 */
    private onAuthorTap: (mid: number) => void;
    /** 点赞（页面负责乐观更新与失败回滚） */
    private onLike: (card: DynamicCard) => void;
    /** 评论：视频动态进播放页评论区并展开输入框 */
    private onComment: (card: DynamicCard) => void;
    /** 转发（个人动态发布页未接入，先占位） */
    private onForward: (card: DynamicCard) => void;
    /** 分享 */
    private onShare: (card: DynamicCard) => void;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.padding(12);
            Column.margin({ bottom: 10 });
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(14);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.authorRow.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.card.repostName.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(`转发自 ${this.card.repostName}`);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.margin({ top: 6 });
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
            if (this.card.text.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.card.text);
                        Text.fontSize(14);
                        Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.maxLines(this.card.kind === 'video' ? 4 : 6);
                        Text.textOverflow({ overflow: TextOverflow.Ellipsis });
                        Text.lineHeight(20);
                        Text.width('100%');
                        Text.margin({ top: 8 });
                        Text.textAlign(TextAlign.Start);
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
            if (this.card.kind === 'video' && this.card.video !== null) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.videoCard.bind(this)(this.card.video as VideoCard);
                });
            }
            else if (this.card.kind === 'pics' && this.card.pics.length > 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        // 图片/文字动态没有封面卡，标题区留空，只保留可点的图片网格
                        Column.create();
                        // 图片/文字动态没有封面卡，标题区留空，只保留可点的图片网格
                        Column.width('100%');
                        // 图片/文字动态没有封面卡，标题区留空，只保留可点的图片网格
                        Column.onClick(() => {
                            this.onCardTap(ObservedObject.GetRawObject(this.card));
                        });
                    }, Column);
                    this.picGrid.bind(this)();
                    // 图片/文字动态没有封面卡，标题区留空，只保留可点的图片网格
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(2, () => {
                });
            }
        }, If);
        If.pop();
        this.actionRow.bind(this)();
        Column.pop();
    }
    authorRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.onAuthorTap(this.card.authorMid);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.card.authorFace.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.card.authorFace);
                        Image.width(36);
                        Image.height(36);
                        Image.borderRadius(18);
                        Image.objectFit(ImageFit.Cover);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Circle.create();
                        Circle.width(36);
                        Circle.height(36);
                        Circle.fill({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Circle);
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 3 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Start);
            Column.justifyContent(FlexAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.card.authorName);
            Text.fontSize(14);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.card.pubText);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.showIpLocation && this.card.pubLocation.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.card.pubLocation);
                        Text.fontSize(11);
                        Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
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
        Row.pop();
        Column.pop();
        Row.pop();
    }
    /** 放大后的视频封面卡：底边同一行放时长 / 播放 / 弹幕 / 点赞数 */
    videoCard(video: VideoCard, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.margin({ top: 10 });
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 封面容器自身定死 16:9：若把比例给 Image、而压暗层又是 height('100%')，
            // Stack 会自动尺寸化并与百分比子层互相等待，实测封面只剩下半、上半空白。
            Stack.create({ alignContent: Alignment.BottomStart });
            // 封面容器自身定死 16:9：若把比例给 Image、而压暗层又是 height('100%')，
            // Stack 会自动尺寸化并与百分比子层互相等待，实测封面只剩下半、上半空白。
            Stack.width('100%');
            // 封面容器自身定死 16:9：若把比例给 Image、而压暗层又是 height('100%')，
            // Stack 会自动尺寸化并与百分比子层互相等待，实测封面只剩下半、上半空白。
            Stack.aspectRatio(16 / 9);
            // 封面容器自身定死 16:9：若把比例给 Image、而压暗层又是 height('100%')，
            // Stack 会自动尺寸化并与百分比子层互相等待，实测封面只剩下半、上半空白。
            Stack.borderRadius(12);
            // 封面容器自身定死 16:9：若把比例给 Image、而压暗层又是 height('100%')，
            // Stack 会自动尺寸化并与百分比子层互相等待，实测封面只剩下半、上半空白。
            Stack.clip(true);
            // 封面容器自身定死 16:9：若把比例给 Image、而压暗层又是 height('100%')，
            // Stack 会自动尺寸化并与百分比子层互相等待，实测封面只剩下半、上半空白。
            Stack.onClick(() => {
                this.onCardTap(ObservedObject.GetRawObject(this.card));
            });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(video.cover);
            Image.width('100%');
            Image.height('100%');
            Image.objectFit(ImageFit.Cover);
            Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Image.draggable(false);
        }, Image);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 底部压暗：白字压在亮封面上也能看清
            Column.create();
            // 底部压暗：白字压在亮封面上也能看清
            Column.width('100%');
            // 底部压暗：白字压在亮封面上也能看清
            Column.height(COVER_SCRIM_HEIGHT);
            // 底部压暗：白字压在亮封面上也能看清
            Column.linearGradient({
                angle: 180,
                colors: [['#00000000', 0.0], ['#B3000000', 1.0]]
            });
        }, Column);
        // 底部压暗：白字压在亮封面上也能看清
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
            Row.padding({ left: 10, right: 10, bottom: 8 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (video.cornerText.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(video.cornerText);
                        Text.fontSize(10);
                        Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 5, right: 5, top: 1, bottom: 1 });
                        Text.backgroundColor('#66000000');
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.metric.bind(this)({ "id": 125831173, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, video.viewText);
        this.metric.bind(this)({ "id": 125831778, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, video.danmuText);
        this.metric.bind(this)({ "id": 125832147, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, this.likeText());
        Row.pop();
        // 封面容器自身定死 16:9：若把比例给 Image、而压暗层又是 height('100%')，
        // Stack 会自动尺寸化并与百分比子层互相等待，实测封面只剩下半、上半空白。
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 视频名称放在封面卡之外（下部分第一行）
            Text.create(video.title);
            // 视频名称放在封面卡之外（下部分第一行）
            Text.fontSize(15);
            // 视频名称放在封面卡之外（下部分第一行）
            Text.fontWeight(FontWeight.Medium);
            // 视频名称放在封面卡之外（下部分第一行）
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            // 视频名称放在封面卡之外（下部分第一行）
            Text.maxLines(2);
            // 视频名称放在封面卡之外（下部分第一行）
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            // 视频名称放在封面卡之外（下部分第一行）
            Text.lineHeight(21);
            // 视频名称放在封面卡之外（下部分第一行）
            Text.width('100%');
            // 视频名称放在封面卡之外（下部分第一行）
            Text.margin({ top: 10 });
            // 视频名称放在封面卡之外（下部分第一行）
            Text.onClick(() => {
                this.onCardTap(ObservedObject.GetRawObject(this.card));
            });
        }, Text);
        // 视频名称放在封面卡之外（下部分第一行）
        Text.pop();
        Column.pop();
    }
    /** 封面卡底边的「图标 + 数值」小项 */
    metric(icon: Resource, text: string, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 3 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(icon);
            SymbolGlyph.fontSize(11);
            SymbolGlyph.fontColor([{ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(text.length > 0 ? text : '0');
            Text.fontSize(11);
            Text.fontColor({ "id": 16777244, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Row.pop();
    }
    /** 下部分第二行：点赞（带数）/ 评论 / 转发 / 分享 */
    actionRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.margin({ top: 10 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.actionButton.bind(this)({ "id": 125832147, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, this.likeText(), this.card.liked ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.onLike(ObservedObject.GetRawObject(this.card));
        });
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.actionButton.bind(this)({ "id": 125831771, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, this.countText(this.card.commentCount, this.card.commentText), { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.onComment(ObservedObject.GetRawObject(this.card));
        });
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.actionButton.bind(this)({ "id": 125833596, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, this.countText(this.card.forwardCount, this.card.forwardText), { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.onForward(ObservedObject.GetRawObject(this.card));
        });
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.actionButton.bind(this)({ "id": 125831499, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, '分享', { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }, () => {
            this.onShare(ObservedObject.GetRawObject(this.card));
        });
        Row.pop();
    }
    actionButton(icon: Resource, text: string, color: Resource, action: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 4 });
            Row.height(32);
            Row.padding({ left: 6, right: 6 });
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                action();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(icon);
            SymbolGlyph.fontSize(15);
            SymbolGlyph.fontColor([color]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(text);
            Text.fontSize(12);
            Text.fontColor(color);
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Row.pop();
    }
    picGrid(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.card.pics.length === 1) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create(this.card.pics[0]);
                        Image.width('62%');
                        Image.aspectRatio(4 / 3);
                        Image.objectFit(ImageFit.Cover);
                        Image.borderRadius(8);
                        Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Image.draggable(false);
                        Image.margin({ top: 8 });
                    }, Image);
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Flex.create({ wrap: FlexWrap.Wrap });
                        Flex.width('100%');
                        Flex.margin({ top: 2 });
                    }, Flex);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const url = _item;
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Image.create(url);
                                Image.width('31%');
                                Image.aspectRatio(1);
                                Image.objectFit(ImageFit.Cover);
                                Image.borderRadius(8);
                                Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                Image.draggable(false);
                                Image.margin({ right: '3.5%', top: 6 });
                            }, Image);
                        };
                        this.forEachUpdateFunction(elmtId, this.card.pics.slice(0, 9), forEachItemGenFunction, (url: string, index: number) => `${index}-${url}`, false, true);
                    }, ForEach);
                    ForEach.pop();
                    Flex.pop();
                });
            }
        }, If);
        If.pop();
    }
    /**
     * 点赞数：接口给的是格式化字符串（「1.2万」）时直接用，
     * 否则按原始数值换算，保证「点赞需显示点赞数」。
     */
    private likeText(): string {
        if (this.card.likeCount > 0) {
            return shortCount(this.card.likeCount);
        }
        return this.card.likeText;
    }
    private countText(count: number, formatted: string): string {
        if (count > 0) {
            return shortCount(count);
        }
        return formatted;
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
