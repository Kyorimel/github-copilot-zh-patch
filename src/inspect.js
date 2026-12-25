const { waitForTargets, connect, evaluate } = require('./cdp');
const PORT = Number(process.argv[2]);
const NEEDLE = process.argv[3] || 'system tray';

(async () => {
  const t = await waitForTargets(PORT, 15000);
  const main = t.find(x => x.url.startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');
  const out = await evaluate(c, `(() => {
    // 找到只含该文本的最深元素，输出其自身文本节点构成
    const all = [...document.querySelectorAll('*')].filter(el =>
      (el.textContent || '').includes(${JSON.stringify(NEEDLE)}));
    if (!all.length) return { found: false };
    all.sort((a, b) => a.querySelectorAll('*').length - b.querySelectorAll('*').length);
    const el = all[0];
    const kids = [...el.childNodes].map(n => n.nodeType === 3
      ? { t: 'text', v: JSON.stringify(n.nodeValue) }
      : { t: n.nodeName, v: (n.textContent || '').slice(0, 80) });
    return { tag: el.tagName, cls: el.className, kids };
  })()`);
  console.log(JSON.stringify(out, null, 2));
  c.close(); process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
