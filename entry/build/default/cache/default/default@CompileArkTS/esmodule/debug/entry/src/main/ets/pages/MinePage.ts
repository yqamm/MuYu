if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface MinePage_Params {
    pathStack?: NavPathStack | undefined;
    scroller?: Scroller;
    topInset?: number;
    statusBarH?: number;
    breakpoint?: string;
    accountsTick?: number;
    currentAccountId?: string;
    mailTick?: number;
    hasAccount?: boolean;
    accountCount?: number;
    starCount?: number;
    inboxCount?: number;
    displayName?: string;
    subLine?: string;
    serverLine?: string;
    avatarInitial?: string;
    avatarColor?: ResourceColor;
}
import { AccountEditParam, ComposeParam } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailAccount } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailCacheStore } from "@normalized:N&&&entry/src/main/ets/services/MailCacheStore&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, CARD_RADIUS, MINE_AVATAR_SIZE, MINE_COVER_HEIGHT, PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { initialOf, toneColor } from "@normalized:N&&&entry/src/main/ets/common/MailFormat&";
import { AppVersion } from "@normalized:N&&&entry/src/main/ets/common/AppVersion&";
/** 资料卡压在封面下沿内的抬升量 */
const CARD_LIFT: number = 56;
export class MinePage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.scroller = new Scroller();
        this.topInset = 56;
        this.statusBarH = 0;
        this.breakpoint = 'sm';
        this.__accountsTick = this.createStorageLink('muyu_accountsTick', 0, "accountsTick");
        this.__currentAccountId = this.createStorageLink('muyu_currentAccount', '', "currentAccountId");
        this.__mailTick = this.createStorageLink('muyu_mailTick', 0, "mailTick");
        this.__hasAccount = new ObservedPropertySimplePU(false, this, "hasAccount");
        this.__accountCount = new ObservedPropertySimplePU(0, this, "accountCount");
        this.__starCount = new ObservedPropertySimplePU(0, this, "starCount");
        this.__inboxCount = new ObservedPropertySimplePU(0, this, "inboxCount");
        this.__displayName = new ObservedPropertySimplePU('未登录', this, "displayName");
        this.__subLine = new ObservedPropertySimplePU('前往「我的 → 邮箱设置 → 账号管理」添加邮箱账号', this, "subLine");
        this.__serverLine = new ObservedPropertySimplePU('支持 QQ 邮箱 / 163 / 126 / Gmail / 自定义 IMAP + SMTP', this, "serverLine");
        this.__avatarInitial = new ObservedPropertySimplePU('沐', this, "avatarInitial");
        this.__avatarColor = new ObservedPropertyObjectPU({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, this, "avatarColor");
        this.setInitiallyProvidedValue(params);
        this.declareWatch("accountsTick", this.reload);
        this.declareWatch("currentAccountId", this.reload);
        this.declareWatch("mailTick", this.reload);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: MinePage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
        if (params.topInset !== undefined) {
            this.topInset = params.topInset;
        }
        if (params.statusBarH !== undefined) {
            this.statusBarH = params.statusBarH;
        }
        if (params.breakpoint !== undefined) {
            this.breakpoint = params.breakpoint;
        }
        if (params.hasAccount !== undefined) {
            this.hasAccount = params.hasAccount;
        }
        if (params.accountCount !== undefined) {
            this.accountCount = params.accountCount;
        }
        if (params.starCount !== undefined) {
            this.starCount = params.starCount;
        }
        if (params.inboxCount !== undefined) {
            this.inboxCount = params.inboxCount;
        }
        if (params.displayName !== undefined) {
            this.displayName = params.displayName;
        }
        if (params.subLine !== undefined) {
            this.subLine = params.subLine;
        }
        if (params.serverLine !== undefined) {
            this.serverLine = params.serverLine;
        }
        if (params.avatarInitial !== undefined) {
            this.avatarInitial = params.avatarInitial;
        }
        if (params.avatarColor !== undefined) {
            this.avatarColor = params.avatarColor;
        }
    }
    updateStateVars(params: MinePage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__accountsTick.purgeDependencyOnElmtId(rmElmtId);
        this.__currentAccountId.purgeDependencyOnElmtId(rmElmtId);
        this.__mailTick.purgeDependencyOnElmtId(rmElmtId);
        this.__hasAccount.purgeDependencyOnElmtId(rmElmtId);
        this.__accountCount.purgeDependencyOnElmtId(rmElmtId);
        this.__starCount.purgeDependencyOnElmtId(rmElmtId);
        this.__inboxCount.purgeDependencyOnElmtId(rmElmtId);
        this.__displayName.purgeDependencyOnElmtId(rmElmtId);
        this.__subLine.purgeDependencyOnElmtId(rmElmtId);
        this.__serverLine.purgeDependencyOnElmtId(rmElmtId);
        this.__avatarInitial.purgeDependencyOnElmtId(rmElmtId);
        this.__avatarColor.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__accountsTick.aboutToBeDeleted();
        this.__currentAccountId.aboutToBeDeleted();
        this.__mailTick.aboutToBeDeleted();
        this.__hasAccount.aboutToBeDeleted();
        this.__accountCount.aboutToBeDeleted();
        this.__starCount.aboutToBeDeleted();
        this.__inboxCount.aboutToBeDeleted();
        this.__displayName.aboutToBeDeleted();
        this.__subLine.aboutToBeDeleted();
        this.__serverLine.aboutToBeDeleted();
        this.__avatarInitial.aboutToBeDeleted();
        this.__avatarColor.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private scroller: Scroller;
    private topInset: number;
    private statusBarH: number;
    private breakpoint: string;
    private __accountsTick: ObservedPropertyAbstractPU<number>;
    get accountsTick() {
        return this.__accountsTick.get();
    }
    set accountsTick(newValue: number) {
        this.__accountsTick.set(newValue);
    }
    private __currentAccountId: ObservedPropertyAbstractPU<string>;
    get currentAccountId() {
        return this.__currentAccountId.get();
    }
    set currentAccountId(newValue: string) {
        this.__currentAccountId.set(newValue);
    }
    private __mailTick: ObservedPropertyAbstractPU<number>;
    get mailTick() {
        return this.__mailTick.get();
    }
    set mailTick(newValue: number) {
        this.__mailTick.set(newValue);
    }
    private __hasAccount: ObservedPropertySimplePU<boolean>;
    get hasAccount() {
        return this.__hasAccount.get();
    }
    set hasAccount(newValue: boolean) {
        this.__hasAccount.set(newValue);
    }
    private __accountCount: ObservedPropertySimplePU<number>;
    get accountCount() {
        return this.__accountCount.get();
    }
    set accountCount(newValue: number) {
        this.__accountCount.set(newValue);
    }
    private __starCount: ObservedPropertySimplePU<number>;
    get starCount() {
        return this.__starCount.get();
    }
    set starCount(newValue: number) {
        this.__starCount.set(newValue);
    }
    private __inboxCount: ObservedPropertySimplePU<number>;
    get inboxCount() {
        return this.__inboxCount.get();
    }
    set inboxCount(newValue: number) {
        this.__inboxCount.set(newValue);
    }
    private __displayName: ObservedPropertySimplePU<string>;
    get displayName() {
        return this.__displayName.get();
    }
    set displayName(newValue: string) {
        this.__displayName.set(newValue);
    }
    private __subLine: ObservedPropertySimplePU<string>;
    get subLine() {
        return this.__subLine.get();
    }
    set subLine(newValue: string) {
        this.__subLine.set(newValue);
    }
    private __serverLine: ObservedPropertySimplePU<string>;
    get serverLine() {
        return this.__serverLine.get();
    }
    set serverLine(newValue: string) {
        this.__serverLine.set(newValue);
    }
    private __avatarInitial: ObservedPropertySimplePU<string>;
    get avatarInitial() {
        return this.__avatarInitial.get();
    }
    set avatarInitial(newValue: string) {
        this.__avatarInitial.set(newValue);
    }
    private __avatarColor: ObservedPropertyObjectPU<ResourceColor>;
    get avatarColor() {
        return this.__avatarColor.get();
    }
    set avatarColor(newValue: ResourceColor) {
        this.__avatarColor.set(newValue);
    }
    aboutToAppear(): void {
        this.reload();
    }
    private reload(): void {
        const accounts: Array<MailAccount> = AccountStore.list();
        this.accountCount = accounts.length;
        let starred: number = 0;
        for (const account of accounts) {
            starred += MailCacheStore.getStarredMails(account.id).length;
        }
        this.starCount = starred;
        const current: MailAccount | undefined = AccountStore.currentAccount();
        if (current !== undefined) {
            this.hasAccount = true;
            this.displayName = current.name.length > 0 ? current.name : current.email;
            this.subLine = current.email;
            this.serverLine = 'IMAP ' + current.imapHost + ':' + current.imapPort +
                (current.imapTls ? ' · SSL' : ' · 明文') + ' ｜ SMTP ' + current.smtpHost + ':' + current.smtpPort +
                (current.smtpTls ? ' · SSL' : ' · 明文');
            this.inboxCount = MailCacheStore.getMails(current.id, 'INBOX').length;
            this.avatarInitial = initialOf(current.name, current.email);
            this.avatarColor = toneColor(current.email);
        }
        else {
            this.hasAccount = false;
            this.displayName = '未登录';
            this.subLine = '前往「我的 → 邮箱设置 → 账号管理」添加邮箱账号';
            this.serverLine = '支持 QQ 邮箱 / 163 / 126 / Gmail / 自定义 IMAP + SMTP';
            this.inboxCount = 0;
            this.avatarInitial = '沐';
            this.avatarColor = { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" };
        }
    }
    private toast(message: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: message, duration: 1600 });
        }
        catch (err) {
            // 忽略提示失败
        }
    }
    private coverHeight(): number {
        return MINE_COVER_HEIGHT + this.statusBarH;
    }
    private switchToTab(index: number): void {
        AppStorage.setOrCreate('muyu_mainTab', index);
    }
    private openSettings(): void {
        pushParamPage(this.pathStack, 'settings', new AccountEditParam(''));
    }
    private openCompose(): void {
        pushParamPage(this.pathStack, 'compose', new ComposeParam('', '', '', ''));
    }
    private refreshMail(): void {
        AppStorage.setOrCreate('muyu_refreshTick', Date.now());
        this.toast('正在同步当前账号的收件箱');
    }
    // ---------- 背景层 ----------
    coverLayer(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.TopStart });
            Stack.width('100%');
            Stack.height(this.coverHeight());
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.height('100%');
            Column.linearGradient({
                angle: 135,
                colors: [
                    [{ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, 0.0],
                    [{ "id": 16777228, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, 0.55],
                    [{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, 1.0]
                ]
            });
        }, Column);
        Column.pop();
        Stack.pop();
    }
    // ---------- 资料卡 ----------
    profileCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('100%');
            Row.padding(12);
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.backgroundBlurStyle(BlurStyle.COMPONENT_THICK);
            Row.borderRadius(CARD_RADIUS);
            Row.alignItems(VerticalAlign.Center);
            Row.onClick(() => {
                this.openSettings();
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.width(MINE_AVATAR_SIZE);
            Stack.height(MINE_AVATAR_SIZE);
            Stack.borderRadius(MINE_AVATAR_SIZE / 2);
            Stack.backgroundColor(ObservedObject.GetRawObject(this.avatarColor));
            Stack.clip(true);
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.hasAccount) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Text.create(this.avatarInitial);
                        Text.fontSize(34);
                        Text.fontWeight(FontWeight.Medium);
                        Text.fontColor(Color.White);
                    }, Text);
                    Text.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Image.create({ "id": 16777256, "type": 20000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Image.width(MINE_AVATAR_SIZE);
                        Image.height(MINE_AVATAR_SIZE);
                        Image.objectFit(ImageFit.Cover);
                        Image.draggable(false);
                    }, Image);
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height('100%');
            Row.borderRadius(MINE_AVATAR_SIZE / 2);
            Row.border({ width: 2, color: { "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } });
        }, Row);
        Row.pop();
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.layoutWeight(1);
            Column.height(MINE_AVATAR_SIZE);
            Column.alignItems(HorizontalAlign.Start);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.height(24);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.displayName);
            Text.fontSize(19);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.constraintSize({ maxWidth: '72%' });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.hasAccount ? '当前账号' : '未登录');
            Text.fontSize(10);
            Text.fontColor(this.hasAccount ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.padding({ left: 7, right: 7, top: 2, bottom: 2 });
            Text.backgroundColor(this.hasAccount ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.borderRadius(9);
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 14 });
            Row.width('100%');
            Row.height(18);
            Row.margin({ top: 4 });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('邮箱账号 ' + this.accountCount + ' 个');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('收藏 ' + this.starCount + ' 封');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.subLine);
            Text.fontSize(12);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
            Text.height(18);
            Text.margin({ top: 4 });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.serverLine);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.width('100%');
            Text.height(16);
            Text.margin({ top: 4 });
        }, Text);
        Text.pop();
        Column.pop();
        Row.pop();
        Row.pop();
    }
    // ---------- 社交 / 统计卡 ----------
    socialItem(value: string, label: string, action: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 4 });
            Column.layoutWeight(1);
            Column.alignItems(HorizontalAlign.Center);
            Column.onClick(() => {
                action();
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(value);
            Text.fontSize(16);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Column.pop();
    }
    socialCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.padding({ top: 14, bottom: 14 });
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(CARD_RADIUS);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.socialItem.bind(this)('' + this.inboxCount, '收件箱', () => {
            this.switchToTab(0);
        });
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.vertical(true);
            Divider.height(24);
            Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Divider);
        this.socialItem.bind(this)('' + this.starCount, '收藏邮件', () => {
            this.switchToTab(2);
        });
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Divider.create();
            Divider.vertical(true);
            Divider.height(24);
            Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Divider);
        this.socialItem.bind(this)('' + this.accountCount, '邮箱账号', () => {
            this.openSettings();
        });
        Row.pop();
    }
    // ---------- 数据卡（快捷入口） ----------
    dataBlock(icon: Resource, label: string, action: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 8 });
            Column.layoutWeight(1);
            Column.padding({ top: 14, bottom: 14 });
            Column.onClick(() => {
                action();
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(icon);
            SymbolGlyph.fontSize(22);
            SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.fontSize(12);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
        }, Text);
        Text.pop();
        Column.pop();
    }
    dataCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.borderRadius(CARD_RADIUS);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.dataBlock.bind(this)({ "id": 125831624, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, '写邮件', () => {
            this.openCompose();
        });
        this.dataBlock.bind(this)({ "id": 125831520, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, '我的收藏', () => {
            this.switchToTab(2);
        });
        this.dataBlock.bind(this)({ "id": 125831897, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, '分类浏览', () => {
            this.switchToTab(1);
        });
        this.dataBlock.bind(this)({ "id": 125831551, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, '同步刷新', () => {
            this.refreshMail();
        });
        Row.pop();
    }
    // ---------- 设置卡 ----------
    settingsRow(icon: Resource, label: string, isLast: boolean, action: () => void, parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.onClick(() => {
                action();
            });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 10 });
            Row.width('100%');
            Row.height(48);
            Row.padding({ left: 14, right: 14 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create(icon);
            SymbolGlyph.fontSize(20);
            SymbolGlyph.fontColor([{ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(label);
            Text.fontSize(14);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832664, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (!isLast) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Divider.create();
                        Divider.color({ "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        Divider.strokeWidth(0.5);
                        Divider.margin({ left: 44 });
                    }, Divider);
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
    settingsCard(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.backgroundColor({ "id": 16777222, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Column.borderRadius(CARD_RADIUS);
        }, Column);
        this.settingsRow.bind(this)({ "id": 125831493, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, '邮箱设置', false, () => {
            this.openSettings();
        });
        this.settingsRow.bind(this)({ "id": 125832646, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }, '关于沐语', true, () => {
            pushParamPage(this.pathStack, 'about', new AccountEditParam(''));
        });
        Column.pop();
    }
    initialRender() {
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
            Column.create({ space: 12 });
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            // 封面 + 资料卡：封面贴顶（含状态栏区域），资料卡上沿压在封面下沿之内
            Stack.create({ alignContent: Alignment.TopStart });
            // 封面 + 资料卡：封面贴顶（含状态栏区域），资料卡上沿压在封面下沿之内
            Stack.width('100%');
            // 封面 + 资料卡：封面贴顶（含状态栏区域），资料卡上沿压在封面下沿之内
            Stack.height(this.coverHeight() + CARD_LIFT);
        }, Stack);
        this.coverLayer.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.position({ x: 0, y: this.coverHeight() - CARD_LIFT });
        }, Column);
        this.profileCard.bind(this)();
        Column.pop();
        // 封面 + 资料卡：封面贴顶（含状态栏区域），资料卡上沿压在封面下沿之内
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.width('100%');
            Column.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
        }, Column);
        this.socialCard.bind(this)();
        this.dataCard.bind(this)();
        this.settingsCard.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('沐语 MuYu · 版本 ' + AppVersion.value());
            Text.fontSize(11);
            Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.width('100%');
            Text.textAlign(TextAlign.Center);
            Text.padding({ top: 4 });
        }, Text);
        Text.pop();
        Column.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(this.breakpoint === 'lg' ? BOTTOM_PAD_LG : BOTTOM_PAD_PHONE);
        }, Row);
        Row.pop();
        Column.pop();
        Scroll.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
