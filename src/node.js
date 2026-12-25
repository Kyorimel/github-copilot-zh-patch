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
    const walk = (n) => {
      if (n.nodeType === 3) {
        if (n.nodeValue && n.nodeValue.includes(${JSON.stringify(NEEDLE)})) {
          const p = n.parentElement;
          out.push({
            value: JSON.stringify(n.nodeValue),
            parentTag: p ? p.tagName : null,
            parentCls: p && typeof p.className === 'string' ? p.className.slice(0, 70) : null,
            parentHTML: p ? p.innerHTML.slice(0, 200) : null,
            siblings: p ? [...p.childNodes].map(x => x.nodeType === 3 ? 'T:' + x.nodeValue.trim() : x.tagName) : null,
          });
        }
        return;
      }
      if (n.nodeType === 1) for (const ch of n.childNodes) walk(ch);
    };
    walk(document.body);
    return out.slice(0, 4);
  })()`);
  console.log(JSON.stringify(r, null, 1));
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
