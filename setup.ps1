# GitHub Copilot 中文补丁 —— 安装 / 卸载 / 状态 / 巡检
# 非官方、非侵入：不修改 github.exe，不替换官方文件，不改官方配置
#
# 安装后效果类似游戏 mod：
#   · 点原来的「GitHub Copilot」图标 → 直接以中文界面启动
#   · 不新增任何快捷方式、不弹出控制台、不打开额外页面
#   · 原始快捷方式备份在 backup\links\，卸载时原样还原
param(
  [ValidateSet('Install', 'Uninstall', 'Status', 'Audit', 'Enable', 'Disable')]
  [string]$Action = 'Install',
  [string]$AppPath = "$env:LOCALAPPDATA\Programs\GitHub Copilot\github.exe",
  [switch]$LaunchAfterInstall
)

$ErrorActionPreference = 'Stop'
$Root = $PSScriptRoot
$Node = (Get-Command node -ErrorAction SilentlyContinue).Source
$Launcher = Join-Path $Root 'src\launcher.js'
$Vbs = Join-Path $Root 'launch.vbs'
$LogDir = Join-Path $Root 'logs'
$BackupDir = Join-Path $Root 'backup'
$LinkBackup = Join-Path $BackupDir 'links'

# 官方应用会创建的入口；安装时逐个改指向启动器
function Get-OfficialLinks {
  @(
    "$env:USERPROFILE\Desktop\GitHub Copilot.lnk"
    "$env:PUBLIC\Desktop\GitHub Copilot.lnk"
    "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\GitHub Copilot.lnk"
  )
}

function Write-Step($msg) { Write-Host "  $msg" -ForegroundColor Cyan }
function Write-Ok($msg) { Write-Host "  OK  $msg" -ForegroundColor Green }
function Write-Warn2($msg) { Write-Host "  !   $msg" -ForegroundColor Yellow }

function Get-AppInfo {
  if (-not (Test-Path $AppPath)) { return $null }
  $i = (Get-Item $AppPath).VersionInfo
  [pscustomobject]@{
    Path = $AppPath
    FileVersion = $i.FileVersion
    ProductVersion = $i.ProductVersion
    Hash = (Get-FileHash $AppPath -Algorithm SHA256).Hash
    Signature = (Get-AuthenticodeSignature $AppPath).Status
  }
}

function Get-LinkState($LinkPath) {
  if (-not (Test-Path $LinkPath)) { return 'missing' }
  $ws = New-Object -ComObject WScript.Shell
  $sc = $ws.CreateShortcut($LinkPath)
  if ($sc.TargetPath -like '*wscript.exe') { return 'patched' }
  if ($sc.TargetPath -like '*github.exe') { return 'official' }
  return 'other'
}

function Set-PatchedLink($LinkPath) {
  $ws = New-Object -ComObject WScript.Shell
  $sc = $ws.CreateShortcut($LinkPath)
  $sc.TargetPath = "$env:WINDIR\System32\wscript.exe"
  $sc.Arguments = "//nologo `"$Vbs`""
  $sc.WorkingDirectory = $Root
  $sc.Description = 'GitHub Copilot（简体中文界面）'
  $sc.IconLocation = "$AppPath,0"
  $sc.WindowStyle = 7          # 最小化启动，避免闪出窗口
  $sc.Save()
}

function Restore-OfficialLink($LinkPath) {
  $name = Split-Path $LinkPath -Leaf
  $bak = Join-Path $LinkBackup ($name + '.json')
  if (-not (Test-Path $bak)) { return $false }
  $d = Get-Content $bak -Raw -Encoding UTF8 | ConvertFrom-Json
  $ws = New-Object -ComObject WScript.Shell
  $sc = $ws.CreateShortcut($LinkPath)
  $sc.TargetPath = $d.TargetPath
  $sc.Arguments = $d.Arguments
  $sc.WorkingDirectory = $d.WorkingDirectory
  $sc.Description = $d.Description
  $sc.IconLocation = $d.IconLocation
  $sc.WindowStyle = $d.WindowStyle
  $sc.Save()
  return $true
}

function Backup-OfficialLink($LinkPath) {
  if (-not (Test-Path $LinkPath)) { return $false }
  New-Item -ItemType Directory -Force -Path $LinkBackup | Out-Null
  $ws = New-Object -ComObject WScript.Shell
  $sc = $ws.CreateShortcut($LinkPath)
  $d = [ordered]@{
    TargetPath = $sc.TargetPath
    Arguments = $sc.Arguments
    WorkingDirectory = $sc.WorkingDirectory
    Description = $sc.Description
    IconLocation = $sc.IconLocation
    WindowStyle = $sc.WindowStyle
  }
  $name = Split-Path $LinkPath -Leaf
  $d | ConvertTo-Json | Set-Content (Join-Path $LinkBackup ($name + '.json')) -Encoding UTF8
  return $true
}

function Show-Status {
  Write-Host "`n=== 补丁状态 ===" -ForegroundColor White
  $app = Get-AppInfo
  if (-not $app) { Write-Warn2 "未找到应用：$AppPath"; return }
  Write-Host "  应用版本: $($app.ProductVersion)"
  Write-Host "  官方签名: $($app.Signature)"
  Write-Host "  SHA-256 : $($app.Hash)"
  $running = (Get-Process github -ErrorAction SilentlyContinue | Measure-Object).Count
  Write-Host "  运行状态: $(if($running -gt 0){"运行中（$running 个进程）"}else{'未运行'})"
  Write-Host "`n  入口接管情况:" -ForegroundColor White
  foreach ($l in Get-OfficialLinks) {
    $st = Get-LinkState $l
    $label = switch ($st) {
      'patched' { '已接管（点击即中文启动）'; break }
      'official' { '未接管（点击走官方原版）'; break }
      'missing' { '不存在'; break }
      default { '其它程序占用' }
    }
    $col = if ($st -eq 'patched') { 'Green' } elseif ($st -eq 'official') { 'Yellow' } else { 'DarkGray' }
    Write-Host "    [" -NoNewline; Write-Host $label -ForegroundColor $col -NoNewline; Write-Host "] $(Split-Path $l -Leaf)  ($(Split-Path $l -Parent))"
  }
  $log = Join-Path $LogDir 'launcher.log'
  if (Test-Path $log) {
    Write-Host "`n  最近日志:" -ForegroundColor White
    Get-Content $log -Tail 4 -Encoding UTF8 | ForEach-Object { Write-Host "    $_" -ForegroundColor DarkGray }
  }
}

function Install-Patch {
  Write-Host "`n=== 安装 GitHub Copilot 中文补丁 ===" -ForegroundColor White

  if (-not $Node) { throw '未找到 Node.js，请先安装 Node.js 18 或更高版本。' }
  Write-Ok "Node.js: $Node"
  if (-not (Test-Path $Vbs)) { throw "缺少 launch.vbs：$Vbs" }

  # 记录 node 路径，供 launch.vbs 使用（VBS 不读 PATH）
  New-Item -Path 'HKCU:\Software\CopilotZhPatch' -Force | Out-Null
  Set-ItemProperty 'HKCU:\Software\CopilotZhPatch' -Name 'NodeExe' -Value $Node

  $app = Get-AppInfo
  if (-not $app) { throw "未找到应用：$AppPath" }
  Write-Ok "应用版本 $($app.ProductVersion)，官方签名 $($app.Signature)"

  New-Item -ItemType Directory -Force -Path $BackupDir, $LogDir, $LinkBackup | Out-Null
  $manifest = [ordered]@{
    installedAt = (Get-Date).ToString('o')
    appPath = $app.Path
    appVersion = $app.ProductVersion
    appSha256 = $app.Hash
    appSignature = "$($app.Signature)"
    patchRoot = $Root
    node = $Node
    mode = 'redirect-official-links'
  }
  $manifest | ConvertTo-Json | Set-Content (Join-Path $BackupDir 'install-manifest.json') -Encoding UTF8
  Write-Ok '备份清单已写入 backup\install-manifest.json'

  $touched = 0
  foreach ($l in Get-OfficialLinks) {
    if (-not (Test-Path $l)) { continue }
    $st = Get-LinkState $l
    if ($st -eq 'patched') { Write-Step "已是接管状态：$(Split-Path $l -Leaf)"; $touched++; continue }
    if ($st -ne 'official') { Write-Warn2 "跳过（非官方入口）：$l"; continue }
    if (Backup-OfficialLink $l) {
      Set-PatchedLink $l
      Write-Ok "已接管入口：$(Split-Path $l -Leaf)"
      $touched++
    }
  }

  if ($touched -eq 0) {
    Write-Warn2 '没有找到可接管的官方快捷方式。可先正常启动一次官方客户端让它创建图标，再重跑安装。'
  }

  Write-Ok '安装完成。之后直接点原来的 GitHub Copilot 图标即可，无需任何额外操作。'

  if ($LaunchAfterInstall) {
    Write-Step '正在启动汉化客户端…'
    Start-Process "$env:WINDIR\System32\wscript.exe" -ArgumentList "//nologo `"$Vbs`"" -WorkingDirectory $Root
  }
}

function Uninstall-Patch {
  Write-Host "`n=== 卸载 GitHub Copilot 中文补丁 ===" -ForegroundColor White

  $procs = Get-Process github -ErrorAction SilentlyContinue
  if ($procs) {
    Write-Warn2 "检测到 GitHub Copilot 正在运行，正在关闭…"
    $procs | Stop-Process -Force
    Start-Sleep -Seconds 2
  }

  foreach ($l in Get-OfficialLinks) {
    if (-not (Test-Path $l)) { continue }
    if ((Get-LinkState $l) -ne 'patched') { continue }
    if (Restore-OfficialLink $l) {
      Write-Ok "已还原官方入口：$(Split-Path $l -Leaf)"
    } else {
      # 没有备份时按官方默认值重建
      $ws = New-Object -ComObject WScript.Shell
      $sc = $ws.CreateShortcut($l)
      $sc.TargetPath = $AppPath
      $sc.Arguments = ''
      $sc.WorkingDirectory = Split-Path $AppPath -Parent
      $sc.IconLocation = "$AppPath,0"
      $sc.Save()
      Write-Ok "已重建官方入口：$(Split-Path $l -Leaf)"
    }
  }

  # 清理旧的「汉化」快捷方式（历史版本可能创建过）
  $legacy = @(
    "$env:USERPROFILE\Desktop\GitHub Copilot 汉化.lnk"
    "$env:APPDATA\Microsoft\Windows\Start Menu\Programs\GitHub Copilot 汉化.lnk"
  )
  foreach ($l in $legacy) {
    if (Test-Path $l) { Remove-Item $l -Force; Write-Ok "已删除历史快捷方式：$(Split-Path $l -Leaf)" }
  }

  Remove-Item 'HKCU:\Software\CopilotZhPatch' -Recurse -Force -ErrorAction SilentlyContinue

  # 清理复用配置（符号链接/联接点，不会删除真实配置）
  $profileDir = Join-Path $Root 'profile'
  if (Test-Path $profileDir) {
    Get-ChildItem $profileDir -Force -ErrorAction SilentlyContinue | ForEach-Object {
      try { if ($_.LinkType) { $_.Delete() } } catch {}
    }
    Remove-Item $profileDir -Recurse -Force -ErrorAction SilentlyContinue
    Write-Ok '已清理隔离配置目录（真实配置未被修改）'
  }

  Write-Ok '卸载完成。官方应用与配置未受影响。'
}

function Enable-Patch {
  Write-Host "`n=== 启用汉化接管 ===" -ForegroundColor White
  if (-not $Node) { throw '未找到 Node.js。' }
  New-Item -Path 'HKCU:\Software\CopilotZhPatch' -Force | Out-Null
  Set-ItemProperty 'HKCU:\Software\CopilotZhPatch' -Name 'NodeExe' -Value $Node
  New-Item -ItemType Directory -Force -Path $LinkBackup, $LogDir | Out-Null
  foreach ($l in Get-OfficialLinks) {
    if (-not (Test-Path $l)) { continue }
    $st = Get-LinkState $l
    if ($st -eq 'patched') { Write-Ok "已接管：$(Split-Path $l -Leaf)"; continue }
    if ($st -ne 'official') { Write-Warn2 "跳过：$l"; continue }
    Backup-OfficialLink $l | Out-Null
    Set-PatchedLink $l
    Write-Ok "已接管：$(Split-Path $l -Leaf)"
  }
}

function Disable-Patch {
  Write-Host "`n=== 临时停用汉化接管 ===" -ForegroundColor White
  foreach ($l in Get-OfficialLinks) {
    if (-not (Test-Path $l)) { continue }
    if ((Get-LinkState $l) -ne 'patched') { continue }
    Restore-OfficialLink $l | Out-Null
    Write-Ok "已恢复官方：$(Split-Path $l -Leaf)"
  }
  Write-Ok '现在点击图标走官方原版；备份仍在，可随时 Enable 恢复接管。'
}

switch ($Action) {
  'Install'   { Install-Patch }
  'Uninstall' { Uninstall-Patch }
  'Status'    { Show-Status }
  'Enable'    { Enable-Patch }
  'Disable'   { Disable-Patch }
  'Audit' {
    Write-Host "`n=== 汉化巡检 ===" -ForegroundColor White
    $log = Join-Path $LogDir 'launcher.log'
    if (-not (Test-Path $log)) { Write-Warn2 '没有启动记录，请先启动一次 GitHub Copilot。'; break }
    $port = (Select-String -Path $log -Pattern 'CDP 端口 (\d+)' -Encoding UTF8 | Select-Object -Last 1).Matches.Groups[1].Value
    if (-not $port) { Write-Warn2 '日志中没有端口记录。'; break }
    Write-Step "使用端口 $port 生成未翻译清单…"
    & $Node (Join-Path $Root 'src\audit.js') $port
  }
}
