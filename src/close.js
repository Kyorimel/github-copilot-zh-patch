const { waitForTargets, connect, evaluate } = require('./cdp');
const PORT = Number(process.argv[2]);

(async () => {
  const t = await waitForTargets(PORT, 15000);
  const main = t.find(x => x.url.startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');
  const closed = await evaluate(c, `(() => {
    const labels = ['关闭对话框', 'Close dialog'];
    for (const l of labels) {
      const b = [...document.querySelectorAll('button')].find(x => (x.getAttribute('aria-label') || '') === l);
      if (b) { b.click(); return l; }
    }
    return null;
  })()`);
  console.log('closed via:', closed);
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
