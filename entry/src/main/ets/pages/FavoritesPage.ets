import { MailAccount, MailMessage, MailOpenParam } from '../model/MailModels';
import { AccountStore } from '../services/AccountStore';
import { MailCacheStore } from '../services/MailCacheStore';
import { MailService } from '../services/MailService';
import { MailFilterStore } from '../services/MailFilterStore';
import { MailActions } from '../services/MailActions';
import { errorMessage } from '../common/JsonUtil';
import { pushParamPage } from '../common/AppNav';
import {
  BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, FILTER_STRIP_HEIGHT, PAGE_PADDING
} from '../common/DesignSpec';
import { StateView } from '../components/StateView';
import { MailRow } from '../components/MailRow';
import { GroupPickerPanel } from '../components/GroupPickerPanel';
import { SelectionBar } from '../components/SelectionBar';

/**
 * 收藏页签：汇总所有账号缓存中已加星标的邮件。
 * 沉浸式布局：List 铺满整页、内容从标题栏下方开始并在滚动时藏入标题栏渐变模糊之下。
 */
@Component
export struct FavoritesPage {
  pathStack: NavPathStack | undefined = undefined;
  scroller: Scroller = new Scroller();
  topInset: number = 56;
  breakpoint: string = 'sm';
  @StorageLink('muyu_mailTick') @Watch('onMailChanged') mailTick: number = 0;
  @StorageLink('muyu_accountsTick') @Watch('onAccountsChanged') accountsTick: number = 0;
  @StorageLink('muyu_refreshTick') @Watch('onRefreshRequested') refreshTick: number = 0;
  @StorageLink('muyu_filterRev') @Watch('onFilterRevChanged') filterRev: number = 0;
  @State mails: Array<MailMessage> = [];
  @State refreshing: boolean = false;
  @State selectionMode: boolean = false;
  @State selectedKeys: Array<string> = [];
  @State groupSheetOpen: boolean = false;
  @State groupList: Array<string> = [];
  @State groupTargets: Array<MailMessage> = [];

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
    result.sort((a: MailMessage, b: MailMessage): number =>
      b.dateMs !== a.dateMs ? b.dateMs - a.dateMs : b.uid - a.uid);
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
      } catch (err) {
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
    } catch (err) {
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
    } catch (err) {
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

  @Builder
  overlayHeader() {
    Column() {
      Row()
        .width('100%')
        .height(this.topInset)
      if (this.selectionMode) {
        SelectionBar({
          count: this.selectedKeys.length,
          allSelected: this.allSelected(),
          onToggleAll: () => {
            this.toggleSelectAll();
          },
          onCancel: () => {
            this.exitSelection();
          }
        })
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
      Refresh({ refreshing: $$this.refreshing }) {
        List({ scroller: this.scroller, space: 8 }) {
          ListItem() {
            Row()
              .width('100%')
              .height(this.headerSpace())
          }
          if (this.mails.length === 0) {
            ListItem() {
              StateView({
                kind: 'empty',
                message: '还没有收藏邮件',
                hint: '在邮件卡片点击「更多 → 收藏邮件」，收藏的邮件会出现在这里'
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
        .contentEndOffset(this.breakpoint === 'lg' ? BOTTOM_PAD_LG : BOTTOM_PAD_PHONE)
      }
      .onRefreshing(() => {
        this.onRefresh();
      })
      .width('100%')
      .height('100%')

      this.overlayHeader()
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
