import { AbilityConstant, Configuration, UIAbility, Want } from '@kit.AbilityKit';
import { window } from '@kit.ArkUI';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { AccountStore } from '../services/AccountStore';
import { SecretStore } from '../services/SecretStore';
import { MailSettings } from '../services/MailSettings';
import { MailCacheStore } from '../services/MailCacheStore';
import { MailFilterStore } from '../services/MailFilterStore';

const DOMAIN: number = 0x0001;
const TAG: string = 'MuYu';

export default class EntryAbility extends UIAbility {
  onCreate(want: Want, launchParam: AbilityConstant.LaunchParam): void {
    hilog.info(DOMAIN, TAG, 'onCreate');
    // 本地存储与账号数据在首帧前就绪，页面无需等待异步初始化
    SecretStore.init(this.context);
    AccountStore.init(this.context);
    MailSettings.init(this.context);
    MailCacheStore.init(this.context);
    MailFilterStore.init(this.context);
    AppStorage.setOrCreate('muyu_currentAccount', AccountStore.currentId());
    AppStorage.setOrCreate('muyu_accountsTick', Date.now());
    AppStorage.setOrCreate('muyu_mailTick', Date.now());
    AppStorage.setOrCreate('muyu_refreshTick', Date.now());
    AppStorage.setOrCreate('muyu_mainTab', 0);
  }

  onDestroy(): void {
    hilog.info(DOMAIN, TAG, 'onDestroy');
  }

  onWindowStageCreate(windowStage: window.WindowStage): void {
    windowStage.loadContent('pages/Index', (err) => {
      if (err.code) {
        hilog.error(DOMAIN, TAG, 'loadContent failed: %{public}s', JSON.stringify(err));
        return;
      }
      this.applyWindowBackground(windowStage);
    });
  }

  onWindowStageDestroy(): void {
    hilog.info(DOMAIN, TAG, 'onWindowStageDestroy');
  }

  onForeground(): void {
    hilog.info(DOMAIN, TAG, 'onForeground');
  }

  onBackground(): void {
    hilog.info(DOMAIN, TAG, 'onBackground');
  }

  onConfigurationUpdate(newConfig: Configuration): void {
    // 深浅色切换后重新对齐窗口底色，避免切换瞬间闪白
    try {
      window.getLastWindow(this.context).then((win: window.Window) => {
        win.setWindowBackgroundColor(this.pageBackgroundColor());
      }).catch(() => {
        // 窗口尚未就绪，忽略
      });
    } catch (err) {
      hilog.warn(DOMAIN, TAG, 'sync window background failed');
    }
  }

  /** 把页面底色同步到窗口背景，避免启动与切换时出现底色断层 */
  private applyWindowBackground(windowStage: window.WindowStage): void {
    try {
      const win: window.Window = windowStage.getMainWindowSync();
      win.setWindowBackgroundColor(this.pageBackgroundColor());
    } catch (err) {
      hilog.warn(DOMAIN, TAG, 'setWindowBackgroundColor failed');
    }
  }

  private pageBackgroundColor(): string {
    try {
      const color: number = this.context.resourceManager.getColorSync($r('app.color.bg_page').id);
      const hex: string = (color & 0xFFFFFF).toString(16);
      return `#${('000000' + hex).slice(-6)}`;
    } catch (err) {
      return '#F4F6FA';
    }
  }
}