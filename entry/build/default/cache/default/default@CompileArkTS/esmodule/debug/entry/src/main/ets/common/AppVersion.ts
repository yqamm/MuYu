import bundleManager from "@ohos:bundle.bundleManager";
const FALLBACK: string = '1.0.0';
let cached: string = '';
export class AppVersion {
    /** 纯版本号，如 `1.0.0` */
    static value(): string {
        if (cached.length > 0) {
            return cached;
        }
        try {
            const info: bundleManager.BundleInfo = bundleManager.getBundleInfoForSelfSync(bundleManager.BundleFlag.GET_BUNDLE_INFO_DEFAULT);
            cached = info.versionName.length > 0 ? info.versionName : FALLBACK;
        }
        catch (err) {
            cached = FALLBACK;
        }
        return cached;
    }
    /** 带前缀的展示串，如 `V1.0.0` */
    static label(): string {
        return `V${AppVersion.value()}`;
    }
}
