import { LengthMetrics } from '@kit.ArkUI';
import { HdsNavDestination, ScrollEffectType, hdsMaterial } from '@kit.UIDesignKit';
import { MaterialScope } from '../common/Materials';
import { pushParamPage } from '../common/AppNav';
import { BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, PAGE_PADDING, SUBPAGE_TOP_SPACE, TITLE_CTRL_TEXT_SIZE } from '../common/DesignSpec';
import { errorMessage } from '../common/JsonUtil';
import { MailAccount, MailMessage, MailOpenParam, SearchParam } from '../model/MailModels';
import { AccountStore } from '../services/AccountStore';
import { MailCacheStore } from '../services/MailCacheStore';
import { MailFilterStore } from '../services/MailFilterStore';
import { MailActions } from '../services/MailActions';
import { MailRow } from '../components/MailRow';
import { StateView } from '../components/StateView';
import { SelectionBar } from '../components/SelectionBar';
import { GroupPickerPanel } from '../components/GroupPickerPanel';

const MAX_RESULTS: number = 100;

/**
 * 搜索页（二级页，全局路由 name = 'search'）：
 * 标题栏内为返回按钮 + 搜索栏；在当前所有账号的本地缓存邮件中按发件人 / 主题 / 摘要检索。
 */
@Component
export struct SearchPage {
  pathStack: NavPathStack | undefined = undefined;
  param: SearchParam = new SearchParam('');
  @State materialLevel: hdsMaterial.MaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
  @State keyword: string = '';
  @State results: Array<MailMessage> = [];
  @State searched: boolean = false;
  @State searching: boolean = false;
  @State errorText: string = '';
  @State selectionMode: boolean = false;
  @State selectedKeys: Array<string> = [];
  @State groupSheetOpen: boolean = false;
  @State groupList: Array<string> = [];
  @State groupTargets: Array<MailMessage> = [];
  @StorageLink('muyu_mailTick') @Watch('onMailChanged') mailTick: number = 0;
  private scroller: Scroller = new Scroller();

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
      found.sort((a: MailMessage, b: MailMessage): number =>
        b.dateMs !== a.dateMs ? b.dateMs - a.dateMs : b.uid - a.uid);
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
    } catch (err) {
      this.errorText = errorMessage(err);
      this.searched = true;
      this.results = [];
    } finally {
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
    } catch (err) {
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
    } catch (err) {
      // 忽略提示失败
    }
  }

  private rowKey(mail: MailMessage): string {
    return mail.accountId + '_' + mail.folder + '_' + mail.uid + '_' +
      (mail.unread ? 'u' : 'r') + '_' + (mail.starred ? 's' : 'n') + '_' +
      (this.selectedKeys.indexOf(MailFilterStore.mailKey(mail)) >= 0 ? '1' : '0');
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

  @Builder
  backChip() {
    Row() {
      SymbolGlyph($r('sys.symbol.chevron_backward'))
        .fontSize(20)
        .fontColor([$r('app.color.text_primary')])
    }
    .width(40)
    .height(40)
    .justifyContent(FlexAlign.Center)
    .backgroundColor($r('app.color.title_chip_bg'))
    .backgroundBlurStyle(BlurStyle.COMPONENT_ULTRA_THIN)
    .borderRadius(20)
    .margin({ right: 8 })
    .onClick(() => {
      this.back();
    })
    .accessibilityText('返回')
  }

  @Builder
  searchField() {
    Row({ space: 6 }) {
      SymbolGlyph($r('sys.symbol.magnifyingglass'))
        .fontSize(16)
        .fontColor([$r('app.color.text_tertiary')])
      TextInput({ text: this.keyword, placeholder: '搜索主题、发件人或内容' })
        .placeholderColor($r('app.color.text_tertiary'))
        .placeholderFont({ size: TITLE_CTRL_TEXT_SIZE - 1 })
        .fontSize(TITLE_CTRL_TEXT_SIZE - 1)
        .fontColor($r('app.color.text_primary'))
        .backgroundColor(Color.Transparent)
        .padding(0)
        .borderRadius(0)
        .height(34)
        .layoutWeight(1)
        .enterKeyType(EnterKeyType.Search)
        .onChange((value: string) => {
          this.keyword = value;
        })
        .onSubmit(() => {
          this.doSearch();
        })
      if (this.keyword.length > 0) {
        SymbolGlyph($r('sys.symbol.xmark_circle_fill'))
          .fontSize(15)
          .fontColor([$r('app.color.text_tertiary')])
          .onClick(() => {
            this.clearKeyword();
          })
      }
    }
    .height(36)
    .padding({ left: 12, right: 10 })
    .borderRadius(18)
    .backgroundColor($r('app.color.bg_field'))
    .backgroundBlurStyle(BlurStyle.COMPONENT_ULTRA_THIN)
    .layoutWeight(1)
    .margin({ right: 8 })
    .alignItems(VerticalAlign.Center)
  }

  @Builder
  topRow() {
    Row() {
      this.backChip()
      this.searchField()
      Text('搜索')
        .fontSize(TITLE_CTRL_TEXT_SIZE - 1)
        .fontColor($r('app.color.brand_primary'))
        .onClick(() => {
          this.doSearch();
        })
    }
    .width('100%')
    .height(56)
    .padding({ left: 12, right: 16 })
    .alignItems(VerticalAlign.Center)
  }

  build() {
    HdsNavDestination() {
      Column() {
        if (this.searched && this.results.length > 0) {
          Text('共找到 ' + this.results.length + ' 封邮件')
            .fontSize(12)
            .fontColor($r('app.color.text_tertiary'))
            .width('100%')
            .padding({ left: PAGE_PADDING + 4, right: PAGE_PADDING + 4, bottom: 6 })
        }
        if (this.searching) {
          Column() {
            StateView({ kind: 'loading', message: '正在搜索…' })
          }
          .layoutWeight(1)
          .justifyContent(FlexAlign.Center)
        } else if (!this.searched) {
          Column() {
            StateView({
              kind: 'empty',
              message: '搜索邮件',
              hint: '输入发件人、主题或摘要关键词后回车搜索'
            })
          }
          .layoutWeight(1)
          .justifyContent(FlexAlign.Center)
        } else if (this.results.length === 0) {
          Column() {
            StateView({
              kind: this.errorText.length > 0 ? 'error' : 'empty',
              message: this.errorText.length > 0 ? '搜索失败' : '没有找到相关邮件',
              hint: this.errorText.length > 0 ? this.errorText : '换个关键词试试，或在首页下拉同步最新邮件',
              onRetry: () => {
                this.doSearch();
              }
            })
          }
          .layoutWeight(1)
          .justifyContent(FlexAlign.Center)
        } else {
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
          List({ scroller: this.scroller, space: 8 }) {
            ForEach(this.results, (mail: MailMessage) => {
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
                })
              }
            }, (mail: MailMessage) => this.rowKey(mail))
          }
          .width('100%')
          .layoutWeight(1)
          .padding({ left: PAGE_PADDING, right: PAGE_PADDING, top: 2 })
          .scrollBar(BarState.Off)
          .edgeEffect(EdgeEffect.Spring, { alwaysEnabled: true })
          .contentEndOffset(BOTTOM_PAD_PHONE)
        }
      }
      .width('100%')
      .height('100%')
      .padding({ top: Math.max(SUBPAGE_TOP_SPACE - 8, 0) })
      .alignItems(HorizontalAlign.Start)
    }
    .titleBar({
      content: {
        title: { mainTitle: '' },
        stackBuilder: () => {
          this.topRow();
        }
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
    .hideBackButton(true)
    .bindToScrollable([this.scroller])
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