// 诊断：打印当前页面可见文本片段（含 aria-label）
const { waitForTargets, connect, evaluate } = require('./cdp');
const PORT = Number(process.argv[2]);
const LIMIT = Number(process.argv[3] || 400);

(async () => {
  const targets = await waitForTargets(PORT, 10000);
  const main = targets.find(t => (t.url || '').startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');
  const expr = `(() => {
    const out = [];
    for (const el of document.querySelectorAll('*')) {
      if (el.offsetParent === null && el.tagName !== 'BODY') continue;
      const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ').trim();
      if (own) out.push(own);
    }
    return [...new Set(out)];
  })()`;
  const rows = await evaluate(c, expr);
  console.log('count=' + (rows || []).length);
  for (const r of (rows || []).slice(0, LIMIT)) console.log(r.slice(0, 300));
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
