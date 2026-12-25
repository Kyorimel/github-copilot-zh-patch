const { waitForTargets, connect, evaluate } = require('./cdp');

const PORT = Number(process.argv[2]);

(async () => {
  const targets = await waitForTargets(PORT, 20000);
  const main = targets.find(t => t.url.startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');

  console.log('rescan:', await evaluate(c, 'window.__COPILOT_ZH_PATCH__.rescan()'));

  const sample = await evaluate(c, `(() => {
    const out = [];
    for (const el of document.querySelectorAll('*')) {
      const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join('').trim();
      if (own) out.push(own);
      if (out.length >= 30) break;
    }
    return out;
  })()`);
  console.log(JSON.stringify(sample, null, 1));

  const stats = await evaluate(c, 'window.__COPILOT_ZH_PATCH__.stats()');
  console.log('stats:', JSON.stringify(stats));

  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
