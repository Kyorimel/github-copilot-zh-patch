// 只读探测：用应用内置 test CDP 通道启动官方客户端，导出界面文案样本
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { getFreePort, waitForTargets, connect, evaluate } = require('./cdp');

const EXE = process.env.COPILOT_ZH_APP
  || path.join(process.env.LOCALAPPDATA || '', 'Programs', 'GitHub Copilot', 'github.exe');
const ROOT = path.resolve(__dirname, '..');
const HOME = path.join(ROOT, 'profile');
const OUT = path.join(ROOT, 'logs', 'probe.json');

(async () => {
  fs.mkdirSync(HOME, { recursive: true });
  const port = await getFreePort();
  const child = spawn(EXE, ['--config-dir', HOME], {
    detached: true,
    stdio: 'ignore',
    env: {
      ...process.env,
      GITHUB_APP_TEST_CDP_PORT: String(port),
      GITHUB_APP_TEST_CAPTURE_DIR: HOME,
    },
  });
  child.unref();
  console.log('已启动 pid=' + child.pid + ' CDP端口=' + port + ' profile=' + HOME);

  const targets = await waitForTargets(port, 45000);
  console.log('目标:');
  for (const t of targets) console.log(`  [${t.type}] ${t.url}`);

  const main = targets.find(t => (t.url || '').includes('tauri.localhost')) || targets[0];
  const client = await connect(main.webSocketDebuggerUrl);
  await client.send('Runtime.enable');
  await new Promise(r => setTimeout(r, 3000));

  const info = await evaluate(client, `(() => {
    const texts = new Set();
    for (const el of document.querySelectorAll('button,a,span,div,label,h1,h2,h3,p,li,td,th')) {
      const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
      if (own && own.length < 70) texts.add(own);
    }
    return {
      title: document.title,
      href: location.href,
      lang: document.documentElement.lang,
      textCount: texts.size,
      texts: [...texts],
      placeholders: [...document.querySelectorAll('[placeholder]')].map(e => e.getAttribute('placeholder')).filter(Boolean),
      ariaLabels: [...document.querySelectorAll('[aria-label]')].map(e => e.getAttribute('aria-label')).filter(Boolean),
      titles: [...document.querySelectorAll('[title]')].map(e => e.getAttribute('title')).filter(Boolean),
    };
  })()`);

  fs.writeFileSync(OUT, JSON.stringify(info, null, 2), 'utf8');
  console.log('标题:', info.title, '| lang:', info.lang || '(空)', '| 文本节点:', info.textCount);
  console.log('前 50 条:');
  for (const t of info.texts.slice(0, 50)) console.log('  - ' + t);
  console.log('已写入 ' + OUT);
  client.close();
  process.exit(0);
})().catch(e => { console.error('异常: ' + e.stack); process.exit(1); });
