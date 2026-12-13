// Preview: ten more eye options for Berry -> out/berry-eyes-10.png
const fs = require('fs'); const { createCanvas } = require('@napi-rs/canvas');
const L = require('./lib');
const canvas = createCanvas(1920, 1080); const ctx = canvas.getContext('2d'); L.K.use(ctx); L.K.setTime(0);
const { T, head, CREAM, MUTED, BERRY } = L;
const OPTS = [
  ['1  BIG ANIME', { rx: 15, ry: 20, iris: '#4a2c1a', ir: 12, pupil: '#110b08', pr: 6, hl: [[4, -5, 4], [-4, 4, 2]] }],
  ['2  OUTLINED ROUND', { rx: 15, ry: 15, pupil: '#1d1714', pr: 6.5, outline: 4, hl: [[2.5, -2.5, 2]] }],
  ['3  SLEEPY CHILL', { rx: 15, ry: 15, iris: '#4a2c1a', ir: 10, pupil: '#110b08', pr: 5, lid: 0.38, lash: 5, hl: [[3, -1, 2.4]] }],
  ['4  SHARP LENS', { shape: 'lens', rx: 18, ry: 11, iris: '#3b2416', ir: 9, pupil: '#0d0806', pr: 4.5, lash: 5, hl: [[3, -3, 2.2]] }],
  ['5  SIMPLE LINES', { shape: 'line', ry: 11, w: 8 }],
  ['6  BIG GLOSSY BLACK', { rx: 13, ry: 15, sclera: '#1d1714', hl: [[4, -6, 4.5], [-4, 4, 2]], pdx: 0 }],
  ['7  GREEN-HAZEL', { rx: 14, ry: 17, iris: '#6b8f3a', ir: 10, pupil: '#14100c', pr: 4.5, outline: 2.5, hl: [[3, -3, 2.6]] }],
  ['8  ROUNDED SQUARES', { shape: 'rect', rx: 11, ry: 13, r: 7, sclera: '#1d1714', hl: [[4, -5, 3]], pdx: 0 }],
  ['9  LASH LINE', { rx: 16, ry: 13, iris: '#4a2c1a', ir: 9.5, pupil: '#110b08', pr: 4.8, lash: 6, hl: [[3, -3, 2.4]] }],
  ['10  SHADES', { shape: 'shades' }],
];
L.bg('#1b1e2b', '#0a0b10');
OPTS.forEach(([name, st], i) => {
  const cx = 192 + (i % 5) * 384; const cy = 40 + Math.floor(i / 5) * 530; const spec = { ...BERRY, eyeStyle: st };
  T(name, cx, cy + 30, 28, CREAM, { spacing: 3 });
  head(spec, cx, cy + 210, 1.35, 'neutral');
  ['happy', 'shock', 'sad', 'tired'].forEach((e, j) => head(spec, cx - 132 + j * 88, cy + 440, 0.5, e));
});
fs.writeFileSync('out/berry-eyes-10.png', canvas.toBuffer('image/png'));
