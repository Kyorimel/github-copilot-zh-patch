// 巡检：遍历当前窗口 + 设置各页，输出「疑似未翻译」的界面文案
// 只读：不点击危险控件、不修改设置值、不读取消息正文
const { waitForTargets, connect, evaluate } = require('./cdp');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.argv[2]);
const ROOT = path.resolve(__dirname, '..');
const OUT_JSON = path.join(ROOT, 'logs', 'untranslated-report.json');
const OUT_TXT = path.join(ROOT, 'logs', 'untranslated-report.txt');

// 允许保留英文的标识类内容
const ALLOW = [
  /^GitHub Copilot$/i, /^GitHub$/i, /^Copilot$/i,
  /^GitHub v[\d.]+$/,                   // 品牌 + 版本号
  /^[A-Z0-9 _\-+.&/]{1,40}$/,          // 全大写缩写、版本号
  /^[\w.@:/\\-]+$/,                     // 路径、标识符、URL、邮箱
  /^SCORE$/, /^Ctrl$/, /^[⏎⇧⇥←→↑↓`',.;/\\\[\]]$/,
  /^\d+%?$/, /^\d+ ?(MB|GB|KB)$/i,
  /^(Ctrl|Shift|Alt|Control|Meta)( \+ .+)?$/,
  /^@ ?[\w-]+ · github\.com$/,          // 账户行
  /^Nemotron [\d.]+ \((English|Multilingual)\)$/, // 模型名
];

// 主题/配色方案名是专有名词，不翻译
const PALETTE_NAMES = new Set([
  'GitHub Dimmed', 'Fox', 'IC Orange PPL', 'Monochrome', 'Noctis Azureus', 'Notionish',
  'Polychrome', 'Selene Selenized', 'Tokyo Night', 'Xotopio', 'A cup of coffee', 'ABOLKOG',
  'Aurora', 'Ayu', 'Base16 Flat', 'Base16 Mocha', 'Blue Dolphin', 'Calm Days, Sober Nights Sky',
  'Catppuccin Frappé', 'Catppuccin Macchiato', 'Catppuccin Mocha', 'Chai', 'Chinolor',
  'Cyberdyne', 'Desert', 'Django Reborn Again', 'Espresso', 'EyeHealth', 'Flexoki',
  'Garbage Oracle', 'Gruvbox Material', 'Homebrew', 'IKKI', 'Kanso Ink', 'Kary Pro Colors',
  'Light purple', 'Mondrian', 'Monochrome Stone', 'Monokai Pro Spectrum', 'Monospace',
  'Noctis Hibernus', 'Noir Essence', 'Nord Midnight', 'Phonebook', 'Purplepeter',
  'Rainglow Codecourse', 'Rainglow Crisp', 'Rainglow Lavender', 'Remedy Tilted',
  'Rosé Pine', 'Shades of Purple', 'Soft Color', 'Tearout', 'Tomorrow Night Eighties',
  'Vaporizer Turquoise', 'Yuttari', 'Zenbones Rosebones', "Zhxo'red", 'GitHub',
]);

const isLikelyUntranslated = (s) => {
  const t = s.trim();
  if (!t || t.length < 2) return false;
  if (/[\u4e00-\u9fff]/.test(t)) return false;      // 已含中文
  if (!/[A-Za-z]{3,}/.test(t)) return false;        // 没有像样的英文单词
  if (PALETTE_NAMES.has(t)) return false;
  // 单个英文单词（逐词动画段落的碎片）不算漏翻
  if (/^[A-Za-z]{1,15}$/.test(t)) return false;
  for (const re of ALLOW) if (re.test(t)) return false;
  return true;
};

const collect = `(() => {
  const out = [];
  const push = (kind, s) => { if (s) out.push({ kind, text: s }); };
  for (const el of document.querySelectorAll('*')) {
    const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
    if (own && own.length < 1200) push('text', own);
  }
  for (const e of document.querySelectorAll('[placeholder]')) push('placeholder', e.getAttribute('placeholder'));
  for (const e of document.querySelectorAll('[aria-label]')) push('aria', e.getAttribute('aria-label'));
  for (const e of document.querySelectorAll('[title]')) push('title', e.getAttribute('title'));
  return out;
})()`;

const clickDeep = (txt) => `(() => {
  const norm = s => (s || '').replace(/\\s+/g,' ').trim();
  const target = ${JSON.stringify('__T__')};
  const all = [...document.querySelectorAll('*')].filter(el => el.offsetParent !== null);
  const cands = all.filter(el => norm(el.textContent) === target);
  if (!cands.length) return false;
  cands.sort((a,b) => a.querySelectorAll('*').length - b.querySelectorAll('*').length);
  (cands[0].closest('button,a,[role="button"],[role="tab"],li') || cands[0]).click();
  return true;
})()`.replace('"__T__"', JSON.stringify(txt));

(async () => {
  const targets = await waitForTargets(PORT, 20000);
  const main = targets.find(t => t.url.startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');

  const pages = {};
  const grab = async (label) => {
    await new Promise(r => setTimeout(r, 900));
    pages[label] = await evaluate(c, collect);
  };

  await grab('当前窗口');

  // 若当前在项目页，单独记录（这是最容易漏翻的页面）
  const href = await evaluate(c, 'location.href');
  if (href.includes('/projects/')) {
    await grab('项目页');
  }

  const opened = await evaluate(c, `(() => {
    const b = [...document.querySelectorAll('button')].find(x => {
      const a = (x.getAttribute('aria-label') || '').toLowerCase();
      const t = (x.getAttribute('title') || '').toLowerCase();
      return a.includes('setting') || t.includes('setting') || a.includes('设置') || t.includes('设置');
    });
    if (b) { b.click(); return true; }
    return false;
  })()`);

  const navs = ['General', 'Accounts', 'Sessions', 'Themes', 'Accessibility',
                'Voice dictation', 'Computer Use', 'Model providers', 'Experimental', 'Environments'];
  // 界面可能已汉化，同时尝试中文名
  const NAV_ZH = {
    'General': '常规', 'Accounts': '账户', 'Sessions': '会话', 'Themes': '主题',
    'Accessibility': '辅助功能', 'Voice dictation': '语音听写',
    'Computer Use': '计算机使用', 'Model providers': '模型提供商',
    'Experimental': '实验功能', 'Environments': '环境',
  };
  if (opened) {
    for (const n of navs) {
      let ok = await evaluate(c, clickDeep(n));
      if (!ok && NAV_ZH[n]) ok = await evaluate(c, clickDeep(NAV_ZH[n]));
      if (ok) await grab('设置-' + n);
      else console.log('  未能进入设置页: ' + n);
    }
  } else {
    console.log('  未能打开设置面板');
  }

  const report = { generatedAt: new Date().toISOString(), port: PORT, pages: {} };
  const seen = new Set();
  let total = 0;
  for (const [page, items] of Object.entries(pages)) {
    const hits = [];
    for (const it of items) {
      if (!isLikelyUntranslated(it.text)) continue;
      const key = it.kind + '::' + it.text;
      if (seen.has(key)) continue;
      seen.add(key);
      hits.push(it);
    }
    report.pages[page] = hits;
    total += hits.length;
  }

  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  fs.writeFileSync(OUT_JSON, JSON.stringify(report, null, 2), 'utf8');

  const lines = [`# 疑似未翻译界面文案`, `生成时间：${report.generatedAt}`, `客户端版本端口：${PORT}`, ''];
  for (const [page, hits] of Object.entries(report.pages)) {
    lines.push(`## ${page}（${hits.length} 条）`);
    for (const h of hits) lines.push(`- [${h.kind}] ${h.text}`);
    lines.push('');
  }
  fs.writeFileSync(OUT_TXT, lines.join('\n'), 'utf8');

  console.log(`共 ${total} 条疑似未翻译`);
  for (const [page, hits] of Object.entries(report.pages)) {
    console.log(`  ${page}: ${hits.length}`);
  }
  console.log('报告：' + OUT_TXT);
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
