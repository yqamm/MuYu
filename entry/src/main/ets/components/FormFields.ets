/**
 * 表单行组件：标签 + 输入框 / 开关。
 * 通过 @Link 与父页面双向绑定，父页面在异步加载或切换服务商预设时
 * 能即时刷新输入框显示（@Builder 按值传参无法做到）。
 */
@Component
export struct FormInput {
  label: string = '';
  placeholder: string = '';
  inputType: InputType = InputType.Normal;
  @Link value: string;
  onValueChange: (v: string) => void = (v: string) => {
  };

  build() {
    Row({ space: 8 }) {
      Text(this.label)
        .fontSize(14)
        .fontColor($r('app.color.text_secondary'))
        .width(84)
      TextInput({ placeholder: this.placeholder, text: this.value })
        .type(this.inputType)
        .fontSize(14)
        .fontColor($r('app.color.text_primary'))
        .placeholderColor($r('app.color.text_tertiary'))
        .backgroundColor(Color.Transparent)
        .padding(0)
        .enableAutoFill(false)
        .layoutWeight(1)
        .onChange((v: string) => {
          this.value = v;
          this.onValueChange(v);
        })
    }
    .width('100%')
    .padding({ top: 13, bottom: 13 })
    .alignItems(VerticalAlign.Center)
  }
}

@Component
export struct FormSwitch {
  label: string = '';
  @Link isOn: boolean;
  onSwitchChange: (on: boolean) => void = (on: boolean) => {
  };

  build() {
    Row({ space: 8 }) {
      Text(this.label)
        .fontSize(14)
        .fontColor($r('app.color.text_secondary'))
        .width(84)
      Text(this.isOn ? 'SSL / TLS 加密' : '不使用加密')
        .fontSize(13)
        .fontColor($r('app.color.text_primary'))
        .layoutWeight(1)
      Toggle({ type: ToggleType.Switch, isOn: this.isOn })
        .selectedColor($r('app.color.brand_primary'))
        .onChange((on: boolean) => {
          this.isOn = on;
          this.onSwitchChange(on);
        })
    }
    .width('100%')
    .padding({ top: 8, bottom: 8 })
    .alignItems(VerticalAlign.Center)
  }
}