if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface AddAccountPage_Params {
    pathStack?: NavPathStack | undefined;
    accountId?: string;
    accountsTick?: number;
    editing?: boolean;
    email?: string;
    password?: string;
    name?: string;
    providerId?: string;
    imapHost?: string;
    imapPort?: string;
    imapTls?: boolean;
    smtpHost?: string;
    smtpPort?: string;
    smtpTls?: boolean;
    username?: string;
    showAdvanced?: boolean;
    testing?: boolean;
    saving?: boolean;
    errorText?: string;
    statusText?: string;
    loaded?: boolean;
    materialLevel?: hdsMaterial.MaterialLevel;
    scroller?: Scroller;
    originalPassword?: string;
    hostsTouched?: boolean;
}
import { LengthMetrics } from "@ohos:arkui.node";
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { CARD_RADIUS, PAGE_PADDING, SUBPAGE_TOP_SPACE } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailAccount, PROVIDERS, findProviderByEmail, findProviderById } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailProvider } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { MailService } from "@normalized:N&&&entry/src/main/ets/services/MailService&";
import { MailCacheStore } from "@normalized:N&&&entry/src/main/ets/services/MailCacheStore&";
import { FormInput, FormSwitch } from "@normalized:N&&&entry/src/main/ets/components/FormFields&";
export class AddAccountPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.accountId = '';
        this.__accountsTick = this.createStorageLink('muyu_accountsTick', 0, "accountsTick");
        this.__editing = new ObservedPropertySimplePU(false, this, "editing");
        this.__email = new ObservedPropertySimplePU('', this, "email");
        this.__password = new ObservedPropertySimplePU('', this, "password");
        this.__name = new ObservedPropertySimplePU('', this, "name");
        this.__providerId = new ObservedPropertySimplePU('qq', this, "providerId");
        this.__imapHost = new ObservedPropertySimplePU('', this, "imapHost");
        this.__imapPort = new ObservedPropertySimplePU('993', this, "imapPort");
        this.__imapTls = new ObservedPropertySimplePU(true, this, "imapTls");
        this.__smtpHost = new ObservedPropertySimplePU('', this, "smtpHost");
        this.__smtpPort = new ObservedPropertySimplePU('465', this, "smtpPort");
        this.__smtpTls = new ObservedPropertySimplePU(true, this, "smtpTls");
        this.__username = new ObservedPropertySimplePU('', this, "username");
        this.__showAdvanced = new ObservedPropertySimplePU(false, this, "showAdvanced");
        this.__testing = new ObservedPropertySimplePU(false, this, "testing");
        this.__saving = new ObservedPropertySimplePU(false, this, "saving");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__statusText = new ObservedPropertySimplePU('', this, "statusText");
        this.__loaded = new ObservedPropertySimplePU(false, this, "loaded");
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.scroller = new Scroller();
        this.originalPassword = '';
        this.hostsTouched = false;
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: AddAccountPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.accountId !== undefined) {
            this.accountId = params.accountId;
        }
        if (params.editing !== undefined) {
            this.editing = params.editing;
        }
        if (params.email !== undefined) {
            this.email = params.email;
        }
        if (params.password !== undefined) {
            this.password = params.password;
        }
        if (params.name !== undefined) {
            this.name = params.name;
        }
        if (params.providerId !== undefined) {
            this.providerId = params.providerId;
        }
        if (params.imapHost !== undefined) {
            this.imapHost = params.imapHost;
        }
        if (params.imapPort !== undefined) {
            this.imapPort = params.imapPort;
        }
        if (params.imapTls !== undefined) {
            this.imapTls = params.imapTls;
        }
        if (params.smtpHost !== undefined) {
            this.smtpHost = params.smtpHost;
        }
        if (params.smtpPort !== undefined) {
            this.smtpPort = params.smtpPort;
        }
        if (params.smtpTls !== undefined) {
            this.smtpTls = params.smtpTls;
        }
        if (params.username !== undefined) {
            this.username = params.username;
        }
        if (params.showAdvanced !== undefined) {
            this.showAdvanced = params.showAdvanced;
        }
        if (params.testing !== undefined) {
            this.testing = params.testing;
        }
        if (params.saving !== undefined) {
            this.saving = params.saving;
        }
        if (params.errorText !== undefined) {
            this.errorText = params.errorText;
        }
        if (params.statusText !== undefined) {
            this.statusText = params.statusText;
        }
        if (params.loaded !== undefined) {
            this.loaded = params.loaded;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
        if (params.originalPassword !== undefined) {
            this.originalPassword = params.originalPassword;
        }
        if (params.hostsTouched !== undefined) {
            this.hostsTouched = params.hostsTouched;
        }
    }
    updateStateVars(params: AddAccountPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__accountsTick.purgeDependencyOnElmtId(rmElmtId);
        this.__editing.purgeDependencyOnElmtId(rmElmtId);
        this.__email.purgeDependencyOnElmtId(rmElmtId);
        this.__password.purgeDependencyOnElmtId(rmElmtId);
        this.__name.purgeDependencyOnElmtId(rmElmtId);
        this.__providerId.purgeDependencyOnElmtId(rmElmtId);
        this.__imapHost.purgeDependencyOnElmtId(rmElmtId);
        this.__imapPort.purgeDependencyOnElmtId(rmElmtId);
        this.__imapTls.purgeDependencyOnElmtId(rmElmtId);
        this.__smtpHost.purgeDependencyOnElmtId(rmElmtId);
        this.__smtpPort.purgeDependencyOnElmtId(rmElmtId);
        this.__smtpTls.purgeDependencyOnElmtId(rmElmtId);
        this.__username.purgeDependencyOnElmtId(rmElmtId);
        this.__showAdvanced.purgeDependencyOnElmtId(rmElmtId);
        this.__testing.purgeDependencyOnElmtId(rmElmtId);
        this.__saving.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__statusText.purgeDependencyOnElmtId(rmElmtId);
        this.__loaded.purgeDependencyOnElmtId(rmElmtId);
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__accountsTick.aboutToBeDeleted();
        this.__editing.aboutToBeDeleted();
        this.__email.aboutToBeDeleted();
        this.__password.aboutToBeDeleted();
        this.__name.aboutToBeDeleted();
        this.__providerId.aboutToBeDeleted();
        this.__imapHost.aboutToBeDeleted();
        this.__imapPort.aboutToBeDeleted();
        this.__imapTls.aboutToBeDeleted();
        this.__smtpHost.aboutToBeDeleted();
        this.__smtpPort.aboutToBeDeleted();
        this.__smtpTls.aboutToBeDeleted();
        this.__username.aboutToBeDeleted();
        this.__showAdvanced.aboutToBeDeleted();
        this.__testing.aboutToBeDeleted();
        this.__saving.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__statusText.aboutToBeDeleted();
        this.__loaded.aboutToBeDeleted();
        this.__materialLevel.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private accountId: string;
    private __accountsTick: ObservedPropertyAbstractPU<number>;
    get accountsTick() {
        return this.__accountsTick.get();
    }
    set accountsTick(newValue: number) {
        this.__accountsTick.set(newValue);
    }
    private __editing: ObservedPropertySimplePU<boolean>;
    get editing() {
        return this.__editing.get();
    }
    set editing(newValue: boolean) {
        this.__editing.set(newValue);
    }
    private __email: ObservedPropertySimplePU<string>;
    get email() {
        return this.__email.get();
    }
    set email(newValue: string) {
        this.__email.set(newValue);
    }
    private __password: ObservedPropertySimplePU<string>;
    get password() {
        return this.__password.get();
    }
    set password(newValue: string) {
        this.__password.set(newValue);
    }
    private __name: ObservedPropertySimplePU<string>;
    get name() {
        return this.__name.get();
    }
    set name(newValue: string) {
        this.__name.set(newValue);
    }
    private __providerId: ObservedPropertySimplePU<string>;
    get providerId() {
        return this.__providerId.get();
    }
    set providerId(newValue: string) {
        this.__providerId.set(newValue);
    }
    private __imapHost: ObservedPropertySimplePU<string>;
    get imapHost() {
        return this.__imapHost.get();
    }
    set imapHost(newValue: string) {
        this.__imapHost.set(newValue);
    }
    private __imapPort: ObservedPropertySimplePU<string>;
    get imapPort() {
        return this.__imapPort.get();
    }
    set imapPort(newValue: string) {
        this.__imapPort.set(newValue);
    }
    private __imapTls: ObservedPropertySimplePU<boolean>;
    get imapTls() {
        return this.__imapTls.get();
    }
    set imapTls(newValue: boolean) {
        this.__imapTls.set(newValue);
    }
    private __smtpHost: ObservedPropertySimplePU<string>;
    get smtpHost() {
        return this.__smtpHost.get();
    }
    set smtpHost(newValue: string) {
        this.__smtpHost.set(newValue);
    }
    private __smtpPort: ObservedPropertySimplePU<string>;
    get smtpPort() {
        return this.__smtpPort.get();
    }
    set smtpPort(newValue: string) {
        this.__smtpPort.set(newValue);
    }
    private __smtpTls: ObservedPropertySimplePU<boolean>;
    get smtpTls() {
        return this.__smtpTls.get();
    }
    set smtpTls(newValue: boolean) {
        this.__smtpTls.set(newValue);
    }
    private __username: ObservedPropertySimplePU<string>;
    get username() {
        return this.__username.get();
    }
    set username(newValue: string) {
        this.__username.set(newValue);
    }
    private __showAdvanced: ObservedPropertySimplePU<boolean>;
    get showAdvanced() {
        return this.__showAdvanced.get();
    }
    set showAdvanced(newValue: boolean) {
        this.__showAdvanced.set(newValue);
    }
    private __testing: ObservedPropertySimplePU<boolean>;
    get testing() {
        return this.__testing.get();
    }
    set testing(newValue: boolean) {
        this.__testing.set(newValue);
    }
    private __saving: ObservedPropertySimplePU<boolean>;
    get saving() {
        return this.__saving.get();
    }
    set saving(newValue: boolean) {
        this.__saving.set(newValue);
    }
    private __errorText: ObservedPropertySimplePU<string>;
    get errorText() {
        return this.__errorText.get();
    }
    set errorText(newValue: string) {
        this.__errorText.set(newValue);
    }
    private __statusText: ObservedPropertySimplePU<string>;
    get statusText() {
        return this.__statusText.get();
    }
    set statusText(newValue: string) {
        this.__statusText.set(newValue);
    }
    private __loaded: ObservedPropertySimplePU<boolean>;
    get loaded() {
        return this.__loaded.get();
    }
    set loaded(newValue: boolean) {
        this.__loaded.set(newValue);
    }
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private scroller: Scroller;
    private originalPassword: string;
    private hostsTouched: boolean;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        this.initialize();
    }
    private async initialize(): Promise<void> {
        if (this.accountId.length > 0) {
            const existing: MailAccount | undefined = AccountStore.findById(this.accountId);
            if (existing !== undefined) {
                this.editing = true;
                this.email = existing.email;
                this.name = existing.name;
                this.providerId = existing.provider;
                this.imapHost = existing.imapHost;
                this.imapPort = '' + existing.imapPort;
                this.imapTls = existing.imapTls;
                this.smtpHost = existing.smtpHost;
                this.smtpPort = '' + existing.smtpPort;
                this.smtpTls = existing.smtpTls;
                this.username = existing.username;
                this.hostsTouched = true;
                try {
                    this.originalPassword = await AccountStore.passwordOf(existing);
                }
                catch (err) {
                    this.originalPassword = '';
                }
            }
        }
        else {
            const preset: MailProvider = findProviderById(this.providerId);
            this.fillProvider(preset);
        }
        this.loaded = true;
    }
    private fillProvider(provider: MailProvider): void {
        this.providerId = provider.id;
        this.imapHost = provider.imapHost;
        this.imapPort = '' + provider.imapPort;
        this.imapTls = provider.imapTls;
        this.smtpHost = provider.smtpHost;
        this.smtpPort = '' + provider.smtpPort;
        this.smtpTls = provider.smtpTls;
    }
    private selectProvider(provider: MailProvider): void {
        this.fillProvider(provider);
        this.hostsTouched = false;
        this.errorText = '';
        this.statusText = '';
    }
    private provider(): MailProvider {
        return findProviderById(this.providerId);
    }
    private onEmailChanged(value: string): void {
        this.email = value;
        this.errorText = '';
        this.statusText = '';
        if (this.hostsTouched || this.editing) {
            return;
        }
        const found: MailProvider | null = findProviderByEmail(value);
        if (found !== null) {
            if (found.id !== this.providerId) {
                this.fillProvider(found);
            }
        }
        else if (value.indexOf('@') > 0) {
            this.providerId = 'custom';
            this.imapHost = '';
            this.imapPort = '993';
            this.imapTls = true;
            this.smtpHost = '';
            this.smtpPort = '465';
            this.smtpTls = true;
        }
    }
    private validateAndBuild(existing: MailAccount | undefined): MailAccount | undefined {
        const emailTrim: string = this.email.trim();
        const at: number = emailTrim.indexOf('@');
        if (at <= 0 || at >= emailTrim.length - 1 || emailTrim.indexOf('.', at) < 0) {
            this.errorText = '请输入有效的邮箱地址，例如 name@qq.com';
            return undefined;
        }
        const pwd: string = this.password.length > 0 ? this.password : this.originalPassword;
        if (pwd.length === 0) {
            this.errorText = '请输入邮箱密码或授权码';
            return undefined;
        }
        const host: string = this.imapHost.trim();
        if (host.length === 0) {
            this.errorText = '请填写 IMAP 服务器地址';
            return undefined;
        }
        const imapPortNum: number = Number.parseInt(this.imapPort.trim(), 10);
        if (Number.isNaN(imapPortNum) || imapPortNum < 1 || imapPortNum > 65535) {
            this.errorText = 'IMAP 端口无效（1 - 65535）';
            return undefined;
        }
        const smtp: string = this.smtpHost.trim();
        if (smtp.length === 0) {
            this.errorText = '请填写 SMTP 服务器地址';
            return undefined;
        }
        const smtpPortNum: number = Number.parseInt(this.smtpPort.trim(), 10);
        if (Number.isNaN(smtpPortNum) || smtpPortNum < 1 || smtpPortNum > 65535) {
            this.errorText = 'SMTP 端口无效（1 - 65535）';
            return undefined;
        }
        const account: MailAccount = new MailAccount(emailTrim, this.name.trim());
        if (existing !== undefined) {
            account.id = existing.id;
            account.createdAt = existing.createdAt;
        }
        else {
            account.id = 'acc_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
            account.createdAt = Date.now();
        }
        account.provider = this.providerId;
        account.imapHost = host;
        account.imapPort = imapPortNum;
        account.imapTls = this.imapTls;
        account.smtpHost = smtp;
        account.smtpPort = smtpPortNum;
        account.smtpTls = this.smtpTls;
        const user: string = this.username.trim();
        account.username = user.length > 0 ? user : emailTrim;
        return account;
    }
    private toast(message: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: message, duration: 2000 });
        }
        catch (err) {
            // 忽略提示失败
        }
    }
    private async test(): Promise<void> {
        if (this.testing) {
            return;
        }
        this.errorText = '';
        this.statusText = '';
        const existing: MailAccount | undefined = this.editing ? AccountStore.findById(this.accountId) : undefined;
        const account: MailAccount | undefined = this.validateAndBuild(existing);
        if (account === undefined) {
            return;
        }
        const pwd: string = this.password.length > 0 ? this.password : this.originalPassword;
        this.testing = true;
        try {
            const result: string = await MailService.testAccount(account, pwd);
            this.statusText = result;
            this.toast(result);
        }
        catch (err) {
            this.errorText = '连接失败：' + errorMessage(err);
        }
        finally {
            this.testing = false;
        }
    }
    private async save(): Promise<void> {
        if (this.saving) {
            return;
        }
        this.errorText = '';
        this.statusText = '';
        const existing: MailAccount | undefined = this.editing ? AccountStore.findById(this.accountId) : undefined;
        const account: MailAccount | undefined = this.validateAndBuild(existing);
        if (account === undefined) {
            return;
        }
        const pwd: string = this.password.length > 0 ? this.password : this.originalPassword;
        this.saving = true;
        try {
            await AccountStore.saveAccount(account, pwd, !this.editing);
            MailService.invalidateFolders(account.id);
            if (this.editing) {
                MailCacheStore.removeAccount(account.id);
            }
            MailService.notifyChange();
            AppStorage.setOrCreate('muyu_refreshTick', Date.now());
            this.toast(this.editing ? '账号已更新' : '账号已添加，正在同步邮件');
            if (this.pathStack !== undefined) {
                this.pathStack.pop();
            }
        }
        catch (err) {
            this.errorText = '保存失败：' + errorMessage(err);
        }
        finally {
            this.saving = false;
        }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Scroll.create(this.scroller);
                    Scroll.width('100%');
                    Scroll.height('100%');
                    Scroll.align(Alignment.Top);
                    Scroll.scrollBar(BarState.Off);
                    Scroll.edgeEffect(EdgeEffect.Spring, { alwaysEnabled: true });
                    Scroll.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Scroll);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create({ space: 10 });
                    Column.width('100%');
                    Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create();
                    Row.width('100%');
                    Row.height(SUBPAGE_TOP_SPACE);
                }, Row);
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 服务商选择（自动换行，避免窄屏裁切选项）
                    Flex.create({ wrap: FlexWrap.Wrap, space: { main: LengthMetrics.vp(8), cross: LengthMetrics.vp(8) } });
                    // 服务商选择（自动换行，避免窄屏裁切选项）
                    Flex.width('100%');
                }, Flex);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    ForEach.create();
                    const forEachItemGenFunction = _item => {
                        const provider = _item;
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(provider.label);
                            Text.fontSize(12);
                            Text.fontWeight(provider.id === this.providerId ? FontWeight.Medium : FontWeight.Normal);
                            Text.fontColor(provider.id === this.providerId ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            Text.padding({ left: 12, right: 12, top: 7, bottom: 7 });
                            Text.backgroundColor(provider.id === this.providerId ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            Text.borderRadius(16);
                            Text.onClick(() => {
                                this.selectProvider(provider);
                            });
                        }, Text);
                        Text.pop();
                    };
                    this.forEachUpdateFunction(elmtId, PROVIDERS, forEachItemGenFunction, (provider: MailProvider) => provider.id, false, false);
                }, ForEach);
                ForEach.pop();
                // 服务商选择（自动换行，避免窄屏裁切选项）
                Flex.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 服务商提示（QQ 邮箱授权码说明等）
                    Row.create({ space: 8 });
                    // 服务商提示（QQ 邮箱授权码说明等）
                    Row.width('100%');
                    // 服务商提示（QQ 邮箱授权码说明等）
                    Row.padding({ left: 12, right: 12, top: 10, bottom: 10 });
                    // 服务商提示（QQ 邮箱授权码说明等）
                    Row.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    // 服务商提示（QQ 邮箱授权码说明等）
                    Row.borderRadius(12);
                    // 服务商提示（QQ 邮箱授权码说明等）
                    Row.alignItems(VerticalAlign.Top);
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    SymbolGlyph.create({ "id": 125832646, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    SymbolGlyph.fontSize(16);
                    SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                }, SymbolGlyph);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.provider().hint);
                    Text.fontSize(12);
                    Text.lineHeight(18);
                    Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Text.layoutWeight(1);
                }, Text);
                Text.pop();
                // 服务商提示（QQ 邮箱授权码说明等）
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 基本信息
                    Column.create();
                    // 基本信息
                    Column.width('100%');
                    // 基本信息
                    Column.padding({ left: 14, right: 14 });
                    // 基本信息
                    Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    // 基本信息
                    Column.borderRadius(CARD_RADIUS);
                }, Column);
                {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        if (isInitialRender) {
                            let componentCall = new FormInput(this, {
                                label: '邮箱地址',
                                placeholder: 'name@qq.com',
                                inputType: InputType.Normal,
                                value: this.__email,
                                onValueChange: (v: string) => {
                                    this.onEmailChanged(v);
                                }
                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AddAccountPage.ets", line: 287, col: 13 });
                            ViewPU.create(componentCall);
                            let paramsLambda = () => {
                                return {
                                    label: '邮箱地址',
                                    placeholder: 'name@qq.com',
                                    inputType: InputType.Normal,
                                    __value__Link__Internal: this.__email,
                                    value: this.email,
                                    onValueChange: (v: string) => {
                                        this.onEmailChanged(v);
                                    }
                                };
                            };
                            componentCall.paramsGenerator_ = paramsLambda;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(elmtId, {});
                        }
                    }, { name: "FormInput" });
                }
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Divider.create();
                    Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Divider);
                {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        if (isInitialRender) {
                            let componentCall = new FormInput(this, {
                                label: '密码 / 授权码',
                                placeholder: this.editing ? '留空则不修改密码' : '邮箱密码或授权码',
                                inputType: InputType.Password,
                                value: this.__password,
                                onValueChange: (v: string) => {
                                    this.errorText = '';
                                }
                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AddAccountPage.ets", line: 298, col: 13 });
                            ViewPU.create(componentCall);
                            let paramsLambda = () => {
                                return {
                                    label: '密码 / 授权码',
                                    placeholder: this.editing ? '留空则不修改密码' : '邮箱密码或授权码',
                                    inputType: InputType.Password,
                                    __value__Link__Internal: this.__password,
                                    value: this.password,
                                    onValueChange: (v: string) => {
                                        this.errorText = '';
                                    }
                                };
                            };
                            componentCall.paramsGenerator_ = paramsLambda;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(elmtId, {});
                        }
                    }, { name: "FormInput" });
                }
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Divider.create();
                    Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Divider);
                {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        if (isInitialRender) {
                            let componentCall = new FormInput(this, {
                                label: '显示名称',
                                placeholder: '例如：我的邮箱（可选）',
                                inputType: InputType.Normal,
                                value: this.__name,
                                onValueChange: (v: string) => {
                                }
                            }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AddAccountPage.ets", line: 309, col: 13 });
                            ViewPU.create(componentCall);
                            let paramsLambda = () => {
                                return {
                                    label: '显示名称',
                                    placeholder: '例如：我的邮箱（可选）',
                                    inputType: InputType.Normal,
                                    __value__Link__Internal: this.__name,
                                    value: this.name,
                                    onValueChange: (v: string) => {
                                    }
                                };
                            };
                            componentCall.paramsGenerator_ = paramsLambda;
                        }
                        else {
                            this.updateStateVarsOfChildByElmtId(elmtId, {});
                        }
                    }, { name: "FormInput" });
                }
                // 基本信息
                Column.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 高级设置
                    Row.create({ space: 8 });
                    // 高级设置
                    Row.width('100%');
                    // 高级设置
                    Row.padding({ left: 14, right: 14, top: 12, bottom: 12 });
                    // 高级设置
                    Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    // 高级设置
                    Row.borderRadius(CARD_RADIUS);
                    // 高级设置
                    Row.alignItems(VerticalAlign.Center);
                    // 高级设置
                    Row.onClick(() => {
                        this.showAdvanced = !this.showAdvanced;
                    });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    SymbolGlyph.create({ "id": 125831493, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    SymbolGlyph.fontSize(17);
                    SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                }, SymbolGlyph);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create('高级设置（服务器地址 / 端口 / SSL）');
                    Text.fontSize(14);
                    Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Text.layoutWeight(1);
                }, Text);
                Text.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.showAdvanced ? '收起' : '展开');
                    Text.fontSize(12);
                    Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                // 高级设置
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.showAdvanced) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.width('100%');
                                Column.padding({ left: 14, right: 14 });
                                Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Column.borderRadius(CARD_RADIUS);
                            }, Column);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new FormInput(this, {
                                            label: 'IMAP 服务器',
                                            placeholder: 'imap.qq.com',
                                            inputType: InputType.Normal,
                                            value: this.__imapHost,
                                            onValueChange: (v: string) => {
                                                this.hostsTouched = true;
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AddAccountPage.ets", line: 347, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                label: 'IMAP 服务器',
                                                placeholder: 'imap.qq.com',
                                                inputType: InputType.Normal,
                                                __value__Link__Internal: this.__imapHost,
                                                value: this.imapHost,
                                                onValueChange: (v: string) => {
                                                    this.hostsTouched = true;
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {});
                                    }
                                }, { name: "FormInput" });
                            }
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Divider.create();
                                Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Divider);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new FormSwitch(this, {
                                            label: 'IMAP 加密',
                                            isOn: this.__imapTls,
                                            onSwitchChange: (on: boolean) => {
                                                this.hostsTouched = true;
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AddAccountPage.ets", line: 358, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                label: 'IMAP 加密',
                                                __isOn__Link__Internal: this.__imapTls,
                                                isOn: this.imapTls,
                                                onSwitchChange: (on: boolean) => {
                                                    this.hostsTouched = true;
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {});
                                    }
                                }, { name: "FormSwitch" });
                            }
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Divider.create();
                                Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Divider);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new FormInput(this, {
                                            label: 'IMAP 端口',
                                            placeholder: '993',
                                            inputType: InputType.Number,
                                            value: this.__imapPort,
                                            onValueChange: (v: string) => {
                                                this.hostsTouched = true;
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AddAccountPage.ets", line: 367, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                label: 'IMAP 端口',
                                                placeholder: '993',
                                                inputType: InputType.Number,
                                                __value__Link__Internal: this.__imapPort,
                                                value: this.imapPort,
                                                onValueChange: (v: string) => {
                                                    this.hostsTouched = true;
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {});
                                    }
                                }, { name: "FormInput" });
                            }
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Divider.create();
                                Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Divider);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new FormInput(this, {
                                            label: 'SMTP 服务器',
                                            placeholder: 'smtp.qq.com',
                                            inputType: InputType.Normal,
                                            value: this.__smtpHost,
                                            onValueChange: (v: string) => {
                                                this.hostsTouched = true;
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AddAccountPage.ets", line: 378, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                label: 'SMTP 服务器',
                                                placeholder: 'smtp.qq.com',
                                                inputType: InputType.Normal,
                                                __value__Link__Internal: this.__smtpHost,
                                                value: this.smtpHost,
                                                onValueChange: (v: string) => {
                                                    this.hostsTouched = true;
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {});
                                    }
                                }, { name: "FormInput" });
                            }
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Divider.create();
                                Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Divider);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new FormSwitch(this, {
                                            label: 'SMTP 加密',
                                            isOn: this.__smtpTls,
                                            onSwitchChange: (on: boolean) => {
                                                this.hostsTouched = true;
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AddAccountPage.ets", line: 389, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                label: 'SMTP 加密',
                                                __isOn__Link__Internal: this.__smtpTls,
                                                isOn: this.smtpTls,
                                                onSwitchChange: (on: boolean) => {
                                                    this.hostsTouched = true;
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {});
                                    }
                                }, { name: "FormSwitch" });
                            }
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Divider.create();
                                Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Divider);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new FormInput(this, {
                                            label: 'SMTP 端口',
                                            placeholder: '465',
                                            inputType: InputType.Number,
                                            value: this.__smtpPort,
                                            onValueChange: (v: string) => {
                                                this.hostsTouched = true;
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AddAccountPage.ets", line: 398, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                label: 'SMTP 端口',
                                                placeholder: '465',
                                                inputType: InputType.Number,
                                                __value__Link__Internal: this.__smtpPort,
                                                value: this.smtpPort,
                                                onValueChange: (v: string) => {
                                                    this.hostsTouched = true;
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {});
                                    }
                                }, { name: "FormInput" });
                            }
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Divider.create();
                                Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, Divider);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new FormInput(this, {
                                            label: '登录用户名',
                                            placeholder: '默认与邮箱地址相同',
                                            inputType: InputType.Normal,
                                            value: this.__username,
                                            onValueChange: (v: string) => {
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/AddAccountPage.ets", line: 409, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                label: '登录用户名',
                                                placeholder: '默认与邮箱地址相同',
                                                inputType: InputType.Normal,
                                                __value__Link__Internal: this.__username,
                                                value: this.username,
                                                onValueChange: (v: string) => {
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {});
                                    }
                                }, { name: "FormInput" });
                            }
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
                    if (this.statusText.length > 0) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create({ space: 6 });
                                Row.width('100%');
                                Row.padding({ left: 12, right: 12, top: 9, bottom: 9 });
                                Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Row.borderRadius(12);
                                Row.alignItems(VerticalAlign.Top);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                SymbolGlyph.create({ "id": 125831492, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                SymbolGlyph.fontSize(16);
                                SymbolGlyph.fontColor([{ "id": 16777242, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                            }, SymbolGlyph);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(this.statusText);
                                Text.fontSize(12);
                                Text.lineHeight(18);
                                Text.fontColor({ "id": 16777242, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Text.layoutWeight(1);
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
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.errorText.length > 0) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create({ space: 6 });
                                Row.width('100%');
                                Row.padding({ left: 12, right: 12, top: 9, bottom: 9 });
                                Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Row.borderRadius(12);
                                Row.alignItems(VerticalAlign.Top);
                            }, Row);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                SymbolGlyph.create({ "id": 125832650, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                SymbolGlyph.fontSize(16);
                                SymbolGlyph.fontColor([{ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                            }, SymbolGlyph);
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create(this.errorText);
                                Text.fontSize(12);
                                Text.lineHeight(18);
                                Text.fontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Text.layoutWeight(1);
                            }, Text);
                            Text.pop();
                            Row.pop();
                        });
                    }
                    // 操作按钮
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    // 操作按钮
                    Row.create({ space: 10 });
                    // 操作按钮
                    Row.width('100%');
                    // 操作按钮
                    Row.padding({ top: 4, bottom: 32 });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create({ space: 6 });
                    Row.layoutWeight(1);
                    Row.height(46);
                    Row.justifyContent(FlexAlign.Center);
                    Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Row.borderRadius(23);
                    Row.opacity(this.testing ? 0.7 : 1);
                    Row.onClick(() => {
                        this.test();
                    });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.testing) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                LoadingProgress.create();
                                LoadingProgress.width(18);
                                LoadingProgress.height(18);
                                LoadingProgress.color({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, LoadingProgress);
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.testing ? '正在测试…' : '测试连接');
                    Text.fontSize(15);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Row.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Row.create({ space: 6 });
                    Row.layoutWeight(1);
                    Row.height(46);
                    Row.justifyContent(FlexAlign.Center);
                    Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                    Row.borderRadius(23);
                    Row.opacity(this.saving ? 0.7 : 1);
                    Row.onClick(() => {
                        this.save();
                    });
                }, Row);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.saving) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                LoadingProgress.create();
                                LoadingProgress.width(18);
                                LoadingProgress.height(18);
                                LoadingProgress.color({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            }, LoadingProgress);
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(1, () => {
                        });
                    }
                }, If);
                If.pop();
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Text.create(this.saving ? '正在保存…' : '保存并收取');
                    Text.fontSize(15);
                    Text.fontWeight(FontWeight.Medium);
                    Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                }, Text);
                Text.pop();
                Row.pop();
                // 操作按钮
                Row.pop();
                Column.pop();
                Scroll.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/AddAccountPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: this.editing ? '编辑邮箱账号' : '添加邮箱账号' }
                },
                style: {
                    originalStyle: {
                        contentStyle: {
                            titleStyle: { mainTitleColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            menuStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            backIconStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } }
                        }
                    },
                    scrollEffectStyle: {
                        contentStyle: {
                            titleStyle: { mainTitleColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            menuStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } },
                            backIconStyle: { iconColor: { "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } }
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
            HdsNavDestination.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, HdsNavDestination);
        HdsNavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
