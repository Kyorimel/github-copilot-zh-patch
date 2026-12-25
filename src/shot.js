const { waitForTargets, connect, evaluate } = require('./cdp');
const fs = require('node:fs');
const path = require('node:path');

const PORT = Number(process.argv[2]);
const OUT = process.argv[3] || 'logs/shot.png';

(async () => {
  const t = await waitForTargets(PORT, 15000);
  const main = t.find(x => x.url.startsWith('http://tauri.localhost/'));
  const c = await connect(main.webSocketDebuggerUrl);
  await c.send('Runtime.enable');
  await c.send('Page.enable');
  const r = await c.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  const file = path.resolve(__dirname, '..', OUT);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.from(r.data, 'base64'));
  console.log('saved', file);
  c.close();
  process.exit(0);
})().catch(e => { console.error(e.stack); process.exit(1); });
