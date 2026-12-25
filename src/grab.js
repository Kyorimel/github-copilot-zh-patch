// 采集当前页面全部界面文案（只读）
const { waitForTargets, connect, evaluate } = require('./cdp');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.argv[2]);
const LABEL = process.argv[3] || 'current';
const ROOT = path.resolve(__dirname, '..');

const collect = `(() => {
  const texts = [];
  for (const el of document.querySelectorAll('*')) {
    const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
    if (own && own.length < 200) texts.push(own);
  }
  const ph = [], al = [], ti = [];
  for (const e of document.querySelectorAll('[placeholder]')) { const v = e.getAttribute('placeholder'); if (v) ph.push(v); }
  for (const e of document.querySelectorAll('[aria-label]')) { const v = e.getAttribute('aria-label'); if (v) al.push(v); }
  for (const e of document.querySelectorAll('[title]')) { const v = e.getAttribute('title'); if (v) ti.push(v); }
  return { href: location.href, title: document.title,
           texts: [...new Set(texts)], placeholders: [...new Set(ph)],
           aria: [...new Set(al)], titles: [...new Set(ti)] };
})()`;

(async () => {
  const t = await waitForTargets(PORT, 15000);
  const main = t.find(x => x.url.startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');
  const r = await evaluate(c, collect);
  const out = path.join(ROOT, 'logs', `page-${LABEL}.json`);
  fs.writeFileSync(out, JSON.stringify(r, null, 2), 'utf8');
  console.log('href:', r.href);
  console.log('texts:', r.texts.length, 'placeholder:', r.placeholders.length, 'aria:', r.aria.length);
  console.log('--- 文本 ---');
  for (const s of r.texts) console.log('  ' + s);
  console.log('--- placeholder ---');
  for (const s of r.placeholders) console.log('  ' + s);
  console.log('--- aria ---');
  for (const s of r.aria) console.log('  ' + s);
  console.log('已保存 ' + out);
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
