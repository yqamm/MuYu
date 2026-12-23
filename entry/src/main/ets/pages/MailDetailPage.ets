import { LengthMetrics } from '@kit.ArkUI';
import { HdsNavDestination, ScrollEffectType, hdsMaterial } from '@kit.UIDesignKit';
import { MaterialScope } from '../common/Materials';
import { CARD_RADIUS, PAGE_PADDING, SUBPAGE_TOP_SPACE } from '../common/DesignSpec';
import { formatFileSize, formatFullTime, initialOf, toneColor } from '../common/MailFormat';
import { errorMessage } from '../common/JsonUtil';
import {
  ComposeParam, MailAccount, MailAttachment, MailMessage, MailOpenParam
} from '../model/MailModels';
import { AccountStore } from '../services/AccountStore';
import { MailCacheStore } from '../services/MailCacheStore';
import { MailService } from '../services/MailService';
import { pushParamPage } from '../common/AppNav';
import { StateView } from '../components/StateView';

function cloneMessage(src: MailMessage): MailMessage {
  const dst: MailMessage = new MailMessage();
  dst.uid = src.uid;
  dst.accountId = src.accountId;
  dst.folder = src.folder;
  dst.subject = src.subject;
  dst.fromName = src.fromName;
  dst.fromAddress = src.fromAddress;
  dst.toLine = src.toLine;
  dst.ccLine = src.ccLine;
  dst.replyTo = src.replyTo;
  dst.dateMs = src.dateMs;
  dst.preview = src.preview;
  dst.textBody = src.textBody;
  dst.htmlBody = src.htmlBody;
  dst.bodyLoaded = src.bodyLoaded;
  dst.unread = src.unread;
  dst.starred = src.starred;
  dst.messageId = src.messageId;
  dst.size = src.size;
  dst.hasAttachment = src.hasAttachment;
  for (const att of src.attachments) {
    dst.attachments.push(att);
  }
  return dst;
}

/**
 * 邮件详情页：展示主题/发件人/正文/附件，首次打开时拉取完整正文并标记已读。
 */
@Component
export struct MailDetailPage {
  pathStack: NavPathStack | undefined = undefined;
  param: MailOpenParam = new MailOpenParam('', 'INBOX', 0);
  @StorageLink('muyu_accountsTick') @Watch('onAccountsChanged') accountsTick: number = 0;
  @State mail: MailMessage | undefined = undefined;
  @State loading: boolean = true;
  @State errorText: string = '';
  @State flagBusy: boolean = false;
  @State materialLevel: hdsMaterial.MaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
  private scroller: Scroller = new Scroller();
  private account: MailAccount | undefined = undefined;

  aboutToAppear(): void {
    this.materialLevel = MaterialScope.detectLevel();
    this.account = AccountStore.findById(this.param.accountId);
    const cached: MailMessage | undefined =
      MailCacheStore.findMessage(this.param.accountId, this.param.folder, this.param.uid);
    if (cached !== undefined) {
      this.mail = cloneMessage(cached);
    }
    if (this.account === undefined) {
      this.loading = false;
      this.errorText = '邮箱账号不存在或已被删除';
      return;
    }
    if (this.mail !== undefined && this.mail.bodyLoaded) {
      this.loading = false;
      return;
    }
    this.fetchBody();
  }

  onAccountsChanged(propName: string): void {
    this.account = AccountStore.findById(this.param.accountId);
  }

  private async fetchBody(): Promise<void> {
    const account: MailAccount | undefined = this.account;
    if (account === undefined) {
      this.loading = false;
      this.errorText = '邮箱账号不存在或已被删除';
      return;
    }
    this.loading = true;
    this.errorText = '';
    try {
      const loaded: MailMessage =
        await MailService.loadFullMessage(account, this.param.folder, this.param.uid);
      this.mail = cloneMessage(loaded);
    } catch (err) {
      this.errorText = errorMessage(err);
    } finally {
      this.loading = false;
    }
  }

  private toast(message: string): void {
    try {
      this.getUIContext().getPromptAction().showToast({ message: message, duration: 1800 });
    } catch (err) {
      // 忽略提示失败
    }
  }

  private toggleStar(): void {
    const account: MailAccount | undefined = this.account;
    const mail: MailMessage | undefined = this.mail;
    if (account === undefined || mail === undefined || this.flagBusy) {
      return;
    }
    const target: boolean = !mail.starred;
    this.flagBusy = true;
    mail.starred = target;
    this.mail = cloneMessage(mail);
    MailService.setFlag(account, mail.folder, mail.uid, '\\Flagged', target).then(() => {
      this.flagBusy = false;
      this.toast(target ? '已加星标' : '已取消星标');
    }).catch((err: Object) => {
      this.flagBusy = false;
      this.toast(errorMessage(err));
      const cached: MailMessage | undefined =
        MailCacheStore.findMessage(this.param.accountId, this.param.folder, this.param.uid);
      if (cached !== undefined) {
        this.mail = cloneMessage(cached);
      }
    });
  }

  private markUnread(): void {
    const account: MailAccount | undefined = this.account;
    const mail: MailMessage | undefined = this.mail;
    if (account === undefined || mail === undefined || this.flagBusy) {
      return;
    }
    this.flagBusy = true;
    MailService.setFlag(account, mail.folder, mail.uid, '\\Seen', false).then(() => {
      this.flagBusy = false;
      this.toast('已标记为未读');
      if (this.pathStack !== undefined) {
        this.pathStack.pop();
      }
    }).catch((err: Object) => {
      this.flagBusy = false;
      this.toast(errorMessage(err));
    });
  }

  private reply(): void {
    const mail: MailMessage | undefined = this.mail;
    if (mail === undefined) {
      return;
    }
    const target: string = mail.replyTo.length > 0 ? mail.replyTo : mail.fromAddress;
    const subject: string = mail.subject.startsWith('Re:') || mail.subject.startsWith('RE:') ?
      mail.subject : 'Re: ' + mail.subject;
    const bodyText: string = this.mail !== undefined && this.mail.textBody.length > 0 ?
      this.mail.textBody.substring(0, 4000) : '';
    const quoted: string = '\n\n-------- 原始邮件 --------\n发件人: ' +
      (mail.fromName.length > 0 ? mail.fromName + ' <' + mail.fromAddress + '>' : mail.fromAddress) +
      '\n时间: ' + formatFullTime(mail.dateMs) + '\n\n' + bodyText;
    pushParamPage(this.pathStack, 'compose', new ComposeParam(target, subject, quoted, mail.accountId));
  }

  private displayFrom(): string {
    const mail: MailMessage | undefined = this.mail;
    if (mail === undefined) {
      return '';
    }
    if (mail.fromName.length > 0) {
      return mail.fromName + ' <' + mail.fromAddress + '>';
    }
    return mail.fromAddress;
  }

  private senderName(mail: MailMessage): string {
    return mail.fromName.length > 0 ? mail.fromName : mail.fromAddress;
  }

  @Builder
  actionButton(icon: Resource, label: string, active: boolean, action: () => void) {
    Row({ space: 6 }) {
      SymbolGlyph(icon)
        .fontSize(18)
        .fontColor([active ? $r('app.color.brand_primary') : $r('app.color.text_secondary')])
      Text(label)
        .fontSize(13)
        .fontWeight(FontWeight.Medium)
        .fontColor(active ? $r('app.color.brand_primary') : $r('app.color.text_secondary'))
    }
    .height(38)
    .padding({ left: 16, right: 16 })
    .backgroundColor($r('app.color.bg_card'))
    .borderRadius(19)
    .alignItems(VerticalAlign.Center)
    .onClick(() => {
      action();
    })
  }

  @Builder
  attachmentRow(att: MailAttachment) {
    Row({ space: 10 }) {
      Row() {
        SymbolGlyph($r('sys.symbol.paperclip'))
          .fontSize(16)
          .fontColor([$r('app.color.brand_primary')])
      }
      .width(34)
      .height(34)
      .justifyContent(FlexAlign.Center)
      .backgroundColor($r('app.color.brand_tint'))
      .borderRadius(10)

      Column({ space: 2 }) {
        Text(att.name.length > 0 ? att.name : '未命名附件')
          .fontSize(13)
          .fontColor($r('app.color.text_primary'))
          .maxLines(1)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
        Text(formatFileSize(att.size) + (att.mimeType.length > 0 ? ' · ' + att.mimeType : ''))
          .fontSize(11)
          .fontColor($r('app.color.text_tertiary'))
          .maxLines(1)
          .textOverflow({ overflow: TextOverflow.Ellipsis })
      }
      .layoutWeight(1)
      .alignItems(HorizontalAlign.Start)
    }
    .width('100%')
    .padding({ left: 12, right: 12, top: 9, bottom: 9 })
    .backgroundColor($r('app.color.bg_card'))
    .borderRadius(12)
    .alignItems(VerticalAlign.Center)
    .onClick(() => {
      this.toast('当前版本仅展示附件信息');
    })
  }

  build() {
    HdsNavDestination() {
      Scroll(this.scroller) {
        Column({ space: 10 }) {
          Row()
            .width('100%')
            .height(SUBPAGE_TOP_SPACE)

          if (this.loading && this.mail === undefined) {
            StateView({ kind: 'loading', message: '正在加载邮件…' })
          } else if (this.mail === undefined) {
            StateView({
              kind: 'error',
              message: '无法读取邮件',
              hint: this.errorText,
              onRetry: () => {
                this.fetchBody();
              }
            })
          } else {
            // 主题与发件人
            Column({ space: 12 }) {
              Text(this.mail.subject.length > 0 ? this.mail.subject : '(无主题)')
                .fontSize(20)
                .fontWeight(FontWeight.Bold)
                .fontColor($r('app.color.text_primary'))
                .width('100%')

              Row({ space: 10 }) {
                Row() {
                  Text(initialOf(this.mail.fromName, this.mail.fromAddress))
                    .fontSize(16)
                    .fontWeight(FontWeight.Medium)
                    .fontColor(Color.White)
                }
                .width(40)
                .height(40)
                .justifyContent(FlexAlign.Center)
                .backgroundColor(toneColor(this.mail.fromAddress))
                .borderRadius(20)

                Column({ space: 2 }) {
                  Text(this.senderName(this.mail))
                    .fontSize(15)
                    .fontWeight(FontWeight.Medium)
                    .fontColor($r('app.color.text_primary'))
                    .maxLines(1)
                    .textOverflow({ overflow: TextOverflow.Ellipsis })
                  Text(formatFullTime(this.mail.dateMs))
                    .fontSize(11)
                    .fontColor($r('app.color.text_tertiary'))
                }
                .layoutWeight(1)
                .alignItems(HorizontalAlign.Start)
              }
              .width('100%')
              .alignItems(VerticalAlign.Center)

              Column({ space: 3 }) {
                Text('发件人：' + this.displayFrom())
                  .fontSize(12)
                  .fontColor($r('app.color.text_secondary'))
                  .width('100%')
                if (this.mail.toLine.length > 0) {
                  Text('收件人：' + this.mail.toLine)
                    .fontSize(12)
                    .fontColor($r('app.color.text_secondary'))
                    .width('100%')
                }
                if (this.mail.ccLine.length > 0) {
                  Text('抄送：' + this.mail.ccLine)
                    .fontSize(12)
                    .fontColor($r('app.color.text_secondary'))
                    .width('100%')
                }
              }
              .width('100%')
            }
            .width('100%')
            .padding(14)
            .backgroundColor($r('app.color.bg_card'))
            .borderRadius(CARD_RADIUS)

            // 正文
            Column({ space: 8 }) {
              if (this.loading) {
                Row({ space: 8 }) {
                  LoadingProgress()
                    .width(18)
                    .height(18)
                    .color($r('app.color.brand_primary'))
                  Text('正在加载邮件正文…')
                    .fontSize(13)
                    .fontColor($r('app.color.text_tertiary'))
                }
              } else if (this.errorText.length > 0 && !this.mail.bodyLoaded) {
                Column({ space: 8 }) {
                  Text('正文加载失败：' + this.errorText)
                    .fontSize(13)
                    .fontColor($r('app.color.danger'))
                    .width('100%')
                  Row() {
                    Text('重新加载')
                      .fontSize(13)
                      .fontColor($r('app.color.text_on_brand'))
                      .padding({ left: 16, right: 16, top: 7, bottom: 7 })
                      .backgroundColor($r('app.color.brand_primary'))
                      .borderRadius(16)
                  }
                  .onClick(() => {
                    this.fetchBody();
                  })
                }
                .width('100%')
                .alignItems(HorizontalAlign.Start)
              } else {
                Text(this.mail.textBody.length > 0 ? this.mail.textBody : '（这封邮件没有可显示的正文内容）')
                  .fontSize(15)
                  .lineHeight(25)
                  .fontColor($r('app.color.text_primary'))
                  .width('100%')
                  .copyOption(CopyOptions.LocalDevice)
              }
            }
            .width('100%')
            .padding(14)
            .backgroundColor($r('app.color.bg_card'))
            .borderRadius(CARD_RADIUS)
            .alignItems(HorizontalAlign.Start)

            // 附件
            if (this.mail.attachments.length > 0) {
              Column({ space: 6 }) {
                Text('附件（' + this.mail.attachments.length + '）')
                  .fontSize(13)
                  .fontWeight(FontWeight.Medium)
                  .fontColor($r('app.color.text_secondary'))
                  .width('100%')
                ForEach(this.mail.attachments, (att: MailAttachment) => {
                  this.attachmentRow(att)
                }, (att: MailAttachment, index: number) => index + '_' + att.name + '_' + att.size)
              }
              .width('100%')
            }

            // 操作区
            Row({ space: 8 }) {
              this.actionButton($r('sys.symbol.arrowshape_turn_up_left'), '回复', false, () => {
                this.reply();
              })
              this.actionButton(
                this.mail.starred ? $r('sys.symbol.star_fill') : $r('sys.symbol.star'),
                this.mail.starred ? '已星标' : '星标',
                this.mail.starred,
                () => {
                  this.toggleStar();
                })
              this.actionButton($r('sys.symbol.envelope'), '标为未读', false, () => {
                this.markUnread();
              })
            }
            .width('100%')
            .justifyContent(FlexAlign.Center)
            .margin({ top: 4, bottom: 24 })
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
        title: { mainTitle: '邮件详情' }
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