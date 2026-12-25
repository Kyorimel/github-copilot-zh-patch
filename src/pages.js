const { waitForTargets } = require('./cdp');
const PORT = Number(process.argv[2]);
(async () => {
  const t = await waitForTargets(PORT, 6000);
  console.log('CDP 页面总数:', t.length);
  t.forEach(x => console.log(`  [${x.type}] ${x.title} -> ${x.url}`));
})();
