import { common } from '@kit.AbilityKit';
import { LengthMetrics, SymbolGlyphModifier, window } from '@kit.ArkUI';
import {
  HdsNavigation, HdsNavigationTitleMode, HdsTabs, HdsTabsController, ScrollEffectType, hdsMaterial
} from '@kit.UIDesignKit';
import { BreakpointObserver } from '../common/BreakpointObserver';
import { MaterialScope } from '../common/Materials';
import { NAV_ID, pushParamPage } from '../common/AppNav';
import {
  TAB_BAR_BOTTOM_MARGIN, TAB_BAR_HEIGHT, TITLE_ICON_HIT, TITLE_ICON_SIZE, TITLE_TEXT_SIZE
} from '../common/DesignSpec';
import { errorMessage } from '../common/JsonUtil';
import {
  AccountEditParam, ComposeParam, FolderOpenParam, MailAccount, MailOpenParam, SearchParam
} from '../model/MailModels';
import { AccountStore } from '../services/AccountStore';
import { MailService } from '../services/MailService';
import { MailFilterStore, SORT_NEWEST, SORT_OLDEST } from '../services/MailFilterStore';
import { InboxPage } from './InboxPage';
import { FoldersPage } from './FoldersPage';
import { FavoritesPage } from './FavoritesPage';
import { MinePage } from './MinePage';
import { ComposePage } from './ComposePage';
import { MailDetailPage } from './MailDetailPage';
import { FolderMailPage } from './FolderMailPage';
import { AccountsPage } from './AccountsPage';
import { AddAccountPage } from './AddAccountPage';
import { SettingsPage } from './SettingsPage';
import { AboutPage } from './AboutPage';
import { SearchPage } from './SearchPage';

/** 页签定义。route 非空表示入口型页签：点击后压入二级页，页签自身不承载内容。 */
class MainTab {
  label: string = '';
  icon: Resource = $r('app.media.fenlei');
  useSymbol: boolean = false;
  normalSymbol: Resource = $r('sys.symbol.envelope');
  selectedSymbol: Resource = $r('sys.symbol.envelope_fill');
  route: string = '';

  constructor(label: string, icon: Resource, useSymbol: boolean, normalSymbol: Resource,
    selectedSymbol: Resource, route: string = '') {
    this.label = label;
    this.icon = icon;
    this.useSymbol = useSymbol;
    this.normalSymbol = normalSymbol;
    this.selectedSymbol = selectedSymbol;
    this.route = route;
  }
}

const MAIN_TABS: Array<MainTab> = [
  new MainTab('首页', $r('app.media.app_logo'), true, $r('sys.symbol.envelope'), $r('sys.symbol.envelope_fill')),
  new MainTab('分类', $r('app.media.fenlei'), false, $r('sys.symbol.folder'), $r('sys.symbol.folder_fill')),
  new MainTab('收藏', $r('app.media.soucang'), false, $r('sys.symbol.star'), $r('sys.symbol.star_fill')),
  new MainTab('编辑', $r('app.media.edit'), false, $r('sys.symbol.square_and_pencil'),
    $r('sys.symbol.square_and_pencil_fill'), 'compose'),
  new MainTab('我的', $r('app.media.app_logo'), true, $r('sys.symbol.person'), $r('sys.symbol.person_fill'))
];

@Entry
@Component
struct Index {
  private pathStack: NavPathStack = new NavPathStack();
  private tabsController: HdsTabsController = new HdsTabsController();
  private scrollers: Array<Scroller> = [new Scroller(), new Scroller(), new Scroller(), new Scroller(),
    new Scroller()];
  @StorageLink('muyu_mainTab') @Watch('onTabStorageChanged') currentTab: number = 0;
  @StorageLink('muyu_mailSortMode') sortMode: string = 'newest';
  @State breakpoint: string = 'sm';
  @State materialLevel: hdsMaterial.MaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
  @State materialType: hdsMaterial.MaterialType = hdsMaterial.MaterialType.ADAPTIVE;
  @State statusBarH: number = 0;
  @State topInset: number = 56;
  @State scrollersBound: Array<Scroller> = [];
  @State intercepting: boolean = false;
  @State groupSheetOpen: boolean = false;
  @State groupSheetMode: string = 'create';
  @State groupInput: string = '';
  @State renameTarget: string = '';
  @State groupError: string = '';
  @State manageList: Array<string> = [];
  @State actionBusy: boolean = false;
  private lastRealTab: number = 0;
  private bpObserver: BreakpointObserver | undefined = undefined;

  aboutToAppear(): void {
    this.materialLevel = MaterialScope.detectLevel();
    this.materialType = MaterialScope.detectType();
    this.bpObserver = new BreakpointObserver(this.getUIContext().getMediaQuery(), (bp: string) => {
      this.breakpoint = bp;
    });
    this.bpObserver.register();
    this.syncAvoidArea();
    this.scrollersBound = this.scrollers.slice();
    if (this.currentTab < 0 || this.currentTab >= MAIN_TABS.length || MAIN_TABS[this.currentTab].route.length > 0) {
      this.currentTab = 0;
    }
    this.lastRealTab = this.currentTab;
  }

  aboutToDisappear(): void {
    if (this.bpObserver !== undefined) {
      this.bpObserver.unregister();
    }
  }

  /** 读取系统避让区，换算标题栏所需的顶部留白 */
  private syncAvoidArea(): void {
    try {
      const ctx = this.getUIContext().getHostContext() as common.UIAbilityContext;
      window.getLastWindow(ctx).then((win: window.Window) => {
        const area: window.AvoidArea = win.getWindowAvoidArea(window.AvoidAreaType.TYPE_SYSTEM);
        const sb: number = Math.round(this.getUIContext().px2vp(area.topRect.height));
        this.statusBarH = sb;
        this.topInset = sb + 56;
      }).catch(() => {
        // 取不到避让区时保留默认值
      });
    } catch (err) {
      // 保持默认顶部留白
    }
  }

  private rebindScrollable(): void {
    this.scrollersBound = this.scrollers.slice();
  }

  private handleTabChange(index: number): void {
    if (this.intercepting) {
      return;
    }
    if (index < 0 || index >= MAIN_TABS.length) {
      return;
    }
    const route: string = MAIN_TABS[index].route;
    if (route.length > 0) {
      const backIndex: number = this.lastRealTab;
      this.intercepting = true;
      this.pathStack.pushPathByName(route, '');
      this.currentTab = backIndex;
      try {
        this.tabsController.changeIndex(backIndex);
      } catch (err) {
        // 忽略：lg 布局下控制器可能不生效
      }
      setTimeout(() => {
        this.intercepting = false;
      }, 60);
      return;
    }
    this.lastRealTab = index;
    this.currentTab = index;
    this.rebindScrollable();
  }

  private onTabStorageChanged(propName: string): void {
    if (this.intercepting) {
      return;
    }
    const index: number = this.currentTab;
    if (index < 0 || index >= MAIN_TABS.length || MAIN_TABS[index].route.length > 0) {
      this.currentTab = this.lastRealTab;
      return;
    }
    if (index === this.lastRealTab) {
      return;
    }
    this.lastRealTab = index;
    try {
      this.tabsController.changeIndex(index);
    } catch (err) {
      // 忽略：lg 布局下控制器可能不生效
    }
    this.rebindScrollable();
  }

  private tabBarStyle(tab: MainTab): BottomTabBarStyle {
    let style: BottomTabBarStyle;
    if (tab.useSymbol) {
      style = new BottomTabBarStyle({
        normal: new SymbolGlyphModifier(tab.normalSymbol).fontColor([$r('app.color.text_tertiary')]),
        selected: new SymbolGlyphModifier(tab.selectedSymbol).fontColor([$r('app.color.brand_primary')])
      }, tab.label);
    } else {
      style = new BottomTabBarStyle(tab.icon, tab.label)
        .iconStyle({
          selectedColor: $r('app.color.brand_primary'),
          unselectedColor: $r('app.color.text_tertiary')
        });
    }
    return style.labelStyle({
      selectedColor: $r('app.color.brand_primary'),
      unselectedColor: $r('app.color.text_tertiary')
    });
  }

  private composeParamOf(param: Object): ComposeParam {
    if (param instanceof ComposeParam) {
      return param as ComposeParam;
    }
    return new ComposeParam('', '', '', '');
  }

  private mailParamOf(param: Object): MailOpenParam {
    if (param instanceof MailOpenParam) {
      return param as MailOpenParam;
    }
    return new MailOpenParam('', 'INBOX', 0);
  }

  private folderParamOf(param: Object): FolderOpenParam {
    if (param instanceof FolderOpenParam) {
      return param as FolderOpenParam;
    }
    return new FolderOpenParam('', 'INBOX', '收件箱');
  }

  private accountEditParamOf(param: Object): string {
    if (param instanceof AccountEditParam) {
      return (param as AccountEditParam).accountId;
    }
    if (typeof param === 'string') {
      return param as string;
    }
    return '';
  }

  private searchParamOf(param: Object): SearchParam {
    if (param instanceof SearchParam) {
      return param as SearchParam;
    }
    return new SearchParam('');
  }

  private toast(message: string): void {
    try {
      this.getUIContext().getPromptAction().showToast({ message: message, duration: 2000 });
    } catch (err) {
      // 忽略提示失败
    }
  }

  private async markAllRead(): Promise<void> {
    const account: MailAccount | undefined = AccountStore.currentAccount();
    if (account === undefined) {
      this.toast('请先添加邮箱账号');
      return;
    }
    if (this.actionBusy) {
      return;
    }
    this.actionBusy = true;
    try {
      const count: number = await MailService.markAllRead(account, 'INBOX');
      this.toast(count > 0 ? '已将 ' + count + ' 封邮件标为已读' : '没有未读邮件');
    } catch (err) {
      this.toast(errorMessage(err));
    } finally {
      this.actionBusy = false;
    }
  }

  private confirmDeleteAll(): void {
    const account: MailAccount | undefined = AccountStore.currentAccount();
    if (account === undefined) {
      this.toast('请先添加邮箱账号');
      return;
    }
    this.getUIContext().showAlertDialog({
      title: '全部删除',
      message: '将永久删除当前账号收件箱内未收藏且未分组的邮件；收藏或已分组的邮件会自动保留。此操作无法撤销。',
      autoCancel: true,
      primaryButton: {
        value: '取消',
        action: () => {
        }
      },
      secondaryButton: {
        value: '全部删除',
        fontColor: $r('app.color.danger'),
        action: () => {
          this.deleteAll(account);
        }
      }
    });
  }

  private async deleteAll(account: MailAccount): Promise<void> {
    if (this.actionBusy) {
      return;
    }
    this.actionBusy = true;
    try {
      const outcome = await MailService.deleteAll(account, 'INBOX');
      if (outcome.deleted > 0) {
        this.toast('已删除 ' + outcome.deleted + ' 封邮件' +
          (outcome.skipped > 0 ? '，已保留 ' + outcome.skipped + ' 封收藏/分组邮件' : ''));
      } else if (outcome.skipped > 0) {
        this.toast('收藏或分组的邮件不可删除，已保留 ' + outcome.skipped + ' 封');
      } else {
        this.toast('没有可删除的邮件');
      }
    } catch (err) {
      this.toast(errorMessage(err));
    } finally {
      this.actionBusy = false;
    }
  }

  private openGroupSheet(mode: string): void {
    this.groupSheetMode = mode;
    this.groupInput = '';
    this.groupError = '';
    this.renameTarget = '';
    this.manageList = MailFilterStore.getGroups();
    this.groupSheetOpen = true;
  }

  private closeGroupSheet(): void {
    this.groupSheetOpen = false;
    this.groupSheetMode = 'create';
    this.groupInput = '';
    this.renameTarget = '';
    this.groupError = '';
  }

  private startRename(group: string): void {
    this.renameTarget = group;
    this.groupInput = group;
    this.groupError = '';
    this.groupSheetMode = 'rename';
  }

  private submitGroupEdit(): void {
    try {
      if (this.groupSheetMode === 'rename') {
        MailFilterStore.renameGroup(this.renameTarget, this.groupInput);
        this.toast('分组已更新');
      } else {
        MailFilterStore.addGroup(this.groupInput);
        this.toast('已新建分组');
      }
      this.closeGroupSheet();
    } catch (err) {
      this.groupError = errorMessage(err);
    }
  }

  private removeGroup(group: string): void {
    MailFilterStore.removeGroup(group);
    this.manageList = MailFilterStore.getGroups();
    if (this.renameTarget === group) {
      this.renameTarget = '';
    }
    this.toast('已删除分组「' + group + '」');
  }

  @Builder
  imageIconButton(icon: Resource, label: string, action: () => void) {
    Row() {
      Image(icon)
        .width(TITLE_ICON_SIZE)
        .height(TITLE_ICON_SIZE)
        .objectFit(ImageFit.Contain)
        .fillColor($r('app.color.text_primary'))
        .draggable(false)
    }
    .width(TITLE_ICON_HIT)
    .height(TITLE_ICON_HIT)
    .justifyContent(FlexAlign.Center)
    .backgroundColor($r('app.color.title_chip_bg'))
    .backgroundBlurStyle(BlurStyle.COMPONENT_ULTRA_THIN)
    .borderRadius(TITLE_ICON_HIT / 2)
    .onClick(() => {
      action();
    })
    .accessibilityText(label)
  }

  @Builder
  moreIconButton() {
    Row() {
      Image($r('app.media.more'))
        .width(TITLE_ICON_SIZE)
        .height(TITLE_ICON_SIZE)
        .objectFit(ImageFit.Contain)
        .fillColor($r('app.color.text_primary'))
        .draggable(false)
    }
    .width(TITLE_ICON_HIT)
    .height(TITLE_ICON_HIT)
    .justifyContent(FlexAlign.Center)
    .backgroundColor($r('app.color.title_chip_bg'))
    .backgroundBlurStyle(BlurStyle.COMPONENT_ULTRA_THIN)
    .borderRadius(TITLE_ICON_HIT / 2)
    .bindMenu(this.moreMenu())
    .accessibilityText('更多操作')
  }

  @Builder
  moreMenu() {
    Menu() {
      MenuItem({ content: '同步刷新' })
        .onClick(() => {
          AppStorage.setOrCreate('muyu_refreshTick', Date.now());
        })
      MenuItem({ content: '快捷切换' })
        .onClick(() => {
          pushParamPage(this.pathStack, 'accounts', new AccountEditParam(''));
        })
      MenuItem({ content: '一键已读' })
        .onClick(() => {
          this.markAllRead();
        })
      MenuItem({ content: '新建分组' })
        .onClick(() => {
          this.openGroupSheet('create');
        })
      MenuItem({ content: '编辑分组' })
        .onClick(() => {
          this.openGroupSheet('manage');
        })
      MenuItem({ content: '时久在前' })
        .selected(this.sortMode === SORT_OLDEST)
        .selectIcon(true)
        .onClick(() => {
          MailFilterStore.setSortMode(SORT_OLDEST);
        })
      MenuItem({ content: '时新在前' })
        .selected(this.sortMode === SORT_NEWEST)
        .selectIcon(true)
        .onClick(() => {
          MailFilterStore.setSortMode(SORT_NEWEST);
        })
      MenuItem({ content: '全部删除' })
        .contentFontColor($r('app.color.danger'))
        .onClick(() => {
          this.confirmDeleteAll();
        })
    }
    .font({ size: 15, weight: FontWeight.Regular })
    .fontColor($r('app.color.text_primary'))
  }

  @Builder
  groupEditPanel() {
    Column({ space: 12 }) {
      Row() {
        Text(this.groupSheetMode === 'rename' ? '编辑分组' : '新建分组')
          .fontSize(18)
          .fontWeight(FontWeight.Bold)
          .fontColor($r('app.color.text_primary'))
          .layoutWeight(1)
        Row() {
          SymbolGlyph($r('sys.symbol.xmark'))
            .fontSize(18)
            .fontColor([$r('app.color.text_secondary')])
        }
        .width(32)
        .height(32)
        .justifyContent(FlexAlign.Center)
        .backgroundColor($r('app.color.bg_field'))
        .borderRadius(16)
        .onClick(() => {
          this.closeGroupSheet();
        })
        .accessibilityText('关闭')
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)

      Text(this.groupSheetMode === 'rename' ? '修改分组名称后，该分组下的筛选结果会同步更新。' : '新分组会出现在首页筛选条中，用于分类查看邮件。')
        .fontSize(12)
        .fontColor($r('app.color.text_secondary'))
        .width('100%')

      TextInput({ placeholder: '输入分组名称', text: this.groupInput })
        .height(42)
        .fontSize(14)
        .fontColor($r('app.color.text_primary'))
        .placeholderColor($r('app.color.text_tertiary'))
        .backgroundColor($r('app.color.bg_field'))
        .borderRadius(12)
        .padding({ left: 14, right: 14 })
        .maxLength(12)
        .onChange((value: string) => {
          this.groupInput = value;
          this.groupError = '';
        })

      if (this.groupError.length > 0) {
        Text(this.groupError)
          .fontSize(11)
          .fontColor($r('app.color.danger'))
          .width('100%')
      }

      Row({ space: 12 }) {
        Button('取消')
          .type(ButtonType.Capsule)
          .height(40)
          .layoutWeight(1)
          .backgroundColor($r('app.color.bg_field'))
          .fontColor($r('app.color.text_primary'))
          .onClick(() => {
            this.closeGroupSheet();
          })
        Button(this.groupSheetMode === 'rename' ? '保存' : '新建')
          .type(ButtonType.Capsule)
          .height(40)
          .layoutWeight(1)
          .backgroundColor($r('app.color.brand_primary'))
          .fontColor($r('app.color.text_on_brand'))
          .onClick(() => {
            this.submitGroupEdit();
          })
      }
      .width('100%')
    }
    .width('100%')
    .padding({ left: 20, right: 20, top: 18, bottom: 24 })
  }

  @Builder
  groupManagePanel() {
    Column({ space: 12 }) {
      Row() {
        Text('编辑分组')
          .fontSize(18)
          .fontWeight(FontWeight.Bold)
          .fontColor($r('app.color.text_primary'))
          .layoutWeight(1)
        Row() {
          SymbolGlyph($r('sys.symbol.xmark'))
            .fontSize(18)
            .fontColor([$r('app.color.text_secondary')])
        }
        .width(32)
        .height(32)
        .justifyContent(FlexAlign.Center)
        .backgroundColor($r('app.color.bg_field'))
        .borderRadius(16)
        .onClick(() => {
          this.closeGroupSheet();
        })
        .accessibilityText('关闭')
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)

      if (this.manageList.length === 0) {
        Text('还没有分组，点击下方新建一个。')
          .fontSize(12)
          .fontColor($r('app.color.text_secondary'))
          .width('100%')
          .padding({ top: 8, bottom: 8 })
      } else {
        Column() {
          ForEach(this.manageList, (group: string) => {
            Row({ space: 8 }) {
              Text(group)
                .fontSize(14)
                .fontColor($r('app.color.text_primary'))
                .layoutWeight(1)
                .maxLines(1)
                .textOverflow({ overflow: TextOverflow.Ellipsis })
                .onClick(() => {
                  this.startRename(group);
                })
              Row() {
                SymbolGlyph($r('sys.symbol.pencil_line'))
                  .fontSize(16)
                  .fontColor([$r('app.color.text_secondary')])
              }
              .width(32)
              .height(32)
              .justifyContent(FlexAlign.Center)
              .onClick(() => {
                this.startRename(group);
              })
              .accessibilityText('重命名分组')

              Row() {
                SymbolGlyph($r('sys.symbol.trash'))
                  .fontSize(16)
                  .fontColor([$r('app.color.danger')])
              }
              .width(32)
              .height(32)
              .justifyContent(FlexAlign.Center)
              .onClick(() => {
                this.removeGroup(group);
              })
              .accessibilityText('删除分组')
            }
            .width('100%')
            .height(48)
            .padding({ left: 4, right: 4 })
          }, (group: string) => group)
        }
        .width('100%')
      }

      Row({ space: 12 }) {
        Button('新建分组')
          .type(ButtonType.Capsule)
          .height(40)
          .layoutWeight(1)
          .backgroundColor($r('app.color.brand_primary'))
          .fontColor($r('app.color.text_on_brand'))
          .onClick(() => {
            this.openGroupSheet('create');
          })
        Button('完成')
          .type(ButtonType.Capsule)
          .height(40)
          .layoutWeight(1)
          .backgroundColor($r('app.color.bg_field'))
          .fontColor($r('app.color.text_primary'))
          .onClick(() => {
            this.closeGroupSheet();
          })
      }
      .width('100%')
    }
    .width('100%')
    .padding({ left: 20, right: 20, top: 18, bottom: 24 })
  }

  @Builder
  groupSheetContent() {
    if (this.groupSheetMode === 'manage') {
      this.groupManagePanel()
    } else {
      this.groupEditPanel()
    }
  }

  @Builder
  titleBarContent() {
    Row() {
      Text(MAIN_TABS[this.currentTab].label)
        .fontSize(TITLE_TEXT_SIZE)
        .fontWeight(FontWeight.Medium)
        .fontColor($r('app.color.text_primary'))
        .maxLines(1)
        .textOverflow({ overflow: TextOverflow.Ellipsis })
        .margin({ left: 2 })

      Blank()

      Row({ space: 8 }) {
        this.moreIconButton()
        this.imageIconButton($r('app.media.search'), '搜索邮件', () => {
          pushParamPage(this.pathStack, 'search', new SearchParam(''));
        })
      }
    }
    .width('100%')
    .height(TITLE_ICON_HIT)
    .padding({ left: 16, right: 8 })
    .alignItems(VerticalAlign.Center)
  }

  @Builder
  tabContents() {
    TabContent() {
      InboxPage({
        pathStack: this.pathStack,
        scroller: this.scrollers[0],
        topInset: this.topInset,
        breakpoint: this.breakpoint
      })
    }
    .tabBar(this.tabBarStyle(MAIN_TABS[0]))

    TabContent() {
      FoldersPage({
        pathStack: this.pathStack,
        scroller: this.scrollers[1],
        topInset: this.topInset,
        breakpoint: this.breakpoint
      })
    }
    .tabBar(this.tabBarStyle(MAIN_TABS[1]))

    TabContent() {
      FavoritesPage({
        pathStack: this.pathStack,
        scroller: this.scrollers[2],
        topInset: this.topInset,
        breakpoint: this.breakpoint
      })
    }
    .tabBar(this.tabBarStyle(MAIN_TABS[2]))

    TabContent() {
      // 入口型页签：内容恒为空，点击即压入二级写邮件页
      Column()
        .width('100%')
        .height('100%')
    }
    .tabBar(this.tabBarStyle(MAIN_TABS[3]))

    TabContent() {
      MinePage({
        pathStack: this.pathStack,
        scroller: this.scrollers[4],
        topInset: this.topInset,
        statusBarH: this.statusBarH,
        breakpoint: this.breakpoint
      })
    }
    .tabBar(this.tabBarStyle(MAIN_TABS[4]))
  }

  @Builder
  pageMap(name: string, param: Object) {
    if (name === 'compose') {
      ComposePage({
        pathStack: this.pathStack,
        param: this.composeParamOf(param)
      })
    } else if (name === 'mailDetail') {
      MailDetailPage({
        pathStack: this.pathStack,
        param: this.mailParamOf(param)
      })
    } else if (name === 'folderMail') {
      FolderMailPage({
        pathStack: this.pathStack,
        param: this.folderParamOf(param),
        breakpoint: this.breakpoint,
        statusBarH: this.statusBarH
      })
    } else if (name === 'search') {
      SearchPage({
        pathStack: this.pathStack,
        param: this.searchParamOf(param)
      })
    } else if (name === 'accounts') {
      AccountsPage({
        pathStack: this.pathStack
      })
    } else if (name === 'addAccount') {
      AddAccountPage({
        pathStack: this.pathStack,
        accountId: this.accountEditParamOf(param)
      })
    } else if (name === 'settings') {
      SettingsPage({
        pathStack: this.pathStack
      })
    } else if (name === 'about') {
      AboutPage({
        pathStack: this.pathStack
      })
    }
  }

  build() {
    Stack() {
      HdsNavigation(this.pathStack) {
        if (this.breakpoint === 'lg') {
          HdsTabs({ controller: this.tabsController }) {
            this.tabContents()
          }
          .vertical(true)
          .barFloatingStyle({
            systemMaterialEffect: {
              materialType: this.materialType,
              materialLevel: this.materialLevel
            }
          })
          .onChange((index: number) => {
            this.handleTabChange(index);
          })
        } else {
          HdsTabs({ controller: this.tabsController }) {
            this.tabContents()
          }
          .barOverlap(true)
          .vertical(false)
          .barPosition(BarPosition.End)
          .barHeight(TAB_BAR_HEIGHT)
          .barFloatingStyle({
            barBottomMargin: TAB_BAR_BOTTOM_MARGIN,
            systemMaterialEffect: {
              materialType: this.materialType,
              materialLevel: this.materialLevel
            }
          })
          .onChange((index: number) => {
            this.handleTabChange(index);
          })
        }
      }
      .titleBar({
        content: {
          title: { mainTitle: '' },
          stackBuilder: () => {
            this.titleBarContent();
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
            materialType: this.materialType,
            materialLevel: this.materialLevel
          }
        },
        avoidLayoutSafeArea: false,
        enableComponentSafeArea: false
      })
      .bindToScrollable(this.scrollersBound)
      .id(NAV_ID)
      .hideBackButton(true)
      .titleMode(HdsNavigationTitleMode.MINI)
      .mode(NavigationMode.Stack)
      .navDestination(this.pageMap)
      .ignoreLayoutSafeArea([LayoutSafeAreaType.SYSTEM], [LayoutSafeAreaEdge.TOP])
      .backgroundColor($r('app.color.bg_page'))
    }
    .alignContent(Alignment.TopStart)
    .width('100%')
    .height('100%')
    .backgroundColor($r('app.color.bg_page'))
    .expandSafeArea([SafeAreaType.SYSTEM], [SafeAreaEdge.TOP, SafeAreaEdge.BOTTOM])
    .bindSheet($$this.groupSheetOpen, this.groupSheetContent(), {
      height: SheetSize.FIT_CONTENT,
      dragBar: false,
      backgroundColor: $r('app.color.bg_page'),
      onWillDismiss: () => {
        this.closeGroupSheet();
      }
    })
  }
}