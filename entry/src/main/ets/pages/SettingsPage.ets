import { LengthMetrics } from '@kit.ArkUI';
import { HdsNavDestination, ScrollEffectType, hdsMaterial } from '@kit.UIDesignKit';
import { MaterialScope } from '../common/Materials';
import { pushParamPage } from '../common/AppNav';
import { CARD_RADIUS, PAGE_PADDING, SUBPAGE_TOP_SPACE } from '../common/DesignSpec';
import { AccountEditParam } from '../model/MailModels';
import { MailSettings } from '../services/MailSettings';
import { MailCacheStore } from '../services/MailCacheStore';
import { MailService } from '../services/MailService';

const SIZE_OPTIONS: Array<number> = [10, 20, 30, 50];

/**
 * 邮箱设置页：每次同步数量、邮件签名、清除本地缓存。
 */
@Component
export struct SettingsPage {
  pathStack: NavPathStack | undefined = undefined;
  @State pageSize: number = 20;
  @State signature: string = '';
  @State materialLevel: hdsMaterial.MaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
  private scroller: Scroller = new Scroller();

  aboutToAppear(): void {
    this.materialLevel = MaterialScope.detectLevel();
    this.pageSize = MailSettings.pageSize();
    this.signature = MailSettings.signature();
  }

  private toast(message: string): void {
    try {
      this.getUIContext().getPromptAction().showToast({ message: message, duration: 1600 });
    } catch (err) {
      // 忽略提示失败
    }
  }

  private selectSize(size: number): void {
    this.pageSize = size;
    MailSettings.setPageSize(size);
    this.toast('每次同步 ' + size + ' 封邮件');
  }

  private saveSignature(): void {
    MailSettings.setSignature(this.signature);
    this.toast('邮件签名已保存');
  }

  private confirmClearCache(): void {
    this.getUIContext().showAlertDialog({
      title: '清除邮件缓存',
      message: '将删除本机缓存的邮件列表与正文，下次同步会重新从邮箱服务器拉取。账号与授权码不受影响。',
      autoCancel: true,
      primaryButton: {
        value: '取消',
        action: () => {
        }
      },
      secondaryButton: {
        value: '清除',
        fontColor: $r('app.color.danger'),
        action: () => {
          MailCacheStore.clearAll();
          MailService.notifyChange();
          AppStorage.setOrCreate('muyu_refreshTick', Date.now());
          this.toast('邮件缓存已清除');
        }
      }
    });
  }

  @Builder
  sectionTitle(text: string) {
    Text(text)
      .fontSize(12)
      .fontColor($r('app.color.text_tertiary'))
      .width('100%')
      .padding({ left: 6, top: 4 })
  }

  build() {
    HdsNavDestination() {
      Scroll(this.scroller) {
        Column({ space: 8 }) {
          Row()
            .width('100%')
            .height(SUBPAGE_TOP_SPACE)

          this.sectionTitle('账号')

          Row({ space: 10 }) {
            Row() {
              SymbolGlyph($r('sys.symbol.person_badge_plus'))
                .fontSize(19)
                .fontColor([$r('app.color.brand_primary')])
            }
            .width(36)
            .height(36)
            .justifyContent(FlexAlign.Center)
            .backgroundColor($r('app.color.brand_tint'))
            .borderRadius(11)

            Column({ space: 2 }) {
              Text('账号管理')
                .fontSize(15)
                .fontWeight(FontWeight.Medium)
                .fontColor($r('app.color.text_primary'))
              Text('添加、编辑、切换或删除邮箱账号')
                .fontSize(11)
                .fontColor($r('app.color.text_tertiary'))
            }
            .layoutWeight(1)
            .alignItems(HorizontalAlign.Start)

            SymbolGlyph($r('sys.symbol.chevron_right'))
              .fontSize(16)
              .fontColor([$r('app.color.text_tertiary')])
          }
          .width('100%')
          .padding(14)
          .backgroundColor($r('app.color.bg_card'))
          .borderRadius(CARD_RADIUS)
          .alignItems(VerticalAlign.Center)
          .onClick(() => {
            pushParamPage(this.pathStack, 'accounts', new AccountEditParam(''));
          })

          this.sectionTitle('同步')

          Column({ space: 10 }) {
            Row() {
              Column({ space: 2 }) {
                Text('每次同步的邮件数量')
                  .fontSize(15)
                  .fontWeight(FontWeight.Medium)
                  .fontColor($r('app.color.text_primary'))
                Text('仅首次或增量同步时拉取最近 N 封')
                  .fontSize(11)
                  .fontColor($r('app.color.text_tertiary'))
              }
              .layoutWeight(1)
              .alignItems(HorizontalAlign.Start)
            }
            .width('100%')

            Row({ space: 8 }) {
              ForEach(SIZE_OPTIONS, (size: number) => {
                Text('' + size)
                  .fontSize(13)
                  .fontWeight(this.pageSize === size ? FontWeight.Medium : FontWeight.Normal)
                  .fontColor(this.pageSize === size ?
                    $r('app.color.brand_primary') : $r('app.color.text_secondary'))
                  .layoutWeight(1)
                  .height(34)
                  .textAlign(TextAlign.Center)
                  .backgroundColor(this.pageSize === size ?
                    $r('app.color.brand_tint') : $r('app.color.bg_field'))
                  .borderRadius(17)
                  .onClick(() => {
                    this.selectSize(size);
                  })
              }, (size: number) => '' + size)
            }
            .width('100%')
          }
          .width('100%')
          .padding(14)
          .backgroundColor($r('app.color.bg_card'))
          .borderRadius(CARD_RADIUS)

          this.sectionTitle('邮件签名')

          Column({ space: 10 }) {
            TextArea({ placeholder: '发信时自动附加在正文末尾（可留空）', text: this.signature })
              .fontSize(14)
              .lineHeight(22)
              .fontColor($r('app.color.text_primary'))
              .placeholderColor($r('app.color.text_tertiary'))
              .backgroundColor($r('app.color.bg_field'))
              .borderRadius(12)
              .padding(12)
              .height(110)
              .width('100%')
              .onChange((value: string) => {
                this.signature = value;
              })
            Row() {
              Text('保存签名')
                .fontSize(14)
                .fontWeight(FontWeight.Medium)
                .fontColor($r('app.color.text_on_brand'))
                .padding({ left: 20, right: 20, top: 8, bottom: 8 })
                .backgroundColor($r('app.color.brand_primary'))
                .borderRadius(18)
                .onClick(() => {
                  this.saveSignature();
                })
            }
            .width('100%')
            .justifyContent(FlexAlign.End)
          }
          .width('100%')
          .padding(14)
          .backgroundColor($r('app.color.bg_card'))
          .borderRadius(CARD_RADIUS)

          this.sectionTitle('存储')

          Row({ space: 10 }) {
            Column({ space: 2 }) {
              Text('清除邮件缓存')
                .fontSize(15)
                .fontWeight(FontWeight.Medium)
                .fontColor($r('app.color.text_primary'))
              Text('保留账号，只删除已下载到本机的邮件')
                .fontSize(11)
                .fontColor($r('app.color.text_tertiary'))
            }
            .layoutWeight(1)
            .alignItems(HorizontalAlign.Start)
            Text('清除')
              .fontSize(13)
              .fontColor($r('app.color.danger'))
              .padding({ left: 14, right: 14, top: 7, bottom: 7 })
              .backgroundColor($r('app.color.bg_field'))
              .borderRadius(16)
              .onClick(() => {
                this.confirmClearCache();
              })
          }
          .width('100%')
          .padding(14)
          .backgroundColor($r('app.color.bg_card'))
          .borderRadius(CARD_RADIUS)
          .alignItems(VerticalAlign.Center)
        }
        .width('100%')
        .padding({ left: PAGE_PADDING, right: PAGE_PADDING, bottom: 40 })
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
        title: { mainTitle: '邮箱设置' }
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