if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface SearchPage_Params {
    pathStack?: NavPathStack | undefined;
    param?: SearchParam;
    materialLevel?: hdsMaterial.MaterialLevel;
    keyword?: string;
    results?: Array<MailMessage>;
    searched?: boolean;
    searching?: boolean;
    errorText?: string;
    selectionMode?: boolean;
    selectedKeys?: Array<string>;
    groupSheetOpen?: boolean;
    groupList?: Array<string>;
    groupTargets?: Array<MailMessage>;
    mailTick?: number;
    scroller?: Scroller;
}
import { LengthMetrics } from "@ohos:arkui.node";
import { HdsNavDestination } from "@hms:hds.hdsBaseComponent";
import { ScrollEffectType } from "@hms:hds.hdsBaseComponent";
import { hdsMaterial } from "@hms:hds.hdsMaterial";
import type { HdsNavDestinationAttribute } from "@hms:hds.hdsBaseComponent";
import { MaterialScope } from "@normalized:N&&&entry/src/main/ets/common/Materials&";
import { pushParamPage } from "@normalized:N&&&entry/src/main/ets/common/AppNav&";
import { BOTTOM_PAD_PHONE, PAGE_PADDING, SUBPAGE_TOP_SPACE, TITLE_CTRL_TEXT_SIZE } from "@normalized:N&&&entry/src/main/ets/common/DesignSpec&";
import { errorMessage } from "@normalized:N&&&entry/src/main/ets/common/JsonUtil&";
import { MailOpenParam, SearchParam } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import type { MailAccount, MailMessage } from "@normalized:N&&&entry/src/main/ets/model/MailModels&";
import { AccountStore } from "@normalized:N&&&entry/src/main/ets/services/AccountStore&";
import { MailCacheStore } from "@normalized:N&&&entry/src/main/ets/services/MailCacheStore&";
import { MailFilterStore } from "@normalized:N&&&entry/src/main/ets/services/MailFilterStore&";
import { MailActions } from "@normalized:N&&&entry/src/main/ets/services/MailActions&";
import { MailRow } from "@normalized:N&&&entry/src/main/ets/components/MailRow&";
import { StateView } from "@normalized:N&&&entry/src/main/ets/components/StateView&";
import { SelectionBar } from "@normalized:N&&&entry/src/main/ets/components/SelectionBar&";
import { GroupPickerPanel } from "@normalized:N&&&entry/src/main/ets/components/GroupPickerPanel&";
const MAX_RESULTS: number = 100;
export class SearchPage extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.pathStack = undefined;
        this.param = new SearchParam('');
        this.__materialLevel = new ObservedPropertySimplePU(hdsMaterial.MaterialLevel.SMOOTH, this, "materialLevel");
        this.__keyword = new ObservedPropertySimplePU('', this, "keyword");
        this.__results = new ObservedPropertyObjectPU([], this, "results");
        this.__searched = new ObservedPropertySimplePU(false, this, "searched");
        this.__searching = new ObservedPropertySimplePU(false, this, "searching");
        this.__errorText = new ObservedPropertySimplePU('', this, "errorText");
        this.__selectionMode = new ObservedPropertySimplePU(false, this, "selectionMode");
        this.__selectedKeys = new ObservedPropertyObjectPU([], this, "selectedKeys");
        this.__groupSheetOpen = new ObservedPropertySimplePU(false, this, "groupSheetOpen");
        this.__groupList = new ObservedPropertyObjectPU([], this, "groupList");
        this.__groupTargets = new ObservedPropertyObjectPU([], this, "groupTargets");
        this.__mailTick = this.createStorageLink('muyu_mailTick', 0, "mailTick");
        this.scroller = new Scroller();
        this.setInitiallyProvidedValue(params);
        this.declareWatch("mailTick", this.onMailChanged);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: SearchPage_Params) {
        if (params.pathStack !== undefined) {
            this.pathStack = params.pathStack;
        }
        if (params.param !== undefined) {
            this.param = params.param;
        }
        if (params.materialLevel !== undefined) {
            this.materialLevel = params.materialLevel;
        }
        if (params.keyword !== undefined) {
            this.keyword = params.keyword;
        }
        if (params.results !== undefined) {
            this.results = params.results;
        }
        if (params.searched !== undefined) {
            this.searched = params.searched;
        }
        if (params.searching !== undefined) {
            this.searching = params.searching;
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
        if (params.scroller !== undefined) {
            this.scroller = params.scroller;
        }
    }
    updateStateVars(params: SearchPage_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__materialLevel.purgeDependencyOnElmtId(rmElmtId);
        this.__keyword.purgeDependencyOnElmtId(rmElmtId);
        this.__results.purgeDependencyOnElmtId(rmElmtId);
        this.__searched.purgeDependencyOnElmtId(rmElmtId);
        this.__searching.purgeDependencyOnElmtId(rmElmtId);
        this.__errorText.purgeDependencyOnElmtId(rmElmtId);
        this.__selectionMode.purgeDependencyOnElmtId(rmElmtId);
        this.__selectedKeys.purgeDependencyOnElmtId(rmElmtId);
        this.__groupSheetOpen.purgeDependencyOnElmtId(rmElmtId);
        this.__groupList.purgeDependencyOnElmtId(rmElmtId);
        this.__groupTargets.purgeDependencyOnElmtId(rmElmtId);
        this.__mailTick.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__materialLevel.aboutToBeDeleted();
        this.__keyword.aboutToBeDeleted();
        this.__results.aboutToBeDeleted();
        this.__searched.aboutToBeDeleted();
        this.__searching.aboutToBeDeleted();
        this.__errorText.aboutToBeDeleted();
        this.__selectionMode.aboutToBeDeleted();
        this.__selectedKeys.aboutToBeDeleted();
        this.__groupSheetOpen.aboutToBeDeleted();
        this.__groupList.aboutToBeDeleted();
        this.__groupTargets.aboutToBeDeleted();
        this.__mailTick.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private pathStack: NavPathStack | undefined;
    private param: SearchParam;
    private __materialLevel: ObservedPropertySimplePU<hdsMaterial.MaterialLevel>;
    get materialLevel() {
        return this.__materialLevel.get();
    }
    set materialLevel(newValue: hdsMaterial.MaterialLevel) {
        this.__materialLevel.set(newValue);
    }
    private __keyword: ObservedPropertySimplePU<string>;
    get keyword() {
        return this.__keyword.get();
    }
    set keyword(newValue: string) {
        this.__keyword.set(newValue);
    }
    private __results: ObservedPropertyObjectPU<Array<MailMessage>>;
    get results() {
        return this.__results.get();
    }
    set results(newValue: Array<MailMessage>) {
        this.__results.set(newValue);
    }
    private __searched: ObservedPropertySimplePU<boolean>;
    get searched() {
        return this.__searched.get();
    }
    set searched(newValue: boolean) {
        this.__searched.set(newValue);
    }
    private __searching: ObservedPropertySimplePU<boolean>;
    get searching() {
        return this.__searching.get();
    }
    set searching(newValue: boolean) {
        this.__searching.set(newValue);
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
    private __mailTick: ObservedPropertyAbstractPU<number>;
    get mailTick() {
        return this.__mailTick.get();
    }
    set mailTick(newValue: number) {
        this.__mailTick.set(newValue);
    }
    private scroller: Scroller;
    aboutToAppear(): void {
        this.materialLevel = MaterialScope.detectLevel();
        if (this.param.keyword.length > 0) {
            this.keyword = this.param.keyword;
            this.doSearch();
        }
    }
    onMailChanged(propName: string): void {
        if (this.searched) {
            this.doSearch();
        }
    }
    private back(): void {
        if (this.pathStack !== undefined) {
            this.pathStack.pop();
        }
    }
    private clearKeyword(): void {
        this.keyword = '';
        this.results = [];
        this.searched = false;
        this.errorText = '';
    }
    private async doSearch(): Promise<void> {
        const query: string = this.keyword.trim().toLowerCase();
        if (query.length === 0) {
            this.results = [];
            this.searched = false;
            this.errorText = '';
            this.toast('请输入要搜索的内容');
            return;
        }
        if (this.searching) {
            return;
        }
        this.searching = true;
        try {
            const accounts: Array<MailAccount> = AccountStore.list();
            const found: Array<MailMessage> = [];
            for (const account of accounts) {
                const all: Array<MailMessage> = MailCacheStore.getAllMails(account.id);
                for (const mail of all) {
                    if (this.matches(mail, query)) {
                        found.push(mail);
                    }
                }
            }
            found.sort((a: MailMessage, b: MailMessage): number => b.dateMs !== a.dateMs ? b.dateMs - a.dateMs : b.uid - a.uid);
            this.results = found.slice(0, MAX_RESULTS);
            this.searched = true;
            this.errorText = '';
            if (this.selectionMode) {
                const visible: Array<string> = [];
                for (const mail of this.results) {
                    visible.push(MailFilterStore.mailKey(mail));
                }
                this.selectedKeys = this.selectedKeys.filter((key: string): boolean => visible.indexOf(key) >= 0);
                if (this.selectedKeys.length === 0) {
                    this.exitSelection();
                }
            }
        }
        catch (err) {
            this.errorText = errorMessage(err);
            this.searched = true;
            this.results = [];
        }
        finally {
            this.searching = false;
        }
    }
    private matches(mail: MailMessage, query: string): boolean {
        return mail.subject.toLowerCase().indexOf(query) >= 0 ||
            mail.fromName.toLowerCase().indexOf(query) >= 0 ||
            mail.fromAddress.toLowerCase().indexOf(query) >= 0 ||
            mail.toLine.toLowerCase().indexOf(query) >= 0 ||
            mail.preview.toLowerCase().indexOf(query) >= 0 ||
            mail.textBody.toLowerCase().indexOf(query) >= 0;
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
        return this.results.length > 0 && this.selectedKeys.length >= this.results.length;
    }
    private toggleSelectAll(): void {
        if (this.allSelected()) {
            this.selectedKeys = [];
            return;
        }
        const keys: Array<string> = [];
        for (const mail of this.results) {
            keys.push(MailFilterStore.mailKey(mail));
        }
        this.selectedKeys = keys;
    }
    private currentSelectedMails(): Array<MailMessage> {
        const result: Array<MailMessage> = [];
        for (const mail of this.results) {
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
            this.doSearch();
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
            (this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0 ? '1' : '0');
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
                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SearchPage.ets", line: 222, col: 5 });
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
    backChip(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width(40);
            Row.height(40);
            Row.justifyContent(FlexAlign.Center);
            Row.backgroundColor({ "id": 16777248, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.backgroundBlurStyle(BlurStyle.COMPONENT_ULTRA_THIN);
            Row.borderRadius(20);
            Row.margin({ right: 8 });
            Row.onClick(() => {
                this.back();
            });
            Row.accessibilityText('返回');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125833534, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(20);
            SymbolGlyph.fontColor([{ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        Row.pop();
    }
    searchField(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 6 });
            Row.height(36);
            Row.padding({ left: 12, right: 10 });
            Row.borderRadius(18);
            Row.backgroundColor({ "id": 16777223, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Row.backgroundBlurStyle(BlurStyle.COMPONENT_ULTRA_THIN);
            Row.layoutWeight(1);
            Row.margin({ right: 8 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            SymbolGlyph.create({ "id": 125831500, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            SymbolGlyph.fontSize(16);
            SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
        }, SymbolGlyph);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ text: this.keyword, placeholder: '搜索主题、发件人或内容' });
            TextInput.placeholderColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            TextInput.placeholderFont({ size: TITLE_CTRL_TEXT_SIZE - 1 });
            TextInput.fontSize(TITLE_CTRL_TEXT_SIZE - 1);
            TextInput.fontColor({ "id": 16777245, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            TextInput.backgroundColor(Color.Transparent);
            TextInput.padding(0);
            TextInput.borderRadius(0);
            TextInput.height(34);
            TextInput.layoutWeight(1);
            TextInput.enterKeyType(EnterKeyType.Search);
            TextInput.onChange((value: string) => {
                this.keyword = value;
            });
            TextInput.onSubmit(() => {
                this.doSearch();
            });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.keyword.length > 0) {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.observeComponentCreation2((elmtId, isInitialRender) => {
                        SymbolGlyph.create({ "id": 125831489, "type": 40000, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                        SymbolGlyph.fontSize(15);
                        SymbolGlyph.fontColor([{ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" }]);
                        SymbolGlyph.onClick(() => {
                            this.clearKeyword();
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
        Row.pop();
    }
    topRow(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
            Row.height(56);
            Row.padding({ left: 12, right: 16 });
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.backChip.bind(this)();
        this.searchField.bind(this)();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('搜索');
            Text.fontSize(TITLE_CTRL_TEXT_SIZE - 1);
            Text.fontColor({ "id": 16777227, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            Text.onClick(() => {
                this.doSearch();
            });
        }, Text);
        Text.pop();
        Row.pop();
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            HdsNavDestination.create(() => {
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    Column.create();
                    Column.width('100%');
                    Column.height('100%');
                    Column.padding({ top: Math.max(SUBPAGE_TOP_SPACE - 8, 0) });
                    Column.alignItems(HorizontalAlign.Start);
                }, Column);
                this.observeComponentCreation2((elmtId, isInitialRender) => {
                    If.create();
                    if (this.searched && this.results.length > 0) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Text.create('共找到 ' + this.results.length + ' 封邮件');
                                Text.fontSize(12);
                                Text.fontColor({ "id": 16777247, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
                                Text.width('100%');
                                Text.padding({ left: PAGE_PADDING + 4, right: PAGE_PADDING + 4, bottom: 6 });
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
                    if (this.searching) {
                        this.ifElseBranchUpdateFunction(0, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.layoutWeight(1);
                                Column.justifyContent(FlexAlign.Center);
                            }, Column);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, { kind: 'loading', message: '正在搜索…' }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SearchPage.ets", line: 325, col: 13 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'loading',
                                                message: '正在搜索…'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'loading', message: '正在搜索…'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                            Column.pop();
                        });
                    }
                    else if (!this.searched) {
                        this.ifElseBranchUpdateFunction(1, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.layoutWeight(1);
                                Column.justifyContent(FlexAlign.Center);
                            }, Column);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, {
                                            kind: 'empty',
                                            message: '搜索邮件',
                                            hint: '输入发件人、主题或摘要关键词后回车搜索'
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SearchPage.ets", line: 331, col: 13 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: 'empty',
                                                message: '搜索邮件',
                                                hint: '输入发件人、主题或摘要关键词后回车搜索'
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: 'empty',
                                            message: '搜索邮件',
                                            hint: '输入发件人、主题或摘要关键词后回车搜索'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                            Column.pop();
                        });
                    }
                    else if (this.results.length === 0) {
                        this.ifElseBranchUpdateFunction(2, () => {
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                Column.create();
                                Column.layoutWeight(1);
                                Column.justifyContent(FlexAlign.Center);
                            }, Column);
                            {
                                this.observeComponentCreation2((elmtId, isInitialRender) => {
                                    if (isInitialRender) {
                                        let componentCall = new StateView(this, {
                                            kind: this.errorText.length > 0 ? 'error' : 'empty',
                                            message: this.errorText.length > 0 ? '搜索失败' : '没有找到相关邮件',
                                            hint: this.errorText.length > 0 ? this.errorText : '换个关键词试试，或在首页下拉同步最新邮件',
                                            onRetry: () => {
                                                this.doSearch();
                                            }
                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SearchPage.ets", line: 341, col: 13 });
                                        ViewPU.create(componentCall);
                                        let paramsLambda = () => {
                                            return {
                                                kind: this.errorText.length > 0 ? 'error' : 'empty',
                                                message: this.errorText.length > 0 ? '搜索失败' : '没有找到相关邮件',
                                                hint: this.errorText.length > 0 ? this.errorText : '换个关键词试试，或在首页下拉同步最新邮件',
                                                onRetry: () => {
                                                    this.doSearch();
                                                }
                                            };
                                        };
                                        componentCall.paramsGenerator_ = paramsLambda;
                                    }
                                    else {
                                        this.updateStateVarsOfChildByElmtId(elmtId, {
                                            kind: this.errorText.length > 0 ? 'error' : 'empty',
                                            message: this.errorText.length > 0 ? '搜索失败' : '没有找到相关邮件',
                                            hint: this.errorText.length > 0 ? this.errorText : '换个关键词试试，或在首页下拉同步最新邮件'
                                        });
                                    }
                                }, { name: "StateView" });
                            }
                            Column.pop();
                        });
                    }
                    else {
                        this.ifElseBranchUpdateFunction(3, () => {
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
                                                    }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SearchPage.ets", line: 354, col: 13 });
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
                            this.observeComponentCreation2((elmtId, isInitialRender) => {
                                List.create({ scroller: this.scroller, space: 8 });
                                List.width('100%');
                                List.layoutWeight(1);
                                List.padding({ left: PAGE_PADDING, right: PAGE_PADDING, top: 2 });
                                List.scrollBar(BarState.Off);
                                List.edgeEffect(EdgeEffect.Spring, { alwaysEnabled: true });
                                List.contentEndOffset(BOTTOM_PAD_PHONE);
                            }, List);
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
                                                                MailActions.setStar(this.getUIContext(), list, starred).then(() => {
                                                                    this.exitSelection();
                                                                    this.doSearch();
                                                                });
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
                                                        }, undefined, elmtId, () => { }, { page: "entry/src/main/ets/pages/SearchPage.ets", line: 368, col: 17 });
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
                                                                    MailActions.setStar(this.getUIContext(), list, starred).then(() => {
                                                                        this.exitSelection();
                                                                        this.doSearch();
                                                                    });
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
                                this.forEachUpdateFunction(elmtId, this.results, forEachItemGenFunction, (mail: MailMessage) => this.rowKey(mail), false, false);
                            }, ForEach);
                            ForEach.pop();
                            List.pop();
                        });
                    }
                }, If);
                If.pop();
                Column.pop();
            }, { moduleName: "entry", pagePath: "entry/src/main/ets/pages/SearchPage" });
            HdsNavDestination.titleBar({
                content: {
                    title: { mainTitle: '' },
                    stackBuilder: () => {
                        this.topRow();
                    }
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
            HdsNavDestination.hideBackButton(true);
            HdsNavDestination.bindToScrollable([this.scroller]);
            HdsNavDestination.backgroundColor({ "id": 16777224, "type": 10001, params: [], "bundleName": "com.muyu.email", "moduleName": "entry" });
            HdsNavDestination.bindSheet({ value: this.groupSheetOpen, changeEvent: newValue => { this.groupSheetOpen = newValue; } }, { builder: () => {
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
        }, HdsNavDestination);
        HdsNavDestination.pop();
    }
    rerender() {
        this.updateDirtyElements();
    }
    public __resetStateVarsOnReuse__Internal(params: Object): void {
    }
}
