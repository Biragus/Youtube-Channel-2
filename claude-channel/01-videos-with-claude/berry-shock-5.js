// Preview: five shock faces for Berry's sleepy-chill eyes -> out/berry-shock-5.png
const fs = require('fs'); const { createCanvas } = require('@napi-rs/canvas');
const L = require('./lib');
const canvas = createCanvas(1920, 1080); const ctx = canvas.getContext('2d'); L.K.use(ctx); L.K.setTime(0);
const { T, head, CREAM, MUTED, BERRY } = L;
const OPTS = [
  ['1  RAISED LINE', { lid: 0.095 }],
  ['2  FLOATING LINE', { lid: 0, gap: 7 }],
  ['3  PINPRICK', { lid: 0, gap: 7, ir: 6, pr: 3.5, hl: [[2, -2, 1.6]] }],
  ['4  BIG EYES', { lid: 0.08, rx: 18, ry: 18, ir: 11, pr: 5.5 }],
  ['5  TALL OVAL', { lid: 0, gap: 6, rx: 14, ry: 19, ir: 8, pr: 4 }],
];
L.bg('#1b1e2b', '#0a0b10');
T('SHOCK OPTIONS', 960, 90, 52, CREAM, { spacing: 8 });
OPTS.forEach(([name, sh], i) => {
  const cx = 192 + i * 384; const spec = { ...BERRY, eyeStyle: { ...BERRY.eyeStyle, shock: sh } };
  T(name, cx, 260, 28, CREAM, { spacing: 3 });
  head(spec, cx, 520, 1.6, 'shock');
  head(spec, cx - 70, 840, 0.75, 'neutral'); head(spec, cx + 70, 840, 0.75, 'shock');
  T('small', cx, 960, 20, MUTED, { spacing: 3 });
});
fs.writeFileSync('out/berry-shock-5.png', canvas.toBuffer('image/png'));
