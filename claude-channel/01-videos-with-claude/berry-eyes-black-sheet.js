// Preview: Berry's current eyes and three other options -> out/berry-eyes-black.png
const fs = require('fs'); const { createCanvas } = require('@napi-rs/canvas');
const L = require('./lib');
const canvas = createCanvas(1920, 1080); const ctx = canvas.getContext('2d'); L.K.use(ctx); L.K.setTime(0);
const { T, who, head, CREAM, MUTED, BERRY } = L;
L.bg('#1b1e2b', '#0a0b10');
const opts = [['NOW', null], ['WHITE BEANS', 'whiteBean']];
opts.forEach(([name, st], i) => {
  const x = 480 + i * 960; const spec = st === 'black' ? { ...BERRY, iris: '#17120f' } : st ? { ...BERRY, eyeStyle: st } : BERRY;
  if (i) L.line([[x - 480, 60], [x - 480, 1040]], 'rgba(255,255,255,0.08)', 3);
  T(name, x, 60, 34, i ? CREAM : MUTED, { spacing: 5 });
  head(spec, x, 270, 2.0, 'neutral');
  ['happy', 'shock', 'sad', 'tired'].forEach((e, j) => { head(spec, x - 270 + j * 180, 590, 0.9, e); });
  who(spec, { x, y: 1010, s: 0.72, pose: 'wave', expr: 'smile', still: true });
});
fs.writeFileSync('out/berry-eyes-black.png', canvas.toBuffer('image/png'));
