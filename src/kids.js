const { waitForTargets, connect, evaluate } = require('./cdp');
const PORT = Number(process.argv[2]);
const NEEDLE = process.argv[3];

(async () => {
  const t = await waitForTargets(PORT, 15000);
  const main = t.find(x => x.url.startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');
  const r = await evaluate(c, `(() => {
    const out = [];
    for (const el of document.querySelectorAll('*')) {
      if (!(el.textContent || '').includes(${JSON.stringify(NEEDLE)})) continue;
      const kids = [...el.childNodes];
      out.push({
        tag: el.tagName,
        cls: (typeof el.className === 'string' ? el.className : '').slice(0, 60),
        done: el.hasAttribute('data-zh-done'),
        kidKinds: kids.map(k => k.nodeType === 3 ? (k.nodeValue.trim() ? 'TEXT' : 'WS') : k.tagName),
        kidCount: kids.length,
      });
      if (out.length >= 8) break;
    }
    return out;
  })()`);
  console.log(JSON.stringify(r, null, 1));
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
