if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface LoginPage_Params {
    pathStack?: NavPathStack | undefined;
    mode?: string;
    materialLevel?: hdsMaterial.MaterialLevel;
    qrUrl?: string;
    statusText?: string;
    expired?: boolean;
    loading?: boolean;
    failed?: boolean;
    tel?: string;
    smsCode?: string;
    countdown?: number;
    submitting?: boolean;
    codeSent?: boolean;
    smsError?: string;
    smsCaptcha?: boolean;
    closed?: boolean;
    loginTick?: number;
    qrKey?: string;
    pollTimer?: number;
    countdownTimer?: number;
    scroller?: Scroller;
}
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { LengthMetrics } from "@ohos:arkui.node";
import type common from "@ohos:app.ability.common";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { QR_EXPIRED, QR_SCANNED, QR_SUCCESS } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import type { QrSession, UserProfile } from "@normalized:N&&&entry/src/main/ets/model/BiliModels&";
import { AuthService } from "@normalized:N&&&entry/src/main/ets/services/AuthService&";
import type { QrPollResult, SmsSendResult } from "@normalized:N&&&entry/src/main/ets/services/AuthService&";
import { BiliCookie } from "@normalized:N&&&entry/src/main/ets/services/BiliHttp&";
/** 轮询间隔：bilibili 官方建议 2 秒一次 */
const POLL_INTERVAL: number = 2000;
/** 验证码重发倒计时（秒） */
const SMS_COUNTDOWN: number = 60;
export class LoginPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.__mode = new ObservedPropertySimplePU('qr', this, "mode");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.__qrUrl = new ObservedPropertySimplePU('', this, "qrUrl");
        this.__statusText = new ObservedPropertySimplePU('正在获取二维码', this, "statusText");
        this.__expired = new ObservedPropertySimplePU(false, this, "expired");
        this.__loading = new ObservedPropertySimplePU(true, this, "loading");
        this.__failed = new ObservedPropertySimplePU(false, this, "failed");
        this.__tel = new ObservedPropertySimplePU('', this, "tel");
        this.__smsCode = new ObservedPropertySimplePU('', this, "smsCode");
        this.__countdown = new ObservedPropertySimplePU(0, this, "countdown");
        this.__submitting = new ObservedPropertySimplePU(false, this, "submitting");
        this.__codeSent = new ObservedPropertySimplePU(false, this, "codeSent");
        this.__smsError = new ObservedPropertySimplePU('', this, "smsError");
        this.__smsCaptcha = new ObservedPropertySimplePU(false, this, "smsCaptcha");
        this.closed = false;
        this.__loginTick = this.createStorageLink('loginTick', 0, "loginTick");
        this.qrKey = '';
        this.pollTimer = -1;
        this.countdownTimer = -1;
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.declareWatch("loginTick", this.onLoginTick);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: LoginPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.mode !== undefined) {
            this.mode = params.mode;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.qrUrl !== undefined) {
            this.qrUrl = params.qrUrl;
        }
        if (params.statusText !== undefined) {
            this.statusText = params.statusText;
        }
        if (params.expired !== undefined) {
            this.expired = params.expired;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.failed !== undefined) {
            this.failed = params.failed;
        }
        if (params.tel !== undefined) {
            this.tel = params.tel;
        }
        if (params.smsCode !== undefined) {
            this.smsCode = params.smsCode;
        }
        if (params.countdown !== undefined) {
            this.countdown = params.countdown;
        }
        if (params.submitting !== undefined) {
            this.submitting = params.submitting;
        }
        if (params.codeSent !== undefined) {
            this.codeSent = params.codeSent;
        }
        if (params.smsError !== undefined) {
            this.smsError = params.smsError;
        }
        if (params.smsCaptcha !== undefined) {
            this.smsCaptcha = params.smsCaptcha;
        }
        if (params.closed !== undefined) {
            this.closed = params.closed;
        }
        if (params.qrKey !== undefined) {
            this.qrKey = params.qrKey;
        }
        if (params.pollTimer !== undefined) {
            this.pollTimer = params.pollTimer;
        }
        if (params.countdownTimer !== undefined) {
            this.countdownTimer = params.countdownTimer;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: LoginPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__mode.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__qrUrl.purgeDependencyOnElmtId(rmElmtId);
        this.__statusText.purgeDependencyOnElmtId(rmElmtId);
        this.__expired.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__failed.purgeDependencyOnElmtId(rmElmtId);
        this.__tel.purgeDependencyOnElmtId(rmElmtId);
        this.__smsCode.purgeDependencyOnElmtId(rmElmtId);
        this.__countdown.purgeDependencyOnElmtId(rmElmtId);
        this.__submitting.purgeDependencyOnElmtId(rmElmtId);
        this.__codeSent.purgeDependencyOnElmtId(rmElmtId);
        this.__smsError.purgeDependencyOnElmtId(rmElmtId);
        this.__smsCaptcha.purgeDependencyOnElmtId(rmElmtId);
        this.__loginTick.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__mode.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        this.__qrUrl.aboutToBeDeleted();
        this.__statusText.aboutToBeDeleted();
        this.__expired.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__failed.aboutToBeDeleted();
        this.__tel.aboutToBeDeleted();
        this.__smsCode.aboutToBeDeleted();
        this.__countdown.aboutToBeDeleted();
        this.__submitting.aboutToBeDeleted();
        this.__codeSent.aboutToBeDeleted();
        this.__smsError.aboutToBeDeleted();
        this.__smsCaptcha.aboutToBeDeleted();
        this.__loginTick.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    /** 'qr' 扫码 / 'phone' 手机号 */
    private __mode: ObservedPropertySimplePU<string>;
    get mode() {
        return this.__mode.get();
    }
    set mode(newValue: string) {
        this.__mode.set(newValue);
    }
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private __qrUrl: ObservedPropertySimplePU<string>;
    get qrUrl() {
        return this.__qrUrl.get();
    }
    set qrUrl(newValue: string) {
        this.__qrUrl.set(newValue);
    }
    private __statusText: ObservedPropertySimplePU<string>;
    get statusText() {
        return this.__statusText.get();
    }
    set statusText(newValue: string) {
        this.__statusText.set(newValue);
    }
    private __expired: ObservedPropertySimplePU<boolean>;
    get expired() {
        return this.__expired.get();
    }
    set expired(newValue: boolean) {
        this.__expired.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __failed: ObservedPropertySimplePU<boolean>;
    get failed() {
        return this.__failed.get();
    }
    set failed(newValue: boolean) {
        this.__failed.set(newValue);
    }
    private __tel: ObservedPropertySimplePU<string>;
    get tel() {
        return this.__tel.get();
    }
    set tel(newValue: string) {
        this.__tel.set(newValue);
    }
    private __smsCode: ObservedPropertySimplePU<string>;
    get smsCode() {
        return this.__smsCode.get();
    }
    set smsCode(newValue: string) {
        this.__smsCode.set(newValue);
    }
    private __countdown: ObservedPropertySimplePU<number>;
    get countdown() {
        return this.__countdown.get();
    }
    set countdown(newValue: number) {
        this.__countdown.set(newValue);
    }
    private __submitting: ObservedPropertySimplePU<boolean>;
    get submitting() {
        return this.__submitting.get();
    }
    set submitting(newValue: boolean) {
        this.__submitting.set(newValue);
    }
    /** 验证码是否真的发送成功：没发出去就不让提交，避免「没收到码却报验证码错误」 */
    private __codeSent: ObservedPropertySimplePU<boolean>;
    get codeSent() {
        return this.__codeSent.get();
    }
    set codeSent(newValue: boolean) {
        this.__codeSent.set(newValue);
    }
    /** 手机号登录的内联错误提示（风控 / 网络 / 服务端文案） */
    private __smsError: ObservedPropertySimplePU<string>;
    get smsError() {
        return this.__smsError.get();
    }
    set smsError(newValue: string) {
        this.__smsError.set(newValue);
    }
    private __smsCaptcha: ObservedPropertySimplePU<boolean>;
    get smsCaptcha() {
        return this.__smsCaptcha.get();
    }
    set smsCaptcha(newValue: boolean) {
        this.__smsCaptcha.set(newValue);
    }
    /** 页面是否已关闭：close() 幂等，避免网页登录与本站收尾重复 pop */
    private closed: boolean;
    /** 官方网页登录成功后由 loginTick 通知本页退出 */
    private __loginTick: ObservedPropertyAbstractPU<number>;
    get loginTick() {
        return this.__loginTick.get();
    }
    set loginTick(newValue: number) {
        this.__loginTick.set(newValue);
    }
    private qrKey: string;
    private pollTimer: number;
    private countdownTimer: number;
    private scroller: Scroller;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        this.start();
    }
    aboutToDisappear(): void {
        this.stopPolling();
        this.stopCountdown();
    }
    // ---------- 扫码 ----------
    private start(): void {
        this.loading = true;
        this.failed = false;
        this.expired = false;
        this.statusText = '正在获取二维码';
        this.fetchQr();
    }
    private async fetchQr(): Promise<void> {
        try {
            const session: QrSession = await AuthService.generateQr();
            this.qrUrl = session.url;
            this.qrKey = session.key;
            this.loading = false;
            this.statusText = '打开哔哩哔哩 App 扫一扫';
            this.startPolling();
        }
        catch (err) {
            this.loading = false;
            this.failed = true;
            this.statusText = err instanceof Error ? err.message : '二维码获取失败';
        }
    }
    private startPolling(): void {
        this.stopPolling();
        this.pollTimer = setInterval(() => {
            this.poll();
        }, POLL_INTERVAL);
    }
    private stopPolling(): void {
        if (this.pollTimer !== -1) {
            clearInterval(this.pollTimer);
            this.pollTimer = -1;
        }
    }
    private async poll(): Promise<void> {
        if (this.qrKey.length === 0) {
            return;
        }
        try {
            const result: QrPollResult = await AuthService.pollQr(this.qrKey);
            if (result.code === QR_SUCCESS) {
                this.stopPolling();
                this.statusText = '登录成功';
                await this.finishLogin(result.filled);
                return;
            }
            if (result.code === QR_SCANNED) {
                this.statusText = '已扫码，请在手机上确认';
                return;
            }
            if (result.code === QR_EXPIRED) {
                this.stopPolling();
                this.expired = true;
                this.statusText = '二维码已过期，请刷新';
                return;
            }
            // 其余（86101 未扫码 / 网络抖动）继续轮询
            if (!this.expired) {
                this.statusText = '打开哔哩哔哩 App 扫一扫';
            }
        }
        catch (err) {
            // 单次轮询失败不打断流程，下一轮继续
        }
    }
    /** 扫码与短信登录共用的收尾：落盘 cookie → 拉资料 → 通知各页签 */
    private async finishLogin(filled: boolean): Promise<void> {
        if (!filled && !BiliCookie.isLogin()) {
            this.statusText = '未取到登录凭证，请重新扫码';
            this.failed = true;
            return;
        }
        try {
            await BiliCookie.saveAuth(this.context(), BiliCookie.authCookie);
        }
        catch (err) {
            // 落盘失败不影响本次会话
        }
        await this.complete();
    }
    private async complete(): Promise<void> {
        const profile: UserProfile = await AuthService.loadProfileWithRetry(3);
        AppStorage.setOrCreate('loginTick', Date.now());
        if (profile.isLogin) {
            this.toast(`欢迎回来，${profile.name}`);
            this.close();
            return;
        }
        if (BiliCookie.isLogin()) {
            // cookie 已拿到但资料接口没通过：放行不卡流程，同时给出更有效的下一步
            this.toast('登录凭证已保存；若资料为空，请改用官方网页登录');
            this.close();
            return;
        }
        this.statusText = '登录凭证无效，请重新登录';
        this.failed = true;
    }
    private close(): void {
        if (this.closed) {
            return;
        }
        this.closed = true;
        if (this.pathStack !== undefined) {
            this.pathStack.pop();
        }
    }
    /** 网页登录页完成登录后会 bump loginTick，这里同步退出本页 */
    private onLoginTick(): void {
        if (this.closed) {
            return;
        }
        if (BiliCookie.isLogin()) {
            this.statusText = '登录成功';
            this.close();
        }
    }
    // ---------- 手机号 ----------
    private startCountdown(): void {
        this.stopCountdown();
        this.countdown = SMS_COUNTDOWN;
        this.countdownTimer = setInterval(() => {
            if (this.countdown <= 1) {
                this.stopCountdown();
                this.countdown = 0;
                return;
            }
            this.countdown = this.countdown - 1;
        }, 1000);
    }
    private stopCountdown(): void {
        if (this.countdownTimer !== -1) {
            clearInterval(this.countdownTimer);
            this.countdownTimer = -1;
        }
    }
    private validTel(): boolean {
        if (this.tel.length !== 11) {
            return false;
        }
        for (let i = 0; i < this.tel.length; i++) {
            const code: number = this.tel.charCodeAt(i);
            if (code < 48 || code > 57) {
                return false;
            }
        }
        return true;
    }
    private async sendCode(): Promise<void> {
        if (this.countdown > 0) {
            return;
        }
        if (!this.validTel()) {
            this.toast('请输入 11 位手机号');
            return;
        }
        this.smsError = '';
        this.smsCaptcha = false;
        try {
            const result: SmsSendResult = await AuthService.sendSmsCode(this.tel);
            if (result.ok) {
                this.codeSent = true;
                this.startCountdown();
                this.toast('验证码已发送');
                return;
            }
            this.codeSent = false;
            this.smsCaptcha = result.captchaRequired;
            this.smsError = result.captchaRequired
                ? '哔哩哔哩要求先完成官方图形校验，内置短信入口无法直接发码'
                : (result.message.length > 0 ? result.message : `验证码发送失败（${result.code}）`);
        }
        catch (err) {
            this.codeSent = false;
            this.smsError = err instanceof Error ? err.message : '网络异常，请稍后重试';
        }
    }
    /** 打开官方网页登录（页面内完成图形校验与短信发码，成功后自动取 cookie） */
    private openWebLogin(): void {
        if (this.pathStack !== undefined) {
            this.pathStack.pushPathByName('weblogin', '');
        }
    }
    private async submitSms(): Promise<void> {
        if (this.submitting) {
            return;
        }
        if (!this.validTel()) {
            this.toast('请输入 11 位手机号');
            return;
        }
        if (!this.codeSent) {
            this.smsError = '请先点「获取验证码」，收到短信后再提交';
            this.toast('还没有成功发送验证码');
            return;
        }
        if (this.smsCode.length < 4) {
            this.toast('请输入收到的验证码');
            return;
        }
        this.submitting = true;
        try {
            await AuthService.loginBySms(this.tel, this.smsCode);
            if (!BiliCookie.isLogin()) {
                this.smsError = '登录校验未通过，请重试或改用扫码登录';
                return;
            }
            await BiliCookie.saveAuth(this.context(), BiliCookie.authCookie);
            await this.complete();
        }
        catch (err) {
            this.smsError = err instanceof Error ? err.message : '登录失败，请稍后重试';
            this.toast(this.smsError);
        }
        finally {
            this.submitting = false;
        }
    }
    // ---------- 通用 ----------
    private context(): common.UIAbilityContext {
        return this.getUIContext().getHostContext() as common.UIAbilityContext;
    }
    private toast(text: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: text, duration: 1800 });
        }
        catch (err) {
            // 提示失败不影响主流程
        }
    }
    private switchMode(mode: string): void {
        if (this.mode === mode) {
            return;
        }
        this.mode = mode;
        if (mode === 'phone') {
            this.stopPolling();
        }
        else if (this.qrKey.length > 0) {
            this.startPolling();
        }
        else {
            this.start();
        }
    }
    modeSwitch(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(52);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(() => {
                this.switchMode('qr');
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('扫码登录');
            Text.fontSize(15);
            Text.fontWeight(this.mode === 'qr' ? FontWeight.Medium : FontWeight.Regular);
            Text.fontColor(this.mode === 'qr' ? { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(this.mode === 'qr' ? 44 : 0);
            Row.height(2.5);
            Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(2);
        }, Row);
        Row.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 6 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(() => {
                this.switchMode('phone');
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('手机号登录');
            Text.fontSize(15);
            Text.fontWeight(this.mode === 'phone' ? FontWeight.Medium : FontWeight.Regular);
            Text.fontColor(this.mode === 'phone' ? { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(this.mode === 'phone' ? 56 : 0);
            Row.height(2.5);
            Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(2);
        }, Row);
        Row.pop();
        Column.pop();
        Row.pop();
    }
    qrBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.width('100%');
            Column.padding({ top: 24, bottom: 22 });
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(18);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.width(228);
            Stack.height(228);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width(228);
            Column.height(228);
            Column.backgroundColor(Color.White);
            Column.borderRadius(14);
        }, Column);
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.qrUrl.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        QRCode.create(this.qrUrl);
                        QRCode.width(200);
                        QRCode.height(200);
                        QRCode.color(Color.Black);
                        QRCode.backgroundColor(Color.White);
                    }, QRCode);
                    QRCode.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 8 });
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.failed) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    SymbolGlyph.create({ "id": 125832650, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    SymbolGlyph.fontSize(30);
                                    SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                                }, SymbolGlyph);
                            });
                        }
                        else {
                            this.ifElseBranchUpdateFunction(1, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    LoadingProgress.create();
                                    LoadingProgress.width(32);
                                    LoadingProgress.height(32);
                                    LoadingProgress.color({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                }, LoadingProgress);
                            });
                        }
                    }, If);
                    If.pop();
                    Column.pop();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 过期遮罩
            if (this.expired) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 10 });
                        Column.width(228);
                        Column.height(228);
                        Column.justifyContent(FlexAlign.Center);
                        Column.backgroundColor('#EEFFFFFF');
                        Column.borderRadius(14);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('二维码已过期');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                    }, Text);
                    Text.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.onClick(() => {
                            this.start();
                        });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('点击刷新');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 16, right: 16, top: 7, bottom: 7 });
                        Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(16);
                    }, Text);
                    Text.pop();
                    Row.pop();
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
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.statusText);
            Text.fontSize(13);
            Text.fontColor(this.expired || this.failed ? { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.textAlign(TextAlign.Center);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('改用官方网页登录');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ top: 2, bottom: 2, left: 8, right: 8 });
            Text.onClick(() => {
                this.openWebLogin();
            });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.failed) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.onClick(() => {
                            this.start();
                        });
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create('重新获取');
                        Text.fontSize(13);
                        Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.padding({ left: 20, right: 20, top: 8, bottom: 8 });
                        Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.borderRadius(18);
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
    phoneBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.width('100%');
            Column.padding({ left: 16, right: 16, top: 18, bottom: 20 });
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(18);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('未注册的手机号将自动创建哔哩哔哩账号');
            Text.width('100%');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ text: this.tel, placeholder: '请输入手机号' });
            TextInput.type(InputType.PhoneNumber);
            TextInput.maxLength(11);
            TextInput.fontSize(14);
            TextInput.height(46);
            TextInput.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            TextInput.borderRadius(12);
            TextInput.onChange((value: string) => {
                this.tel = value;
            });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ text: this.smsCode, placeholder: '请输入验证码' });
            TextInput.type(InputType.Number);
            TextInput.maxLength(6);
            TextInput.fontSize(14);
            TextInput.height(46);
            TextInput.layoutWeight(1);
            TextInput.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            TextInput.borderRadius(12);
            TextInput.onChange((value: string) => {
                this.smsCode = value;
            });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.countdown > 0 ? `${this.countdown}s` : '获取验证码');
            Text.fontSize(13);
            Text.fontColor(this.countdown > 0
                ? { "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" } : { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.padding({ left: 14, right: 14, top: 12, bottom: 12 });
            Text.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.borderRadius(12);
            Text.onClick(() => {
                this.sendCode();
            });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            // 发送失败 / 风控要求图形校验时的内联说明（附官方网页登录入口）
            if (this.smsError.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create({ space: 10 });
                        Column.width('100%');
                        Column.padding({ left: 12, right: 12, top: 10, bottom: 10 });
                        Column.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Column.borderRadius(12);
                        Column.alignItems(HorizontalAlign.Start);
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create({ space: 6 });
                        Row.width('100%');
                        Row.alignItems(VerticalAlign.Top);
                    }, Row);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125832650, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        SymbolGlyph.fontSize(14);
                        SymbolGlyph.fontColor([{ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
                    }, SymbolGlyph);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.smsError);
                        Text.fontSize(12);
                        Text.lineHeight(18);
                        Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                        Text.layoutWeight(1);
                    }, Text);
                    Text.pop();
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.smsCaptcha) {
                            this.ifElseBranchUpdateFunction(0, () => {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Row.create({ space: 10 });
                                    Row.width('100%');
                                }, Row);
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('打开官方网页登录');
                                    Text.fontSize(12);
                                    Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    Text.padding({ left: 14, right: 14, top: 7, bottom: 7 });
                                    Text.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    Text.borderRadius(14);
                                    Text.onClick(() => {
                                        this.openWebLogin();
                                    });
                                }, Text);
                                Text.pop();
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    Text.create('改用扫码登录');
                                    Text.fontSize(12);
                                    Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    Text.padding({ left: 14, right: 14, top: 7, bottom: 7 });
                                    Text.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
                                    Text.borderRadius(14);
                                    Text.onClick(() => {
                                        this.switchMode('qr');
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
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(46);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Row.borderRadius(23);
            Row.opacity(this.submitting || !this.codeSent ? 0.5 : 1);
            Row.onClick(() => {
                this.submitSms();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.submitting ? '登录中…' : '登录');
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('哔哩哔哩对短信登录有图形校验限制，未收到验证码时请使用扫码或官方网页登录');
            Text.width('100%');
            Text.fontSize(11);
            Text.lineHeight(17);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
    }
    hintBlock(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 8 });
            Column.width('100%');
            Column.padding({ left: 16, right: 16, top: 14, bottom: 14 });
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Column.borderRadius(14);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831250, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(15);
            SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('登录即代表同意哔哩哔哩的用户协议');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832252, "type": 40000, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            SymbolGlyph.fontSize(15);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('登录信息仅保存在本机，用于同步关注、动态与稍后再看');
            Text.fontSize(12);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muli.player", "moduleName": "entry" });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Scroll.create(this.scroller);
                    Scroll.width('100%');
                    Scroll.height('100%');
                    Scroll.scrollBar(BarState.Off);
                    Scroll.edgeEffect(EdgeEffect.Spring);
                }, Scroll);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 14 });
                    Column.width('100%');
                    Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(64);
                }, Row);
                Row.pop();
                this.modeSwitch.bind(this)();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.mode === 'qr') {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.qrBlock.bind(this)();
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                            this.phoneBlock.bind(this)();
                        });
                    }
                }, If);
                If.pop();
                this.hintBlock.bind(this)();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(40);
                }, Row);
                Row.pop();
                Column.pop();
                Scroll.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/LoginPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: '登录' }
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
