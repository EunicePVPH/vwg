// Draw the text layer of the footage reel as transparent PNG frames.
//   node render_text.js ../out/work/p45-ov --shard 0/3        all frames, one shard of three
//   node render_text.js ../out/work/p45-stills --stills 1 5.2 28   single frames at those times (seconds)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const args = process.argv.slice(2), out = args[0];
  let shard = [0, 1]; const si = args.indexOf('--shard'); if (si >= 0) shard = args[si + 1].split('/').map(Number);
  const br = await chromium.launch({ args: ['--no-sandbox', '--font-render-hinting=none'] });
  const pg = await br.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  pg.on('pageerror', e => console.log('PAGEERR', e.message));
  pg.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await pg.goto('file://' + path.resolve(__dirname, 'web/index.html'));
  await pg.waitForFunction('window.READY||window.ERR', null, { timeout: 30000 });
  const err = await pg.evaluate('window.ERR'); if (err) { console.log('ERR', err); process.exit(1); }
  const stage = await pg.$('#stage');
  fs.mkdirSync(out, { recursive: true });
  if (args.includes('--stills')) {
    for (const t of args.slice(args.indexOf('--stills') + 1).map(Number)) {
      await pg.evaluate(t => window.setT(t), t);
      await stage.screenshot({ path: path.join(out, 't' + String(t).replace('.', '_') + '.png'), omitBackground: true });
    }
  } else {
    const n = Math.round((await pg.evaluate('window.REEL_DUR')) * 30);
    for (let i = shard[0]; i < n; i += shard[1]) {
      await pg.evaluate(t => window.setT(t), i / 30);
      await stage.screenshot({ path: path.join(out, 'f' + String(i).padStart(5, '0') + '.png'), omitBackground: true });
      if (i % 150 === shard[0]) console.log('shard', shard[0], 'frame', i, '/', n);
    }
  }
  await br.close();
})();
