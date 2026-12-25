const { waitForTargets, connect, evaluate } = require('./cdp');
const PORT = Number(process.argv[2]);
const NEEDLE = process.argv[3];

(async () => {
  const t = await waitForTargets(PORT, 15000);
  const main = t.find(x => x.url.startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');
  const out = await evaluate(c, `(() => {
    const all = [...document.querySelectorAll('*')].filter(el => (el.textContent || '').includes(${JSON.stringify(NEEDLE)}));
    if (!all.length) return { found: false };
    all.sort((a, b) => a.querySelectorAll('*').length - b.querySelectorAll('*').length);
    const el = all[0];
    const describe = (e, depth) => {
      if (depth > 2) return null;
      return {
        tag: e.tagName,
        cls: (typeof e.className === 'string' ? e.className : '').slice(0, 90),
        ownText: [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue.trim()).filter(Boolean).slice(0, 6),
        children: [...e.children].slice(0, 12).map(ch => describe(ch, depth + 1)),
        childCount: e.children.length,
      };
    };
    return { found: true, node: describe(el, 0) };
  })()`);
  console.log(JSON.stringify(out, null, 2));
  c.close(); process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
