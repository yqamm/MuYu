import { FILTER_STRIP_HEIGHT, PAGE_PADDING } from '../common/DesignSpec';

/** 多选模式工具条：已选数量 / 全选 / 取消 */
@Component
export struct SelectionBar {
  @Prop count: number = 0;
  @Prop allSelected: boolean = false;
  onToggleAll: () => void = () => {
  };
  onCancel: () => void = () => {
  };

  build() {
    Row({ space: 14 }) {
      Text('已选 ' + this.count + ' 封')
        .fontSize(13)
        .fontWeight(FontWeight.Medium)
        .fontColor($r('app.color.text_primary'))
      Blank()
      Text(this.allSelected ? '取消全选' : '全选')
        .fontSize(13)
        .fontColor($r('app.color.brand_primary'))
        .onClick(() => {
          this.onToggleAll();
        })
      Text('取消')
        .fontSize(13)
        .fontColor($r('app.color.text_secondary'))
        .onClick(() => {
          this.onCancel();
        })
    }
    .width('100%')
    .height(FILTER_STRIP_HEIGHT)
    .padding({ left: PAGE_PADDING + 4, right: PAGE_PADDING + 4 })
    .backgroundColor($r('app.color.title_chip_bg'))
    .backgroundBlurStyle(BlurStyle.COMPONENT_THICK)
    .alignItems(VerticalAlign.Center)
  }
}
