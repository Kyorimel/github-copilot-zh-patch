const { getFreePort, waitForTargets, connect, evaluate } = require('./cdp');
const PORT = Number(process.argv[2]);

(async () => {
  const targets = await waitForTargets(PORT, 8000);
  const main = targets.find(t => (t.url || '').startsWith('http://tauri.localhost/'));
  if (!main) { console.log('未找到主页面'); process.exit(1); }
  const c = await connect(main.webSocketDebuggerUrl);

  const stats = await evaluate(c, `window.__COPILOT_ZH_PATCH__ ? window.__COPILOT_ZH_PATCH__.stats() : null`);
  console.log('补丁状态:', JSON.stringify(stats));

  // 抓可见文本样本
  const sample = await evaluate(c, `
    (function(){
      const out = [];
      const walk = (el) => {
        for (const n of el.childNodes) {
          if (n.nodeType === 3) {
            const t = n.textContent.trim();
            if (t.length > 2 && t.length < 40) out.push(t);
          } else if (n.nodeType === 1) {
            const tag = n.tagName;
            if (['SCRIPT','STYLE','CODE','PRE','SVG'].includes(tag)) continue;
            walk(n);
          }
        }
      };
      walk(document.body);
      return [...new Set(out)].slice(0, 45);
    })()
  `);
  console.log('\n可见文本样本:');
  (sample || []).forEach(s => console.log('  ' + s));

  c.close();
})();
