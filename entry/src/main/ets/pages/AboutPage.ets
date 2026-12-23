import { LengthMetrics } from '@kit.ArkUI';
import { HdsNavDestination, ScrollEffectType, hdsMaterial } from '@kit.UIDesignKit';
import { MaterialScope } from '../common/Materials';
import { CARD_RADIUS, PAGE_PADDING, SUBPAGE_TOP_SPACE } from '../common/DesignSpec';
import { AppVersion } from '../common/AppVersion';

const FEATURES: Array<string> = [
  '支持添加多个邮箱账号，按域名自动匹配 QQ 邮箱、网易 163 / 126、Gmail 等常用配置',
  '基于 IMAP over TLS 收取邮件，增量同步新邮件并刷新已读、星标状态',
  '基于 SMTP over TLS 发送纯文本邮件，支持回复与抄送',
  '账号密码 / 授权码保存在系统 Asset 安全存储中，本地邮件缓存放在应用沙箱',
  '紧凑列表、文件夹未读数、附件信息展示与下拉刷新'
];

const QQ_STEPS: Array<string> = [
  '1. 在电脑浏览器登录 QQ 邮箱网页版，进入「设置 → 账号」',
  '2. 找到「POP3/IMAP/SMTP/Exchange/CardDAV/CalDAV 服务」，开启 IMAP/SMTP 服务',
  '3. 按提示验证后生成「授权码」，把它当作密码填入沐语的「授权码」输入框',
  '4. 保存后返回收件箱下拉刷新即可收信'
];

/**
 * 关于页：版本、功能介绍与 QQ 邮箱授权码指引。
 */
@Component
export struct AboutPage {
  pathStack: NavPathStack | undefined = undefined;
  @State materialLevel: hdsMaterial.MaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
  private scroller: Scroller = new Scroller();

  aboutToAppear(): void {
    this.materialLevel = MaterialScope.detectLevel();
  }

  build() {
    HdsNavDestination() {
      Scroll(this.scroller) {
        Column({ space: 10 }) {
          Row()
            .width('100%')
            .height(SUBPAGE_TOP_SPACE)

          Column({ space: 8 }) {
            Image($r('app.media.app_logo'))
              .width(76)
              .height(76)
              .objectFit(ImageFit.Cover)
              .borderRadius(20)
              .draggable(false)
            Text('沐语 MuYu')
              .fontSize(20)
              .fontWeight(FontWeight.Bold)
              .fontColor($r('app.color.text_primary'))
            Text('版本 ' + AppVersion.value() + ' · 鸿蒙原生邮箱')
              .fontSize(12)
              .fontColor($r('app.color.text_tertiary'))
            Text('一款面向 HarmonyOS 的第三方邮箱客户端，使用 ArkTS / ArkUI 原生开发。')
              .fontSize(13)
              .lineHeight(20)
              .fontColor($r('app.color.text_secondary'))
              .textAlign(TextAlign.Center)
              .padding({ left: 8, right: 8, top: 2 })
          }
          .width('100%')
          .padding({ top: 22, bottom: 22, left: 14, right: 14 })
          .backgroundColor($r('app.color.bg_card'))
          .borderRadius(CARD_RADIUS)
          .alignItems(HorizontalAlign.Center)

          Column({ space: 8 }) {
            Text('主要功能')
              .fontSize(14)
              .fontWeight(FontWeight.Medium)
              .fontColor($r('app.color.text_primary'))
              .width('100%')
            ForEach(FEATURES, (feature: string) => {
              Row({ space: 8 }) {
                SymbolGlyph($r('sys.symbol.checkmark_circle_fill'))
                  .fontSize(16)
                  .fontColor([$r('app.color.success')])
                Text(feature)
                  .fontSize(13)
                  .lineHeight(19)
                  .fontColor($r('app.color.text_secondary'))
                  .layoutWeight(1)
              }
              .width('100%')
              .alignItems(VerticalAlign.Top)
            }, (feature: string) => feature)
          }
          .width('100%')
          .padding(14)
          .backgroundColor($r('app.color.bg_card'))
          .borderRadius(CARD_RADIUS)
          .alignItems(HorizontalAlign.Start)

          Column({ space: 8 }) {
            Row({ space: 6 }) {
              SymbolGlyph($r('sys.symbol.info_circle'))
                .fontSize(17)
                .fontColor([$r('app.color.brand_primary')])
              Text('QQ 邮箱授权码怎么获取？')
                .fontSize(14)
                .fontWeight(FontWeight.Medium)
                .fontColor($r('app.color.text_primary'))
            }
            ForEach(QQ_STEPS, (step: string) => {
              Text(step)
                .fontSize(12)
                .lineHeight(19)
                .fontColor($r('app.color.text_secondary'))
                .width('100%')
            }, (step: string) => step)
          }
          .width('100%')
          .padding(14)
          .backgroundColor($r('app.color.brand_tint'))
          .borderRadius(CARD_RADIUS)
          .alignItems(HorizontalAlign.Start)

          Column({ space: 6 }) {
            Text('隐私说明')
              .fontSize(14)
              .fontWeight(FontWeight.Medium)
              .fontColor($r('app.color.text_primary'))
              .width('100%')
            Text('沐语不提供任何中转服务器，邮箱账号、授权码与邮件内容只在你的设备和邮箱服务商之间传输。授权码保存在系统 Asset 安全存储中；邮件缓存保存在应用私有沙箱内，可在「邮箱设置」中一键清除。')
              .fontSize(12)
              .lineHeight(19)
              .fontColor($r('app.color.text_secondary'))
              .width('100%')
          }
          .width('100%')
          .padding(14)
          .backgroundColor($r('app.color.bg_card'))
          .borderRadius(CARD_RADIUS)
          .alignItems(HorizontalAlign.Start)

          Text('沐语 MuYu · Powered by HarmonyOS')
            .fontSize(11)
            .fontColor($r('app.color.text_tertiary'))
            .width('100%')
            .textAlign(TextAlign.Center)
            .padding({ top: 12, bottom: 32 })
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
        title: { mainTitle: '关于沐语' }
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