if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface InboxPage_Params {
    pathStack?: NavPathStack | undefined;
    scroller?: Scroller;
    topInset?: number;
    breakpoint?: string;
    currentAccountId?: string;
    accountsTick?: number;
    refreshTick?: number;
    mailTick?: number;
    filterKey?: string;
    filterRev?: number;
    sortMode?: string;
    filterLabelsJson?: string;
    allMails?: Array<MailMessage>;
    mails?: Array<MailMessage>;
    loading?: boolean;
    refreshing?: boolean;
    syncing?: boolean;
    errorText?: string;
    selectionMode?: boolean;
    selectedKeys?: Array<string>;
    groupSheetOpen?: boolean;
    groupList?: Array<string>;
    groupTargets?: Array<MailMessage>;
}
import { MailOpenParam, AccountEditParam } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailAccount, MailMessage } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailCacheStore } from "@normalized:N&&&entry/src/main/ets/services/MailCacheStore&";
import { MailService } from "@normalized:N&&&entry/src/main/ets/services/MailService&";
import { MailFilterStore, FILTER_ALL } from "@normalized:N&&&entry/src/main/ets/services/MailFilterStore&";
import { MailActions } from "@normalized:N&&&entry/src/main/ets/services/MailActions&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, FILTER_STRIP_HEIGHT, PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { MailRow } from "@normalized:N&&&entry/src/main/ets/components/MailRow&";
import { GroupPickerPanel } from "@normalized:N&&&entry/src/main/ets/components/GroupPickerPanel&";
const STALE_MS: number = 5 * 60 * 1000;
const FALLBACK_LABELS: Array<string> = ['全部', '已读', '未读', 'A分组', 'B分组'];
const ERROR_BANNER_HEIGHT: number = 36;
export class InboxPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.scroller = new Scroller();
        this.topInset = 56;
        this.breakpoint = 'sm';
        this.__currentAccountId = this.createStorageLink('muyu_currentAccount', '', "currentAccountId");
        this.__accountsTick = this.createStorageLink('muyu_accountsTick', 0, "accountsTick");
        this.__refreshTick = this.createStorageLink('muyu_refreshTick', 0, "refreshTick");
        this.__mailTick = this.createStorageLink('muyu_mailTick', 0, "mailTick");
        this.__filterKey = this.createStorageLink('muyu_filterKey', '', "filterKey");
        this.__filterRev = this.createStorageLink('muyu_filterRev', 0, "filterRev");
        this.__sortMode = this.createStorageLink('muyu_mailSortMode', 'newest', "sortMode");
        this.__filterLabelsJson = this.createStorageLink('muyu_filterLabels', '[]', "filterLabelsJson");
        this.__allMails = new ObservedPropertyObjectPU([], this, "allMails");
        this.__mails = new ObservedPropertyObjectPU([], this, "mails");
        this.__loading = new ObservedPropertySimplePU(false, this, "loading");
        this.__refreshing = new ObservedPropertySimplePU(false, this, "refreshing");
        this.__syncing = new ObservedPropertySimplePU(false, this, "syncing");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__selectionMode = new ObservedPropertySimplePU(false, this, "selectionMode");
        this.__selectedKeys = new ObservedPropertyObjectPU([], this, "selectedKeys");
        this.__groupSheetOpen = new ObservedPropertySimplePU(false, this, "groupSheetOpen");
        this.__groupList = new ObservedPropertyObjectPU([], this, "groupList");
        this.__groupTargets = new ObservedPropertyObjectPU([], this, "groupTargets");
        this.setInitiallyProvidedValue(params);
        this.declareWatch("currentAccountId", this.onCurrentChanged);
        this.declareWatch("accountsTick", this.onAccountsChanged);
        this.declareWatch("refreshTick", this.onRefreshRequested);
        this.declareWatch("mailTick", this.onMailChanged);
        this.declareWatch("filterKey", this.onFilterChanged);
        this.declareWatch("filterRev", this.onFilterRevChanged);
        this.declareWatch("sortMode", this.onSortChanged);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: InboxPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
        if (params.topInset !== undefined) {
            this.topInset = params.topInset;
        }
        if (params.breakpoint !== undefined) {
            this.breakpoint = params.breakpoint;
        }
        if (params.allMails !== undefined) {
            this.allMails = params.allMails;
        }
        if (params.mails !== undefined) {
            this.mails = params.mails;
        }
        if (params.loading !== undefined) {
            this.loading = params.loading;
        }
        if (params.refreshing !== undefined) {
            this.refreshing = params.refreshing;
        }
        if (params.syncing !== undefined) {
            this.syncing = params.syncing;
        }
        if (params.errorText !== undefined) {
            this.errorText = params.errorText;
        }
        if (params.selectionMode !== undefined) {
            this.selectionMode = params.selectionMode;
        }
        if (params.selectedKeys !== undefined) {
            this.selectedKeys = params.selectedKeys;
        }
        if (params.groupSheetOpen !== undefined) {
            this.groupSheetOpen = params.groupSheetOpen;
        }
        if (params.groupList !== undefined) {
            this.groupList = params.groupList;
        }
        if (params.groupTargets !== undefined) {
            this.groupTargets = params.groupTargets;
        }
    }
    updateStateVars(params: InboxPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__currentAccountId.purgeDependencyOnElmtId(rmElmtId);
        this.__accountsTick.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshTick.purgeDependencyOnElmtId(rmElmtId);
        this.__mailTick.purgeDependencyOnElmtId(rmElmtId);
        this.__filterKey.purgeDependencyOnElmtId(rmElmtId);
        this.__filterRev.purgeDependencyOnElmtId(rmElmtId);
        this.__sortMode.purgeDependencyOnElmtId(rmElmtId);
        this.__filterLabelsJson.purgeDependencyOnElmtId(rmElmtId);
        this.__allMails.purgeDependencyOnElmtId(rmElmtId);
        this.__mails.purgeDependencyOnElmtId(rmElmtId);
        this.__loading.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__syncing.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__selectionMode.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedKeys.purgeDependencyOnElmtId(rmElmtId);
        this.__groupSheetOpen.purgeDependencyOnElmtId(rmElmtId);
        this.__groupList.purgeDependencyOnElmtId(rmElmtId);
        this.__groupTargets.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__currentAccountId.aboutToBeDeleted();
        this.__accountsTick.aboutToBeDeleted();
        this.__refreshTick.aboutToBeDeleted();
        this.__mailTick.aboutToBeDeleted();
        this.__filterKey.aboutToBeDeleted();
        this.__filterRev.aboutToBeDeleted();
        this.__sortMode.aboutToBeDeleted();
        this.__filterLabelsJson.aboutToBeDeleted();
        this.__allMails.aboutToBeDeleted();
        this.__mails.aboutToBeDeleted();
        this.__loading.aboutToBeDeleted();
        this.__refreshing.aboutToBeDeleted();
        this.__syncing.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__selectionMode.aboutToBeDeleted();
        this.__selectedKeys.aboutToBeDeleted();
        this.__groupSheetOpen.aboutToBeDeleted();
        this.__groupList.aboutToBeDeleted();
        this.__groupTargets.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private scroller: Scroller;
    private topInset: number;
    private breakpoint: string;
    private __currentAccountId: ObservedPropertyAbstractPU<string>;
    get currentAccountId() {
        return this.__currentAccountId.get();
    }
    set currentAccountId(newValue: string) {
        this.__currentAccountId.set(newValue);
    }
    private __accountsTick: ObservedPropertyAbstractPU<number>;
    get accountsTick() {
        return this.__accountsTick.get();
    }
    set accountsTick(newValue: number) {
        this.__accountsTick.set(newValue);
    }
    private __refreshTick: ObservedPropertyAbstractPU<number>;
    get refreshTick() {
        return this.__refreshTick.get();
    }
    set refreshTick(newValue: number) {
        this.__refreshTick.set(newValue);
    }
    private __mailTick: ObservedPropertyAbstractPU<number>;
    get mailTick() {
        return this.__mailTick.get();
    }
    set mailTick(newValue: number) {
        this.__mailTick.set(newValue);
    }
    private __filterKey: ObservedPropertyAbstractPU<string>;
    get filterKey() {
        return this.__filterKey.get();
    }
    set filterKey(newValue: string) {
        this.__filterKey.set(newValue);
    }
    private __filterRev: ObservedPropertyAbstractPU<number>;
    get filterRev() {
        return this.__filterRev.get();
    }
    set filterRev(newValue: number) {
        this.__filterRev.set(newValue);
    }
    private __sortMode: ObservedPropertyAbstractPU<string>;
    get sortMode() {
        return this.__sortMode.get();
    }
    set sortMode(newValue: string) {
        this.__sortMode.set(newValue);
    }
    private __filterLabelsJson: ObservedPropertyAbstractPU<string>;
    get filterLabelsJson() {
        return this.__filterLabelsJson.get();
    }
    set filterLabelsJson(newValue: string) {
        this.__filterLabelsJson.set(newValue);
    }
    private __allMails: ObservedPropertyObjectPU<Array<MailMessage>>;
    get allMails() {
        return this.__allMails.get();
    }
    set allMails(newValue: Array<MailMessage>) {
        this.__allMails.set(newValue);
    }
    private __mails: ObservedPropertyObjectPU<Array<MailMessage>>;
    get mails() {
        return this.__mails.get();
    }
    set mails(newValue: Array<MailMessage>) {
        this.__mails.set(newValue);
    }
    private __loading: ObservedPropertySimplePU<boolean>;
    get loading() {
        return this.__loading.get();
    }
    set loading(newValue: boolean) {
        this.__loading.set(newValue);
    }
    private __refreshing: ObservedPropertySimplePU<boolean>;
    get refreshing() {
        return this.__refreshing.get();
    }
    set refreshing(newValue: boolean) {
        this.__refreshing.set(newValue);
    }
    private __syncing: ObservedPropertySimplePU<boolean>;
    get syncing() {
        return this.__syncing.get();
    }
    set syncing(newValue: boolean) {
        this.__syncing.set(newValue);
    }
    private __errorText: ObservedPropertySimplePU<string>;
    get errorText() {
        return this.__errorText.get();
    }
    set errorText(newValue: string) {
        this.__errorText.set(newValue);
    }
    private __selectionMode: ObservedPropertySimplePU<boolean>;
    get selectionMode() {
        return this.__selectionMode.get();
    }
    set selectionMode(newValue: boolean) {
        this.__selectionMode.set(newValue);
    }
    private __selectedKeys: ObservedPropertyObjectPU<Array<string>>;
    get selectedKeys() {
        return this.__selectedKeys.get();
    }
    set selectedKeys(newValue: Array<string>) {
        this.__selectedKeys.set(newValue);
    }
    private __groupSheetOpen: ObservedPropertySimplePU<boolean>;
    get groupSheetOpen() {
        return this.__groupSheetOpen.get();
    }
    set groupSheetOpen(newValue: boolean) {
        this.__groupSheetOpen.set(newValue);
    }
    private __groupList: ObservedPropertyObjectPU<Array<string>>;
    get groupList() {
        return this.__groupList.get();
    }
    set groupList(newValue: Array<string>) {
        this.__groupList.set(newValue);
    }
    private __groupTargets: ObservedPropertyObjectPU<Array<MailMessage>>;
    get groupTargets() {
        return this.__groupTargets.get();
    }
    set groupTargets(newValue: Array<MailMessage>) {
        this.__groupTargets.set(newValue);
    }
    aboutToAppear(): void {
        this.ensureCurrentAccount();
        this.loadCache();
        this.autoSync();
    }
    onCurrentChanged(propName: string): void {
        this.exitSelection();
        this.ensureCurrentAccount();
        this.loadCache();
        this.autoSync();
    }
    onAccountsChanged(propName: string): void {
        this.ensureCurrentAccount();
        this.reloadFromCache();
        this.autoSync();
    }
    onRefreshRequested(propName: string): void {
        this.errorText = '';
        this.sync(false);
    }
    onMailChanged(propName: string): void {
        this.reloadFromCache();
    }
    onFilterChanged(propName: string): void {
        this.applyView();
    }
    onFilterRevChanged(propName: string): void {
        this.applyView();
    }
    onSortChanged(propName: string): void {
        this.applyView();
    }
    private ensureCurrentAccount(): void {
        const accounts: Array<MailAccount> = AccountStore.list();
        if (accounts.length === 0) {
            if (this.currentAccountId.length > 0) {
                this.currentAccountId = '';
            }
            return;
        }
        let exists: boolean = false;
        for (const acc of accounts) {
            if (acc.id === this.currentAccountId) {
                exists = true;
                break;
            }
        }
        if (!exists) {
            this.currentAccountId = accounts[0].id;
            AccountStore.setCurrent(this.currentAccountId);
        }
    }
    private loadCache(): void {
        this.errorText = '';
        this.reloadFromCache();
    }
    private reloadFromCache(): void {
        if (this.currentAccountId.length === 0) {
            this.allMails = [];
            this.mails = [];
            return;
        }
        this.allMails = MailCacheStore.getMails(this.currentAccountId, 'INBOX');
        this.applyView();
    }
    /** 根据当前分类与排序方式刷新展示列表，不改变底层缓存顺序 */
    private applyView(): void {
        const filtered: Array<MailMessage> = MailFilterStore.filterMessages(this.allMails, this.filterKey);
        this.mails = MailFilterStore.sortMessages(filtered, this.sortMode);
        if (this.selectionMode) {
            const visibleKeys: Array<string> = [];
            for (const mail of this.mails) {
                visibleKeys.push(MailFilterStore.mailKey(mail));
            }
            this.selectedKeys = this.selectedKeys.filter((key: string): boolean => visibleKeys.indexOf(key) >= 0);
            if (this.selectedKeys.length === 0) {
                this.exitSelection();
            }
        }
    }
    private filterLabels(): Array<string> {
        try {
            const parsed: Array<string> = JSON.parse(this.filterLabelsJson) as Array<string>;
            if (parsed.length > 0) {
                return parsed;
            }
        }
        catch (err) {
            // 使用兜底标签
        }
        return FALLBACK_LABELS;
    }
    private activeLabel(): string {
        return this.filterKey.length === 0 ? FILTER_ALL : this.filterKey;
    }
    private selectFilter(label: string): void {
        MailFilterStore.selectFilter(label === FILTER_ALL ? '' : label);
    }
    private emptyTitle(): string {
        if (this.filterKey.length === 0) {
            return '收件箱里还没有邮件';
        }
        return '「' + this.filterKey + '」下暂无邮件';
    }
    private emptyHint(): string {
        if (this.filterKey.length === 0) {
            return '下拉刷新，看看有没有新邮件';
        }
        return '切换标题栏下方的分类查看其他邮件';
    }
    private autoSync(): void {
        if (this.syncing) {
            return;
        }
        const account: MailAccount | undefined = AccountStore.findById(this.currentAccountId);
        if (account === undefined) {
            return;
        }
        const lastSync: number = MailCacheStore.get(account.id, 'INBOX').lastSync;
        if (lastSync === 0 || this.allMails.length === 0 || Date.now() - lastSync > STALE_MS) {
            this.sync(true);
        }
    }
    private onRefresh(): void {
        if (this.syncing) {
            this.refreshing = false;
            return;
        }
        this.errorText = '';
        this.sync(false);
    }
    private async sync(silent: boolean): Promise<void> {
        if (this.syncing) {
            this.refreshing = false;
            return;
        }
        const account: MailAccount | undefined = AccountStore.findById(this.currentAccountId);
        if (account === undefined) {
            this.refreshing = false;
            return;
        }
        this.syncing = true;
        if (this.allMails.length === 0) {
            this.loading = true;
        }
        try {
            const outcome = await MailService.syncFolder(account, 'INBOX');
            if (this.currentAccountId === account.id) {
                this.allMails = outcome.mails.slice();
                this.applyView();
                this.errorText = '';
            }
            if (!silent && outcome.added > 0) {
                this.toast('收到 ' + outcome.added + ' 封新邮件');
            }
        }
        catch (err) {
            const message: string = errorMessage(err);
            if (this.currentAccountId === account.id) {
                this.errorText = message;
            }
            if (!silent) {
                this.toast('同步失败：' + message);
            }
        }
        finally {
            this.loading = false;
            this.refreshing = false;
            this.syncing = false;
        }
    }
    private openMail(mail: MailMessage): void {
        pushParamPage(this.pathStack, 'mailDetail', new MailOpenParam(mail.accountId, mail.folder, mail.uid));
    }
    // ---------- 多选 ----------
    private enterMulti(mail: MailMessage): void {
        this.selectionMode = true;
        this.selectedKeys = [MailFilterStore.mailKey(mail)];
    }
    private toggleSelect(mail: MailMessage): void {
        const key: string = MailFilterStore.mailKey(mail);
        const next: Array<string> = this.selectedKeys.slice();
        const index: number = next.indexOf(key);
        if (index >= 0) {
            next.splice(index, 1);
        }
        else {
            next.push(key);
        }
        this.selectedKeys = next;
    }
    private exitSelection(): void {
        this.selectionMode = false;
        this.selectedKeys = [];
    }
    private allSelected(): boolean {
        return this.mails.length > 0 && this.selectedKeys.length >= this.mails.length;
    }
    private toggleSelectAll(): void {
        if (this.allSelected()) {
            this.selectedKeys = [];
            return;
        }
        const keys: Array<string> = [];
        for (const mail of this.mails) {
            keys.push(MailFilterStore.mailKey(mail));
        }
        this.selectedKeys = keys;
    }
    private currentSelectedMails(): Array<MailMessage> {
        const result: Array<MailMessage> = [];
        for (const mail of this.allMails) {
            if (this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0) {
                result.push(mail);
            }
        }
        return result;
    }
    // ---------- 分组 / 删除 ----------
    private openGroupSheet(mails: Array<MailMessage>): void {
        if (mails.length === 0) {
            this.toast('请先选择邮件');
            return;
        }
        this.groupTargets = mails;
        this.groupList = MailFilterStore.getGroups();
        this.groupSheetOpen = true;
    }
    private pickGroup(group: string): void {
        try {
            MailFilterStore.moveToGroup(this.groupTargets, group);
            this.toast(group.length > 0 ? '已移动到「' + group + '」' : '已移出分组');
            this.groupSheetOpen = false;
            this.groupTargets = [];
            this.exitSelection();
        }
        catch (err) {
            this.toast(errorMessage(err));
        }
    }
    private onDeleteMails(mails: Array<MailMessage>): void {
        MailActions.confirmDelete(this.getUIContext(), mails, () => {
            this.exitSelection();
            this.reloadFromCache();
        });
    }
    private toast(message: string): void {
        try {
            this.getUIContext().getPromptAction().showToast({ message: message, duration: 1800 });
        }
        catch (err) {
            // 忽略提示失败
        }
    }
    private rowKey(mail: MailMessage): string {
        return mail.uid + '_' + mail.folder + '_' + (mail.unread ? 'u' : 'r') + '_' +
            (mail.starred ? 's' : 'n') + '_' + (mail.bodyLoaded ? 'b' : 'h') + '_' +
            (this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0 ? '1' : '0');
    }
    private staticSpacer(): number {
        return this.topInset + FILTER_STRIP_HEIGHT + (this.errorBannerVisible() ? ERROR_BANNER_HEIGHT : 0) + 4;
    }
    private errorBannerVisible(): boolean {
        return this.allMails.length > 0 && this.errorText.length > 0;
    }
    private bottomPad(): number {
        return this.breakpoint === 'lg' ? BOTTOM_PAD_LG : BOTTOM_PAD_PHONE;
    }
    noAccountView(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 14 });
            Column.width('100%');
            Column.layoutWeight(1);
            Column.justifyContent(FlexAlign.Center);
            Column.padding({ left: 32, right: 32, bottom: 60 });
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create();
            Stack.width(88);
            Stack.height(88);
            Stack.borderRadius(24);
            Stack.backgroundColor({ "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831746, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(44);
            SymbolGlyph.fontColor([{ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Stack.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('还没有邮箱账号');
            Text.fontSize(18);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('添加 QQ 邮箱、163 邮箱或自定义 IMAP 账号\n即可开始收取邮件');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.textAlign(TextAlign.Center);
            Text.lineHeight(20);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.padding({ left: 24, right: 24, top: 11, bottom: 11 });
            Row.borderRadius(22);
            Row.backgroundColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.margin({ top: 4 });
            Row.onClick(() => {
                pushParamPage(this.pathStack, 'addAccount', new AccountEditParam(''));
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('添加邮箱账号');
            Text.fontSize(15);
            Text.fontColor({ "id": 16777243, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
        Column.pop();
    }
    /** 标题栏下方的分类筛选条：半透明玻璃底 + 横向 List 胶囊 */
    filterStrip(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
            Column.height(FILTER_STRIP_HEIGHT);
            Column.justifyContent(FlexAlign.Center);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create({ space: 8 });
            List.listDirection(Axis.Horizontal);
            List.scrollBar(BarState.Off);
            List.edgeEffect(EdgeEffect.None);
            List.width('100%');
            List.height(34);
            List.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
        }, List);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = _item => {
                const label = _item;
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
                            Text.create(label);
                            Text.fontSize(13);
                            Text.fontWeight(this.activeLabel() === label ? FontWeight.Medium : FontWeight.Regular);
                            Text.fontColor(this.activeLabel() === label ? { "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            Text.padding({ left: 13, right: 13, top: 6, bottom: 6 });
                            Text.backgroundColor(this.activeLabel() === label ? { "id": 16777229, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777248, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                            Text.borderRadius(16);
                            Text.border({
                                width: 1,
                                color: this.activeLabel() === label ? { "id": 16777226, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" } : { "id": 16777231, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }
                            });
                            Text.onClick(() => {
                                this.selectFilter(label);
                            });
                        }, Text);
                        Text.pop();
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(itemCreation2, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(elmtId, this.filterLabels(), forEachItemGenFunction, (label: string) => label + (this.activeLabel() === label ? '_active' : '_normal'), false, false);
        }, ForEach);
        ForEach.pop();
        List.pop();
        Column.pop();
    }
    selectionBar(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 14 });
            Row.width('100%');
            Row.height(FILTER_STRIP_HEIGHT);
            Row.padding({ left: PAGE_PADDING + 4, right: PAGE_PADDING + 4 });
            Row.backgroundColor({ "id": 16777248, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.backgroundBlurStyle(BlurStyle.COMPONENT_THICK);
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('已选 ' + this.selectedKeys.length + ' 封');
            Text.fontSize(13);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.allSelected() ? '取消全选' : '全选');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.onClick(() => {
                this.toggleSelectAll();
            });
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('取消');
            Text.fontSize(13);
            Text.fontColor({ "id": 16777246, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.onClick(() => {
                this.exitSelection();
            });
        }, Text);
        Text.pop();
        Row.pop();
    }
    errorBanner(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.width('100%');
            Row.height(ERROR_BANNER_HEIGHT);
            Row.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
            Row.backgroundColor({ "id": 16777248, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.backgroundBlurStyle(BlurStyle.COMPONENT_THIN);
            Row.onClick(() => {
                this.errorText = '';
                this.sync(false);
            });
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125832650, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(15);
            SymbolGlyph.fontColor([{ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('同步失败：' + this.errorText);
            Text.fontSize(12);
            Text.fontColor({ "id": 16777230, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.maxLines(1);
            Text.textOverflow({ overflow: TextOverflow.Ellipsis });
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('重试');
            Text.fontSize(12);
            Text.fontWeight(FontWeight.Medium);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
        }, Text);
        Text.pop();
        Row.pop();
    }
    /** 浮在滚动列表之上的头部：标题栏留白 + 筛选/多选条 + 错误提示 */
    overlayHeader(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create();
            Column.width('100%');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(this.topInset);
        }, Row);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.selectionMode) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.selectionBar.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.filterStrip.bind(this)();
                });
            }
        }, If);
        If.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.errorBannerVisible()) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.errorBanner.bind(this)();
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
    groupSheetContent(parent = null) {
        {
            this.observeComponentCreation2((elmtId, isInitialRender) => {
                if (isInitialRender) {
                    let componentCall = new GroupPickerPanel(this, {
                        groups: this.groupList,
                        onPick: (group: string) => {
                            this.pickGroup(group);
                        },
                        onClose: () => {
                            this.groupSheetOpen = false;
                        }
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/InboxPage.ets", line: 506, col: 5 });
                    ViewPU.create(componentCall);
                    let paramsLambda = () => {
                        return {
                            groups: this.groupList,
                            onPick: (group: string) => {
                                this.pickGroup(group);
                            },
                            onClose: () => {
                                this.groupSheetOpen = false;
                            }
                        };
                    };
                    componentCall.paramsGenerator_ = paramsLambda;
                }
                else {
                    this.updateStateVarsOfChildByElmtId(elmtId, {
                        groups: this.groupList
                    });
                }
            }, { name: "GroupPickerPanel" });
        }
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Stack.create({ alignContent: Alignment.TopStart });
            Stack.width('100%');
            Stack.height('100%');
            Stack.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Stack.bindSheet({ value: this.groupSheetOpen, changeEvent: newValue => { this.groupSheetOpen = newValue; } }, { builder: () => {
                    this.groupSheetContent.call(this);
                } }, {
                height: SheetSize.FIT_CONTENT,
                dragBar: false,
                backgroundColor: { "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" },
                onWillDismiss: () => {
                    this.groupSheetOpen = false;
                    this.groupTargets = [];
                }
            });
        }, Stack);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.currentAccountId.length === 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.height(this.topInset);
                    }, Row);
                    Row.pop();
                    this.noAccountView.bind(this)();
                    Column.pop();
                });
            }
            else if (this.loading && this.allMails.length === 0) {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.height(this.staticSpacer());
                    }, Row);
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, { kind: 'loading', message: '正在收取邮件…' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/InboxPage.ets", line: 534, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        kind: 'loading',
                                        message: '正在收取邮件…'
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    kind: 'loading', message: '正在收取邮件…'
                                });
                            }
                        }, { name: "StateView" });
                    }
                    Column.pop();
                    Column.pop();
                });
            }
            else if (this.allMails.length === 0 && this.errorText.length > 0) {
                this.ifElseBranchUpdateFunction(2, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.width('100%');
                        Column.height('100%');
                    }, Column);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Row.create();
                        Row.width('100%');
                        Row.height(this.staticSpacer());
                    }, Row);
                    Row.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Column.create();
                        Column.layoutWeight(1);
                        Column.justifyContent(FlexAlign.Center);
                    }, Column);
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new StateView(this, {
                                    kind: 'error',
                                    message: '收取邮件失败',
                                    hint: this.errorText,
                                    onRetry: () => {
                                        this.errorText = '';
                                        this.sync(false);
                                    }
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/InboxPage.ets", line: 547, col: 13 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        kind: 'error',
                                        message: '收取邮件失败',
                                        hint: this.errorText,
                                        onRetry: () => {
                                            this.errorText = '';
                                            this.sync(false);
                                        }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    kind: 'error',
                                    message: '收取邮件失败',
                                    hint: this.errorText
                                });
                            }
                        }, { name: "StateView" });
                    }
                    Column.pop();
                    Column.pop();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(3, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        Refresh.create({ refreshing: { value: this.refreshing, changeEvent: newValue => { this.refreshing = newValue; } } });
                        Refresh.onRefreshing(() => {
                            this.onRefresh();
                        });
                        Refresh.width('100%');
                        Refresh.height('100%');
                    }, Refresh);
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        List.create({ scroller: this.scroller, space: 8 });
                        List.width('100%');
                        List.height('100%');
                        List.padding({ left: PAGE_PADDING, right: PAGE_PADDING });
                        List.scrollBar(BarState.Off);
                        List.edgeEffect(EdgeEffect.Spring, { alwaysEnabled: true });
                        List.contentEndOffset(this.bottomPad());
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
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Row.create();
                                Row.width('100%');
                                Row.height(this.staticSpacer());
                            }, Row);
                            Row.pop();
                            ListItem.pop();
                        };
                        this.observeComponentCreation2(itemCreation2, ListItem);
                        ListItem.pop();
                    }
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        If.create();
                        if (this.mails.length === 0) {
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
                                                    let componentCall = new StateView(this, {
                                                        kind: 'empty',
                                                        message: this.emptyTitle(),
                                                        hint: this.emptyHint()
                                                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/InboxPage.ets", line: 573, col: 17 });
                                                    ViewPU.create(componentCall);
                                                    let paramsLambda = () => {
                                                        return {
                                                            kind: 'empty',
                                                            message: this.emptyTitle(),
                                                            hint: this.emptyHint()
                                                        };
                                                    };
                                                    componentCall.paramsGenerator_ = paramsLambda;
                                                }
                                                else {
                                                    this.updateStateVarsOfChildByElmtId(elmtId, {
                                                        kind: 'empty',
                                                        message: this.emptyTitle(),
                                                        hint: this.emptyHint()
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
                            this.ifElseBranchUpdateFunction(1, () => {
                            });
                        }
                    }, If);
                    If.pop();
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        ForEach.create();
                        const forEachItemGenFunction = _item => {
                            const mail = _item;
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
                                                let componentCall = new MailRow(this, {
                                                    mail: mail,
                                                    selectionMode: this.selectionMode,
                                                    selected: this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0,
                                                    onOpen: (m: MailMessage) => {
                                                        this.openMail(m);
                                                    },
                                                    onToggleSelect: (m: MailMessage) => {
                                                        this.toggleSelect(m);
                                                    },
                                                    onEnterMulti: (m: MailMessage) => {
                                                        this.enterMulti(m);
                                                    },
                                                    getSelectedMails: () => {
                                                        return this.currentSelectedMails();
                                                    },
                                                    onSetStar: (list: Array<MailMessage>, starred: boolean) => {
                                                        MailActions.setStar(this.getUIContext(), list, starred);
                                                    },
                                                    onMoveGroup: (list: Array<MailMessage>) => {
                                                        this.openGroupSheet(list);
                                                    },
                                                    onShare: (list: Array<MailMessage>) => {
                                                        MailActions.share(this.getUIContext(), list);
                                                    },
                                                    onExport: (list: Array<MailMessage>) => {
                                                        this.toast('导出文本功能开发中，敬请期待');
                                                    },
                                                    onDelete: (list: Array<MailMessage>) => {
                                                        this.onDeleteMails(list);
                                                    }
                                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/InboxPage.ets", line: 582, col: 17 });
                                                ViewPU.create(componentCall);
                                                let paramsLambda = () => {
                                                    return {
                                                        mail: mail,
                                                        selectionMode: this.selectionMode,
                                                        selected: this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0,
                                                        onOpen: (m: MailMessage) => {
                                                            this.openMail(m);
                                                        },
                                                        onToggleSelect: (m: MailMessage) => {
                                                            this.toggleSelect(m);
                                                        },
                                                        onEnterMulti: (m: MailMessage) => {
                                                            this.enterMulti(m);
                                                        },
                                                        getSelectedMails: () => {
                                                            return this.currentSelectedMails();
                                                        },
                                                        onSetStar: (list: Array<MailMessage>, starred: boolean) => {
                                                            MailActions.setStar(this.getUIContext(), list, starred);
                                                        },
                                                        onMoveGroup: (list: Array<MailMessage>) => {
                                                            this.openGroupSheet(list);
                                                        },
                                                        onShare: (list: Array<MailMessage>) => {
                                                            MailActions.share(this.getUIContext(), list);
                                                        },
                                                        onExport: (list: Array<MailMessage>) => {
                                                            this.toast('导出文本功能开发中，敬请期待');
                                                        },
                                                        onDelete: (list: Array<MailMessage>) => {
                                                            this.onDeleteMails(list);
                                                        }
                                                    };
                                                };
                                                componentCall.paramsGenerator_ = paramsLambda;
                                            }
                                            else {
                                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                                    mail: mail,
                                                    selectionMode: this.selectionMode,
                                                    selected: this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0
                                                });
                                            }
                                        }, { name: "MailRow" });
                                    }
                                    ListItem.pop();
                                };
                                this.observeComponentCreation2(itemCreation2, ListItem);
                                ListItem.pop();
                            }
                        };
                        this.forEachUpdateFunction(elmtId, this.mails, forEachItemGenFunction, (mail: MailMessage) => this.rowKey(mail), false, false);
                    }, ForEach);
                    ForEach.pop();
                    List.pop();
                    Refresh.pop();
                    this.overlayHeader.bind(this)();
                });
            }
        }, If);
        If.pop();
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
