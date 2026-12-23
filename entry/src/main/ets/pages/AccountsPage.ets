import { LengthMetrics } from '@kit.ArkUI';
import { HdsNavDestination, ScrollEffectType, hdsMaterial } from '@kit.UIDesignKit';
import { MaterialScope } from '../common/Materials';
import { CARD_RADIUS, PAGE_PADDING, SUBPAGE_TOP_SPACE } from '../common/DesignSpec';
import { initialOf, toneColor } from '../common/MailFormat';
import { AccountEditParam, MailAccount } from '../model/MailModels';
import { AccountStore } from '../services/AccountStore';
import { MailCacheStore } from '../services/MailCacheStore';
import { MailService } from '../services/MailService';
import { pushParamPage } from '../common/AppNav';
import { StateView } from '../components/StateView';

/**
 * 邮箱账号管理页：查看、切换当前账号、编辑、删除、添加。
 */
@Component
export struct AccountsPage {
  pathStack: NavPathStack | undefined = undefined;
  @StorageLink('muyu_accountsTick') accountsTick: number = 0;
  @StorageLink('muyu_currentAccount') currentAccountId: string = '';
  @State accounts: Array<MailAccount> = [];
  @State materialLevel: hdsMaterial.MaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
  private scroller: Scroller = new Scroller();

  aboutToAppear(): void {
    this.materialLevel = MaterialScope.detectLevel();
    this.accounts = AccountStore.list();
  }

  private toast(message: string): void {
    try {
      this.getUIContext().getPromptAction().showToast({ message: message, duration: 1600 });
    } catch (err) {
      // 忽略提示失败
    }
  }

  private makeCurrent(account: MailAccount): void {
    AccountStore.setCurrent(account.id);
    AppStorage.setOrCreate('muyu_refreshTick', Date.now());
    this.toast('当前账号：' + account.email);
  }

  private confirmRemove(account: MailAccount): void {
    this.getUIContext().showAlertDialog({
      title: '删除邮箱账号',
      message: '确定删除「' + account.email + '」吗？本地缓存的邮件列表与授权码也会一并删除。',
      autoCancel: true,
      primaryButton: {
        value: '取消',
        action: () => {
        }
      },
      secondaryButton: {
        value: '删除',
        fontColor: $r('app.color.danger'),
        action: () => {
          this.remove(account);
        }
      }
    });
  }

  private async remove(account: MailAccount): Promise<void> {
    try {
      await AccountStore.removeAccount(account.id);
      MailService.invalidateFolders(account.id);
      MailCacheStore.removeAccount(account.id);
      MailService.notifyChange();
      AppStorage.setOrCreate('muyu_refreshTick', Date.now());
      this.accounts = AccountStore.list();
      this.toast('已删除 ' + account.email);
    } catch (err) {
      this.toast('删除失败');
    }
  }

  @Builder
  accountCard(account: MailAccount) {
    Column({ space: 10 }) {
      Row({ space: 10 }) {
        Row() {
          Text(initialOf(account.name, account.email))
            .fontSize(16)
            .fontWeight(FontWeight.Medium)
            .fontColor(Color.White)
        }
        .width(42)
        .height(42)
        .justifyContent(FlexAlign.Center)
        .backgroundColor(toneColor(account.email))
        .borderRadius(21)

        Column({ space: 2 }) {
          Row({ space: 6 }) {
            Text(account.name.length > 0 ? account.name : account.email)
              .fontSize(15)
              .fontWeight(FontWeight.Medium)
              .fontColor($r('app.color.text_primary'))
              .maxLines(1)
              .textOverflow({ overflow: TextOverflow.Ellipsis })
            if (account.id === this.currentAccountId) {
              Text('当前账号')
                .fontSize(10)
                .fontColor($r('app.color.brand_primary'))
                .padding({ left: 6, right: 6, top: 1, bottom: 1 })
                .backgroundColor($r('app.color.brand_tint'))
                .borderRadius(8)
            }
          }
          Text(account.email)
            .fontSize(12)
            .fontColor($r('app.color.text_secondary'))
            .maxLines(1)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
          Text('IMAP ' + account.imapHost + ':' + account.imapPort +
            (account.imapTls ? ' · SSL' : ' · 明文'))
            .fontSize(11)
            .fontColor($r('app.color.text_tertiary'))
            .maxLines(1)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
        }
        .layoutWeight(1)
        .alignItems(HorizontalAlign.Start)
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)

      Row({ space: 8 }) {
        if (account.id !== this.currentAccountId) {
          Text('设为当前')
            .fontSize(12)
            .fontColor($r('app.color.brand_primary'))
            .padding({ left: 12, right: 12, top: 6, bottom: 6 })
            .backgroundColor($r('app.color.brand_tint'))
            .borderRadius(15)
            .onClick(() => {
              this.makeCurrent(account);
            })
        }
        Text('编辑')
          .fontSize(12)
          .fontColor($r('app.color.text_secondary'))
          .padding({ left: 12, right: 12, top: 6, bottom: 6 })
          .backgroundColor($r('app.color.bg_field'))
          .borderRadius(15)
          .onClick(() => {
            pushParamPage(this.pathStack, 'addAccount', new AccountEditParam(account.id));
          })
        Blank()
        Text('删除')
          .fontSize(12)
          .fontColor($r('app.color.danger'))
          .padding({ left: 12, right: 12, top: 6, bottom: 6 })
          .backgroundColor($r('app.color.bg_field'))
          .borderRadius(15)
          .onClick(() => {
            this.confirmRemove(account);
          })
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)
    }
    .width('100%')
    .padding(14)
    .backgroundColor($r('app.color.bg_card'))
    .borderRadius(CARD_RADIUS)
    .alignItems(HorizontalAlign.Start)
  }

  build() {
    HdsNavDestination() {
      Scroll(this.scroller) {
        Column({ space: 10 }) {
          Row()
            .width('100%')
            .height(SUBPAGE_TOP_SPACE)

          if (this.accounts.length === 0) {
            StateView({
              kind: 'empty',
              message: '还没有邮箱账号',
              hint: '点击下方按钮添加 QQ 邮箱等账号'
            })
          } else {
            ForEach(this.accounts, (account: MailAccount) => {
              this.accountCard(account)
            }, (account: MailAccount) => account.id + '_' + account.email + '_' + account.name + '_' +
              (account.id === this.currentAccountId ? 'cur' : '') + '_' + account.imapHost + '_' +
              account.imapPort + '_' + (account.imapTls ? 'tls' : 'plain'))
          }

          Row({ space: 6 }) {
            SymbolGlyph($r('sys.symbol.plus'))
              .fontSize(17)
              .fontColor([$r('app.color.text_on_brand')])
            Text('添加邮箱账号')
              .fontSize(15)
              .fontWeight(FontWeight.Medium)
              .fontColor($r('app.color.text_on_brand'))
          }
          .width('100%')
          .height(48)
          .justifyContent(FlexAlign.Center)
          .backgroundColor($r('app.color.brand_primary'))
          .borderRadius(24)
          .margin({ top: 4, bottom: 24 })
          .onClick(() => {
            pushParamPage(this.pathStack, 'addAccount', new AccountEditParam(''));
          })
        }
        .width('100%')
        .padding({ left: PAGE_PADDING, right: PAGE_PADDING })
      }
      .width('100%')
      .height('100%')
      .align(Alignment.Top)
      .scrollBar(BarState.Off)
      .edgeEffect(EdgeEffect.Spring, { alwaysEnabled: true })
      .backgroundColor($r('app.color.bg_page'))
    }
    .titleBar({
      content: {
        title: { mainTitle: '邮箱账号' }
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
    .backgroundColor($r('app.color.bg_page'))
  }
}