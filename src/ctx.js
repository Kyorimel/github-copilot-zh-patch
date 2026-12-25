// 诊断：打印指定文案所在元素的标签/属性/父级，帮助决定翻译归属
const { waitForTargets, connect, evaluate } = require('./cdp');
const PORT = Number(process.argv[2]);
const needles = process.argv.slice(3);

(async () => {
  const targets = await waitForTargets(PORT, 10000);
  const main = targets.find(t => (t.url || '').startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');
  const expr = `(() => {
    const needles = ${JSON.stringify(needles)};
    const out = [];
    for (const el of document.querySelectorAll('*')) {
      for (const n of el.childNodes) {
        if (n.nodeType === 3 && n.textContent.trim() && needles.some(x => n.textContent.includes(x))) {
          out.push({ text: n.textContent.trim().slice(0, 200), tag: el.tagName, cls: (el.className && el.className.baseVal !== undefined ? el.className.baseVal : String(el.className)).slice(0, 100), role: el.getAttribute('role'), parentTag: el.parentElement ? el.parentElement.tagName : null, parentCls: el.parentElement ? String(el.parentElement.className).slice(0,80) : null });
        }
      }
      for (const a of ['aria-label', 'title', 'placeholder']) {
        const v = el.getAttribute(a);
        if (v && needles.some(x => v.includes(x))) out.push({ attr: a, text: v.slice(0, 200), tag: el.tagName, cls: String(el.className).slice(0, 100) });
      }
    }
    return out;
  })()`;
  const rows = await evaluate(c, expr);
  for (const r of rows || []) console.log(JSON.stringify(r));
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
