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
    for (const p of document.querySelectorAll('p,div')) {
      const t = p.textContent || '';
      if (!t.includes(${JSON.stringify(NEEDLE)})) continue;
      const own = [...p.childNodes].filter(n => n.nodeType === 3 && n.nodeValue.trim()).length;
      out.push({
        tag: p.tagName,
        cls: (typeof p.className === 'string' ? p.className : '').slice(0, 70),
        done: p.hasAttribute('data-zh-done'),
        total: p.childNodes.length,
        ownText: own,
        firstKids: [...p.childNodes].slice(0, 4).map(n => n.nodeType === 3 ? 'T:' + n.nodeValue.trim().slice(0, 20) : n.tagName),
        text: t.slice(0, 90),
      });
      if (out.length >= 6) break;
    }
    return out;
  })()`);
  console.log(JSON.stringify(r, null, 1));
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
