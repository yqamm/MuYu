if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface LevelBadge_Params {
    /** 用户等级，超出 0~6 会被夹到区间内 */
    level?: number;
    /** 徽章高度（vp），宽度自动按比例算；不能叫 height，会和组件自带的 height() 冲突 */
    badgeHeight?: number;
}
/**
 * 等级徽章（Lv0 ~ Lv6）：直接使用素材里的矢量图，样式与 b 站一致。
 *
 * 素材是 1901 × 1024 的横条（含 LV 字样与配色），所以宽度按高度等比算出，
 * 不要在调用处再单独指定宽度，否则会被拉变形。
 */
/** 徽章原始宽高比（viewBox 1901 × 1024） */
const BADGE_RATIO: number = 1901 / 1024;
/** 等级 → 图片资源（0 与负数都落到 Lv0） */
export function levelBadgeRes(level: number): Resource {
    if (level <= 0) {
        return { "id": 16777249, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
    }
    if (level === 1) {
        return { "id": 16777250, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
    }
    if (level === 2) {
        return { "id": 16777251, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
    }
    if (level === 3) {
        return { "id": 16777252, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
    }
    if (level === 4) {
        return { "id": 16777253, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
    }
    if (level === 5) {
        return { "id": 16777254, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
    }
    return { "id": 16777255, "type": 20000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" };
}
export class LevelBadge extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.level = 0;
        this.badgeHeight = 15;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: LevelBadge_Params) {
        if (params.level !== undefined) {
            this.level = params.level;
        }
        if (params.badgeHeight !== undefined) {
            this.badgeHeight = params.badgeHeight;
        }
    }
    updateStateVars(params: LevelBadge_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
    }
    aboutToBeDeleted() {
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    /** 用户等级，超出 0~6 会被夹到区间内 */
    private level: number;
    /** 徽章高度（vp），宽度自动按比例算；不能叫 height，会和组件自带的 height() 冲突 */
    private badgeHeight: number;
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Image.create(levelBadgeRes(this.level));
            Image.height(this.badgeHeight);
            Image.width(this.badgeHeight * BADGE_RATIO);
            Image.objectFit(ImageFit.Contain);
            Image.draggable(false);
            Image.alt({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Image);
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
