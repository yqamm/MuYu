if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface FavoritesPage_Params {
    pathStack?: NavPathStack | undefined;
    scroller?: Scroller;
    topInset?: number;
    breakpoint?: string;
    mailTick?: number;
    accountsTick?: number;
    refreshTick?: number;
    filterRev?: number;
    mails?: Array<MailMessage>;
    refreshing?: boolean;
    selectionMode?: boolean;
    selectedKeys?: Array<string>;
    groupSheetOpen?: boolean;
    groupList?: Array<string>;
    groupTargets?: Array<MailMessage>;
}
import { MailOpenParam } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailAccount, MailMessage } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailCacheStore } from "@normalized:N&&&entry/src/main/ets/services/MailCacheStore&";
import { MailService } from "@normalized:N&&&entry/src/main/ets/services/MailService&";
import { MailFilterStore } from "@normalized:N&&&entry/src/main/ets/services/MailFilterStore&";
import { MailActions } from "@normalized:N&&&entry/src/main/ets/services/MailActions&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, FILTER_STRIP_HEIGHT, PAGE_PADDING } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { MailRow } from "@normalized:N&&&entry/src/main/ets/components/MailRow&";
import { GroupPickerPanel } from "@normalized:N&&&entry/src/main/ets/components/GroupPickerPanel&";
import { SelectionBar } from "@normalized:N&&&entry/src/main/ets/components/SelectionBar&";
export class FavoritesPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.scroller = new Scroller();
        this.topInset = 56;
        this.breakpoint = 'sm';
        this.__mailTick = this.createStorageLink('muyu_mailTick', 0, "mailTick");
        this.__accountsTick = this.createStorageLink('muyu_accountsTick', 0, "accountsTick");
        this.__refreshTick = this.createStorageLink('muyu_refreshTick', 0, "refreshTick");
        this.__filterRev = this.createStorageLink('muyu_filterRev', 0, "filterRev");
        this.__mails = new ObservedPropertyObjectPU([], this, "mails");
        this.__refreshing = new ObservedPropertySimplePU(false, this, "refreshing");
        this.__selectionMode = new ObservedPropertySimplePU(false, this, "selectionMode");
        this.__selectedKeys = new ObservedPropertyObjectPU([], this, "selectedKeys");
        this.__groupSheetOpen = new ObservedPropertySimplePU(false, this, "groupSheetOpen");
        this.__groupList = new ObservedPropertyObjectPU([], this, "groupList");
        this.__groupTargets = new ObservedPropertyObjectPU([], this, "groupTargets");
        this.setInitiallyProvidedValue(params);
        this.declareWatch("mailTick", this.onMailChanged);
        this.declareWatch("accountsTick", this.onAccountsChanged);
        this.declareWatch("refreshTick", this.onRefreshRequested);
        this.declareWatch("filterRev", this.onFilterRevChanged);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: FavoritesPage_Params) {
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
        if (params.mails !== undefined) {
            this.mails = params.mails;
        }
        if (params.refreshing !== undefined) {
            this.refreshing = params.refreshing;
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
    updateStateVars(params: FavoritesPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__mailTick.purgeDependencyOnElmtId(rmElmtId);
        this.__accountsTick.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshTick.purgeDependencyOnElmtId(rmElmtId);
        this.__filterRev.purgeDependencyOnElmtId(rmElmtId);
        this.__mails.purgeDependencyOnElmtId(rmElmtId);
        this.__refreshing.purgeDependencyOnElmtId(rmElmtId);
        this.__selectionMode.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedKeys.purgeDependencyOnElmtId(rmElmtId);
        this.__groupSheetOpen.purgeDependencyOnElmtId(rmElmtId);
        this.__groupList.purgeDependencyOnElmtId(rmElmtId);
        this.__groupTargets.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__mailTick.aboutToBeDeleted();
        this.__accountsTick.aboutToBeDeleted();
        this.__refreshTick.aboutToBeDeleted();
        this.__filterRev.aboutToBeDeleted();
        this.__mails.aboutToBeDeleted();
        this.__refreshing.aboutToBeDeleted();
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
    private __mailTick: ObservedPropertyAbstractPU<number>;
    get mailTick() {
        return this.__mailTick.get();
    }
    set mailTick(newValue: number) {
        this.__mailTick.set(newValue);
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
    private __filterRev: ObservedPropertyAbstractPU<number>;
    get filterRev() {
        return this.__filterRev.get();
    }
    set filterRev(newValue: number) {
        this.__filterRev.set(newValue);
    }
    private __mails: ObservedPropertyObjectPU<Array<MailMessage>>;
    get mails() {
        return this.__mails.get();
    }
    set mails(newValue: Array<MailMessage>) {
        this.__mails.set(newValue);
    }
    private __refreshing: ObservedPropertySimplePU<boolean>;
    get refreshing() {
        return this.__refreshing.get();
    }
    set refreshing(newValue: boolean) {
        this.__refreshing.set(newValue);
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
        this.reload();
    }
    onMailChanged(propName: string): void {
        this.reload();
    }
    onAccountsChanged(propName: string): void {
        this.reload();
    }
    onFilterRevChanged(propName: string): void {
        // 分组重命名 / 删除后清理已失效的选中项
        if (this.selectionMode) {
            this.reload();
        }
    }
    onRefreshRequested(propName: string): void {
        this.onRefresh();
    }
    private reload(): void {
        const result: Array<MailMessage> = [];
        const accounts: Array<MailAccount> = AccountStore.list();
        for (const account of accounts) {
            const starred: Array<MailMessage> = MailCacheStore.getStarredMails(account.id);
            for (const mail of starred) {
                result.push(mail);
            }
        }
        result.sort((a: MailMessage, b: MailMessage): number => b.dateMs !== a.dateMs ? b.dateMs - a.dateMs : b.uid - a.uid);
        this.mails = result;
        if (this.selectionMode) {
            const visibleKeys: Array<string> = [];
            for (const mail of result) {
                visibleKeys.push(MailFilterStore.mailKey(mail));
            }
            this.selectedKeys = this.selectedKeys.filter((key: string): boolean => visibleKeys.indexOf(key) >= 0);
        }
    }
    private async onRefresh(): Promise<void> {
        if (this.refreshing) {
            return;
        }
        this.refreshing = true;
        const accounts: Array<MailAccount> = AccountStore.list();
        let failed: number = 0;
        for (const account of accounts) {
            try {
                await MailService.syncFolder(account, 'INBOX');
            }
            catch (err) {
                failed++;
            }
        }
        this.reload();
        this.refreshing = false;
        if (failed > 0) {
            this.toast(failed + ' 个账号同步失败，已显示本地收藏');
        }
    }
    private openMail(mail: MailMessage): void {
        pushParamPage(this.pathStack, 'mailDetail', new MailOpenParam(mail.accountId, mail.folder, mail.uid));
    }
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
        for (const mail of this.mails) {
            if (this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0) {
                result.push(mail);
            }
        }
        return result;
    }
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
            this.reload();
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
        return mail.accountId + '_' + mail.folder + '_' + mail.uid + '_' +
            (mail.unread ? 'u' : 'r') + '_' + (mail.starred ? 's' : 'n') + '_' +
            (mail.bodyLoaded ? 'b' : 'h') + '_' +
            (this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0 ? '1' : '0');
    }
    private headerSpace(): number {
        return this.topInset + (this.selectionMode ? FILTER_STRIP_HEIGHT : 0) + 8;
    }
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
                    {
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            if (isInitialRender) {
                                let componentCall = new SelectionBar(this, {
                                    count: this.selectedKeys.length,
                                    allSelected: this.allSelected(),
                                    onToggleAll: () => {
                                        this.toggleSelectAll();
                                    },
                                    onCancel: () => {
                                        this.exitSelection();
                                    }
                                }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FavoritesPage.ets", line: 211, col: 9 });
                                ViewPU.create(componentCall);
                                let paramsLambda = () => {
                                    return {
                                        count: this.selectedKeys.length,
                                        allSelected: this.allSelected(),
                                        onToggleAll: () => {
                                            this.toggleSelectAll();
                                        },
                                        onCancel: () => {
                                            this.exitSelection();
                                        }
                                    };
                                };
                                componentCall.paramsGenerator_ = paramsLambda;
                            }
                            else {
                                this.updateStateVarsOfChildByElmtId(elmtId, {
                                    count: this.selectedKeys.length,
                                    allSelected: this.allSelected()
                                });
                            }
                        }, { name: "SelectionBar" });
                    }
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
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FavoritesPage.ets", line: 228, col: 5 });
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
            List.contentEndOffset(this.breakpoint === 'lg' ? BOTTOM_PAD_LG : BOTTOM_PAD_PHONE);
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
                    Row.height(this.headerSpace());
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
                                            message: '还没有收藏邮件',
                                            hint: '在邮件卡片点击「更多 → 收藏邮件」，收藏的邮件会出现在这里'
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FavoritesPage.ets", line: 250, col: 15 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'empty',
                                                message: '还没有收藏邮件',
                                                hint: '在邮件卡片点击「更多 → 收藏邮件」，收藏的邮件会出现在这里'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'empty',
                                            message: '还没有收藏邮件',
                                            hint: '在邮件卡片点击「更多 → 收藏邮件」，收藏的邮件会出现在这里'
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
                                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/FavoritesPage.ets", line: 259, col: 15 });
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
        Stack.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
