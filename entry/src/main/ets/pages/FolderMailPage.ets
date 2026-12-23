import { LengthMetrics } from '@kit.ArkUI';
import { HdsNavDestination, ScrollEffectType, hdsMaterial } from '@kit.UIDesignKit';
import { MaterialScope } from '../common/Materials';
import {
  BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, FILTER_STRIP_HEIGHT, PAGE_PADDING, TITLE_BAR_HEIGHT
} from '../common/DesignSpec';
import { errorMessage } from '../common/JsonUtil';
import { MailAccount, FolderOpenParam, MailMessage, MailOpenParam } from '../model/MailModels';
import { AccountStore } from '../services/AccountStore';
import { MailCacheStore } from '../services/MailCacheStore';
import { MailService } from '../services/MailService';
import { MailFilterStore } from '../services/MailFilterStore';
import { MailActions } from '../services/MailActions';
import { pushParamPage } from '../common/AppNav';
import { StateView } from '../components/StateView';
import { MailRow } from '../components/MailRow';
import { GroupPickerPanel } from '../components/GroupPickerPanel';
import { SelectionBar } from '../components/SelectionBar';

const STALE_MS: number = 5 * 60 * 1000;
const ERROR_BANNER_HEIGHT: number = 36;

/**
 * 某个文件夹的邮件列表二级页（收件箱之外的自定义文件夹/已发送等）。
 * 沉浸式布局：HdsNavDestination 忽略系统安全区，List 延伸到标题栏下方，首个列表项让出状态栏 + 标题栏高度。
 */
@Component
export struct FolderMailPage {
  pathStack: NavPathStack | undefined = undefined;
  param: FolderOpenParam = new FolderOpenParam('', 'INBOX', '收件箱');
  breakpoint: string = 'sm';
  statusBarH: number = 0;
  @StorageLink('muyu_mailTick') @Watch('onMailChanged') mailTick: number = 0;
  @StorageLink('muyu_accountsTick') @Watch('onAccountsChanged') accountsTick: number = 0;
  @StorageLink('muyu_filterRev') @Watch('onFilterRevChanged') filterRev: number = 0;
  @State account: MailAccount | undefined = undefined;
  @State mails: Array<MailMessage> = [];
  @State loading: boolean = true;
  @State refreshing: boolean = false;
  @State syncing: boolean = false;
  @State errorText: string = '';
  @State materialLevel: hdsMaterial.MaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
  @State selectionMode: boolean = false;
  @State selectedKeys: Array<string> = [];
  @State groupSheetOpen: boolean = false;
  @State groupList: Array<string> = [];
  @State groupTargets: Array<MailMessage> = [];
  private scroller: Scroller = new Scroller();

  aboutToAppear(): void {
    this.materialLevel = MaterialScope.detectLevel();
    this.account = AccountStore.findById(this.param.accountId);
    this.reloadFromCache();
    this.autoSync();
  }

  onMailChanged(propName: string): void {
    this.reloadFromCache();
  }

  onAccountsChanged(propName: string): void {
    this.account = AccountStore.findById(this.param.accountId);
    this.reloadFromCache();
    if (this.account !== undefined) {
      this.sync(false);
    }
  }

  onFilterRevChanged(propName: string): void {
    // 分组重命名 / 删除后同步清理选中项；邮件本身不变
    if (this.selectionMode) {
      this.reloadFromCache();
    }
  }

  private reloadFromCache(): void {
    const list: Array<MailMessage> = MailCacheStore.getMails(this.param.accountId, this.param.folder);
    list.sort((a: MailMessage, b: MailMessage) =>
      b.dateMs !== a.dateMs ? b.dateMs - a.dateMs : b.uid - a.uid);
    this.mails = list;
    if (this.selectionMode) {
      const visibleKeys: Array<string> = [];
      for (const mail of list) {
        visibleKeys.push(MailFilterStore.mailKey(mail));
      }
      this.selectedKeys = this.selectedKeys.filter((key: string): boolean => visibleKeys.indexOf(key) >= 0);
      if (this.selectedKeys.length === 0) {
        this.exitSelection();
      }
    }
  }

  private autoSync(): void {
    if (this.account === undefined) {
      this.loading = false;
      this.errorText = '账号不存在或已被删除';
      return;
    }
    const cacheLast: number = MailCacheStore.get(this.param.accountId, this.param.folder).lastSync;
    if (cacheLast === 0 || this.mails.length === 0 || Date.now() - cacheLast > STALE_MS) {
      this.sync(true);
    } else {
      this.loading = false;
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
    const account: MailAccount | undefined = this.account;
    if (account === undefined) {
      this.refreshing = false;
      this.loading = false;
      return;
    }
    this.syncing = true;
    if (this.mails.length === 0) {
      this.loading = true;
    }
    try {
      const outcome = await MailService.syncFolder(account, this.param.folder);
      this.mails = outcome.mails.slice();
      this.errorText = '';
      if (!silent && outcome.added > 0) {
        this.toast('收到 ' + outcome.added + ' 封新邮件');
      }
    } catch (err) {
      this.errorText = errorMessage(err);
      if (!silent) {
        this.toast('同步失败：' + this.errorText);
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

  private topInset(): number {
    return this.statusBarH + TITLE_BAR_HEIGHT;
  }

  private errorBannerVisible(): boolean {
    return this.mails.length > 0 && this.errorText.length > 0;
  }

  private headerSpace(): number {
    return this.topInset() + 8 + (this.selectionMode ? FILTER_STRIP_HEIGHT : 0) +
      (this.errorBannerVisible() ? ERROR_BANNER_HEIGHT : 0);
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

  @Builder
  overlayHeader() {
    Column() {
      Row()
        .width('100%')
        .height(this.topInset())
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
    HdsNavDestination() {
      Stack({ alignContent: Alignment.TopStart }) {
        if (this.loading && this.mails.length === 0) {
          Column() {
            Row()
              .width('100%')
              .height(this.headerSpace())
            Column() {
              StateView({ kind: 'loading', message: '正在读取邮件…' })
            }
            .layoutWeight(1)
            .justifyContent(FlexAlign.Center)
          }
          .width('100%')
          .height('100%')
        } else if (this.mails.length === 0 && this.errorText.length > 0) {
          Column() {
            Row()
              .width('100%')
              .height(this.headerSpace())
            Column() {
              StateView({
                kind: 'error',
                message: '读取邮件失败',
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
                  .height(this.headerSpace())
              }
              if (this.mails.length === 0) {
                ListItem() {
                  StateView({ kind: 'empty', message: '这个文件夹里没有邮件', hint: '下拉刷新试试' })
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
      }
      .width('100%')
      .height('100%')
      .backgroundColor($r('app.color.bg_page'))
    }
    .titleBar({
      content: {
        title: { mainTitle: this.param.title.length > 0 ? this.param.title : '邮件列表' }
      },
      style: {
        originalStyle: {
          contentStyle: {
            titleStyle: { mainTitleColor: $r('app.color.text_primary') },
            menuStyle: { iconColor: $r('app.color.text_primary') },
            backIconStyle: { iconColor: $r('app.color.text_primary') }
          }
        },
        scrollEffectStyle: {
          contentStyle: {
            titleStyle: { mainTitleColor: $r('app.color.text_primary') },
            menuStyle: { iconColor: $r('app.color.text_primary') },
            backIconStyle: { iconColor: $r('app.color.text_primary') }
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
    })
    .hideBackButton(false)
    .bindToScrollable([this.scroller])
    .ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP, LayoutSafeAreaEdge.BOTTOM])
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
