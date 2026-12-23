import { CARD_RADIUS } from '../common/DesignSpec';
import { formatListTime, initialOf, toneColor } from '../common/MailFormat';
import { MailMessage } from '../model/MailModels';

/**
 * 邮件列表项：左侧多选勾选 / 发件人头像、中间发件人/主题/预览、右侧 more 按钮。
 * more 点击弹出单封操作菜单；多选模式下点击卡片切换选中，长按已选邮件弹出批量操作菜单。
 */
@Component
export struct MailRow {
  @Prop mail: MailMessage = new MailMessage();
  @Prop selectionMode: boolean = false;
  @Prop selected: boolean = false;

  onOpen: (mail: MailMessage) => void = () => {
  };
  onToggleSelect: (mail: MailMessage) => void = () => {
  };
  onEnterMulti: (mail: MailMessage) => void = () => {
  };
  getSelectedMails: () => Array<MailMessage> = () => {
    return [];
  };
  onSetStar: (mails: Array<MailMessage>, starred: boolean) => void = () => {
  };
  onMoveGroup: (mails: Array<MailMessage>) => void = () => {
  };
  onShare: (mails: Array<MailMessage>) => void = () => {
  };
  onExport: (mails: Array<MailMessage>) => void = () => {
  };
  onDelete: (mails: Array<MailMessage>) => void = () => {
  };

  private fromText(): string {
    if (this.mail.fromName.length > 0) {
      return this.mail.fromName;
    }
    if (this.mail.fromAddress.length > 0) {
      return this.mail.fromAddress;
    }
    return '(未知发件人)';
  }

  private previewText(): string {
    if (this.mail.preview.length > 0) {
      return this.mail.preview;
    }
    if (this.mail.bodyLoaded) {
      if (this.mail.textBody.length > 0) {
        const oneLine: string = this.mail.textBody.replace(/\s+/g, ' ');
        return oneLine.length > 140 ? oneLine.substring(0, 140) : oneLine;
      }
      return '（无正文）';
    }
    return '点开可加载邮件正文';
  }

  @Builder
  singleMenu() {
    Menu() {
      if (!this.mail.starred) {
        MenuItem({ content: '收藏邮件' })
          .onClick(() => {
            this.onSetStar([this.mail], true);
          })
      } else {
        MenuItem({ content: '取消收藏' })
          .onClick(() => {
            this.onSetStar([this.mail], false);
          })
      }
      MenuItem({ content: '邮件多选' })
        .onClick(() => {
          this.onEnterMulti(this.mail);
        })
      MenuItem({ content: '分享邮件' })
        .onClick(() => {
          this.onShare([this.mail]);
        })
      MenuItem({ content: '移动分组' })
        .onClick(() => {
          this.onMoveGroup([this.mail]);
        })
      MenuItem({ content: '导出文本' })
        .onClick(() => {
          this.onExport([this.mail]);
        })
      MenuItem({ content: '删除邮件' })
        .contentFontColor($r('app.color.danger'))
        .onClick(() => {
          this.onDelete([this.mail]);
        })
    }
    .font({ size: 15, weight: FontWeight.Regular })
    .fontColor($r('app.color.text_primary'))
  }

  @Builder
  batchMenu() {
    Menu() {
      MenuItem({ content: '收藏邮件' })
        .onClick(() => {
          this.onSetStar(this.getSelectedMails(), true);
        })
      MenuItem({ content: '取消收藏' })
        .onClick(() => {
          this.onSetStar(this.getSelectedMails(), false);
        })
      MenuItem({ content: '移动分组' })
        .onClick(() => {
          this.onMoveGroup(this.getSelectedMails());
        })
      MenuItem({ content: '分享邮件' })
        .onClick(() => {
          this.onShare(this.getSelectedMails());
        })
      MenuItem({ content: '删除邮件' })
        .contentFontColor($r('app.color.danger'))
        .onClick(() => {
          this.onDelete(this.getSelectedMails());
        })
    }
    .font({ size: 15, weight: FontWeight.Regular })
    .fontColor($r('app.color.text_primary'))
  }

  @Builder
  rowContextMenu() {
    if (this.selectionMode) {
      this.batchMenu()
    } else {
      this.singleMenu()
    }
  }

  @Builder
  moreButton() {
    Row() {
      Image($r('app.media.morea'))
        .width(20)
        .height(20)
        .objectFit(ImageFit.Contain)
        .fillColor($r('app.color.text_tertiary'))
        .draggable(false)
    }
    .width(34)
    .height(40)
    .justifyContent(FlexAlign.Center)
    .bindMenu(this.singleMenu())
    .accessibilityText('更多操作')
  }

  build() {
    Row() {
      Row({ space: 10 }) {
        if (this.selectionMode) {
          Stack() {
            if (this.selected) {
              SymbolGlyph($r('sys.symbol.checkmark'))
                .fontSize(13)
                .fontWeight(FontWeight.Bold)
                .fontColor([$r('app.color.text_on_brand')])
            }
          }
          .width(22)
          .height(22)
          .borderRadius(11)
          .backgroundColor(this.selected ? $r('app.color.brand_primary') : Color.Transparent)
          .border({
            width: this.selected ? 0 : 1.5,
            color: this.selected ? $r('app.color.brand_primary') : $r('app.color.text_tertiary')
          })
        }

        Stack({ alignContent: Alignment.TopEnd }) {
          Text(initialOf(this.mail.fromName, this.mail.fromAddress))
            .width(42)
            .height(42)
            .borderRadius(21)
            .textAlign(TextAlign.Center)
            .fontSize(17)
            .fontWeight(FontWeight.Medium)
            .fontColor(Color.White)
            .backgroundColor(toneColor(this.mail.fromAddress.length > 0 ? this.mail.fromAddress : this.mail.fromName))
          if (this.mail.unread) {
            Row()
              .width(12)
              .height(12)
              .borderRadius(6)
              .backgroundColor($r('app.color.brand_primary'))
              .border({ width: 2, color: $r('app.color.bg_card') })
              .offset({ x: 2, y: -2 })
          }
        }
        .width(42)
        .height(42)

        Column({ space: 3 }) {
          Row({ space: 6 }) {
            Row({ space: 4 }) {
              Text(this.fromText())
                .fontSize(15)
                .fontWeight(this.mail.unread ? FontWeight.Bold : FontWeight.Medium)
                .fontColor($r('app.color.text_primary'))
                .maxLines(1)
                .textOverflow({ overflow: TextOverflow.Ellipsis })
                .layoutWeight(1)
              if (this.mail.starred) {
                SymbolGlyph($r('sys.symbol.star_fill'))
                  .fontSize(12)
                  .fontColor([$r('app.color.warning')])
              }
            }
            .layoutWeight(1)
            .alignItems(VerticalAlign.Center)

            Text(formatListTime(this.mail.dateMs))
              .fontSize(11)
              .fontColor($r('app.color.text_tertiary'))
              .maxLines(1)
          }
          .width('100%')

          Row({ space: 4 }) {
            if (this.mail.hasAttachment) {
              SymbolGlyph($r('sys.symbol.paperclip'))
                .fontSize(13)
                .fontColor([$r('app.color.text_tertiary')])
            }
            Text(this.mail.subject.length > 0 ? this.mail.subject : '(无主题)')
              .fontSize(14)
              .fontWeight(this.mail.unread ? FontWeight.Medium : FontWeight.Regular)
              .fontColor($r('app.color.text_primary'))
              .maxLines(1)
              .textOverflow({ overflow: TextOverflow.Ellipsis })
              .layoutWeight(1)
          }
          .width('100%')

          Text(this.previewText())
            .fontSize(12)
            .fontColor($r('app.color.text_tertiary'))
            .maxLines(2)
            .textOverflow({ overflow: TextOverflow.Ellipsis })
            .lineHeight(17)
        }
        .layoutWeight(1)
        .alignItems(HorizontalAlign.Start)
      }
      .layoutWeight(1)
      .alignItems(VerticalAlign.Center)
      .onClick(() => {
        if (this.selectionMode) {
          this.onToggleSelect(this.mail);
        } else {
          this.onOpen(this.mail);
        }
      })

      if (!this.selectionMode) {
        this.moreButton()
      }
    }
    .width('100%')
    .padding({ left: 12, right: 6, top: 12, bottom: 12 })
    .backgroundColor(this.selected ? $r('app.color.brand_tint') : $r('app.color.bg_card'))
    .borderRadius(CARD_RADIUS)
    .alignItems(VerticalAlign.Center)
    .bindContextMenu(this.rowContextMenu(), ResponseType.LongPress)
  }
}
