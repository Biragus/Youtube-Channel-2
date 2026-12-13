// Preview: Berry's current eyes and three other options -> out/berry-eyes.png
const fs = require('fs'); const { createCanvas } = require('@napi-rs/canvas');
const L = require('./lib');
const canvas = createCanvas(1920, 1080); const ctx = canvas.getContext('2d'); L.K.use(ctx); L.K.setTime(0);
const { T, who, head, CREAM, MUTED, BERRY } = L;
L.bg('#1b1e2b', '#0a0b10');
const opts = [['NOW', null], ['1  DOT EYES', 'dot'], ['2  GLOSSY BEANS', 'bean'], ['3  ALMOND + LID', 'almond']];
opts.forEach(([name, st], i) => {
  const x = 240 + i * 480; const spec = st ? { ...BERRY, eyeStyle: st } : BERRY;
  if (i) L.line([[x - 240, 60], [x - 240, 1040]], 'rgba(255,255,255,0.08)', 3);
  T(name, x, 60, 34, i ? CREAM : MUTED, { spacing: 5 });
  head(spec, x, 270, 1.55, 'neutral');
  ['happy', 'shock', 'sad', 'tired'].forEach((e, j) => { head(spec, x - 165 + j * 110, 560, 0.62, e); });
  who(spec, { x, y: 1010, s: 0.72, pose: 'wave', expr: 'smile', still: true });
});
fs.writeFileSync('out/berry-eyes.png', canvas.toBuffer('image/png'));
