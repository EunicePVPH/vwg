// Draw the text layer of one reel as transparent PNG frames.
//   node overlay_render.js reels/v1.json out/work/v1-ov              all frames (use --shard i/n to split across workers)
//   ... add --from 20.0 (and optionally --to 25.0) to redraw only those frames (after a late text fix)
//   node overlay_render.js reels/v1.json out/work/stills --stills 1 5.2 28   single frames at those times (seconds)
//   node overlay_render.js reels/v1.json out/cover.png --cover               the cover/poster layout on a transparent background
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const args = process.argv.slice(2);
  const reelPath = args[0], out = args[1];
  const root = path.resolve(__dirname, '..');
  const reel = JSON.parse(fs.readFileSync(reelPath));
  const cfg = JSON.parse(fs.readFileSync(path.join(root, 'media.config.json')));
  reel.facts = cfg.facts;
  if (reel.captionsFile) reel.captions = JSON.parse(fs.readFileSync(path.join(root, reel.captionsFile)));
  if (args.includes('--cover')) { reel.overlays = [reel.cover]; reel.overlays[0].type = 'cover'; }
  let shard = [0, 1];
  const si = args.indexOf('--shard'); if (si >= 0) shard = args[si + 1].split('/').map(Number);
  const br = await chromium.launch({ args: ['--no-sandbox', '--font-render-hinting=none'] });
  const pg = await br.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  pg.on('pageerror', e => console.log('PAGEERR', e.message));
  pg.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await pg.addInitScript(r => { window.REEL = r; }, reel);
  await pg.goto('file://' + path.resolve(__dirname, 'overlay/index.html'));
  await pg.waitForFunction('window.READY||window.ERR', null, { timeout: 30000 });
  const err = await pg.evaluate('window.ERR'); if (err) { console.log('ERR', err); process.exit(1); }
  const stage = await pg.$('#stage');
  if (args.includes('--cover')) {
    await pg.evaluate(() => window.setT(0));
    await stage.screenshot({ path: out, omitBackground: true });
  } else if (args.includes('--stills')) {
    fs.mkdirSync(out, { recursive: true });
    const ts = args.slice(args.indexOf('--stills') + 1).map(Number);
    for (const t of ts) { await pg.evaluate(t => window.setT(t), t); await stage.screenshot({ path: path.join(out, 't' + String(t).replace('.', '_') + '.png'), omitBackground: true }); }
  } else {
    fs.mkdirSync(out, { recursive: true });
    const n = Math.round(reel.duration * 30);
    const fi = args.indexOf('--from'); const start = fi >= 0 ? Math.floor(parseFloat(args[fi + 1]) * 30) : 0;
    const ti = args.indexOf('--to'); const end = ti >= 0 ? Math.min(n, Math.ceil(parseFloat(args[ti + 1]) * 30)) : n;
    for (let i = start + shard[0]; i < end; i += shard[1]) {
      await pg.evaluate(t => window.setT(t), i / 30);
      await stage.screenshot({ path: path.join(out, 'f' + String(i).padStart(5, '0') + '.png'), omitBackground: true });
      if (i % 150 === shard[0]) console.log('shard', shard[0], 'frame', i, '/', n);
    }
  }
  await br.close();
})();
