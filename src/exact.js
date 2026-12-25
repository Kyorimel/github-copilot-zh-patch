const { waitForTargets, connect, evaluate } = require('./cdp');
const PORT = Number(process.argv[2]);
const NEEDLE = process.argv[3];

(async () => {
  const t = await waitForTargets(PORT, 15000);
  const main = t.find(x => x.url.startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');
  const r = await evaluate(c, `(() => {
    const norm = s => (s || '').replace(/\\s+/g, ' ').trim();
    const target = ${JSON.stringify(NEEDLE)};
    const out = [];
    for (const el of document.querySelectorAll('*')) {
      const txt = norm(el.textContent);
      if (txt !== target) continue;
      out.push({
        tag: el.tagName,
        cls: (typeof el.className === 'string' ? el.className : '').slice(0, 80),
        done: el.hasAttribute('data-zh-done'),
        children: el.children.length,
        visible: el.offsetParent !== null,
        html: el.innerHTML.slice(0, 160),
      });
      if (out.length >= 8) break;
    }
    return { count: out.length, items: out };
  })()`);
  console.log(JSON.stringify(r, null, 1));
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
