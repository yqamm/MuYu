import { AccountEditParam, FolderOpenParam, MailAccount, MailFolder } from '../model/MailModels';
import { AccountStore } from '../services/AccountStore';
import { MailService } from '../services/MailService';
import { errorMessage } from '../common/JsonUtil';
import { pushParamPage } from '../common/AppNav';
import { BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, CARD_RADIUS, PAGE_PADDING } from '../common/DesignSpec';
import { StateView } from '../components/StateView';

/**
 * 文件夹页签：列出当前账号的全部邮箱文件夹及未读数。
 */
@Component
export struct FoldersPage {
  pathStack: NavPathStack | undefined = undefined;
  scroller: Scroller = new Scroller();
  topInset: number = 56;
  breakpoint: string = 'sm';
  @StorageLink('muyu_currentAccount') @Watch('onCurrentChanged') currentAccountId: string = '';
  @StorageLink('muyu_accountsTick') @Watch('onAccountsChanged') accountsTick: number = 0;
  @StorageLink('muyu_refreshTick') @Watch('onRefreshRequested') refreshTick: number = 0;
  @State accounts: Array<MailAccount> = [];
  @State folders: Array<MailFolder> = [];
  @State loading: boolean = false;
  @State syncing: boolean = false;
  @State errorText: string = '';

  aboutToAppear(): void {
    this.accounts = AccountStore.list();
    this.ensureCurrentAccount();
    this.loadFolders(false);
  }

  onCurrentChanged(propName: string): void {
    this.ensureCurrentAccount();
    this.loadFolders(true);
  }

  onAccountsChanged(propName: string): void {
    this.accounts = AccountStore.list();
    this.ensureCurrentAccount();
    this.loadFolders(true);
  }

  onRefreshRequested(propName: string): void {
    this.loadFolders(true);
  }

  private ensureCurrentAccount(): void {
    if (this.accounts.length === 0) {
      this.currentAccountId = '';
      return;
    }
    let exists: boolean = false;
    for (const acc of this.accounts) {
      if (acc.id === this.currentAccountId) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      this.currentAccountId = this.accounts[0].id;
      AccountStore.setCurrent(this.currentAccountId);
    }
  }

  private async loadFolders(force: boolean): Promise<void> {
    if (this.syncing) {
      return;
    }
    const account: MailAccount | undefined = AccountStore.findById(this.currentAccountId);
    if (account === undefined) {
      this.folders = [];
      this.errorText = '';
      this.loading = false;
      return;
    }
    this.syncing = true;
    this.errorText = '';
    if (this.folders.length === 0) {
      this.loading = true;
    }
    try {
      const list: Array<MailFolder> = await MailService.listFolders(account, force);
      if (this.currentAccountId === account.id) {
        this.folders = list;
      }
    } catch (err) {
      this.errorText = errorMessage(err);
      if (this.folders.length === 0) {
        this.folders = [];
      }
    } finally {
      this.loading = false;
      this.syncing = false;
    }
  }

  private folderIcon(role: string): Resource {
    if (role === 'inbox') {
      return $r('sys.symbol.envelope');
    }
    if (role === 'sent') {
      return $r('sys.symbol.paperplane');
    }
    if (role === 'drafts') {
      return $r('sys.symbol.doc_text');
    }
    if (role === 'trash') {
      return $r('sys.symbol.trash');
    }
    return $r('sys.symbol.folder');
  }

  private unreadText(count: number): string {
    return count > 99 ? '99+' : '' + count;
  }

  @Builder
  folderRow(folder: MailFolder, accountId: string) {
    Row({ space: 12 }) {
      Row() {
        SymbolGlyph(this.folderIcon(folder.role))
          .fontSize(19)
          .fontColor([folder.role === 'inbox' ? $r('app.color.brand_primary') : $r('app.color.text_secondary')])
      }
      .width(38)
      .height(38)
      .justifyContent(FlexAlign.Center)
      .backgroundColor(folder.role === 'inbox' ? $r('app.color.brand_tint') : $r('app.color.bg_field'))
      .borderRadius(12)

      Column({ space: 3 }) {
        Text(folder.displayName)
          .fontSize(15)
          .fontWeight(FontWeight.Medium)
          .fontColor($r('app.color.text_primary'))
          .maxLines(1)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
        Text(folder.path)
          .fontSize(11)
          .fontColor($r('app.color.text_tertiary'))
          .maxLines(1)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
      }
      .layoutWeight(1)
      .alignItems(HorizontalAlign.Start)

      if (folder.unread > 0) {
        Text(this.unreadText(folder.unread))
          .fontSize(11)
          .fontWeight(FontWeight.Medium)
          .fontColor($r('app.color.text_on_brand'))
          .padding({ left: 7, right: 7, top: 2, bottom: 2 })
          .backgroundColor($r('app.color.brand_primary'))
          .borderRadius(10)
      }
      SymbolGlyph($r('sys.symbol.chevron_right'))
        .fontSize(14)
        .fontColor([$r('app.color.text_tertiary')])
    }
    .width('100%')
    .padding({ left: 14, right: 12, top: 12, bottom: 12 })
    .backgroundColor($r('app.color.bg_card'))
    .borderRadius(CARD_RADIUS)
    .alignItems(VerticalAlign.Center)
    .onClick(() => {
      pushParamPage(this.pathStack, 'folderMail', new FolderOpenParam(accountId, folder.path, folder.displayName));
    })
  }

  build() {
    Stack({ alignContent: Alignment.TopStart }) {
      if (this.accounts.length === 0) {
        Column() {
          Row()
            .width('100%')
            .height(this.topInset)
          Column({ space: 12 }) {
            StateView({ kind: 'empty', message: '还没有邮箱账号', hint: '请先添加一个邮箱账号' })
            Row() {
              Text('添加邮箱账号')
                .fontSize(14)
                .fontColor($r('app.color.text_on_brand'))
                .padding({ left: 22, right: 22, top: 9, bottom: 9 })
                .backgroundColor($r('app.color.brand_primary'))
                .borderRadius(20)
            }
            .onClick(() => {
              pushParamPage(this.pathStack, 'addAccount', new AccountEditParam(''));
            })
          }
          .layoutWeight(1)
          .justifyContent(FlexAlign.Center)
        }
        .width('100%')
        .height('100%')
      } else if (this.loading && this.folders.length === 0) {
        Column() {
          Row()
            .width('100%')
            .height(this.topInset)
          Column() {
            StateView({ kind: 'loading', message: '正在读取邮箱文件夹…' })
          }
          .layoutWeight(1)
          .justifyContent(FlexAlign.Center)
        }
        .width('100%')
        .height('100%')
      } else if (this.folders.length === 0 && this.errorText.length > 0) {
        Column() {
          Row()
            .width('100%')
            .height(this.topInset)
          Column() {
            StateView({
              kind: 'error',
              message: '读取文件夹失败',
              hint: this.errorText,
              onRetry: () => {
                this.loadFolders(true);
              }
            })
          }
          .layoutWeight(1)
          .justifyContent(FlexAlign.Center)
        }
        .width('100%')
        .height('100%')
      } else if (this.folders.length === 0) {
        Column() {
          Row()
            .width('100%')
            .height(this.topInset)
          Column() {
            StateView({ kind: 'empty', message: '没有找到邮箱文件夹', hint: '稍后重试' })
          }
          .layoutWeight(1)
          .justifyContent(FlexAlign.Center)
        }
        .width('100%')
        .height('100%')
      } else {
        List({ scroller: this.scroller, space: 8 }) {
          ListItem() {
            Row()
              .width('100%')
              .height(this.topInset + 8)
          }
          ForEach(this.folders, (folder: MailFolder) => {
            ListItem() {
              this.folderRow(folder, this.currentAccountId)
            }
          }, (folder: MailFolder) => folder.path + '_' + folder.unread + '_' + folder.total)
        }
        .width('100%')
        .height('100%')
        .padding({ left: PAGE_PADDING, right: PAGE_PADDING })
        .scrollBar(BarState.Off)
        .edgeEffect(EdgeEffect.Spring, { alwaysEnabled: true })
        .contentEndOffset(this.breakpoint === 'lg' ? BOTTOM_PAD_LG : BOTTOM_PAD_PHONE)
      }
    }
    .width('100%')
    .height('100%')
    .backgroundColor($r('app.color.bg_page'))
  }
}