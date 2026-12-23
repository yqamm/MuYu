import { LengthMetrics } from '@kit.ArkUI';
import { HdsNavDestination, ScrollEffectType, hdsMaterial } from '@kit.UIDesignKit';
import { MaterialScope } from '../common/Materials';
import { CARD_RADIUS, PAGE_PADDING, SUBPAGE_TOP_SPACE } from '../common/DesignSpec';
import { errorMessage } from '../common/JsonUtil';
import {
  AccountStore
} from '../services/AccountStore';
import {
  MailAccount, MailProvider, PROVIDERS, findProviderByEmail, findProviderById
} from '../model/MailModels';
import { MailService } from '../services/MailService';
import { MailCacheStore } from '../services/MailCacheStore';
import { FormInput, FormSwitch } from '../components/FormFields';

/**
 * 添加 / 编辑邮箱账号：按服务商预设或手动填写 IMAP / SMTP 参数，测试连接后保存。
 */
@Component
export struct AddAccountPage {
  pathStack: NavPathStack | undefined = undefined;
  accountId: string = '';
  @StorageLink('muyu_accountsTick') accountsTick: number = 0;
  @State editing: boolean = false;
  @State email: string = '';
  @State password: string = '';
  @State name: string = '';
  @State providerId: string = 'qq';
  @State imapHost: string = '';
  @State imapPort: string = '993';
  @State imapTls: boolean = true;
  @State smtpHost: string = '';
  @State smtpPort: string = '465';
  @State smtpTls: boolean = true;
  @State username: string = '';
  @State showAdvanced: boolean = false;
  @State testing: boolean = false;
  @State saving: boolean = false;
  @State errorText: string = '';
  @State statusText: string = '';
  @State loaded: boolean = false;
  @State materialLevel: hdsMaterial.MaterialLevel = hdsMaterial.MaterialLevel.SMOOTH;
  private scroller: Scroller = new Scroller();
  private originalPassword: string = '';
  private hostsTouched: boolean = false;

  aboutToAppear(): void {
    this.materialLevel = MaterialScope.detectLevel();
    this.initialize();
  }

  private async initialize(): Promise<void> {
    if (this.accountId.length > 0) {
      const existing: MailAccount | undefined = AccountStore.findById(this.accountId);
      if (existing !== undefined) {
        this.editing = true;
        this.email = existing.email;
        this.name = existing.name;
        this.providerId = existing.provider;
        this.imapHost = existing.imapHost;
        this.imapPort = '' + existing.imapPort;
        this.imapTls = existing.imapTls;
        this.smtpHost = existing.smtpHost;
        this.smtpPort = '' + existing.smtpPort;
        this.smtpTls = existing.smtpTls;
        this.username = existing.username;
        this.hostsTouched = true;
        try {
          this.originalPassword = await AccountStore.passwordOf(existing);
        } catch (err) {
          this.originalPassword = '';
        }
      }
    } else {
      const preset: MailProvider = findProviderById(this.providerId);
      this.fillProvider(preset);
    }
    this.loaded = true;
  }

  private fillProvider(provider: MailProvider): void {
    this.providerId = provider.id;
    this.imapHost = provider.imapHost;
    this.imapPort = '' + provider.imapPort;
    this.imapTls = provider.imapTls;
    this.smtpHost = provider.smtpHost;
    this.smtpPort = '' + provider.smtpPort;
    this.smtpTls = provider.smtpTls;
  }

  private selectProvider(provider: MailProvider): void {
    this.fillProvider(provider);
    this.hostsTouched = false;
    this.errorText = '';
    this.statusText = '';
  }

  private provider(): MailProvider {
    return findProviderById(this.providerId);
  }

  private onEmailChanged(value: string): void {
    this.email = value;
    this.errorText = '';
    this.statusText = '';
    if (this.hostsTouched || this.editing) {
      return;
    }
    const found: MailProvider | null = findProviderByEmail(value);
    if (found !== null) {
      if (found.id !== this.providerId) {
        this.fillProvider(found);
      }
    } else if (value.indexOf('@') > 0) {
      this.providerId = 'custom';
      this.imapHost = '';
      this.imapPort = '993';
      this.imapTls = true;
      this.smtpHost = '';
      this.smtpPort = '465';
      this.smtpTls = true;
    }
  }

  private validateAndBuild(existing: MailAccount | undefined): MailAccount | undefined {
    const emailTrim: string = this.email.trim();
    const at: number = emailTrim.indexOf('@');
    if (at <= 0 || at >= emailTrim.length - 1 || emailTrim.indexOf('.', at) < 0) {
      this.errorText = '请输入有效的邮箱地址，例如 name@qq.com';
      return undefined;
    }
    const pwd: string = this.password.length > 0 ? this.password : this.originalPassword;
    if (pwd.length === 0) {
      this.errorText = '请输入邮箱密码或授权码';
      return undefined;
    }
    const host: string = this.imapHost.trim();
    if (host.length === 0) {
      this.errorText = '请填写 IMAP 服务器地址';
      return undefined;
    }
    const imapPortNum: number = Number.parseInt(this.imapPort.trim(), 10);
    if (Number.isNaN(imapPortNum) || imapPortNum < 1 || imapPortNum > 65535) {
      this.errorText = 'IMAP 端口无效（1 - 65535）';
      return undefined;
    }
    const smtp: string = this.smtpHost.trim();
    if (smtp.length === 0) {
      this.errorText = '请填写 SMTP 服务器地址';
      return undefined;
    }
    const smtpPortNum: number = Number.parseInt(this.smtpPort.trim(), 10);
    if (Number.isNaN(smtpPortNum) || smtpPortNum < 1 || smtpPortNum > 65535) {
      this.errorText = 'SMTP 端口无效（1 - 65535）';
      return undefined;
    }
    const account: MailAccount = new MailAccount(emailTrim, this.name.trim());
    if (existing !== undefined) {
      account.id = existing.id;
      account.createdAt = existing.createdAt;
    } else {
      account.id = 'acc_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
      account.createdAt = Date.now();
    }
    account.provider = this.providerId;
    account.imapHost = host;
    account.imapPort = imapPortNum;
    account.imapTls = this.imapTls;
    account.smtpHost = smtp;
    account.smtpPort = smtpPortNum;
    account.smtpTls = this.smtpTls;
    const user: string = this.username.trim();
    account.username = user.length > 0 ? user : emailTrim;
    return account;
  }

  private toast(message: string): void {
    try {
      this.getUIContext().getPromptAction().showToast({ message: message, duration: 2000 });
    } catch (err) {
      // 忽略提示失败
    }
  }

  private async test(): Promise<void> {
    if (this.testing) {
      return;
    }
    this.errorText = '';
    this.statusText = '';
    const existing: MailAccount | undefined = this.editing ? AccountStore.findById(this.accountId) : undefined;
    const account: MailAccount | undefined = this.validateAndBuild(existing);
    if (account === undefined) {
      return;
    }
    const pwd: string = this.password.length > 0 ? this.password : this.originalPassword;
    this.testing = true;
    try {
      const result: string = await MailService.testAccount(account, pwd);
      this.statusText = result;
      this.toast(result);
    } catch (err) {
      this.errorText = '连接失败：' + errorMessage(err);
    } finally {
      this.testing = false;
    }
  }

  private async save(): Promise<void> {
    if (this.saving) {
      return;
    }
    this.errorText = '';
    this.statusText = '';
    const existing: MailAccount | undefined = this.editing ? AccountStore.findById(this.accountId) : undefined;
    const account: MailAccount | undefined = this.validateAndBuild(existing);
    if (account === undefined) {
      return;
    }
    const pwd: string = this.password.length > 0 ? this.password : this.originalPassword;
    this.saving = true;
    try {
      await AccountStore.saveAccount(account, pwd, !this.editing);
      MailService.invalidateFolders(account.id);
      if (this.editing) {
        MailCacheStore.removeAccount(account.id);
      }
      MailService.notifyChange();
      AppStorage.setOrCreate('muyu_refreshTick', Date.now());
      this.toast(this.editing ? '账号已更新' : '账号已添加，正在同步邮件');
      if (this.pathStack !== undefined) {
        this.pathStack.pop();
      }
    } catch (err) {
      this.errorText = '保存失败：' + errorMessage(err);
    } finally {
      this.saving = false;
    }
  }

  build() {
    HdsNavDestination() {
      Scroll(this.scroller) {
        Column({ space: 10 }) {
          Row()
            .width('100%')
            .height(SUBPAGE_TOP_SPACE)

          // 服务商选择（自动换行，避免窄屏裁切选项）
          Flex({ wrap: FlexWrap.Wrap, space: { main: LengthMetrics.vp(8), cross: LengthMetrics.vp(8) } }) {
            ForEach(PROVIDERS, (provider: MailProvider) => {
              Text(provider.label)
                .fontSize(12)
                .fontWeight(provider.id === this.providerId ? FontWeight.Medium : FontWeight.Normal)
                .fontColor(provider.id === this.providerId ?
                  $r('app.color.brand_primary') : $r('app.color.text_secondary'))
                .padding({ left: 12, right: 12, top: 7, bottom: 7 })
                .backgroundColor(provider.id === this.providerId ?
                  $r('app.color.brand_tint') : $r('app.color.bg_card'))
                .borderRadius(16)
                .onClick(() => {
                  this.selectProvider(provider);
                })
            }, (provider: MailProvider) => provider.id)
          }
          .width('100%')

          // 服务商提示（QQ 邮箱授权码说明等）
          Row({ space: 8 }) {
            SymbolGlyph($r('sys.symbol.info_circle'))
              .fontSize(16)
              .fontColor([$r('app.color.brand_primary')])
            Text(this.provider().hint)
              .fontSize(12)
              .lineHeight(18)
              .fontColor($r('app.color.text_secondary'))
              .layoutWeight(1)
          }
          .width('100%')
          .padding({ left: 12, right: 12, top: 10, bottom: 10 })
          .backgroundColor($r('app.color.brand_tint'))
          .borderRadius(12)
          .alignItems(VerticalAlign.Top)

          // 基本信息
          Column() {
            FormInput({
              label: '邮箱地址',
              placeholder: 'name@qq.com',
              inputType: InputType.Normal,
              value: $email,
              onValueChange: (v: string) => {
                this.onEmailChanged(v);
              }
            })
            Divider()
              .color($r('app.color.divider'))
            FormInput({
              label: '密码 / 授权码',
              placeholder: this.editing ? '留空则不修改密码' : '邮箱密码或授权码',
              inputType: InputType.Password,
              value: $password,
              onValueChange: (v: string) => {
                this.errorText = '';
              }
            })
            Divider()
              .color($r('app.color.divider'))
            FormInput({
              label: '显示名称',
              placeholder: '例如：我的邮箱（可选）',
              inputType: InputType.Normal,
              value: $name,
              onValueChange: (v: string) => {
              }
            })
          }
          .width('100%')
          .padding({ left: 14, right: 14 })
          .backgroundColor($r('app.color.bg_card'))
          .borderRadius(CARD_RADIUS)

          // 高级设置
          Row({ space: 8 }) {
            SymbolGlyph($r('sys.symbol.gearshape'))
              .fontSize(17)
              .fontColor([$r('app.color.text_secondary')])
            Text('高级设置（服务器地址 / 端口 / SSL）')
              .fontSize(14)
              .fontColor($r('app.color.text_primary'))
              .layoutWeight(1)
            Text(this.showAdvanced ? '收起' : '展开')
              .fontSize(12)
              .fontColor($r('app.color.brand_primary'))
          }
          .width('100%')
          .padding({ left: 14, right: 14, top: 12, bottom: 12 })
          .backgroundColor($r('app.color.bg_card'))
          .borderRadius(CARD_RADIUS)
          .alignItems(VerticalAlign.Center)
          .onClick(() => {
            this.showAdvanced = !this.showAdvanced;
          })

          if (this.showAdvanced) {
            Column() {
              FormInput({
                label: 'IMAP 服务器',
                placeholder: 'imap.qq.com',
                inputType: InputType.Normal,
                value: $imapHost,
                onValueChange: (v: string) => {
                  this.hostsTouched = true;
                }
              })
              Divider()
                .color($r('app.color.divider'))
              FormSwitch({
                label: 'IMAP 加密',
                isOn: $imapTls,
                onSwitchChange: (on: boolean) => {
                  this.hostsTouched = true;
                }
              })
              Divider()
                .color($r('app.color.divider'))
              FormInput({
                label: 'IMAP 端口',
                placeholder: '993',
                inputType: InputType.Number,
                value: $imapPort,
                onValueChange: (v: string) => {
                  this.hostsTouched = true;
                }
              })
              Divider()
                .color($r('app.color.divider'))
              FormInput({
                label: 'SMTP 服务器',
                placeholder: 'smtp.qq.com',
                inputType: InputType.Normal,
                value: $smtpHost,
                onValueChange: (v: string) => {
                  this.hostsTouched = true;
                }
              })
              Divider()
                .color($r('app.color.divider'))
              FormSwitch({
                label: 'SMTP 加密',
                isOn: $smtpTls,
                onSwitchChange: (on: boolean) => {
                  this.hostsTouched = true;
                }
              })
              Divider()
                .color($r('app.color.divider'))
              FormInput({
                label: 'SMTP 端口',
                placeholder: '465',
                inputType: InputType.Number,
                value: $smtpPort,
                onValueChange: (v: string) => {
                  this.hostsTouched = true;
                }
              })
              Divider()
                .color($r('app.color.divider'))
              FormInput({
                label: '登录用户名',
                placeholder: '默认与邮箱地址相同',
                inputType: InputType.Normal,
                value: $username,
                onValueChange: (v: string) => {
                }
              })
            }
            .width('100%')
            .padding({ left: 14, right: 14 })
            .backgroundColor($r('app.color.bg_card'))
            .borderRadius(CARD_RADIUS)
          }

          if (this.statusText.length > 0) {
            Row({ space: 6 }) {
              SymbolGlyph($r('sys.symbol.checkmark_circle_fill'))
                .fontSize(16)
                .fontColor([$r('app.color.success')])
              Text(this.statusText)
                .fontSize(12)
                .lineHeight(18)
                .fontColor($r('app.color.success'))
                .layoutWeight(1)
            }
            .width('100%')
            .padding({ left: 12, right: 12, top: 9, bottom: 9 })
            .backgroundColor($r('app.color.bg_card'))
            .borderRadius(12)
            .alignItems(VerticalAlign.Top)
          }

          if (this.errorText.length > 0) {
            Row({ space: 6 }) {
              SymbolGlyph($r('sys.symbol.exclamationmark_circle'))
                .fontSize(16)
                .fontColor([$r('app.color.danger')])
              Text(this.errorText)
                .fontSize(12)
                .lineHeight(18)
                .fontColor($r('app.color.danger'))
                .layoutWeight(1)
            }
            .width('100%')
            .padding({ left: 12, right: 12, top: 9, bottom: 9 })
            .backgroundColor($r('app.color.bg_card'))
            .borderRadius(12)
            .alignItems(VerticalAlign.Top)
          }

          // 操作按钮
          Row({ space: 10 }) {
            Row({ space: 6 }) {
              if (this.testing) {
                LoadingProgress()
                  .width(18)
                  .height(18)
                  .color($r('app.color.brand_primary'))
              }
              Text(this.testing ? '正在测试…' : '测试连接')
                .fontSize(15)
                .fontWeight(FontWeight.Medium)
                .fontColor($r('app.color.brand_primary'))
            }
            .layoutWeight(1)
            .height(46)
            .justifyContent(FlexAlign.Center)
            .backgroundColor($r('app.color.bg_card'))
            .borderRadius(23)
            .opacity(this.testing ? 0.7 : 1)
            .onClick(() => {
              this.test();
            })

            Row({ space: 6 }) {
              if (this.saving) {
                LoadingProgress()
                  .width(18)
                  .height(18)
                  .color($r('app.color.text_on_brand'))
              }
              Text(this.saving ? '正在保存…' : '保存并收取')
                .fontSize(15)
                .fontWeight(FontWeight.Medium)
                .fontColor($r('app.color.text_on_brand'))
            }
            .layoutWeight(1)
            .height(46)
            .justifyContent(FlexAlign.Center)
            .backgroundColor($r('app.color.brand_primary'))
            .borderRadius(23)
            .opacity(this.saving ? 0.7 : 1)
            .onClick(() => {
              this.save();
            })
          }
          .width('100%')
          .padding({ top: 4, bottom: 32 })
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
        title: { mainTitle: this.editing ? '编辑邮箱账号' : '添加邮箱账号' }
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