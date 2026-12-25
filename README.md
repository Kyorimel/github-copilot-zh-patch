# GitHub Copilot 桌面端中文补丁（非官方）

给 Windows 版 **GitHub Copilot 桌面客户端** 提供简体中文界面。不改官方程序、不替换官方文件、不破坏数字签名，卸载即恢复原样。

## 装完之后是什么效果

装一次就好，之后**继续点你原来的 GitHub Copilot 图标**，打开就是中文。

- 不新建任何快捷方式，桌面和开始菜单还是原来那两个图标
- 不弹控制台窗口，不打开浏览器或任何其它页面
- 不用每次手动运行什么启动器，装完就忘
- 应用已经在跑时再点图标，只是把窗口切到前台，不会开第二个

## 当前适配状态

| 项目 | 值 |
| --- | --- |
| 应用 | GitHub Copilot 桌面客户端（`github.exe`） |
| 已验证版本 | **1.8.0** |
| 系统 | Windows 10/11 x64 |
| 官方签名 | 保持 Valid（未修改 exe） |
| 巡检结果 | 首页 + 项目页 + 10 个设置页 + 自动化页（个人 / 共享 / 梦境 / 新建对话框）+ 拉取请求页 + 更多页，界面文案 0 条漏翻；自定义页静态标签已译，市场卡片描述支持在线自动翻译 |

社区同类补丁作者只验证到 1.1.2；本补丁是按 1.8.0 实测适配的。

## 安装

需要 Node.js 18+ 和 Windows 10/11 x64。

```powershell
git clone https://github.com/Kyorimel/github-copilot-zh-patch.git "$env:LOCALAPPDATA\CopilotZhPatch"
cd "$env:LOCALAPPDATA\CopilotZhPatch"
powershell -ExecutionPolicy Bypass -File .\setup.ps1 -Action Install
```

安装做三件事：记录 node 路径、把官方快捷方式备份到 `backup\links\`、把官方快捷方式改成经 `launch.vbs` 静默拉起启动器。**不会**创建新图标。

## 使用

双击原来的 GitHub Copilot 图标即可，没有其它步骤。

## 官方版本更新提示

启动时会读取 `github.exe` 的 `ProductVersion`，并与最近一次安装/更新补丁时记录的版本比较。若发现版本变化，汉化注入完成后会弹出一次提示：

> 软件版本已更新，某些翻译可能不生效。请更新中文补丁。

每个官方版本只提示一次；更新中文补丁后重新运行 `setup.ps1 -Action Install`，会记录新的基准版本。版本提示记录在 `backup\\install-manifest.json`，不会改动官方程序或用户配置。

## 临时停用 / 重新启用

```powershell
powershell -ExecutionPolicy Bypass -File .\setup.ps1 -Action Disable   # 恢复官方原版
powershell -ExecutionPolicy Bypass -File .\setup.ps1 -Action Enable    # 重新接管
```

Disable 只是把快捷方式还原，备份仍在，随时可以 Enable 回来。

## 卸载

```powershell
powershell -ExecutionPolicy Bypass -File .\setup.ps1 -Action Uninstall
```

还原官方快捷方式、清理隔离配置目录与注册表项。官方应用、官方配置、登录状态都不受影响。

## 巡检 / 补翻译

Copilot 更新后若有新英文：

```powershell
powershell -ExecutionPolicy Bypass -File .\setup.ps1 -Action Audit
```

生成 `logs\untranslated-report.txt`，列出疑似漏翻的界面文案。把原文和译文加进 `src\zh-CN.js` 的表里即可。

## 自定义市场描述自动翻译

自定义（Customize）页面 `/extensions` 中，市场卡片的英文描述会自动翻译为简体中文，并在当前运行会话内按原文缓存。只有市场卡片描述文本会发送到 Google 翻译；不会翻译或发送聊天、AI 回复、项目名或用户内容。该功能需要联网；若翻译服务不可用，保留原文，手工词典翻译不受影响。市场条目名称和品牌名保持原样。

## 工作原理

```text
官方快捷方式（桌面 / 开始菜单）
        │  wscript 静默执行 launch.vbs   ← 无控制台窗口
        ▼
src/launcher.js  ── 复用真实配置（符号链接，排除 webview2）
        │           启动 github.exe --config-dir <隔离目录>
        │           环境变量：GITHUB_APP_TEST_CDP_PORT / GITHUB_APP_TEST_CAPTURE_DIR
        ▼
   WebView2 调试端口（仅本机回环）
        │
        ▼
src/zh-CN.js  ── 注入页面
        · 精确表 EXACT（归一化空白后匹配）
        · 片段表 FRAGMENT（处理标签+值拆分）
        · 正则表 RULES（处理带变量的句子）
        · 整句表 SENTENCES（处理逐词动画段落，保留内嵌链接）
        · MutationObserver 跟踪动态渲染
        │
        ▼
   只改 Text Node / placeholder / aria-label / title / alt
```

**为什么必须接管快捷方式**：应用自带的 test CDP 通道有硬性约束——`capture CDP requires an explicit --config-dir`。实测确认环境变量 `COPILOT_HOME` 不能替代命令行参数，WebView2 的 `WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS`（环境变量与注册表策略两种形式）以及 `--remote-debugging-port` 在 1.6.2 上全部无效。所以唯一不改动官方程序的办法，就是让入口在启动时自带 `--config-dir`。

这个通道还要求 WebView2 profile 是全新的，所以启动器把真实配置用符号链接复用，唯独 `webview2` 目录不链接、每次启动重建。

## 不翻译的内容

- 代码块、终端、Markdown 正文
- 用户消息、助手消息正文
- 输入框里用户输入的内容
- 项目名、仓库名、用户名、模型名、提供商名、命令标识
- 配色方案名（Catppuccin、Tokyo Night 等专有名词）
- 快捷键组合（Ctrl、Shift 等）

## 安全边界

- 调试端口随机分配，只监听 `127.0.0.1`，不对外暴露。
- 不上传任何 API 密钥、GitHub Token、聊天内容或代码。
- 官方 `github.exe` 从未被修改，签名始终 Valid。
- 巡检脚本只读：不发送消息、不改设置值、不执行仓库操作。
- 卸载后不残留注册表项、不留快捷方式改动。

## 已知限制

1. **Copilot 自动更新后快捷方式可能被重建**。若某天点图标又变回英文，重跑一次 `-Action Install` 即可（幂等，会自动跳过已接管项）。
2. **Copilot 更新后文案可能变**。需要重新跑 `-Action Audit` 补翻译；启动器本身通常不用改。
3. **少数动态内容可能漏翻**。例如运行时从远端拉取的错误消息、新实验功能页面。
4. **最终是「入口级」接管，不是内核级**。如果从其它路径直接运行 `github.exe`（例如命令行手动启动），不会汉化。
5. **不是官方支持**。与 GitHub, Inc. 无关联。
6. 首次启动约需 2–3 秒建立注入连接，期间界面可能短暂显示英文。

## 文件结构

```text
github-copilot-zh-patch/
├─ setup.ps1                  安装 / 卸载 / 状态 / 巡检 / 停用 / 启用
├─ launch.vbs                 静默入口（wscript，无控制台，纯 ASCII）
├─ src/
│  ├─ cdp.js                  极简 CDP 客户端
│  ├─ launcher.js             汉化启动器（核心）
│  ├─ update-notice.js        检测官方版本变化并生成提示
│  ├─ update-notice.test.js   版本提示逻辑测试
│  ├─ zh-CN.js                翻译表 + 注入逻辑
│  ├─ audit.js                未翻译文案巡检
│  ├─ verify.js               当前界面中文状态与文本抽样
│  ├─ pages.js                列出 CDP 页面（确认无误开窗口）
│  ├─ rescan.js               手动重扫
│  ├─ inspect.js / probe.js / grab.js   界面文案采集与诊断（开发用）
│  └─ …                       其余诊断小工具
└─ （运行时生成，已在 .gitignore 中）
   ├─ profile/                隔离配置目录（符号链接到真实配置）
   ├─ backup/                 安装清单与官方快捷方式备份
   └─ logs/                   启动日志、巡检报告、截图
```
