// 诊断：点击匹配文本的元素后打印页面文本
const { waitForTargets, connect, evaluate } = require('./cdp');
const PORT = Number(process.argv[2]);
const TARGET = process.argv[3];

(async () => {
  const targets = await waitForTargets(PORT, 10000);
  const main = targets.find(t => (t.url || '').startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');
  const click = `(() => {
    const target = ${JSON.stringify(TARGET)};
    const norm = s => (s || '').replace(/\\s+/g, ' ').trim();
    const all = [...document.querySelectorAll('*')].filter(el => el.offsetParent !== null);
    const cands = all.filter(el => norm(el.textContent) === target);
    if (!cands.length) return false;
    cands.sort((a, b) => a.querySelectorAll('*').length - b.querySelectorAll('*').length);
    (cands[0].closest('button,a,[role="button"],[role="tab"],li') || cands[0]).click();
    return true;
  })()`;
  console.log('clicked=' + await evaluate(c, click));
  await new Promise(r => setTimeout(r, 900));
  const rows = await evaluate(c, `(() => {
    const out = [];
    for (const el of document.querySelectorAll('*')) {
      if (el.offsetParent === null) continue;
      const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
      if (own) out.push(own);
    }
    return [...new Set(out)];
  })()`);
  for (const r of rows || []) console.log(r.slice(0, 400));
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
