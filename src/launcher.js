// 汉化启动器：静默启动官方客户端 -> 注入 zh-CN.js -> 守护重注入
// 不修改 github.exe，不写官方配置文件，卸载即恢复
// 由 launch.vbs 以隐藏窗口方式拉起，用户看不到任何控制台或多余页面
const { spawn, execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { getFreePort, waitForTargets, connect, evaluate } = require('./cdp');
const { readAppVersion, getPendingUpdate, markNotified, spawnNotice } = require('./update-notice');

const ROOT = path.resolve(__dirname, '..');
const LOG_DIR = path.join(ROOT, 'logs');
const PROFILE = path.join(ROOT, 'profile');
const MANIFEST = path.join(ROOT, 'backup', 'install-manifest.json');
const APP = process.env.COPILOT_ZH_APP
  || path.join(process.env.LOCALAPPDATA || '', 'Programs', 'GitHub Copilot', 'github.exe');
const SCRIPT = fs.readFileSync(path.join(__dirname, 'zh-CN.js'), 'utf8');
const REAL_HOME = path.join(process.env.USERPROFILE || '', '.copilot');

function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}`;
  try {
    fs.mkdirSync(LOG_DIR, { recursive: true });
    fs.appendFileSync(path.join(LOG_DIR, 'launcher.log'), line + '\n', 'utf8');
  } catch {}
  // 从桌面图标启动时是隐藏进程，没有控制台可写
  if (process.stdout.isTTY) console.log(line);
}

// 用符号链接复用真实配置（登录态、设置），但 WebView2 profile 必须是全新的，
// 因为应用内置的 test CDP 通道要求主 WebView2 profile 不存在。
function prepareProfile() {
  fs.mkdirSync(PROFILE, { recursive: true });
  const wv = path.join(PROFILE, 'webview2');
  if (fs.existsSync(wv)) fs.rmSync(wv, { recursive: true, force: true });

  let linked = 0;
  let entries = [];
  try { entries = fs.readdirSync(REAL_HOME); } catch (e) {
    log('读取真实配置目录失败: ' + e.message);
    return 0;
  }
  for (const name of entries) {
    if (name === 'webview2') continue;
    const src = path.join(REAL_HOME, name);
    const dst = path.join(PROFILE, name);
    if (fs.existsSync(dst)) continue;
    try {
      const stat = fs.statSync(src);
      if (stat.isFile()) { fs.symlinkSync(src, dst, 'file'); linked++; }
      else if (stat.isDirectory()) { fs.symlinkSync(src, dst, 'junction'); linked++; }
    } catch (e) {
      log(`链接 ${name} 失败: ${e.code || e.message}`);
    }
  }
  log(`配置复用完成，链接 ${linked} 项（webview2 已排除）`);
  return linked;
}

function isRunning() {
  try {
    const out = execFileSync('tasklist', ['/FI', 'IMAGENAME eq github.exe', '/NH'], { encoding: 'utf8' });
    return /github\.exe/i.test(out);
  } catch { return false; }
}

function showUpdateNotice(pending) {
  if (!pending) return;
  try {
    const child = spawnNotice(pending.currentVersion);
    child.once('error', (e) => log('版本更新提示启动失败: ' + e.message));
    child.unref();
    // 等 1.5 秒确认进程还活着（在等用户点确定）才记为已提示；提前退出就不记，下次启动会再弹
    const timer = setTimeout(() => {
      if (child.exitCode === null) {
        markNotified(MANIFEST, pending);
        log(`已显示版本更新提示，官方版本 ${pending.currentVersion}`);
      } else {
        log(`版本更新提示进程提前退出（code=${child.exitCode}），未记为已提示，下次启动会重试`);
      }
    }, 1500);
    timer.unref();
  } catch (e) {
    log('版本更新提示启动失败: ' + e.message);
  }
}

// 客户端已在运行时，把现有窗口切到前台（不重复启动第二个实例）
function focusExisting() {
  const ps = [
    "Add-Type -Namespace ZhP -Name W -MemberDefinition '[DllImport(\"user32.dll\")] public static extern bool SetForegroundWindow(System.IntPtr h); [DllImport(\"user32.dll\")] public static extern bool ShowWindow(System.IntPtr h, int c); [DllImport(\"user32.dll\")] public static extern bool IsIconic(System.IntPtr h);'",
    '$p = Get-Process github -ErrorAction SilentlyContinue | Where-Object { $_.MainWindowHandle -ne 0 } | Select-Object -First 1',
    'if ($p) {',
    '  if ([ZhP.W]::IsIconic($p.MainWindowHandle)) { [ZhP.W]::ShowWindow($p.MainWindowHandle, 9) | Out-Null }',
    '  [ZhP.W]::SetForegroundWindow($p.MainWindowHandle) | Out-Null',
    '}',
  ].join('\n');
  try {
    spawn('powershell', ['-NoProfile', '-WindowStyle', 'Hidden', '-Command', ps],
      { detached: true, stdio: 'ignore', windowsHide: true }).unref();
  } catch {}
}

async function main() {
  log('==== 汉化启动器启动 ====');
  if (!fs.existsSync(APP)) { log('找不到应用: ' + APP); process.exit(2); }

  if (isRunning()) {
    log('客户端已在运行，切到前台后退出（不启动第二个实例）');
    focusExisting();
    setTimeout(() => process.exit(0), 300);
    return;
  }

  const currentVersion = readAppVersion(APP);
  const pendingNotice = getPendingUpdate(MANIFEST, currentVersion);
  if (pendingNotice) {
    log(`检测到官方版本变化: ${pendingNotice.manifest.appVersion} -> ${currentVersion}`);
  }

  prepareProfile();
  const port = await getFreePort();

  log(`启动官方客户端: ${APP}`);
  log(`CDP 端口 ${port}，配置目录 ${PROFILE}`);
  const child = spawn(APP, ['--config-dir', PROFILE], {
    detached: false,
    stdio: 'ignore',
    windowsHide: true,
    env: {
      ...process.env,
      GITHUB_APP_TEST_CDP_PORT: String(port),
      GITHUB_APP_TEST_CAPTURE_DIR: PROFILE,
    },
  });
  child.on('exit', (code) => { log('官方客户端已退出，code=' + code); process.exit(0); });

  let injected = false;
  let noticeStarted = false;
  let lastTarget = null;
  const deadline = Date.now() + 60000;

  while (true) {
    try {
      const targets = await waitForTargets(port, 5000);
      const main = targets.find(t => (t.url || '').startsWith('http://tauri.localhost/'));
      if (main) {
        if (main.id !== lastTarget) {
          const client = await connect(main.webSocketDebuggerUrl);
          await client.send('Runtime.enable');
          await client.send('Page.enable');
          await client.send('Page.addScriptToEvaluateOnNewDocument', { source: SCRIPT });
          const r = await evaluate(client, SCRIPT);
          log(`注入完成 target=${main.id} 结果=${r}`);
          client.close();
          lastTarget = main.id;
          injected = true;
          if (!noticeStarted && pendingNotice) {
            noticeStarted = true;
            showUpdateNotice(pendingNotice);
          }
        } else {
          const client = await connect(main.webSocketDebuggerUrl);
          const alive = await evaluate(client, 'window.__COPILOT_ZH_PATCH__ ? window.__COPILOT_ZH_PATCH__.stats() : null');
          if (!alive) {
            const r = await evaluate(client, SCRIPT);
            log('心跳丢失，已重新注入: ' + r);
          }
          client.close();
        }
      }
    } catch (e) {
      if (!injected && Date.now() > deadline) {
        log('注入超时: ' + e.message);
        if (!noticeStarted && pendingNotice) {
          noticeStarted = true;
          showUpdateNotice(pendingNotice);
        }
        break;
      }
    }
    await new Promise(r => setTimeout(r, injected ? 5000 : 800));
  }
}

main().catch(e => { log('启动器异常: ' + e.stack); process.exit(1); });
