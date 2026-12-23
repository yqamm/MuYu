import { MailAccount, MailMessage, MailOpenParam, AccountEditParam } from '../model/MailModels';
import { AccountStore } from '../services/AccountStore';
import { MailCacheStore } from '../services/MailCacheStore';
import { MailService } from '../services/MailService';
import { MailFilterStore, FILTER_ALL } from '../services/MailFilterStore';
import { MailActions } from '../services/MailActions';
import { errorMessage } from '../common/JsonUtil';
import { pushParamPage } from '../common/AppNav';
import {
  BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, FILTER_STRIP_HEIGHT, PAGE_PADDING
} from '../common/DesignSpec';
import { StateView } from '../components/StateView';
import { MailRow } from '../components/MailRow';
import { GroupPickerPanel } from '../components/GroupPickerPanel';

const STALE_MS: number = 5 * 60 * 1000;
const FALLBACK_LABELS: Array<string> = ['全部', '已读', '未读', 'A分组', 'B分组'];
const ERROR_BANNER_HEIGHT: number = 36;

/**
 * 首页页签：当前账号的 INBOX 列表。
 * 沉浸式布局：List 铺满整页并延伸到标题栏与筛选条下方，滚动时由标题栏渐变模糊与筛选条毛玻璃承托。
 */
@Component
export struct InboxPage {
  pathStack: NavPathStack | undefined = undefined;
  scroller: Scroller = new Scroller();
  topInset: number = 56;
  breakpoint: string = 'sm';
  @StorageLink('muyu_currentAccount') @Watch('onCurrentChanged') currentAccountId: string = '';
  @StorageLink('muyu_accountsTick') @Watch('onAccountsChanged') accountsTick: number = 0;
  @StorageLink('muyu_refreshTick') @Watch('onRefreshRequested') refreshTick: number = 0;
  @StorageLink('muyu_mailTick') @Watch('onMailChanged') mailTick: number = 0;
  @StorageLink('muyu_filterKey') @Watch('onFilterChanged') filterKey: string = '';
  @StorageLink('muyu_filterRev') @Watch('onFilterRevChanged') filterRev: number = 0;
  @StorageLink('muyu_mailSortMode') @Watch('onSortChanged') sortMode: string = 'newest';
  @StorageLink('muyu_filterLabels') filterLabelsJson: string = '[]';
  @State allMails: Array<MailMessage> = [];
  @State mails: Array<MailMessage> = [];
  @State loading: boolean = false;
  @State refreshing: boolean = false;
  @State syncing: boolean = false;
  @State errorText: string = '';
  @State selectionMode: boolean = false;
  @State selectedKeys: Array<string> = [];
  @State groupSheetOpen: boolean = false;
  @State groupList: Array<string> = [];
  @State groupTargets: Array<MailMessage> = [];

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
    } catch (err) {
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
    } catch (err) {
      const message: string = errorMessage(err);
      if (this.currentAccountId === account.id) {
        this.errorText = message;
      }
      if (!silent) {
        this.toast('同步失败：' + message);
      }
    } finally {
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
    } else {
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
    } catch (err) {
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
    } catch (err) {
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

  @Builder
  noAccountView() {
    Column({ space: 14 }) {
      Stack() {
        SymbolGlyph($r('sys.symbol.envelope'))
          .fontSize(44)
          .fontColor([$r('app.color.brand_primary')])
      }
      .width(88)
      .height(88)
      .borderRadius(24)
      .backgroundColor($r('app.color.brand_tint'))

      Text('还没有邮箱账号')
        .fontSize(18)
        .fontWeight(FontWeight.Medium)
        .fontColor($r('app.color.text_primary'))
      Text('添加 QQ 邮箱、163 邮箱或自定义 IMAP 账号\n即可开始收取邮件')
        .fontSize(13)
        .fontColor($r('app.color.text_secondary'))
        .textAlign(TextAlign.Center)
        .lineHeight(20)
      Row() {
        Text('添加邮箱账号')
          .fontSize(15)
          .fontColor($r('app.color.text_on_brand'))
      }
      .padding({ left: 24, right: 24, top: 11, bottom: 11 })
      .borderRadius(22)
      .backgroundColor($r('app.color.brand_primary'))
      .margin({ top: 4 })
      .onClick(() => {
        pushParamPage(this.pathStack, 'addAccount', new AccountEditParam(''));
      })
    }
    .width('100%')
    .layoutWeight(1)
    .justifyContent(FlexAlign.Center)
    .padding({ left: 32, right: 32, bottom: 60 })
  }

  /** 标题栏下方的分类筛选条：半透明玻璃底 + 横向 List 胶囊 */
  @Builder
  filterStrip() {
    Column() {
      List({ space: 8 }) {
        ForEach(this.filterLabels(), (label: string) => {
          ListItem() {
            Text(label)
              .fontSize(13)
              .fontWeight(this.activeLabel() === label ? FontWeight.Medium : FontWeight.Regular)
              .fontColor(this.activeLabel() === label ?
                $r('app.color.brand_primary') : $r('app.color.text_secondary'))
              .padding({ left: 13, right: 13, top: 6, bottom: 6 })
              .backgroundColor(this.activeLabel() === label ?
                $r('app.color.brand_tint') : $r('app.color.title_chip_bg'))
              .borderRadius(16)
              .border({
                width: 1,
                color: this.activeLabel() === label ? $r('app.color.brand_line') : $r('app.color.divider')
              })
              .onClick(() => {
                this.selectFilter(label);
              })
          }
        }, (label: string) => label + (this.activeLabel() === label ? '_active' : '_normal'))
      }
      .listDirection(Axis.Horizontal)
      .scrollBar(BarState.Off)
      .edgeEffect(EdgeEffect.None)
      .width('100%')
      .height(34)
      .padding({ left: PAGE_PADDING, right: PAGE_PADDING })
    }
    .width('100%')
    .height(FILTER_STRIP_HEIGHT)
    .justifyContent(FlexAlign.Center)
  }

  @Builder
  selectionBar() {
    Row({ space: 14 }) {
      Text('已选 ' + this.selectedKeys.length + ' 封')
        .fontSize(13)
        .fontWeight(FontWeight.Medium)
        .fontColor($r('app.color.text_primary'))
      Blank()
      Text(this.allSelected() ? '取消全选' : '全选')
        .fontSize(13)
        .fontColor($r('app.color.brand_primary'))
        .onClick(() => {
          this.toggleSelectAll();
        })
      Text('取消')
        .fontSize(13)
        .fontColor($r('app.color.text_secondary'))
        .onClick(() => {
          this.exitSelection();
        })
    }
    .width('100%')
    .height(FILTER_STRIP_HEIGHT)
    .padding({ left: PAGE_PADDING + 4, right: PAGE_PADDING + 4 })
    .backgroundColor($r('app.color.title_chip_bg'))
    .backgroundBlurStyle(BlurStyle.COMPONENT_THICK)
    .alignItems(VerticalAlign.Center)
  }

  @Builder
  errorBanner() {
    Row({ space: 6 }) {
      SymbolGlyph($r('sys.symbol.exclamationmark_circle'))
        .fontSize(15)
        .fontColor([$r('app.color.danger')])
      Text('同步失败：' + this.errorText)
        .fontSize(12)
        .fontColor($r('app.color.danger'))
        .maxLines(1)
        .textOverflow({ overflow: TextOverflow.Ellipsis })
        .layoutWeight(1)
      Text('重试')
        .fontSize(12)
        .fontWeight(FontWeight.Medium)
        .fontColor($r('app.color.brand_primary'))
    }
    .width('100%')
    .height(ERROR_BANNER_HEIGHT)
    .padding({ left: PAGE_PADDING, right: PAGE_PADDING })
    .backgroundColor($r('app.color.title_chip_bg'))
    .backgroundBlurStyle(BlurStyle.COMPONENT_THIN)
    .onClick(() => {
      this.errorText = '';
      this.sync(false);
    })
  }

  /** 浮在滚动列表之上的头部：标题栏留白 + 筛选/多选条 + 错误提示 */
  @Builder
  overlayHeader() {
    Column() {
      Row()
        .width('100%')
        .height(this.topInset)
      if (this.selectionMode) {
        this.selectionBar()
      } else {
        this.filterStrip()
      }
      if (this.errorBannerVisible()) {
        this.errorBanner()
      }
    }
    .width('100%')
  }

  @Builder
  groupSheetContent() {
    GroupPickerPanel({
      groups: this.groupList,
      onPick: (group: string) => {
        this.pickGroup(group);
      },
      onClose: () => {
        this.groupSheetOpen = false;
      }
    })
  }

  build() {
    Stack({ alignContent: Alignment.TopStart }) {
      if (this.currentAccountId.length === 0) {
        Column() {
          Row()
            .width('100%')
            .height(this.topInset)
          this.noAccountView()
        }
        .width('100%')
        .height('100%')
      } else if (this.loading && this.allMails.length === 0) {
        Column() {
          Row()
            .width('100%')
            .height(this.staticSpacer())
          Column() {
            StateView({ kind: 'loading', message: '正在收取邮件…' })
          }
          .layoutWeight(1)
          .justifyContent(FlexAlign.Center)
        }
        .width('100%')
        .height('100%')
      } else if (this.allMails.length === 0 && this.errorText.length > 0) {
        Column() {
          Row()
            .width('100%')
            .height(this.staticSpacer())
          Column() {
            StateView({
              kind: 'error',
              message: '收取邮件失败',
              hint: this.errorText,
              onRetry: () => {
                this.errorText = '';
                this.sync(false);
              }
            })
          }
          .layoutWeight(1)
          .justifyContent(FlexAlign.Center)
        }
        .width('100%')
        .height('100%')
      } else {
        Refresh({ refreshing: $$this.refreshing }) {
          List({ scroller: this.scroller, space: 8 }) {
            ListItem() {
              Row()
                .width('100%')
                .height(this.staticSpacer())
            }

            if (this.mails.length === 0) {
              ListItem() {
                StateView({
                  kind: 'empty',
                  message: this.emptyTitle(),
                  hint: this.emptyHint()
                })
              }
            }
            ForEach(this.mails, (mail: MailMessage) => {
              ListItem() {
                MailRow({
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
                })
              }
            }, (mail: MailMessage) => this.rowKey(mail))
          }
          .width('100%')
          .height('100%')
          .padding({ left: PAGE_PADDING, right: PAGE_PADDING })
          .scrollBar(BarState.Off)
          .edgeEffect(EdgeEffect.Spring, { alwaysEnabled: true })
          .contentEndOffset(this.bottomPad())
        }
        .onRefreshing(() => {
          this.onRefresh();
        })
        .width('100%')
        .height('100%')

        this.overlayHeader()
      }
    }
    .width('100%')
    .height('100%')
    .backgroundColor($r('app.color.bg_page'))
    .bindSheet($$this.groupSheetOpen, this.groupSheetContent(), {
      height: SheetSize.FIT_CONTENT,
      dragBar: false,
      backgroundColor: $r('app.color.bg_page'),
      onWillDismiss: () => {
        this.groupSheetOpen = false;
        this.groupTargets = [];
      }
    })
  }
}
