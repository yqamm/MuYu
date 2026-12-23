import { LengthMetrics } from '@kit.ArkUI';
import { HdsNavDestination, ScrollEffectType, hdsMaterial } from '@kit.UIDesignKit';
import { MaterialScope } from '../common/Materials';
import { CARD_RADIUS, PAGE_PADDING, SUBPAGE_TOP_SPACE } from '../common/DesignSpec';
import { errorMessage } from '../common/JsonUtil';
import { ComposeParam, MailAccount } from '../model/MailModels';
import { AccountStore } from '../services/AccountStore';
import { MailService } from '../services/MailService';

/**
 * 写邮件页：支持选择发件账号、填写收件人/抄送/主题/正文并通过 SMTP 发送。
 */
@Component
export struct ComposePage {
  pathStack: NavPathStack | undefined = undefined;
  param: ComposeParam = new ComposeParam('', '', '', '');
  @State accounts: Array<MailAccount> = [];
  @State accountId: string = '';
  @State to: string = '';
  @State cc: string = '';
  @State subject: string = '';
  @State body: string = '';
  @State sending: boolean = false;
  @State errorText: string = '';
  @State materialLevel: hdsMaterial.MaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
  private scroller: Scroller = new Scroller();

  aboutToAppear(): void {
    this.materialLevel = MaterialScope.detectLevel();
    this.accounts = AccountStore.list();
    this.to = this.param.to;
    this.cc = this.param.cc;
    this.subject = this.param.subject;
    this.body = this.param.body;
    let targetId: string = this.param.accountId.length > 0 ? this.param.accountId : AccountStore.currentId();
    let valid: boolean = false;
    for (const account of this.accounts) {
      if (account.id === targetId) {
        valid = true;
        break;
      }
    }
    if (!valid) {
      targetId = this.accounts.length > 0 ? this.accounts[0].id : '';
    }
    this.accountId = targetId;
  }

  private toast(message: string): void {
    try {
      this.getUIContext().getPromptAction().showToast({ message: message, duration: 1800 });
    } catch (err) {
      // 忽略提示失败
    }
  }

  private accountById(id: string): MailAccount | undefined {
    for (const account of this.accounts) {
      if (account.id === id) {
        return account;
      }
    }
    return undefined;
  }

  private async send(): Promise<void> {
    if (this.sending) {
      return;
    }
    const account: MailAccount | undefined = this.accountById(this.accountId);
    if (account === undefined) {
      this.toast('请先添加发件邮箱账号');
      return;
    }
    const toText: string = this.to.trim().length > 0 && this.cc.trim().length > 0 ?
      this.to.trim() + ', ' + this.cc.trim() : this.to.trim();
    if (toText.length === 0) {
      this.errorText = '请填写收件人邮箱地址';
      return;
    }
    this.sending = true;
    this.errorText = '';
    try {
      await MailService.sendMail(account, toText, this.subject.trim(), this.body);
      this.toast('邮件已发送');
      if (this.pathStack !== undefined) {
        this.pathStack.pop();
      }
    } catch (err) {
      this.errorText = errorMessage(err);
      this.toast('发送失败：' + this.errorText);
    } finally {
      this.sending = false;
    }
  }

  build() {
    HdsNavDestination() {
      Scroll(this.scroller) {
        Column({ space: 10 }) {
          Row()
            .width('100%')
            .height(SUBPAGE_TOP_SPACE)

          if (this.accounts.length === 0) {
            Column({ space: 12 }) {
              SymbolGlyph($r('sys.symbol.square_and_pencil'))
                .fontSize(34)
                .fontColor([$r('app.color.text_tertiary')])
              Text('还没有可用的发件账号')
                .fontSize(15)
                .fontColor($r('app.color.text_secondary'))
              Text('请先在「我的」页添加邮箱账号')
                .fontSize(12)
                .fontColor($r('app.color.text_tertiary'))
            }
            .width('100%')
            .padding({ top: 80 })
            .alignItems(HorizontalAlign.Center)
          } else {
            // 发件账号
            if (this.accounts.length > 1) {
              Scroll() {
                Row({ space: 8 }) {
                  ForEach(this.accounts, (account: MailAccount) => {
                    Text(account.email)
                      .fontSize(12)
                      .fontColor(account.id === this.accountId ?
                        $r('app.color.brand_primary') : $r('app.color.text_secondary'))
                      .fontWeight(account.id === this.accountId ? FontWeight.Medium : FontWeight.Normal)
                      .padding({ left: 12, right: 12, top: 6, bottom: 6 })
                      .backgroundColor(account.id === this.accountId ?
                        $r('app.color.brand_tint') : $r('app.color.bg_card'))
                      .borderRadius(16)
                      .onClick(() => {
                        this.accountId = account.id;
                      })
                  }, (account: MailAccount) => account.id)
                }
              }
              .scrollable(ScrollDirection.Horizontal)
              .scrollBar(BarState.Off)
              .width('100%')
              .align(Alignment.Start)
            } else {
              Row({ space: 6 }) {
                SymbolGlyph($r('sys.symbol.envelope'))
                  .fontSize(14)
                  .fontColor([$r('app.color.text_tertiary')])
                Text('发件账号：' + this.accounts[0].email)
                  .fontSize(12)
                  .fontColor($r('app.color.text_tertiary'))
                  .maxLines(1)
                  .textOverflow({ overflow: TextOverflow.Ellipsis })
                  .layoutWeight(1)
              }
              .width('100%')
              .padding({ left: 4, right: 4 })
            }

            // 收件人 / 抄送 / 主题
            Column() {
              Row({ space: 8 }) {
                Text('收件人')
                  .fontSize(14)
                  .fontColor($r('app.color.text_secondary'))
                  .width(46)
                TextInput({ placeholder: '邮箱地址，多个用逗号分隔', text: this.to })
                  .type(InputType.Email)
                  .fontSize(14)
                  .fontColor($r('app.color.text_primary'))
                  .placeholderColor($r('app.color.text_tertiary'))
                  .backgroundColor(Color.Transparent)
                  .padding(0)
                  .layoutWeight(1)
                  .onChange((value: string) => {
                    this.to = value;
                  })
              }
              .width('100%')
              .padding({ top: 12, bottom: 12 })
              .alignItems(VerticalAlign.Center)

              Divider()
                .color($r('app.color.divider'))

              Row({ space: 8 }) {
                Text('抄送')
                  .fontSize(14)
                  .fontColor($r('app.color.text_secondary'))
                  .width(46)
                TextInput({ placeholder: '可选，多个用逗号分隔', text: this.cc })
                  .type(InputType.Email)
                  .fontSize(14)
                  .fontColor($r('app.color.text_primary'))
                  .placeholderColor($r('app.color.text_tertiary'))
                  .backgroundColor(Color.Transparent)
                  .padding(0)
                  .layoutWeight(1)
                  .onChange((value: string) => {
                    this.cc = value;
                  })
              }
              .width('100%')
              .padding({ top: 12, bottom: 12 })
              .alignItems(VerticalAlign.Center)

              Divider()
                .color($r('app.color.divider'))

              Row({ space: 8 }) {
                Text('主题')
                  .fontSize(14)
                  .fontColor($r('app.color.text_secondary'))
                  .width(46)
                TextInput({ placeholder: '邮件主题', text: this.subject })
                  .fontSize(14)
                  .fontColor($r('app.color.text_primary'))
                  .placeholderColor($r('app.color.text_tertiary'))
                  .backgroundColor(Color.Transparent)
                  .padding(0)
                  .layoutWeight(1)
                  .onChange((value: string) => {
                    this.subject = value;
                  })
              }
              .width('100%')
              .padding({ top: 12, bottom: 12 })
              .alignItems(VerticalAlign.Center)
            }
            .width('100%')
            .padding({ left: 14, right: 14 })
            .backgroundColor($r('app.color.bg_card'))
            .borderRadius(CARD_RADIUS)

            // 正文
            TextArea({ placeholder: '写点什么…', text: this.body })
              .fontSize(15)
              .lineHeight(24)
              .fontColor($r('app.color.text_primary'))
              .placeholderColor($r('app.color.text_tertiary'))
              .backgroundColor($r('app.color.bg_card'))
              .borderRadius(CARD_RADIUS)
              .padding(14)
              .height(260)
              .width('100%')
              .onChange((value: string) => {
                this.body = value;
              })

            if (this.errorText.length > 0) {
              Text(this.errorText)
                .fontSize(12)
                .fontColor($r('app.color.danger'))
                .width('100%')
                .padding({ left: 6, right: 6 })
            }

            Row({ space: 8 }) {
              if (this.sending) {
                LoadingProgress()
                  .width(20)
                  .height(20)
                  .color($r('app.color.text_on_brand'))
              } else {
                SymbolGlyph($r('sys.symbol.paperplane_fill'))
                  .fontSize(18)
                  .fontColor([$r('app.color.text_on_brand')])
              }
              Text(this.sending ? '正在发送…' : '发送邮件')
                .fontSize(15)
                .fontWeight(FontWeight.Medium)
                .fontColor($r('app.color.text_on_brand'))
            }
            .width('100%')
            .height(48)
            .justifyContent(FlexAlign.Center)
            .backgroundColor($r('app.color.brand_primary'))
            .borderRadius(24)
            .opacity(this.sending ? 0.7 : 1)
            .onClick(() => {
              this.send();
            })
            .margin({ top: 6, bottom: 32 })
          }
        }
        .width('100%')
        .padding({ left: PAGE_PADDING, right: PAGE_PADDING, bottom: 24 })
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
        title: { mainTitle: '写邮件' }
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