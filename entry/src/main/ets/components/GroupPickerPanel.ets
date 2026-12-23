/**
 * 移动分组底部面板：列出已有分组 + 移出分组。
 */
@Component
export struct GroupPickerPanel {
  @Prop groups: Array<string> = [];
  onPick: (group: string) => void = () => {
  };
  onClose: () => void = () => {
  };

  @Builder
  pickRow(label: string, symbol: Resource, danger: boolean, action: () => void) {
    Row({ space: 10 }) {
      SymbolGlyph(symbol)
        .fontSize(18)
        .fontColor([danger ? $r('app.color.text_secondary') : $r('app.color.brand_primary')])
      Text(label)
        .fontSize(15)
        .fontColor($r('app.color.text_primary'))
        .maxLines(1)
        .textOverflow({ overflow: TextOverflow.Ellipsis })
        .layoutWeight(1)
      SymbolGlyph($r('sys.symbol.chevron_right'))
        .fontSize(14)
        .fontColor([$r('app.color.text_tertiary')])
    }
    .width('100%')
    .height(48)
    .padding({ left: 14, right: 14 })
    .backgroundColor($r('app.color.bg_field'))
    .borderRadius(12)
    .alignItems(VerticalAlign.Center)
    .onClick(() => {
      action();
    })
  }

  build() {
    Column({ space: 10 }) {
      Row() {
        Text('移动到分组')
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
          this.onClose();
        })
        .accessibilityText('关闭')
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)

      if (this.groups.length === 0) {
        Text('还没有分组，可在首页标题栏「更多 → 新建分组」中创建。')
          .fontSize(12)
          .fontColor($r('app.color.text_secondary'))
          .width('100%')
      } else {
        Column({ space: 8 }) {
          ForEach(this.groups, (group: string) => {
            this.pickRow(group, $r('sys.symbol.folder'), false, () => {
              this.onPick(group);
            })
          }, (group: string) => group)
        }
        .width('100%')
      }

      this.pickRow('移出分组', $r('sys.symbol.trash'), true, () => {
        this.onPick('');
      })
    }
    .width('100%')
    .padding({ left: 20, right: 20, top: 18, bottom: 24 })
  }
}
