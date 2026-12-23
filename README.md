# 沐语（MuYu）· 鸿蒙原生邮箱客户端

**沐语** 是一款基于 HarmonyOS 的第三方邮箱客户端，使用 ArkTS + ArkUI 原生开发，包名 `com.muyu.email`。
界面与路由沿用 HdsNavigation + HdsTabs 的通用页面路由架构：单入口 `pages/Index.ets` + `NavPathStack` + `pageMap`，所有二级页面均为 `HdsNavDestination`。

## 功能

- **添加邮箱账号**：内置 QQ 邮箱、网易 163 / 126 邮箱、Gmail 预设，也支持自定义 IMAP / SMTP 服务器、端口与 SSL 开关。
- **收取邮件**：基于原生 `TLSSocket` 实现 IMAP 客户端（CAPABILITY / LOGIN / ID / LIST / SELECT / UID SEARCH / UID FETCH / UID STORE / LOGOUT），支持增量同步与本地缓存。
- **阅读邮件**：MIME 解析（multipart、base64、quoted-printable、RFC 2047 编码字、GBK / UTF-8 等字符集），HTML 正文转为纯文本阅读，附件列表展示；打开即标记已读（同步回服务器）。
- **写邮件 / 回复**：SMTP 发送（支持 465 隐式 TLS 与 587 STARTTLS），UTF-8 正文与标题编码。
- **首页与分类筛选**：标题栏右侧为「更多 / 搜索」；更多菜单提供同步刷新、快捷切换账号、一键已读、新建/编辑分组、时久在前 / 时新在前、全部删除（二次确认）；标题栏下方为当前账号的邮件筛选条：全部、已读、未读、自定义分组（A分组 / B分组 及新建分组），支持本地分组筛选与排序；下拉刷新。
- **搜索**：独立路由页，支持按发件人、主题、收件人、摘要与正文关键词搜索全部本地缓存邮件，并在结果中打开详情与切换星标。
- **收藏**：收藏页签汇总所有账号已标星邮件，可下拉同步各账号收件箱并取消收藏。
- **文件夹与未读角标**：收件箱、已发送、草稿、垃圾箱等文件夹及未读数，点击进入对应子文件夹路由页。
- **账号管理**：多账号、默认账号切换、编辑、删除；入口整合在「我的 → 邮箱设置 → 账号管理」，快速切换可由首页更多菜单直达；授权码保存在系统 AssetStore（安全存储），失败时回退到应用 Preferences。
- **我的 / 设置 / 关于**：封面渐变 + 资料卡悬浮的视觉样式，展示当前账号、收件箱/收藏/账号统计；邮箱设置包含账号管理、同步封数、邮件签名与清除缓存；关于页展示版本信息与 QQ 邮箱授权码指引。

## 页面与路由

| 路由名 / 页签 | 组件 | 说明 |
| --- | --- | --- |
| Tab：首页 | `InboxPage` | 当前账号收件箱：筛选条（全部 / 已读 / 未读 / 分组）、下拉刷新、标星、打开详情 |
| Tab：分类 | `FoldersPage` | 文件夹列表与未读数，点击文件夹进入子文件夹路由页 |
| Tab：收藏 | `FavoritesPage` | 汇总全部账号的星标邮件，下拉刷新、打开详情、取消收藏 |
| Tab（入口型）：编辑 | `compose` | 写邮件页签，点击即以通用路由压栈 `ComposePage` |
| Tab：我的 | `MinePage` | 封面资料卡 + 统计卡 + 入口卡；邮箱设置、关于沐语 |
| `folderMail` | `FolderMailPage` | 指定文件夹（子文件夹页）的邮件列表 |
| `mailDetail` | `MailDetailPage` | 邮件详情：头部信息、正文、附件、回复 / 标星 / 标未读 |
| `compose` | `ComposePage` | 写邮件 / 回复 |
| `search` | `SearchPage` | 搜索页：返回 + 搜索栏 + 结果列表，打开详情 / 切换星标 |
| `accounts` | `AccountsPage` | 账号管理（切换默认、编辑、删除、添加） |
| `addAccount` | `AddAccountPage` | 添加 / 编辑账号，支持预设与高级 IMAP/SMTP 参数、测试连接 |
| `settings` | `SettingsPage` | 设置：账号管理入口、同步封数、邮件签名、清除缓存 |
| `about` | `AboutPage` | 关于沐语 |

路由使用 `common/AppNav.ets` 的 `pushParamPage(pathStack, name, param)`，并在 `pages/Index.ets` 的 `pageMap(name, param)` 中分发到对应组件；参数统一为模型类（`MailOpenParam`、`FolderOpenParam`、`ComposeParam`、`AccountEditParam`、`SearchParam` 等）。底部 5 个页签（首页 / 分类 / 收藏 / 编辑 / 我的）为一级页，二级页面统一通过通用页面路由进入。

## 项目结构

```
MuYu/
├── AppScope/app.json5                 # 包名 com.muyu.email / 版本 1.0.0 / 应用名 沐语
├── entry/src/main/ets/
│   ├── entryability/EntryAbility.ets  # 初始化本地存储、设置窗口底色
│   ├── common/                        # AppNav 路由、DesignSpec 尺寸、Materials 材质、
│   │                                  # BreakpointObserver 断点、JsonUtil、MailCodec、MailFormat、AppVersion
│   ├── components/                    # StateView、MailRow 邮件行、FormFields 表单行
│   ├── model/MailModels.ets           # 账号、服务商预设、邮件、文件夹、附件、路由参数
│   ├── services/
│   │   ├── MailSocket.ets             # TLSSocket / TCPSocket 封装（域名优先、IP 回退、STARTTLS 升级）
│   │   ├── ImapClient.ets             # IMAP 协议客户端
│   │   ├── SmtpClient.ets             # SMTP 协议客户端（AUTH LOGIN，支持 STARTTLS）
│   │   ├── MimeParser.ets             # MIME / RFC 2047 解析
│   │   ├── MailService.ets            # 会话池、同步、正文加载、已读/标星、发送、登录测试
│   │   ├── AccountStore.ets           # 账号持久化与默认账号
│   │   ├── SecretStore.ets            # 授权码安全存储（AssetStore + Preferences 回退）
│   │   ├── MailCacheStore.ets         # 邮件缓存（filesDir JSON）
│   │   ├── MailSettings.ets           # 设置（同步封数、签名等）
│   │   ├── MailFilterStore.ets         # 首页筛选（全部/已读/未读/分组）、分组持久化与排序
│   │   └── ByteQueue.ets              # 字节缓冲区
│   └── pages/                         # Index + 上述各页面
```

## 使用 QQ 邮箱

1. 在电脑浏览器登录 QQ 邮箱 → 右上角「设置」→「账户」→ 开启「POP3/SMTP 服务」与「IMAP/SMTP 服务」，按提示生成 16 位**授权码**。
2. 打开沐语 →「我的」→「邮箱设置」→「账号管理」→「添加邮箱账号」，选择 **QQ邮箱** 预设（自动填入 `imap.qq.com:993`、`smtp.qq.com:465`，SSL 开启）。
3. 输入 QQ 邮箱地址与**授权码**（不是 QQ 登录密码），点击「测试连接」成功后「保存并收取」。
4. 首次同步会收取收件箱最新邮件；在邮件列表下拉可增量刷新。

> 安全提示：沐语不经过任何第三方服务器，账号信息与邮件缓存仅保存在本机；授权码存入系统 AssetStore。请勿在公共设备上保存邮箱授权码。

## 构建

环境：DevEco Studio（HarmonyOS SDK 26 / 兼容 API 23+）、Node / hvigor 随 DevEco Studio 提供。

```powershell
$env:DEVECO_SDK_HOME = 'D:\DevEco Studio\sdk'
$env:JAVA_HOME = 'D:\DevEco Studio\jbr'
$env:PATH = 'D:\DevEco Studio\jbr\bin;' + $env:PATH
& 'D:\DevEco Studio\tools\hvigor\bin\hvigorw.bat' assembleHap --mode module -p product=default -p buildMode=debug --no-daemon
```

产物：`entry/build/default/outputs/default/entry-default-unsigned.hap`（未签名）。仓库不包含本地签名材料；如需签名安装，请在 DevEco Studio 中打开 **File → Project Structure → Signing Configs** 配置自己的证书，或自行在本地 `build-profile.json5` 中添加 `signingConfigs`（相关证书与密码文件已被 `.gitignore` 排除，请勿提交）。也可通过 `hdc install -r <已签名 HAP>` 安装。

## 说明

- 网络权限：`ohos.permission.INTERNET`、`ohos.permission.GET_NETWORK_INFO`（`module.json5`）。
- TLS / STARTTLS 之外不提供明文降级；SMTP 在 587 等明文端口发现服务器支持 STARTTLS 时会自动升级加密。
- 部分服务商（如 Gmail）要求使用「应用专用密码」并开启 IMAP 访问；如果登录失败请优先检查授权码 / 应用密码与 IMAP 服务开关。
