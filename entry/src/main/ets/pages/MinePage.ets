import { AccountEditParam, ComposeParam, MailAccount } from '../model/MailModels';
import { AccountStore } from '../services/AccountStore';
import { MailCacheStore } from '../services/MailCacheStore';
import { pushParamPage } from '../common/AppNav';
import {
  BOTTOM_PAD_LG, BOTTOM_PAD_PHONE, CARD_RADIUS, MINE_AVATAR_SIZE, MINE_COVER_HEIGHT, PAGE_PADDING
} from '../common/DesignSpec';
import { initialOf, toneColor } from '../common/MailFormat';
import { AppVersion } from '../common/AppVersion';

/** 资料卡压在封面下沿内的抬升量 */
const CARD_LIFT: number = 56;

/**
 * 「我的」页签：封面 + 账号资料卡 + 统计 / 快捷入口 / 设置入口。
 * 账号列表与账号管理入口统一收进「我的 → 邮箱设置 → 账号管理」。
 */
@Component
export struct MinePage {
  pathStack: NavPathStack | undefined = undefined;
  scroller: Scroller = new Scroller();
  topInset: number = 56;
  statusBarH: number = 0;
  breakpoint: string = 'sm';
  @StorageLink('muyu_accountsTick') @Watch('reload') accountsTick: number = 0;
  @StorageLink('muyu_currentAccount') @Watch('reload') currentAccountId: string = '';
  @StorageLink('muyu_mailTick') @Watch('reload') mailTick: number = 0;

  @State hasAccount: boolean = false;
  @State accountCount: number = 0;
  @State starCount: number = 0;
  @State inboxCount: number = 0;
  @State displayName: string = '未登录';
  @State subLine: string = '前往「我的 → 邮箱设置 → 账号管理」添加邮箱账号';
  @State serverLine: string = '支持 QQ 邮箱 / 163 / 126 / Gmail / 自定义 IMAP + SMTP';
  @State avatarInitial: string = '沐';
  @State avatarColor: ResourceColor = $r('app.color.brand_primary');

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
    } else {
      this.hasAccount = false;
      this.displayName = '未登录';
      this.subLine = '前往「我的 → 邮箱设置 → 账号管理」添加邮箱账号';
      this.serverLine = '支持 QQ 邮箱 / 163 / 126 / Gmail / 自定义 IMAP + SMTP';
      this.inboxCount = 0;
      this.avatarInitial = '沐';
      this.avatarColor = $r('app.color.brand_primary');
    }
  }

  private toast(message: string): void {
    try {
      this.getUIContext().getPromptAction().showToast({ message: message, duration: 1600 });
    } catch (err) {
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

  @Builder
  coverLayer() {
    Stack({ alignContent: Alignment.TopStart }) {
      Column()
        .width('100%')
        .height('100%')
        .linearGradient({
          angle: 135,
          colors: [
            [$r('app.color.brand_tint'), 0.0],
            [$r('app.color.brand_soft'), 0.55],
            [$r('app.color.brand_primary'), 1.0]
          ]
        })
    }
    .width('100%')
    .height(this.coverHeight())
    .clip(true)
  }

  // ---------- 资料卡 ----------

  @Builder
  profileCard() {
    Row() {
      Row({ space: 12 }) {
        Stack() {
          if (this.hasAccount) {
            Text(this.avatarInitial)
              .fontSize(34)
              .fontWeight(FontWeight.Medium)
              .fontColor(Color.White)
          } else {
            Image($r('app.media.app_logo'))
              .width(MINE_AVATAR_SIZE)
              .height(MINE_AVATAR_SIZE)
              .objectFit(ImageFit.Cover)
              .draggable(false)
          }
          Row()
            .width('100%')
            .height('100%')
            .borderRadius(MINE_AVATAR_SIZE / 2)
            .border({ width: 2, color: $r('app.color.bg_card') })
        }
        .width(MINE_AVATAR_SIZE)
        .height(MINE_AVATAR_SIZE)
        .borderRadius(MINE_AVATAR_SIZE / 2)
        .backgroundColor(this.avatarColor)
        .clip(true)

        Column() {
          Row({ space: 6 }) {
            Text(this.displayName)
              .fontSize(19)
              .fontWeight(FontWeight.Medium)
              .fontColor($r('app.color.text_primary'))
              .maxLines(1)
              .textOverflow({ overflow: TextOverflow.Ellipsis })
              .constraintSize({ maxWidth: '72%' })
            Text(this.hasAccount ? '当前账号' : '未登录')
              .fontSize(10)
              .fontColor(this.hasAccount ? $r('app.color.brand_primary') : $r('app.color.text_secondary'))
              .padding({ left: 7, right: 7, top: 2, bottom: 2 })
              .backgroundColor(this.hasAccount ? $r('app.color.brand_tint') : $r('app.color.bg_field'))
              .borderRadius(9)
          }
          .width('100%')
          .height(24)
          .alignItems(VerticalAlign.Center)

          Row({ space: 14 }) {
            Text('邮箱账号 ' + this.accountCount + ' 个')
              .fontSize(13)
              .fontColor($r('app.color.text_secondary'))
            Text('收藏 ' + this.starCount + ' 封')
              .fontSize(13)
              .fontColor($r('app.color.text_secondary'))
          }
          .width('100%')
          .height(18)
          .margin({ top: 4 })

          Text(this.subLine)
            .fontSize(12)
            .fontColor($r('app.color.text_secondary'))
            .maxLines(1)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
            .width('100%')
            .height(18)
            .margin({ top: 4 })

          Text(this.serverLine)
            .fontSize(11)
            .fontColor($r('app.color.text_tertiary'))
            .maxLines(1)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
            .width('100%')
            .height(16)
            .margin({ top: 4 })
        }
        .layoutWeight(1)
        .height(MINE_AVATAR_SIZE)
        .alignItems(HorizontalAlign.Start)
      }
      .width('100%')
      .padding(12)
      .backgroundColor($r('app.color.bg_card'))
      .backgroundBlurStyle(BlurStyle.COMPONENT_THICK)
      .borderRadius(CARD_RADIUS)
      .alignItems(VerticalAlign.Center)
      .onClick(() => {
        this.openSettings();
      })
    }
    .width('100%')
    .padding({ left: PAGE_PADDING, right: PAGE_PADDING })
  }

  // ---------- 社交 / 统计卡 ----------

  @Builder
  socialItem(value: string, label: string, action: () => void) {
    Column({ space: 4 }) {
      Text(value)
        .fontSize(16)
        .fontWeight(FontWeight.Medium)
        .fontColor($r('app.color.text_primary'))
      Text(label)
        .fontSize(11)
        .fontColor($r('app.color.text_tertiary'))
    }
    .layoutWeight(1)
    .alignItems(HorizontalAlign.Center)
    .onClick(() => {
      action();
    })
  }

  @Builder
  socialCard() {
    Row() {
      this.socialItem('' + this.inboxCount, '收件箱', () => {
        this.switchToTab(0);
      })
      Divider()
        .vertical(true)
        .height(24)
        .color($r('app.color.divider'))
      this.socialItem('' + this.starCount, '收藏邮件', () => {
        this.switchToTab(2);
      })
      Divider()
        .vertical(true)
        .height(24)
        .color($r('app.color.divider'))
      this.socialItem('' + this.accountCount, '邮箱账号', () => {
        this.openSettings();
      })
    }
    .width('100%')
    .padding({ top: 14, bottom: 14 })
    .backgroundColor($r('app.color.bg_card'))
    .borderRadius(CARD_RADIUS)
    .alignItems(VerticalAlign.Center)
  }

  // ---------- 数据卡（快捷入口） ----------

  @Builder
  dataBlock(icon: Resource, label: string, action: () => void) {
    Column({ space: 8 }) {
      SymbolGlyph(icon)
        .fontSize(22)
        .fontColor([$r('app.color.brand_primary')])
      Text(label)
        .fontSize(12)
        .fontColor($r('app.color.text_secondary'))
        .maxLines(1)
    }
    .layoutWeight(1)
    .padding({ top: 14, bottom: 14 })
    .onClick(() => {
      action();
    })
  }

  @Builder
  dataCard() {
    Row() {
      this.dataBlock($r('sys.symbol.square_and_pencil'), '写邮件', () => {
        this.openCompose();
      })
      this.dataBlock($r('sys.symbol.star'), '我的收藏', () => {
        this.switchToTab(2);
      })
      this.dataBlock($r('sys.symbol.folder'), '分类浏览', () => {
        this.switchToTab(1);
      })
      this.dataBlock($r('sys.symbol.arrow_clockwise'), '同步刷新', () => {
        this.refreshMail();
      })
    }
    .width('100%')
    .backgroundColor($r('app.color.bg_card'))
    .borderRadius(CARD_RADIUS)
    .alignItems(VerticalAlign.Center)
  }

  // ---------- 设置卡 ----------

  @Builder
  settingsRow(icon: Resource, label: string, isLast: boolean, action: () => void) {
    Column() {
      Row({ space: 10 }) {
        SymbolGlyph(icon)
          .fontSize(20)
          .fontColor([$r('app.color.text_secondary')])
        Text(label)
          .fontSize(14)
          .fontColor($r('app.color.text_primary'))
          .layoutWeight(1)
        SymbolGlyph($r('sys.symbol.chevron_right'))
          .fontSize(16)
          .fontColor([$r('app.color.text_tertiary')])
      }
      .width('100%')
      .height(48)
      .padding({ left: 14, right: 14 })
      .alignItems(VerticalAlign.Center)

      if (!isLast) {
        Divider()
          .color($r('app.color.divider'))
          .strokeWidth(0.5)
          .margin({ left: 44 })
      }
    }
    .width('100%')
    .onClick(() => {
      action();
    })
  }

  @Builder
  settingsCard() {
    Column() {
      this.settingsRow($r('sys.symbol.gearshape'), '邮箱设置', false, () => {
        this.openSettings();
      })
      this.settingsRow($r('sys.symbol.info_circle'), '关于沐语', true, () => {
        pushParamPage(this.pathStack, 'about', new AccountEditParam(''));
      })
    }
    .width('100%')
    .backgroundColor($r('app.color.bg_card'))
    .borderRadius(CARD_RADIUS)
  }

  build() {
    Scroll(this.scroller) {
      Column({ space: 12 }) {
        // 封面 + 资料卡：封面贴顶（含状态栏区域），资料卡上沿压在封面下沿之内
        Stack({ alignContent: Alignment.TopStart }) {
          this.coverLayer()
          Column() {
            this.profileCard()
          }
          .width('100%')
          .position({ x: 0, y: this.coverHeight() - CARD_LIFT })
        }
        .width('100%')
        .height(this.coverHeight() + CARD_LIFT)

        Column({ space: 12 }) {
          this.socialCard()
          this.dataCard()
          this.settingsCard()

          Text('沐语 MuYu · 版本 ' + AppVersion.value())
            .fontSize(11)
            .fontColor($r('app.color.text_tertiary'))
            .width('100%')
            .textAlign(TextAlign.Center)
            .padding({ top: 4 })
        }
        .width('100%')
        .padding({ left: PAGE_PADDING, right: PAGE_PADDING })

        Row()
          .width('100%')
          .height(this.breakpoint === 'lg' ? BOTTOM_PAD_LG : BOTTOM_PAD_PHONE)
      }
      .width('100%')
    }
    .width('100%')
    .height('100%')
    .align(Alignment.Top)
    .scrollBar(BarState.Off)
    .edgeEffect(EdgeEffect.Spring, { alwaysEnabled: true })
    .backgroundColor($r('app.color.bg_page'))
  }
}