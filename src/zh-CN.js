/* GitHub Copilot 桌面端简体中文运行时汉化脚本
 * 只替换界面文案（文本节点 / placeholder / aria-label / title）
 * 不触碰代码块、终端、输入框内容、用户与助手消息、项目名、模型名、命令标识
 */
(() => {
  if (window.__COPILOT_ZH_PATCH__) {
    // 已注入过，仅刷新心跳
    window.__COPILOT_ZH_PATCH__.beat();
    return 'already';
  }

  // ── 精确匹配表：原文 === key 才替换 ───────────────────────────────
  const EXACT = {
    // 侧栏 / 导航
    'Sidebar': '侧边栏',
    'Quick links': '快捷链接',
    'New': '新建',
    'Pull requests': '拉取请求',
    'Automations': '自动化',
    'Customize': '自定义',
    'More': '更多',
    'Projects': '项目',
    'No projects yet': '暂无项目',
    'Sessions': '会话',
    'No sessions yet': '暂无会话',
    'My work': '我的工作',

    // 输入区
    'Computer': '电脑',
    'Chat': '对话',
    'Default': '默认',
    'Interactive': '交互式',
    'Plan': '规划',
    'Autopilot': '自动驾驶',
    'Message': '消息',
    'Send message': '发送消息',
    'Add context & more': '添加上下文等',
    'Ask anything or paste a URL. Use / for commands, & sessions, # issues…':
      '随便问，或粘贴一个 URL。用 / 输入命令，& 选择会话，# 关联议题…',
    'Ask anything or paste a URL. Use / for commands, & for sessions, # for issues…':
      '随便问，或粘贴一个 URL。用 / 输入命令，& 选择会话，# 关联议题…',
    'Stop': '停止',
    'Attach': '添加附件',

    // 首页 / 提示
    'Get started with one of these project ideas.': '从这些项目想法开始。',
    'GitHub Copilot uses AI. Check for mistakes.': 'GitHub Copilot 使用 AI，请注意核对。',
    'Report a bug or suggest a feature': '报告问题或建议功能',
    'Share feedback': '分享反馈',
    'This will be posted as a public GitHub issue.': '这会以公开 GitHub 议题的形式发布。',
    'What feedback would you like to share?': '你想反馈什么？',
    'Cancel': '取消',
    'Send': '发送',
    'Close': '关闭',
    'Back': '返回',
    'Next': '下一步',
    'Done': '完成',
    'Save': '保存',
    'Delete': '删除',
    'Remove': '移除',
    'Rename': '重命名',
    'Archive': '归档',
    'Retry': '重试',
    'Confirm': '确认',
    'Continue': '继续',
    'Learn more': '了解更多',
    'On': '开',
    'Off': '关',
    'Enabled': '已启用',
    'Disabled': '已禁用',
    'Yes': '是',
    'No': '否',

    // 设置：分类
    'Settings': '设置',
    'General': '常规',
    'Accounts': '账户',
    'Themes': '主题',
    'Accessibility': '辅助功能',
    'Voice dictation': '语音听写',
    'Computer Use': '计算机使用',
    'Model providers': '模型提供商',
    'Experimental': '实验功能',
    'Environments': '环境',
    'Preview': '预览',
    'Search settings': '搜索设置',
    'Search settings…': '搜索设置…',
    'Close dialog': '关闭对话框',
    'Skip to settings content': '跳到设置内容',

    // 设置：常规
    'Check for updates': '检查更新',
    'Automatically check for updates': '自动检查更新',
    'Check for new versions in the background. When off, you can still check manually at any time.':
      '在后台检查新版本。关闭后仍可随时手动检查。',
    'Storage location': '存储位置',
    'Where repositories are stored.': '仓库的存放位置。',
    'Change location…': '更改位置…',
    'Current theme': '当前主题',
    "Customize the app's color palette": '自定义应用的配色方案',
    'Change theme': '更换主题',
    'Start on system start': '开机时启动',
    'Automatically launch GitHub Copilot when you log in to your computer.':
      '登录电脑时自动启动 GitHub Copilot。',
    'Show in system tray': '在系统托盘中显示',
    'Keep running when window is closed': '关闭窗口后继续运行',
    'Delete chats without confirmation': '删除对话时不确认',
    'Skip the confirmation dialog when deleting chats.': '删除对话时跳过确认对话框。',
    'Delete My work views without confirmation': '删除“我的工作”视图时不确认',
    'Skip the confirmation dialog when deleting My work views.':
      '删除“我的工作”视图时跳过确认对话框。',
    'Find in workspace position': '工作区内查找框位置',
    'Position of the find-in-workspace dialog when active.': '工作区内查找对话框激活时的位置。',
    'Top right': '右上',
    'Enable sound': '启用声音',
    'Play a sound when a session needs attention.': '会话需要关注时播放声音。',
    'Session complete sound': '会话完成提示音',
    "Sound when a session's task is complete.": '会话任务完成时的提示音。',
    'Needs input sound': '需要输入提示音',
    'Sound when a session needs your input.': '会话需要你输入时的提示音。',
    'Volume': '音量',
    'Adjust notification volume.': '调整通知音量。',
    'Notifications': '通知',
    'Reset to default location': '重置为默认位置',
    'Copy path': '复制路径',
    'Show in Explorer': '在资源管理器中显示',

    // 设置：计算机使用
    'Computer Use lets Copilot interact with desktop apps by clicking controls, entering text, and using visual context.':
      '“计算机使用”让 Copilot 通过点击控件、输入文字和视觉上下文来操作桌面应用。',
    'Enable Computer Use': '启用计算机使用',
    'Allow sessions to request control of apps and windows when needed.':
      '允许会话在需要时申请控制应用和窗口。',
    'Checking Computer Use status.': '正在检查计算机使用状态。',
    'Always allowed apps': '始终允许的应用',
    'Apps you always allow can be controlled without asking. Removing an app asks again next time.':
      '始终允许的应用可被直接控制而不再询问。移除后下次会重新询问。',
    'Apps you always allow will appear here.': '你始终允许的应用会显示在这里。',
    'No always allowed apps.': '没有始终允许的应用。',
    'Enable Computer Use to use these controls.': '启用计算机使用后才能使用这些控件。',
    'Enable Browser Use': '启用浏览器使用',
    'Allow sessions to control your signed-in Chrome or Edge through the GitHub Copilot extension.':
      '允许会话通过 GitHub Copilot 扩展控制你已登录的 Chrome 或 Edge。',
    'Checking Browser Use status.': '正在检查浏览器使用状态。',

    // 设置：语音
    'Set up voice dictation': '设置语音听写',
    'A speech-to-text model is required to record. Download one from voice settings to get started.':
      '录音需要语音转文字模型。请先从语音设置中下载一个模型。',
    'Open voice settings': '打开语音设置',
    'Input device': '输入设备',
    'Choose which microphone Voice dictation should use when recording.':
      '选择语音听写录音时使用的麦克风。',
    'System default': '系统默认',
    'Microphone permissions': '麦克风权限',
    'Allow desktop apps to access your microphone in Settings.':
      '在系统设置中允许桌面应用访问麦克风。',
    'Open preferences': '打开系统设置',
    'Test microphone': '测试麦克风',
    'Record a short local sample to check whether Voice dictation can hear the selected input.':
      '录制一段本地短样本，检查语音听写能否听到所选输入。',
    'Test mic': '测试麦克风',
    'Shortcut': '快捷键',
    'Keyboard shortcut to activate voice transcription.': '激活语音转写的键盘快捷键。',
    'Push to talk': '按住说话',
    'Hold the shortcut to record. Release to stop and transcribe.':
      '按住快捷键开始录音，松开即停止并转写。',
    'Transcription models': '转写模型',
    'Choose an English-only or multilingual model for private, on-device transcription.':
      '选择纯英文或多语言模型，在本机离线转写。',
    'Not installed': '未安装',
    'Download': '下载',
    'Conversation transcript': '对话转录',
    'Adjust how conversation content behaves with screen readers.':
      '调整对话内容对屏幕阅读器的呈现方式。',
    'Stabilize transcript for screen readers': '为屏幕阅读器稳定转录内容',

    // 设置：账户
    'Connected accounts': '已连接账户',
    'Repositories use the default account unless changed in repository settings.':
      '除非在仓库设置中更改，否则仓库使用默认账户。',
    'Add account': '添加账户',
    'Upgrade Copilot': '升级 Copilot',
    'Upgrade your Copilot plan for higher usage limits, premium models, AI reviews and more.':
      '升级 Copilot 套餐以获得更高用量上限、高级模型、AI 评审等。',
    'Upgrade plan': '升级套餐',
    'Plan': '套餐',
    'Chat messages': '对话消息',
    'Resets monthly. Each request costs its model’s multiplier toward your allowance.':
      '每月重置。每次请求按所用模型的倍率消耗额度。',
    'Learn more about plans. Opens in a new browser tab.': '了解套餐详情（在新标签页打开）。',
    'Upgrade plan. Opens in a new browser tab.': '升级套餐（在新标签页打开）。',

    // 设置：会话
    'Default model for new sessions': '新会话的默认模型',
    'Model and reasoning: Choose a preferred model': '模型与推理：选择一个首选模型',
    'Latest used': '最近使用',
    'Manage sessions': '管理会话',
    'Open the full sessions table to browse, rename, archive, or delete sessions and free up disk space.':
      '打开完整会话列表，浏览、重命名、归档或删除会话以释放磁盘空间。',
    'Verbosity': '详细程度',
    'Choose how much detail sessions show in the conversation view.':
      '选择会话在对话视图中显示的详细程度。',
    'Balanced': '均衡',
    'Instructions': '指令',
    'App instructions': '应用指令',
    'Editable instructions stored by this app and added to new sessions.':
      '由本应用保存并添加到新会话的可编辑指令。',
    'File-backed instructions': '文件指令',
    'These files are discovered by the Copilot runtime and applied when enabled. Edit the source file to change them.':
      '这些文件由 Copilot 运行时发现，启用后生效。修改请编辑源文件。',
    'No file-backed instructions were found.': '未找到文件指令。',
    "Add 'Made with AI' label to generated images": '为生成的图片添加“由 AI 生成”标记',
    'Applies to newly generated and edited images.': '适用于新生成和编辑的图片。',
    'Tool permissions': '工具权限',
    'Approve all': '全部批准',
    'Always-allowed plugin extensions': '始终允许的插件扩展',
    'No plugin extensions are always allowed.': '没有始终允许的插件扩展。',
    'Agent assessment': '智能体评估',
    'Generate and update agent assessments in pull request descriptions.':
      '在拉取请求描述中生成并更新智能体评估。',
    'Agent merge reply attribution': '智能体合并回复署名',
    'Commit attribution': '提交署名',
    'Include a  trailer in commit messages written by Copilot.':
      '在 Copilot 撰写的提交信息中加入 trailer。',
    'Memory': '记忆',
    'Let Copilot store and recall preferences and repository facts. Applies to new and resumed local sessions.':
      '允许 Copilot 保存并回忆偏好和仓库事实。适用于新建和恢复的本地会话。',
    'New sessions remote access': '新会话的远程访问',
    'Choose the default remote access for new sessions.': '选择新会话的默认远程访问方式。',
    'View only': '仅查看',
    'Remote session history': '远程会话历史',
    'Automatically add sessions updated within this window when an environment connects.':
      '环境连接时，自动加入在此时间窗内更新过的会话。',
    'Default branch prefix': '默认分支前缀',
    'Prefix added to generated branch names. Use   for your GitHub login.':
      '添加到生成分支名的前缀。用  表示你的 GitHub 登录名。',
    'Worktree location': '工作树位置',
    'Global storage': '全局存储',
    'Keep awake': '保持唤醒',
    'Prevent sleep while a session is active. Keep awake for some additional time after a session goes idle.':
      '会话活动期间阻止休眠。会话空闲后还会额外保持一段时间。',
    'Keep awake while agent is running': '智能体运行时保持唤醒',
    'Delete sessions without confirmation': '删除会话时不确认',
    'Skip the confirmation dialog when deleting sessions.': '删除会话时跳过确认对话框。',
    'Archive sessions without confirmation': '归档会话时不确认',
    'Skip the confirmation dialog when archiving sessions.': '归档会话时跳过确认对话框。',
    'Close terminals without confirmation': '关闭终端时不确认',
    'Skip the confirmation dialog when closing terminals.': '关闭终端时跳过确认对话框。',
    'Edit messages without confirmation': '编辑消息时不确认',
    'Skip the confirmation dialog when editing a message rewinds the conversation, which can also restore workspace files.':
      '编辑消息会回退对话时跳过确认对话框，该操作也可能恢复工作区文件。',
    'Retry responses without confirmation': '重试回复时不确认',
    'Skip the confirmation dialog when retrying a response rewinds the conversation, which can also restore workspace files.':
      '重试回复会回退对话时跳过确认对话框，该操作也可能恢复工作区文件。',
    'Show Copilot CLI Session': '显示 Copilot CLI 会话',
    'Session cleanup': '会话清理',
    'Archive merged sessions': '归档已合并会话',
    'Move inactive sessions to archive after their pull request has been merged.':
      '拉取请求合并后，将不活跃的会话移入归档。',
    'Delete archived sessions': '删除已归档会话',
    'Permanently delete archived sessions after this amount of time. This also deletes workflow runs.':
      '超过该时间后永久删除已归档会话，同时删除工作流运行记录。',
    'No prefix': '无前缀',

    // 设置：主题
    'Mode': '模式',
    'Light or dark appearance.': '浅色或深色外观。',
    'System': '跟随系统',
    'Light': '浅色',
    'Dark': '深色',
    'Terminal appearance': '终端外观',
    "Customize the terminal's mode independently from the app.": '独立于应用设置终端的模式。',
    'Terminal font': '终端字体',
    'Set the font used for embedded terminals.': '设置内嵌终端使用的字体。',
    'Terminal WebGL rendering': '终端 WebGL 渲染',
    'Use your graphics card to draw embedded terminals. Turn it off if you see display problems. Changes apply immediately.':
      '使用显卡绘制内嵌终端。若出现显示问题可关闭，更改立即生效。',
    'Palettes': '配色方案',
    'Staff picks': '官方精选',
    'Active': '使用中',
    'More palettes': '更多配色',
    'Search palettes': '搜索配色',
    'Sort and filter palettes': '排序与筛选配色',
    'Feeling lucky': '随机一个',

    // 设置：辅助功能
    'Display': '显示',
    'Adjust zoom, contrast, cursor behavior, color distinctions, and motion.':
      '调整缩放、对比度、光标行为、颜色区分和动效。',
    'Zoom': '缩放',
    'Scale the whole interface for larger text and controls.': '缩放整个界面以获得更大的文字和控件。',
    'Reduce motion': '减少动效',
    'Always': '始终',
    'Never': '从不',
    'High contrast': '高对比度',
    'Strengthen text, borders, and controls.': '增强文字、边框和控件的对比。',
    'Color filters': '颜色滤镜',
    'Adjust colors for color blindness.': '为色盲调整颜色。',
    'Configure': '配置',
    'Show pointer on hover': '悬停时显示手型光标',
    'Use a pointer cursor over buttons and links.': '在按钮和链接上使用手型光标。',
    'Show underlines': '显示下划线',
    'Make links easier to distinguish from surrounding text.': '让链接更容易与周围文字区分。',
    'Differentiate without color': '不依赖颜色区分',
    'Choose whether switches show On/Off labels, I/O symbols and whether charts use texture.':
      '选择开关是否显示开/关标签、I/O 符号，以及图表是否使用纹理。',
    'Control which notifications appear and how long they are displayed.':
      '控制显示哪些通知以及显示时长。',
    'Error duration': '错误提示时长',
    'Problems that require immediate attention.': '需要立即处理的问题。',
    'Announcement duration': '公告时长',
    "Updates that don't require immediate attention.": '不需要立即处理的更新。',
    'Show navigation hint': '显示导航提示',
    'Display a tip about using F6 after multiple Tab key presses.':
      '多次按 Tab 键后显示使用 F6 的提示。',
    'Announcements': '朗读提示',
    'Control what content is announced by a screen reader.': '控制屏幕阅读器朗读哪些内容。',
    'Interaction hints': '交互提示',
    'Announce keys to press for atypical interactions.': '朗读非常规交互需要按的键。',
    'Session activity announcements': '会话活动朗读',
    'Set what types of Copilot activity are announced.': '设置朗读哪些类型的 Copilot 活动。',
    'Reasoning': '推理',
    'Reasoning announcements': '推理朗读',
    'Tool calls': '工具调用',
    'Tool calls announcements': '工具调用朗读',
    'Code search': '代码搜索',
    'Code search announcements': '代码搜索朗读',
    'Reading files': '读取文件',
    'Reading files announcements': '读取文件朗读',
    'Creating files': '创建文件',
    'Creating files announcements': '创建文件朗读',
    'Editing files': '编辑文件',
    'Editing files announcements': '编辑文件朗读',
    'Running CLI commands': '运行 CLI 命令',
    'Running CLI commands announcements': '运行 CLI 命令朗读',
    'CLI commands finish running': 'CLI 命令运行结束',
    'CLI commands finish running announcements': 'CLI 命令结束朗读',
    'Changing models and agents': '切换模型和智能体',
    'Changing models and agents announcements': '切换模型和智能体朗读',
    'Compacting the conversation': '压缩对话',
    'Compacting the conversation announcements': '压缩对话朗读',
    'Keyboard': '键盘',
    'Control whether the app responds to keyboard shortcuts.': '控制应用是否响应键盘快捷键。',
    'Use keyboard shortcuts': '使用键盘快捷键',
    'Enable or disable all keyboard shortcuts.': '启用或禁用所有键盘快捷键。',
    'Keyboard shortcuts': '键盘快捷键',
    'View and remap shortcuts for every command.': '查看并重新映射所有命令的快捷键。',
    'Command palette': '命令面板',
    'Find in file': '在文件中查找',
    'Find next match': '查找下一个',
    'Find previous match': '查找上一个',
    'Open settings': '打开设置',
    'View keyboard shortcuts': '查看键盘快捷键',
    'Go to session by number': '按编号跳转会话',
    'Next unread session': '下一个未读会话',
    'Quote selection': '引用选中内容',
    'Copy selection': '复制选中内容',
    'Add widget': '添加小组件',
    'Add repositories': '添加仓库',
    'Save widget repositories': '保存小组件仓库',
    'Navigation': '导航',
    'Go back': '后退',
    'Go forward': '前进',
    'Previous session': '上一个会话',
    'Next session': '下一个会话',
    'Previous region': '上一个区域',
    'Next region': '下一个区域',
    'Toggle sidebar': '切换侧边栏',
    'Go to selection actions': '跳到选中内容操作',
    'Collapse or expand thinking': '折叠或展开思考过程',
    'Expand tables': '展开表格',
    'Assign…': '分配…',
    'Previous artifact': '上一个产出',
    'Next artifact': '下一个产出',
    'Older version': '旧版本',
    'Newer version': '新版本',
    'Toggle file edits panel': '切换文件编辑面板',
    'Toggle panel': '切换面板',
    'Toggle file tree': '切换文件树',
    'Maximize or restore panel': '最大化或还原面板',
    'Go to review changes': '跳到审阅改动',
    'Go to pull request overview': '跳到拉取请求概览',
    'Open plan panel': '打开规划面板',
    'Open or cycle terminal': '打开或切换终端',
    'Collapse all diff files': '折叠所有差异文件',
    'Sessions and projects': '会话与项目',
    'Go to file': '跳到文件',
    'New chat': '新对话',
    'New project': '新建项目',
    'Run or stop current session': '运行或停止当前会话',
    'Previous prompt': '上一条提示词',
    'Next prompt': '下一条提示词',
    'Open model and reasoning': '打开模型与推理',
    'Show usage popover': '显示用量浮层',
    'Cycle through composer modes': '循环切换输入模式',
    'Decrease reasoning effort': '降低推理强度',
    'Increase reasoning effort': '提高推理强度',
    'Tabs': '标签页',
    'New tab': '新建标签页',
    'Switch to tab by number': '按编号切换标签页',
    'Previous tab': '上一个标签页',
    'Next tab': '下一个标签页',
    'Close tab': '关闭标签页',
    'Split right': '向右拆分',
    'Split down': '向下拆分',
    'Reopen last closed tab': '重新打开上次关闭的标签页',
    'Browser': '浏览器',
    'Toggle Pick & Polish': '切换“挑选与润色”',
    'Capture screenshot': '截取屏幕',
    'Open pull request review': '打开拉取请求评审',
    'Comments': '评论',
    'Submit comment': '提交评论',
    'Quote reply': '引用回复',
    'Attach selection to prompt': '把选中内容附加到提示词',
    'Add comment': '添加评论',
    'Activate voice transcription': '激活语音转写',
    'Search commands…': '搜索命令…',
    'Search keyboard shortcuts': '搜索键盘快捷键',
    'Filter shortcuts': '筛选快捷键',
    'Edit voice dictation shortcut': '编辑语音听写快捷键',
    'Input device, System default': '输入设备，系统默认',

    // 设置：模型提供商
    'Configured providers': '已配置的提供商',
    'Access models from other providers with your own API keys. Keys stay private and go straight to the provider.':
      '用自己的 API 密钥接入其他提供商的模型。密钥仅本地保存，直接发送给提供商。',
    'Add provider': '添加提供商',
    'Connected': '已连接',
    'Not connected': '未连接',

    // 设置：实验功能
    'Experiments': '实验',
    'Early-access features that may change or be removed. Help shape the product by trying them out and sharing feedback.':
      '可能变更或移除的早期功能。试用并反馈，帮助塑造产品。',
    'Canvas': '画布',
    'Live Markdown File Editor': '实时 Markdown 文件编辑器',
    'Use one windowed Live editor with preview-first loading for a responsive Markdown file editing experience. Reopen the file after changing this setting.':
      '使用带预览优先加载的单窗口实时编辑器，获得流畅的 Markdown 编辑体验。更改此项后请重新打开文件。',
    'Disable PR-based session renaming': '禁用基于 PR 的会话重命名',
    'Stop the app from renaming existing sessions when a pull request is created or its title changes. Titles supplied by remote hosts such as copilotd still apply.':
      '创建拉取请求或其标题变化时，不再重命名已有会话。copilotd 等远程主机提供的标题仍然生效。',
    'Pele diagrams': 'Pele 图表',
    'Render Mermaid diagrams with Pele in chat and file previews.':
      '在对话和文件预览中用 Pele 渲染 Mermaid 图表。',
    'Assisted approvals by default': '默认使用辅助审批',
    'Set Assisted as the default for new local sessions once. You can choose another default afterward in Settings > Sessions > Tool permissions. Existing sessions are unchanged.':
      '将“辅助”设为新本地会话的默认审批方式（仅一次）。之后可在 设置 > 会话 > 工具权限 中另选默认值。已有会话不受影响。',
    'Assisted approval instructions': '辅助审批指令',
    'Add personal guidance for how Assisted reviews tool calls in local sessions. Changes apply when a session starts.':
      '添加个人指引，说明“辅助”在本地会话中如何审查工具调用。更改在会话开始时生效。',
    'WSL hosts': 'WSL 主机',
    'Discover WSL distributions and create sessions inside them.':
      '发现 WSL 发行版并在其中创建会话。',
    'Remote control': '远程控制',
    'Control local sessions from another device.': '从其他设备控制本地会话。',
    'Models': '模型',
    'Windows ML local models': 'Windows ML 本地模型',
    'Download and run Windows ML models on this device.': '在本设备上下载并运行 Windows ML 模型。',
    'Local model auto routing': '本地模型自动路由',
    'Azure DevOps integration': 'Azure DevOps 集成',
    'Connect to Azure DevOps repositories, make code changes, and view, create, and manage pull requests.':
      '连接 Azure DevOps 仓库，修改代码，查看、创建和管理拉取请求。',
    'Quiet marketplace notifications': '市场通知静默',
    'Show marketplace catalog status in Customize instead of as notifications.':
      '在“自定义”中显示市场目录状态，而不用通知提示。',
    'Use bundled git': '使用内置 git',
    'Use the git binary shipped with the app instead of the system-installed one. Falls back to your system git when off.':
      '使用应用自带的 git 而不是系统安装的版本。关闭时回退到系统 git。',
    'Companion device integration': '伴生设备集成',
    'Connect supported companion devices to navigate sessions, use voice input, and control integrations.':
      '连接支持的伴生设备以浏览会话、使用语音输入和控制集成。',
    'Issues and pull requests': '议题与拉取请求',
    'PR agent assessment': 'PR 智能体评估',
    'Pull request state menu': '拉取请求状态菜单',
    "Change a pull request's state from its status badge.": '通过状态徽章更改拉取请求的状态。',
    'Board view': '看板视图',
    'Dashboards': '仪表盘',
    'Other': '其他',
    'Impeccable design skill': '精致设计技能',
    'Customize resources from GitHub': '自定义来自 GitHub 的资源',
    'Search for, add and manage MCP servers, Skills and plugins from GitHub in Customize.':
      '在“自定义”中搜索、添加和管理来自 GitHub 的 MCP 服务器、技能和插件。',
    'Visual refresh': '视觉刷新',
    'Minimal composer': '极简输入框',
    'AI secret detection': 'AI 密钥检测',
    'Refreshing…': '正在刷新…',

    // 环境
    'Environments': '环境',
    'This computer': '本机',
    'Search': '搜索',
    'Search…': '搜索…',
    'Filter': '筛选',
    'Clear': '清除',
    'Clear all': '全部清除',
    'Apply': '应用',
    'Reset': '重置',
    'Refresh': '刷新',
    'Loading…': '正在加载…',
    'Loading': '正在加载',
    'Error': '错误',
    'Warning': '警告',
    'Success': '成功',
    'Failed': '失败',
    // 首页示例项目卡片
    'Build a snake game with score tracking and increasing speed.':
      '做一个贪吃蛇游戏，带计分和逐渐加速。',
    'Build a snake game with score tracking and increasing speed. Creates a sample folder.':
      '做一个贪吃蛇游戏，带计分和逐渐加速。会创建一个示例文件夹。',
    'Build a personal landing page with dark mode.':
      '做一个支持深色模式的个人主页。',
    'Build a personal landing page with dark mode. Creates a sample folder.':
      '做一个支持深色模式的个人主页。会创建一个示例文件夹。',
    'Build a to-do web app with smooth animations.':
      '做一个带流畅动效的待办事项网页应用。',
    'Build a to-do web app with smooth animations. Creates a sample folder.':
      '做一个带流畅动效的待办事项网页应用。会创建一个示例文件夹。',
    'Build a weather app that shows live forecasts.':
      '做一个显示实时天气预报的网页应用。',
    'Build a weather app that shows live forecasts. Creates a sample folder.':
      '做一个显示实时天气预报的网页应用。会创建一个示例文件夹。',
    'Create a space exploration quiz with animated feedback.':
      '做一个带动态反馈的太空探索问答。',
    'Create a space exploration quiz with animated feedback. Creates a sample folder.':
      '做一个带动态反馈的太空探索问答。会创建一个示例文件夹。',

    // 无障碍标签 / 工具提示
    'Back, Ctrl + Left bracket': '后退，Ctrl + 左方括号',
    'Forward, Ctrl + Right bracket': '前进，Ctrl + 右方括号',
    'Resize sidebar': '调整侧边栏宽度',
    'Configure sessions': '配置会话',
    'New session': '新建会话',
    'User profile and settings': '用户资料与设置',
    'Typeahead menu': '输入建议菜单',
    'Share feedback, Control + Enter': '分享反馈，Control + Enter',
    'Toggle sidebar': '切换侧边栏',
    'Search': '搜索',
    'New project': '新建项目',
    'Settings': '设置',
    'Close': '关闭',
    'More options': '更多选项',
    'Open menu': '打开菜单',
    'Collapse': '折叠',
    'Expand': '展开',
    'Scroll to top': '滚动到顶部',
    'Copy': '复制',
    'Copied': '已复制',
    'Copy code': '复制代码',
    'Copy message': '复制消息',
    'Edit message': '编辑消息',
    'Retry response': '重试回复',
    'Good response': '回答不错',
    'Bad response': '回答不佳',
    'Open in browser': '在浏览器中打开',
    'Open in editor': '在编辑器中打开',
    'Show in folder': '在文件夹中显示',
    'Rename session': '重命名会话',
    'Archive session': '归档会话',
    'Delete session': '删除会话',
    'Pin': '固定',
    'Unpin': '取消固定',

    // 输入区
    'Environment: Computer, This computer': '环境：电脑，本机',
    'Send message': '发送消息',
    'Attach files': '添加文件',
    'Voice input': '语音输入',
    'Stop generating': '停止生成',
    'What feedback would you like to share?': '你想反馈什么？',

    // 片段：标签 + 值被拆分的情况
    'Back,': '后退，',
    'Forward,': '前进，',

    // 片段：句子中间嵌了变量/组件，被拆成多个文本节点
    'Show the GitHub Copilot icon in the system tray': '在系统托盘中显示 GitHub Copilot 图标',
    'Configure additional options in': '在其他位置配置附加选项：',
    '1  action  without shortcut': '1 个操作没有快捷键',
    '2  actions  without shortcut': '2 个操作没有快捷键',
    'action  without shortcut': '个操作没有快捷键',
    'actions  without shortcut': '个操作没有快捷键',
    'for your GitHub login': '表示你的 GitHub 登录名',
    'Include a  trailer in commit messages written by Copilot.': '在 Copilot 撰写的提交信息中加入 trailer。',
    'Store new worktrees under the': '把新工作树存放在',
    'global storage location': '全局存储位置',
    'Use   for your GitHub login.': '用  表示你的 GitHub 登录名。',

    // 登录
    'Sign in': '登录',
    'Sign out': '退出登录',
    'Sign in to GitHub': '登录 GitHub',
    'Sign in to GitHub Enterprise Cloud (*.ghe.com)': '登录 GitHub Enterprise Cloud（*.ghe.com）',

    // 巡检补漏（第一批）
    'Show the GitHub Copilot icon in the system tray .': '在系统托盘中显示 GitHub Copilot 图标。',
    // 兄弟文本节点拼接后是「…tray.」（句号前无空格）
    'Show the GitHub Copilot icon in the system tray.': '在系统托盘中显示 GitHub Copilot 图标。',
    'Show the GitHub Copilot icon in the system tray': '在系统托盘中显示 GitHub Copilot 图标',
    'When you close the window, keep GitHub Copilot running in the system tray instead of quitting. Sessions keep running in the background.':
      '关闭窗口时让 GitHub Copilot 继续在系统托盘运行而不是退出。会话会在后台继续运行。',
    'Find in workspace position, Top right': '工作区内查找框位置，右上',
    'Preview session complete sound': '试听会话完成提示音',
    'Session complete sound, Copilot Success': '会话完成提示音，Copilot 成功',
    'Preview needs input sound': '试听需要输入提示音',
    'Needs input sound, Copilot Notification': '需要输入提示音，Copilot 通知',
    'Configure additional options in .': '在其他位置配置附加选项。',
    'Terminal font, Default': '终端字体，默认',
    'System follows your operating system. Always disables app animations and transitions. Never ignores the system reduced-motion preference.':
      '“跟随系统”沿用操作系统设置。“始终”会关闭应用动画与过渡。“从不”则忽略系统的减少动效偏好。',
    'Cycle agent modes with': '循环切换智能体模式：',
    'Sets Copilot to Interactive, Plan, or Autopilot. Requires Use keyboard shortcuts enabled.':
      '在交互式、规划、自动驾驶之间切换 Copilot。需要先启用“使用键盘快捷键”。',
    'Cycle agent modes with Shift + Tab': '用 Shift + Tab 循环切换智能体模式',
    '1  action  without shortcut': '1 个操作没有快捷键',
    '2  actions  without shortcut': '2 个操作没有快捷键',
    'Zoom, 100%': '缩放，100%',
    'Configure color filters': '配置颜色滤镜',
    'Error duration, 10 seconds': '错误提示时长，10 秒',
    'Announcement duration, 5 seconds': '公告时长，5 秒',
    'Learn more about microphone permissions. Opens in a new browser tab.':
      '了解麦克风权限详情（在新标签页打开）。',
    'Open preferences, microphone permissions': '打开系统设置，麦克风权限',
    'Connected, GitHub Copilot': '已连接，GitHub Copilot',
    'Ask agents for revision-aware PR confidence assessments and render them visually. Turn off to restore ordinary Markdown and PR instructions.':
      '让智能体给出与版本相关的 PR 置信度评估并以可视化方式呈现。关闭后恢复普通 Markdown 和 PR 指令。',
    'No environments yet': '暂无环境',
    'Available environments appear here automatically.': '可用环境会自动显示在这里。',
    '10 seconds': '10 秒',
    '5 seconds': '5 秒',
    'Copilot Notification': 'Copilot 通知',
    'Copilot Success': 'Copilot 成功',
    'Copilot Free': 'Copilot 免费版',
    '(opens tab)': '（在新标签页打开）',
    'opens tab': '在新标签页打开',
    'Search 59 palettes…': '搜索 59 种配色…',

    // 新建项目页
    'Work with repositories': '在仓库中工作',
    'Work on parallel tasks': '并行处理多项任务',
    'Triage recent issues': '梳理近期议题',
    'Automate routine work': '自动化重复工作',
    'Research work': '调研工作',
    'Review code': '审查代码',
    'Which repositories would you like to work on?': '你想在哪些仓库上工作？',
    'Search or type owner/repo…': '搜索或输入 owner/repo…',
    'Create new repository...': '创建新仓库…',
    'Create new repository…': '创建新仓库…',
    'Browse local folders and repositories...': '浏览本地文件夹和仓库…',
    'Browse local folders and repositories…': '浏览本地文件夹和仓库…',
    'Suggested repositories': '推荐的仓库',
    'Skip this step': '跳过这一步',
    'Skip this step, Ctrl + Enter': '跳过这一步，Ctrl + Enter',
    'Ask anything. Use / for commands or & for sessions…':
      '随便问。用 / 输入命令，& 选择会话…',
    'No models available': '没有可用模型',
    'Project': '项目',
    'Library': '资料库',
    'Loading Library…': '正在加载资料库…',
    'Loading Library...': '正在加载资料库…',
    'No automations yet': '暂无自动化',
    'Add to Library': '添加到资料库',
    'Project panel tabs': '项目面板标签',
    'Breadcrumb': '面包屑导航',
    'Scroll tabs left': '标签向左滚动',
    'Scroll tabs right': '标签向右滚动',
    'Add tab': '新建标签页',
    'Scroll to bottom': '滚动到底部',
    'Search GitHub repositories': '搜索 GitHub 仓库',
    'Utility': '工具',
    'Dismiss': '忽略',
    'Overview': '概览',
    'Automations': '自动化',
    'Settings': '设置',
    'Notifications': '通知',
    'Project options': '项目选项',
    'Chat messages quota: 0% used, Ctrl + Shift + U': '对话消息额度：已用 0%，Ctrl + Shift + U',
    'Mode: Interactive, Ctrl + Shift + M': '模式：交互式，Ctrl + Shift + M',
    'New project, project options': '新建项目，项目选项',
    'New project, Ctrl + Alt + Shift + N': '新建项目，Ctrl + Alt + Shift + N',
    'Settings, Ctrl + Comma': '设置，Ctrl + Comma',
    'Set up voice dictation': '设置语音听写',
    'Mode: Interactive .': '模式：交互式。',

    // ── 1.8.0 新增 ──────────────────────────────────────────────
    'Pick a source where to work': '选择工作来源',
    'Selected repositories': '已选仓库',
    'Read repository descriptions': '读取仓库描述',
    'Resuming session': '正在恢复会话',
    'Play sounds when a session needs attention and when you dictate.':
      '会话需要关注或你使用语音听写时播放声音。',
    'Switch to panel tab by number': '按数字切换面板标签页',
    'Turn this on if your screen reader jumps to new content while a response streams. It keeps earlier messages stable and can use more memory in long conversations.':
      '如果屏幕阅读器在响应流式输出时跳到新内容，请开启此项。它会保持较早消息稳定，但在长对话中可能占用更多内存。',
    'Pause media during voice dictation': '语音听写期间暂停媒体播放',
    'Pause playing media while voice dictation records and resume it afterward.':
      '语音听写录音时暂停媒体播放，结束后继续播放。',
    'MCP Tasks': 'MCP 任务',
    'Enable MCP Tasks in local sessions. Turn off to test fallback tools.':
      '在本地会话中启用 MCP 任务。关闭后可测试回退工具。',
    'MCP Apps': 'MCP 应用',
    'Show interactive apps from connected MCP servers in conversations and the side panel.':
      '在对话和侧边面板中显示来自已连接 MCP 服务器的交互式应用。',
    'Programmatic tool calling': '程序化工具调用',
    'Let Copilot write and run a short, sandboxed program to chain multiple tool calls and return only the final result, reducing round trips and context noise. Every tool call still follows your normal permissions. Applies to new sessions.':
      '让 Copilot 编写并运行一个简短的沙盒程序，将多个工具调用串联起来，只返回最终结果，从而减少往返次数和上下文噪声。每个工具调用仍遵循你的常规权限设置。适用于新会话。',
    'Let Auto route turns to supported on-device models. Takes effect for sessions you start after turning this on. Local models may not use the same safety filters as GitHub Copilot-provided models and may be more susceptible to malicious instructions, especially when actions are automatically approved.':
      '让 Auto 将对话轮次路由到支持的设备端模型。开启后，从新会话开始生效。本地模型可能不会使用与 GitHub Copilot 提供的模型相同的安全过滤器，且可能更容易受到恶意指令的影响，尤其是在自动批准操作时。',
    'WebView2 crash dump metadata': 'WebView2 崩溃转储元数据',
    "When the app's WebView2 browser or renderer process fails, look for the local crash dump WebView2 wrote and add its report ID and size to the crash report. The dump itself stays on this device and is never uploaded.":
      '当应用的 WebView2 浏览器或渲染器进程失败时，查找 WebView2 写入的本地崩溃转储，并将其报告 ID 和大小添加到崩溃报告中。转储文件本身保留在此设备上，绝不会被上传。',
    "Add a board layout to My Work that groups the current view's issues and pull requests into Backlog, Active, Needs attention, and Done columns derived from their state and linked session activity.":
      '为“我的工作”添加看板布局，将当前视图中的议题和拉取请求按其状态和关联的会话活动归入“待办”、“进行中”、“需关注”和“已完成”列。',
    'Create dashboards with configurable widgets for issues, pull requests, repository activity, and automations. Arrange and resize widgets in columns, and refine supported filters with Copilot.':
      '创建仪表板，其中包含用于议题、拉取请求、仓库活动和自动化的可配置小组件。按列排列并调整小组件大小，还可使用 Copilot 细化受支持的筛选条件。',
    'Adds /impeccable, a frontend design and UI-craft skill by Paul Bakaus (impeccable.style), bundled under Apache-2.0. Its optional automation scripts need Node 18+ on your PATH; without Node the agent falls back to the design guidance alone.':
      '添加 /impeccable，这是 Paul Bakaus（impeccable.style）开发的前端设计与 UI 工艺技能，以 Apache-2.0 许可捆绑提供。其可选的自动化脚本需要 PATH 中有 Node 18+；没有 Node 时，智能体只会使用设计指导。',
    'Draw menus, popovers, dialogs, toasts and the composer with a thin solid edge and layered shadows. In GitHub Dark, also make them lighter than the page so they sit above it. GitHub Light, Dark and Dark dimmed only.':
      '用细实线边框和分层阴影绘制菜单、弹出框、对话框、Toast 和输入区。在 GitHub Dark 主题下，还会让它们比页面更亮，使其浮于页面之上。仅适用于 GitHub Light、Dark 和 Dark dimmed。',
    "Write in a one-line box with the session's settings in a row below it, and edit a sent prompt in place, where it was sent. Long prompts fold to their first lines.":
      '在单行输入框中书写，会话设置在其下方一行显示；已发送的提示词可在原处编辑。较长的提示词会折叠为前几行。',
    'Run the purpose-built secret detection model in /security-review alongside the LLM review. Finds credentials without recognizable token formats, including passwords.':
      '在 /security-review 中，与 LLM 评审一同运行专用的密钥检测模型。可发现没有可识别令牌格式的凭据，包括密码。',
    'Reply with quote': '引用回复',
    'Copy assistant message': '复制助手消息',
    'Response details, more info': '响应详情，更多信息',
    'Resize project panel': '调整项目面板大小',
    'Maximize panel, Ctrl + Alt + E': '最大化面板，Ctrl + Alt + E',
    'Selected': '已选择',
    'Standard': '标准',
    'Resuming project': '正在恢复项目',
    'Loading history...': '正在加载历史记录…',
    'Steer this session…': '引导此会话…',
    'Stop, Escape': '停止，Escape',

    // ── 自动化页（Personal / Shared / Dreaming 与新建对话框）──────────
    'Personal': '个人',
    'Shared': '共享',
    'Dreaming': '梦境',
    'New automation': '新建自动化',
    'Set up automations': '设置自动化',
    'Use agents to handle recurring work on a cadence you choose or triggered by events. You can start from scratch or turn an existing agent skill into an automation.':
      '让智能体按你选择的周期、或由事件触发来处理重复性工作。你可以从零开始，也可以把已有的智能体技能变成自动化。',
    'Automation goal': '自动化目标',
    'Describe what this automation should do. Type / for skills…':
      '描述这个自动化应该做什么。输入 / 选择技能…',
    'The agent will help you design your automation in a chat.':
      '智能体会在对话中帮你设计这个自动化。',
    'Issue triage': '议题分诊',
    'Daily': '每日',
    'Review the latest GitHub issues and propose priorities and owners.':
      '审阅最新的 GitHub 议题，并提出优先级和负责人建议。',
    'Changelog draft': '更新日志草稿',
    'Weekly': '每周',
    'Summarize key merged PRs this week into a release-note draft.':
      '把本周合并的关键 PR 汇总成一份发布说明草稿。',
    'Repo audit': '仓库审计',
    'Manual': '手动',
    'Audit open PRs and identify blockers or risky changes.':
      '审查未关闭的 PR，找出阻塞项或有风险的改动。',
    'Telemetry review': '遥测审查',
    'Review a PR for user-facing changes and suggest required telemetry events and properties.':
      '审查 PR 中面向用户的改动，并建议所需的遥测事件和属性。',
    'Performance improvements': '性能优化',
    'Identify 10 performance improvements, then open a PR for the highest-impact, lowest-effort one.':
      '找出 10 项性能优化点，然后针对影响最大、成本最低的一项提交 PR。',
    'Accessibility audit': '无障碍审计',
    'Review PRs merged yesterday and summarize any accessibility issues.':
      '审查昨天合并的 PR，并汇总其中的无障碍问题。',
    'Cost tips': '费用建议',
    'Get personalized tips to reduce token usage and cost.':
      '获取个性化建议，减少 token 用量和费用。',
    'No dreaming activity yet.': '暂无梦境活动。',
    'No dreaming activity yet': '暂无梦境活动',
    'Managed by GitHub': '由 GitHub 管理',
    'Copilot dreaming learns from your work curating memories for your personal account and selected repositories.':
      'Copilot 梦境会从你的工作中学习，为你的个人账户和选定的仓库整理记忆。',
    "When dreaming is on, recent runs for your account and for repositories you've added appear here.":
      '开启梦境后，你的账户以及你添加的仓库最近的运行记录会显示在这里。',
    'Manage personal memories': '管理个人记忆',
    ', opens in a new browser tab': '，在新浏览器标签页中打开',
    'Type': '类型',
    'Only you can see this automation. AI credits are charged to your user. Actions taken on GitHub use your identity.':
      '只有你能看到这个自动化。AI 额度计入你的用户。在 GitHub 上执行的操作使用你的身份。',
    "Visible to everyone with access to this repository. AI credits are charged to the repository owner. Actions taken on GitHub use Copilot's identity.":
      '对该仓库有访问权限的所有人都能看到。AI 额度计入仓库所有者。在 GitHub 上执行的操作使用 Copilot 的身份。',
    'What do you want to automate?': '你想自动化什么？',
    'Create manually': '手动创建',
    'Start session': '开始会话',
    'Search shared automations…': '搜索共享自动化…',
    'Search personal automations…': '搜索个人自动化…',
    'Search automations': '搜索自动化',
    'Filter automations': '筛选自动化',
    'Automation views': '自动化视图',

    // ── 自定义（Customize）页静态标签 ──────────────────────────────
    'Browse': '浏览',
    'Installed': '已安装',
    'Add': '添加',
    'All types': '所有类型',
    'Editor’s picks': '编辑精选',
    'Standout ways to customize Copilot.': '出众的 Copilot 自定义方式。',
    'Skill': '技能',
    'Plugin': '插件',
    'Enable': '启用',
    'Verified by GitHub': 'GitHub 认证',
    'Verified': '已认证',
    'GitHub verified.': 'GitHub 认证。',
    'Connect': '连接',
    'Add canvas': '添加画布',
    'Add server': '添加服务器',
    'Add skill': '添加技能',
    'Add plugin': '添加插件',
    'All': '全部',
    'Build': '构建',
    'Review': '审查',
    'Test': '测试',
    'Ship': '发布',
    'Monitor': '监控',
    'Design': '设计',
    'Knowledge': '知识',
    'Data': '数据',
    'Communication': '沟通',

    // ── 其余页面零散文案（加载态 / 拉取请求 / 更多）──────────────────
    'Loading resources from GitHub': '正在从 GitHub 加载资源',
    'Loading dreaming activity': '正在加载梦境活动',
    'Curates memories from your GitHub account.': '整理你 GitHub 账户中的记忆。',
    'Curates repository guidance from recent work and learns repository-specific review guidance from pull requests.':
      '根据近期工作整理仓库指南，并从拉取请求中学习该仓库专属的审查指南。',
    'Runs': '运行记录',
    'Recent activity from your dreaming automations.': '梦境自动化最近的运行记录。',
    'Dreaming automations': '梦境自动化',
    'Dreaming runs': '梦境运行记录',
    'No GitHub repositories yet': '还没有 GitHub 仓库',
    'Add a GitHub repository to see issues and pull requests here.':
      '添加一个 GitHub 仓库，即可在这里查看议题和拉取请求。',
    'Add GitHub repository': '添加 GitHub 仓库',
    'Issues': '议题',
    'Edit sidebar...': '编辑侧边栏…',

    // ── 自定义页的无障碍标签 ──────────────────────────────────────
    'Search MCP servers, plugins, skills and more…': '搜索 MCP 服务器、插件、技能等…',
    'Customize sections': '自定义分区',
    'Add extension': '添加扩展',
    'Search integrations': '搜索集成',
    'Previous featured cards': '上一组精选卡片',
    'Next featured cards': '下一组精选卡片',
    'Integration categories': '集成分类',
    'Filter by type: All types': '按类型筛选：所有类型',
  };

  // ── 片段匹配表：React 常把「标签 + 值」拆成多个文本节点，需要按片段翻译 ──
  // 只收录明确的界面标签，避免误伤正文
  const FRAGMENT = {
    'Mode:': '模式：',
    'Mode': '模式',
    'Model and reasoning:': '模型与推理：',
    'Model and reasoning': '模型与推理',
    'Environment:': '环境：',
    'Repository:': '仓库：',
    'Computer,': '电脑，',
    'This computer': '本机',
    'Settings,': '设置，',
    'Search,': '搜索，',
    'Toggle sidebar,': '切换侧边栏，',
    'New session,': '新会话，',
    'New chat,': '新对话，',
    'New project,': '新建项目，',
    'open user menu': '打开用户菜单',
    'quota used': '额度已用',
    'Default,': '默认，',
    'Interactive,': '交互式，',
    'Ctrl': 'Ctrl',
    'To pick up a draggable item, press the space bar. While dragging, use the arrow keys to move the item. Press space again to drop the item in its new position, or press escape to cancel.':
      '要拿起可拖动项，请按空格键。拖动过程中用方向键移动该项。再次按空格把它放到新位置，或按 Esc 取消。',
  };

  // 英文日期格式 → 中文（如 December 25, 2026, at 1:04 PM → 2026年12月25日 13:04）
  const EN_MONTHS = {
    January: 1, February: 2, March: 3, April: 4, May: 5, June: 6,
    July: 7, August: 8, September: 9, October: 10, November: 11, December: 12,
  };
  const zhLastChecked = (match, monthName, day, year, hour, minute, ampm) => {
    const mon = EN_MONTHS[monthName];
    if (!mon) return match;
    let h = Number(hour);
    if (ampm === 'PM' && h < 12) h += 12;
    if (ampm === 'AM' && h === 12) h = 0;
    return `已是最新版本。上次检查：${year}年${mon}月${day}日 ${String(h).padStart(2, '0')}:${minute}`;
  };

  // ── 正则规则：处理含变量/数字的界面文案 ──────────────────────────
  const RULES = [
    [/^GitHub v([\d.]+)$/, 'GitHub v$1'],
    [/^Up to date\. Last checked on (.+)$/, '已是最新版本。上次检查：$1'],
    [/^已是最新版本。上次检查：([A-Za-z]+) (\d{1,2}), (\d{4}), at (\d{1,2}):(\d{2}) (AM|PM)\.$/, zhLastChecked],
    [/^(\d+)% quota used$/, '已用额度 $1%'],
    [/^Mode: (.+) \.$/, '模式：$1。'],
    [/^Mode:\s*(.+?)\s*\.$/, '模式：$1。'],
    // 片段拼接后可能已含中文标签，收尾清理多余空格与句点
    [/^模式：\s*(.+?)\s*\.$/, '模式：$1。'],
    [/^模式：\s*(.+?)\s*。$/, '模式：$1。'],
    [/^Model and reasoning: (.+)$/, '模型与推理：$1'],
    [/^Environment: Computer, This computer$/, '环境：电脑，本机'],
    [/^Repository: (.+)$/, '仓库：$1'],
    [/^(.+), open user menu$/, '$1，打开用户菜单'],
    [/^Account actions, @(.+)$/, '账户操作，@$1'],
    [/^Settings, (.+)$/, '设置，$1'],
    [/^Toggle sidebar, (.+)$/, '切换侧边栏，$1'],
    [/^Search, (.+)$/, '搜索，$1'],
    [/^New project, (.+)$/, '新建项目，$1'],
    [/^New session, (.+?)\. New chat, (.+?)\.$/, '新会话，$1。新对话，$2。'],
    [/^Default, model and reasoning, (.+)$/, '默认，模型与推理，$1'],
    [/^Mode: (.+), (.+)$/, '模式：$1，$2'],
    [/^(.+) announcements$/, '$1 朗读'],
    [/^Edit shortcut for (.+)$/, '编辑快捷键：$1'],
    [/^Assign shortcut for (.+)$/, '分配快捷键：$1'],
    [/^Download (.+)$/, '下载 $1'],
    [/^Not installed · (.+)$/, '未安装 · $1'],
    [/^Provided by the GitHub account (.+) on github\.com\.$/, '由 github.com 上的 GitHub 账户 $1 提供。'],
    [/^Model provider status checked: (\d+) connected\.$/, '模型提供商状态已检查：已连接 $1 个。'],
    [/^(.+), edit shortcut for (.+)$/, '$1，$2 的快捷键'],
    [/^Project\s*:\s*(.+)$/, '项目：$1'],
    // sr-only 标题：标签已汉化，这里只统一冒号
    [/^项目\s*:\s*(.+)$/, '项目：$1'],
    [/^Copilot said:\s*(.+)$/, 'Copilot 说：$1'],
    [/^resets in (.+)$/, '$1后重置'],
    [/^resets in now$/, '即将重置'],
    [/^resets in now, Chat messages, show timestamp$/, '即将重置，对话消息，显示时间戳'],
    [/^(\d+)  action  without shortcut$/, '$1 个操作没有快捷键'],
    [/^(\d+)  actions  without shortcut$/, '$1 个操作没有快捷键'],
    [/^(.+)%,?$/, '$1%'],

    // ── 1.8.0 新增的动态文案 ────────────────────────────────────
    [/^Fetch webpage (.+)$/, '获取网页 $1'],
    [/^Read repository descriptions and (\d+) other tool calls?$/, '读取仓库描述，以及另外 $1 个工具调用'],
    [/^(.+) and (\d+) other tool calls?$/, '$1，以及另外 $2 个工具调用'],
    [/^(\d+)d ago · (.+)$/, '$1 天前 · $2'],
    [/^(\d+) days ago · (.+), Response sent, show timestamp$/, '$1 天前 · $2，响应已发送，显示时间戳'],
    [/^(.+) · Standard, model and reasoning, (.+)$/, '$1 · 标准，模型与推理，$2'],
    [/^Chat messages quota: (.+?) used, (.+)$/, '对话消息额度：已用 $1，$2'],
    [/^(.+) quota used$/, '已用额度 $1'],
    [/^(.+), project options$/, '$1，项目选项'],
    [/^(.+), model and reasoning, (.+)$/, '$1，模型与推理，$2'],
    [/^Session: (.+) AI credits, (.+)$/, '会话：$1 AI 点数，$2'],
    [/^Released (\d{4}-\d{2}-\d{2}) \(UTC\)\. Marked New for seven days after release\.$/, '发布于 $1（UTC）。发布后七天内标记为新品。'],
    [/^Released (.+) \(UTC\)\.$/, '发布于 $1（UTC）。'],
    [/^MCP Servers ·\s+(.+)$/, 'MCP 服务器 · $1'],
    [/^Enable: (.+)$/, '启用：$1'],
    [/^Connect (.+)$/, '连接 $1'],
    [/^Add canvas: (.+)$/, '添加画布：$1'],
    [/^Add server: (.+)$/, '添加服务器：$1'],
    [/^Add skill: (.+)$/, '添加技能：$1'],
    [/^Add plugin: (.+)$/, '添加插件：$1'],
    [/^(.+), view details$/, '$1，查看详情'],
    [/^Filter by type: (.+)$/, '按类型筛选：$1'],
  ];

  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'KBD', 'SAMP', 'VAR', 'TEXTAREA', 'INPUT', 'SVG', 'PATH']);
  const SKIP_SELECTOR = '[contenteditable="true"],[data-zh-skip],.monaco-editor,.xterm,.terminal';

  const normalize = (s) => s.replace(/\s+/g, ' ').trim();

  // 建立归一化查找表：键与运行时提取的文本都按同一规则折叠空白，
  // 避免 React 输出的多余空格导致永远匹配不上。
  const EXACT_N = Object.create(null);
  for (const [k, v] of Object.entries(EXACT)) EXACT_N[normalize(k)] = v;
  const FRAGMENT_N = Object.create(null);
  for (const [k, v] of Object.entries(FRAGMENT)) FRAGMENT_N[normalize(k)] = v;

  const translate = (raw) => {
    const key = normalize(raw);
    if (!key || key.length > 2000) return null;
    if (EXACT_N[key] !== undefined) return EXACT_N[key];
    if (FRAGMENT_N[key] !== undefined) return FRAGMENT_N[key];
    for (const [re, rep] of RULES) {
      if (re.test(key)) {
        const out = key.replace(re, rep);
        return out === key ? null : out;
      }
    }
    // 整句规则：普通文本节点也要能命中（逐词动画段落另有重建逻辑）。
    // 含 {LINK} 的句子不能在这里直接替换，否则会把链接文字抹掉，交给 trySentence 处理。
    if (typeof SENTENCES !== 'undefined') {
      for (const s of SENTENCES) {
        const m = key.match(s.re);
        if (!m) continue;
        if (s.link) return null;
        return s.build(m);
      }
    }
    return null;
  };

  // 只自动翻译 /extensions 市场卡片的描述，不碰名称、用户内容、聊天或 AI 回复。
  // 这些描述来自 GitHub 市场目录且会随版本变化；Google 翻译响应按原文缓存在 localStorage。
  const autoTranslatePending = new WeakSet();
  const autoTranslateAttempted = new WeakSet();
  const autoTranslateCacheKey = 'copilot-zh-market-translation-v1';
  const isMarketDescription = (el) => el?.nodeType === 1 && el.tagName === 'P' &&
    el.matches('li p.line-clamp-3') && location.pathname === '/extensions';
  const readAutoTranslateCache = () => {
    try { return JSON.parse(localStorage.getItem(autoTranslateCacheKey) || '{}'); }
    catch { return {}; }
  };
  const saveAutoTranslateCache = (cache) => {
    try { localStorage.setItem(autoTranslateCacheKey, JSON.stringify(cache)); } catch {}
  };
  const requestMarketTranslation = async (text) => {
    const url = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=zh-CN&dt=t&q=' + encodeURIComponent(text);
    const response = await fetch(url, { method: 'GET', credentials: 'omit', signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error('translate HTTP ' + response.status);
    const data = await response.json();
    const translated = Array.isArray(data?.[0]) ? data[0].map(x => x?.[0] || '').join('') : '';
    if (!translated || translated === text) throw new Error('empty translation');
    return translated;
  };
  const autoTranslateMarketDescription = async (node) => {
    const el = node?.parentElement;
    const original = normalize(node?.nodeValue || '');
    if (!isMarketDescription(el) || !node || node.nodeType !== 3 || original.length < 30 ||
        !/[A-Za-z]{3,}/.test(original) || /[\u4e00-\u9fff]/.test(original) ||
        autoTranslatePending.has(node) || autoTranslateAttempted.has(node)) return;
    autoTranslatePending.add(node);
    autoTranslateAttempted.add(node);
    const cache = readAutoTranslateCache();
    try {
      const translated = cache[original] || await requestMarketTranslation(original);
      if (!cache[original]) {
        cache[original] = translated;
        saveAutoTranslateCache(cache);
      }
      // 只改卡片里的英文描述文本节点，徽标、名称及其它交互文案保持不动。
      if (node.isConnected && isMarketDescription(node.parentElement) && normalize(node.nodeValue || '') === original) {
        node.nodeValue = translated;
        changed++;
        if (window.__COPILOT_ZH_PATCH__) {
          window.__COPILOT_ZH_PATCH__.autoTranslated++;
          window.__COPILOT_ZH_PATCH__.changed = changed;
        }
      }
    } catch (e) {
      // 网络/CSP 限制时保留原文，不影响常规词典注入。
      if (window.__COPILOT_ZH_PATCH__) window.__COPILOT_ZH_PATCH__.autoTranslateErrors++;
    } finally {
      autoTranslatePending.delete(node);
    }
  };
  const scanMarketDescriptions = (root) => {
    if (location.pathname !== '/extensions') return;
    const cards = [];
    if (root?.nodeType === 1 && root.matches?.('li p.line-clamp-3')) cards.push(root);
    for (const el of root?.querySelectorAll?.('li p.line-clamp-3') || []) cards.push(el);
    for (const el of cards) {
      for (const node of el.childNodes) {
        if (node.nodeType === 3) autoTranslateMarketDescription(node);
      }
    }
  };

  const shouldSkip = (el) => {
    if (!el) return true;
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.closest(SKIP_SELECTOR)) return true;
    return false;
  };

  // 属性翻译只跳过代码/终端区域；输入框的 placeholder 属于界面文案，可以翻译
  const shouldSkipAttr = (el) => {
    if (!el) return true;
    if (SKIP_TAGS.has(el.tagName) && el.tagName !== 'INPUT' && el.tagName !== 'TEXTAREA') return true;
    if (el.closest('[data-zh-skip],.monaco-editor,.xterm,.terminal')) return true;
    return false;
  };

  // ── 逐词动画段落：首页/新建项目页的引导语把每个词渲染成独立 <span>，
  //    无法按文本节点翻译。这里按「整句重建」处理，命中才动，且保留内嵌链接。
  const SENTENCES = [
    {
      re: /^Hey (.+?)! This is where we can plan, build, and ship work together\.$/,
      build: (m) => `嗨 ${m[1]}！在这里我们可以一起规划、构建并交付工作。`,
    },
    {
      re: /^Where do you want to start\?$/,
      build: () => '你想从哪里开始？',
    },
    {
      re: /^Which repositories would you like to work on\?$/,
      build: () => '你想在哪些仓库上工作？',
    },
    // 逐词动画段落：新建项目页的引导语与空态说明
    {
      re: /^Your project will track its work here: what's working, what's waiting on you, and what's done\.$/,
      build: () => '你的项目会在这里跟踪进展：正在做什么、在等你什么、已经完成了什么。',
    },
    {
      re: /^Ask this project to put recurring work on a schedule, like a morning digest or a weekly report\.$/,
      build: () => '让这个项目把重复性工作排进计划，比如每日晨报或每周报告。',
    },
    {
      re: /^No automations yet$/,
      build: () => '暂无自动化',
    },
    {
      re: /^Copilot said: (.+)$/,
      build: (m) => `Copilot 说：${m[1]}`,
    },
    {
      re: /^Project : (.+)$/,
      build: (m) => `项目：${m[1]}`,
    },
    // 含内嵌链接的整句：用 {LINK} 占位保留链接。
    // 链接文字可能已被通用表翻成「概览」；(opens tab) 也可能已被处理，因此都设为可选。
    {
      re: /^I can tackle independent tasks in parallel sessions\.\s*Follow their progress in\s*(?:Overview|概览)?\s*(?:\(opens tab\)|（在新标签页打开）)?\s*\.?\s*Tell me how you like to work, and I'll remember\.$/,
      build: () => '我可以在并行会话中同时推进多项独立任务。在 {LINK} 中跟进进展。告诉我你习惯的工作方式，我会记住。',
      link: ['Overview', '概览'],
    },
    // 纯文本形态（链接未渲染时）
    {
      re: /^I can tackle independent tasks in parallel sessions\.\s*Follow their progress in\s*\.\s*Tell me how you like to work, and I'll remember\.$/,
      build: () => '我可以在并行会话中同时推进多项独立任务。告诉我你习惯的工作方式，我会记住。',
    },
  ];

  // 判断是否是「可整句重建的段落」：
  // 形态 A：逐词动画（大量 SPAN，词与空格交替）
  // 形态 B：文字 + 内嵌链接元素（A/BUTTON）+ 文字
  const isAnimatedSentence = (el) => {
    if (!el || el.nodeType !== 1) return false;
    if (!['P', 'DIV', 'SPAN'].includes(el.tagName)) return false;
    const kids = [...el.childNodes];
    if (kids.length < 3) return false;

    let spans = 0;
    let textRuns = 0;
    let links = 0;
    for (const k of kids) {
      if (k.nodeType === 3) { if (k.nodeValue.trim()) textRuns++; continue; }
      if (k.nodeType !== 1) return false;
      if (k.tagName === 'SPAN') { spans++; continue; }
      if (k.tagName === 'BUTTON' || k.tagName === 'A') { links++; continue; }
      return false;
    }

    // 形态 A：至少 2 个 span 且没有链接
    if (spans >= 2 && links === 0) return true;
    // 形态 B：含链接，且其余是文字
    if (links >= 1 && spans <= links + 2) return true;
    return false;
  };

  // 重建整句：保留内嵌链接元素。链接还没渲染时返回 false，留待下次重试。
  const rebuildSentence = (el, chinese, linkText) => {
    // 链接可能是 <a> 也可能是 <button>，按文本内容找（可能已被通用表翻成中文）
    let anchor = null;
    if (linkText) {
      const names = Array.isArray(linkText) ? linkText : [linkText];
      const cands = [...el.querySelectorAll('a,button,[role="link"],[role="button"]')];
      for (const n of names) {
        anchor = cands.find(x => (x.textContent || '').trim() === n)
              || cands.find(x => (x.textContent || '').trim().startsWith(n));
        if (anchor) break;
      }
      // 链接尚未渲染：不要重建，否则会丢掉链接变成空白
      if (!anchor) return false;
    }

    const holder = document.createElement('span');

    if (chinese.includes('{LINK}') && anchor) {
      const [before, after] = chinese.split('{LINK}');
      holder.appendChild(document.createTextNode(before));
      // 链接文字若已是中文（被通用表翻过）就原样保留，避免破坏图标结构
      const cur = (anchor.textContent || '').trim();
      if (!/[\u4e00-\u9fff]/.test(cur)) {
        const textSpan = [...anchor.querySelectorAll('span')]
          .find(s => s.children.length === 0 && !s.hasAttribute('aria-hidden'));
        if (textSpan) textSpan.textContent = '概览';
        else anchor.textContent = '概览';
      }
      // 括号提示转成无障碍标签，不再占正文
      anchor.setAttribute('aria-label', '概览（在新标签页打开）');
      // 按钮内部可能还残留「(opens tab)」的文字 span，清空掉
      for (const n of anchor.querySelectorAll('*')) {
        if (n.children.length === 0 && /\(opens tab\)|opens tab|在新标签页打开/.test(n.textContent || '')) {
          n.textContent = '';
        }
      }
      for (const n of anchor.childNodes) {
        if (n.nodeType === 3 && /\(opens tab\)|opens tab|在新标签页打开/.test(n.nodeValue || '')) {
          n.nodeValue = '';
        }
      }
      holder.appendChild(anchor);
      // 去掉正文中残留的 (opens tab)
      const tail = after.replace(/（在新标签页打开）|\(opens tab\)/g, '').replace(/\s{2,}/g, ' ').replace(/\s+([。，、])/g, '$1');
      holder.appendChild(document.createTextNode(tail));
    } else {
      holder.textContent = chinese.replace('{LINK}', linkText || '');
    }

    el.textContent = '';
    el.appendChild(holder);
    el.setAttribute('data-zh-done', '1');
    return true;
  };

  // 尝试整句翻译；成功返回 true
  const trySentence = (el) => {
    if (!el || el.nodeType !== 1) return false;
    if (el.hasAttribute('data-zh-done')) return false;

    // 外层常有一层单子元素包裹，先钻进去
    if (isAnimatedSentence(el)) {
      const joined = normalize(el.textContent || '');
      if (!joined) return false;
      for (const s of SENTENCES) {
        const m = joined.match(s.re);
        if (!m) continue;
        if (rebuildSentence(el, s.build(m), s.link)) {
          changed++;
          return true;
        }
        return false;
      }
      return false;
    }

    // 单子元素包裹：钻进去再试
    if (el.children.length === 1) {
      const only = el.children[0];
      if (only && only.children.length >= 3) return trySentence(only);
    }
    return false;
  };

  let changed = 0;

  // 有些句子被 React 拆成同一父元素下的多个文本节点（例如「…icon in the」+「system tray」+「.」）。
  // 先尝试把父元素的「直接文本子节点」拼起来整体匹配，命中则合并写入第一个文本节点。
  const tryMergeSiblings = (node) => {
    const parent = node.parentElement;
    if (!parent || shouldSkip(parent)) return false;
    const textNodes = [...parent.childNodes].filter(n => n.nodeType === 3);
    if (textNodes.length < 2) return false;
    if (!textNodes.includes(node)) return false;
    const joined = textNodes.map(n => n.nodeValue).join('');
    if (!joined.trim()) return false;
    const out = translate(joined);
    if (out === null) return false;
    const lead = joined.match(/^\s*/)[0];
    const tail = joined.match(/\s*$/)[0];
    textNodes[0].nodeValue = lead + out + tail;
    for (let i = 1; i < textNodes.length; i++) textNodes[i].nodeValue = '';
    changed++;
    return true;
  };

  const translateTextNode = (node) => {
    const el = node.parentElement;
    if (shouldSkip(el)) return;
    const value = node.nodeValue;
    if (!value || !value.trim()) return;
    // 先尝试整句（跨兄弟文本节点）匹配
    if (tryMergeSiblings(node)) return;
    const out = translate(value);
    if (out === null) return;
    // 保留原有首尾空白
    const lead = value.match(/^\s*/)[0];
    const tail = value.match(/\s*$/)[0];
    node.nodeValue = lead + out + tail;
    changed++;
  };

  const translateAttrs = (root) => {
    const list = [];
    // 包含 root 自身
    if (root && root.nodeType === 1) list.push(root);
    if (root && root.querySelectorAll) {
      for (const el of root.querySelectorAll('[placeholder],[aria-label],[title],[alt]')) list.push(el);
    }
    for (const el of list) {
      if (shouldSkipAttr(el)) continue;
      for (const attr of ['placeholder', 'aria-label', 'title', 'alt']) {
        const v = el.getAttribute(attr);
        if (!v) continue;
        const out = translate(v);
        if (out !== null && out !== v) {
          el.setAttribute(attr, out);
          changed++;
        }
      }
    }
  };

  const walk = (root) => {
    if (!root) return;
    if (root.nodeType === 3) { translateTextNode(root); return; }
    if (root.nodeType !== 1) return;
    if (shouldSkip(root)) return;

    // 先处理「可整句重建的段落」——逐词动画或含内嵌链接的句子。
    // 容器可能是 p / div / span（外层常有一层 block 包裹），因此都要看。
    if (trySentence(root)) return;
    for (const p of root.querySelectorAll('p,div,span')) {
      // 整句容器至少要有 3 个子节点（文字 + 链接 + 文字 也算）
      if (p.childNodes.length < 3) continue;
      if (p.hasAttribute('data-zh-done')) continue;
      trySentence(p);
    }

    const doc = root.ownerDocument || document;
    const walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(n) {
        if (!n.nodeValue || !n.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        if (shouldSkip(n.parentElement)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let n;
    while ((n = walker.nextNode())) translateTextNode(n);
    translateAttrs(root);
  };

  // 首次全量
  walk(document.body);
  scanMarketDescriptions(document.body);

  // 动态内容监听
  const observer = new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'characterData') { translateTextNode(r.target); scanMarketDescriptions(r.target.parentElement); continue; }
      for (const node of r.addedNodes) { walk(node); scanMarketDescriptions(node); }
      if (r.type === 'attributes' && r.target) { translateAttrs(r.target); scanMarketDescriptions(r.target); }
    }
  });
  observer.observe(document.body, {
    childList: true, subtree: true, characterData: true,
    attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title', 'alt'],
  });

  // 设置语言属性
  try { document.documentElement.lang = 'zh-CN'; } catch {}

  window.__COPILOT_ZH_PATCH__ = {
    version: '1.1.0',
    changed,
    autoTranslated: 0,
    autoTranslateErrors: 0,
    beat() { this.last = Date.now(); },
    last: Date.now(),
    stats() { return { version: this.version, changed: this.changed, autoTranslated: this.autoTranslated, autoTranslateErrors: this.autoTranslateErrors, last: this.last }; },
    rescan() { changed = 0; walk(document.body); this.changed = changed; return changed; },
  };

  return 'ok:' + changed;
})();
