const { waitForTargets, connect, evaluate } = require('./cdp');
const PORT = Number(process.argv[2]);
const NEEDLE = process.argv[3] || 'tackle';

(async () => {
  const t = await waitForTargets(PORT, 15000);
  const main = t.find(x => x.url.startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');
  const r = await evaluate(c, `(() => {
    const ps = [...document.querySelectorAll('p')].filter(p => (p.textContent || '').includes(${JSON.stringify(NEEDLE)}));
    if (!ps.length) return { found: false };
    return ps.map(p => ({
      tag: p.tagName,
      done: p.hasAttribute('data-zh-done'),
      kidCount: p.childNodes.length,
      kids: [...p.childNodes].map(k => k.nodeType === 3
        ? (k.nodeValue.trim() ? 'TEXT:' + k.nodeValue.trim().slice(0, 14) : 'WS')
        : k.tagName),
      text: (p.textContent || '').slice(0, 100),
    }));
  })()`);
  console.log(JSON.stringify(r, null, 1));
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
