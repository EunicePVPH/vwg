// Dance Spain 2027 promo reel renderer.
//   node render.js stills <outdir> <t1> <t2> ...        -> PNG stills at those times (seconds)
//   node render.js video  <out.mp4> <audio.wav> [fps]    -> full 1080x1920 H.264 + AAC reel
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
(async () => {
  const [mode, out, ...rest] = process.argv.slice(2);
  const br = await chromium.launch({ args: ['--no-sandbox', '--font-render-hinting=none'] });
  const pg = await br.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  pg.on('pageerror', e => console.log('PAGEERR', e.message));
  pg.on('console', m => { if (m.type() === 'error') console.log('CONSOLE', m.text()); });
  await pg.goto('file://' + path.resolve(__dirname, 'web/index.html'));
  await pg.waitForFunction('window.READY||window.ERR', null, { timeout: 30000 });
  const err = await pg.evaluate('window.ERR'); if (err) { console.log('ERR', err); process.exit(1); }
  const stage = await pg.$('#stage');
  if (mode === 'stills') {
    fs.mkdirSync(out, { recursive: true });
    for (const t of rest) { await pg.evaluate(t => window.setT(t), +t); await stage.screenshot({ path: path.join(out, 't' + String(t).replace('.', '_').padStart(5, '0') + '.png') }); console.log('still', t); }
  } else {
    const audio = rest[0], fps = +(rest[1] || 30), dur = await pg.evaluate('window.REEL_DUR'), n = Math.round(dur * fps);
    const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-', '-i', audio,
      '-map', '0:v', '-map', '1:a', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-profile:v', 'high', '-pix_fmt', 'yuv420p', '-r', String(fps),
      '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', '-t', String(dur), out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < n; i++) {
      await pg.evaluate(t => window.setT(t), i / fps);
      const buf = await stage.screenshot({ type: 'jpeg', quality: 95 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 90 === 0) console.log('frame', i, '/', n);
    }
    ff.stdin.end(); await new Promise(r => ff.on('close', r));
    console.log('done', out);
  }
  await br.close();
})();
