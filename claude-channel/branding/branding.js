// Channel branding: profile picture (800x800) and banners (2560x1440), all drawn in code.
// Banner safe area (visible on every device) is the centre 1546x423.
const fs = require('fs');
const path = require('path');
const { createCanvas } = require('@napi-rs/canvas');
const K = require('../../engine/kit');
const { bust } = require('../../engine/thumb');
const { BERRY } = require('../01-videos-with-claude/lib');

const OUT = path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });

// ---- berries -------------------------------------------------------------
function blueberry(c, x, y, r) {
  const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.1, x, y, r);
  g.addColorStop(0, '#6f86d6'); g.addColorStop(0.55, '#34408f'); g.addColorStop(1, '#1b1f4e');
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
  c.fillStyle = 'rgba(190,205,255,0.18)'; c.beginPath(); c.ellipse(x - r * 0.3, y - r * 0.35, r * 0.45, r * 0.3, -0.5, 0, Math.PI * 2); c.fill();
  // the little crown on top
  const cx = x + r * 0.08, cy = y - r * 0.62, cr = r * 0.26;
  c.fillStyle = '#141638'; c.beginPath();
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? cr * 0.45 : cr; c.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.6); }
  c.closePath(); c.fill();
  c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.ellipse(x - r * 0.42, y - r * 0.1, r * 0.1, r * 0.16, -0.4, 0, Math.PI * 2); c.fill();
}
function drupes(c, x, y, r, base, dark, light, long) {
  // rounded body packed with small drupelets, back to front
  const ry = r * (long ? 1.2 : 1.0), rx = r * 0.85, dr = r * 0.2;
  c.fillStyle = dark; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fill();
  const rows = Math.round((ry * 2) / (dr * 1.55));
  for (let row = 0; row < rows; row++) {
    const yy = y - ry + dr + (row / (rows - 1)) * (ry * 2 - dr * 2), k = (yy - y) / ry;
    const half = rx * Math.sqrt(Math.max(0, 1 - k * k)) * (k > 0 ? 1 - k * 0.25 : 1) - dr * 0.7;
    const n = Math.max(1, Math.round((half * 2) / (dr * 1.7)) + 1);
    for (let i = 0; i < n; i++) {
      const xx = n === 1 ? x : x - half + (i / (n - 1)) * half * 2;
      const g = c.createRadialGradient(xx - dr * 0.35, yy - dr * 0.35, dr * 0.1, xx, yy, dr);
      g.addColorStop(0, light); g.addColorStop(0.6, base); g.addColorStop(1, dark);
      c.fillStyle = g; c.beginPath(); c.arc(xx, yy, dr, 0, Math.PI * 2); c.fill();
      c.fillStyle = 'rgba(255,255,255,0.55)'; c.beginPath(); c.arc(xx - dr * 0.35, yy - dr * 0.35, dr * 0.17, 0, Math.PI * 2); c.fill();
    }
  }
  // green calyx and stem on top
  c.fillStyle = '#3aa54a';
  for (let i = 0; i < 5; i++) {
    c.save(); c.translate(x, y - ry * 0.95); c.rotate(-Math.PI / 2 + (i - 2) * 0.62 + Math.PI / 2);
    c.beginPath(); c.ellipse(0, -r * 0.2, r * 0.09, r * 0.24, 0, 0, Math.PI * 2); c.fill(); c.restore();
  }
  c.fillStyle = '#2a7a36'; c.fillRect(x - r * 0.04, y - ry - r * 0.3, r * 0.08, r * 0.32);
}
const raspberry = (c, x, y, r) => drupes(c, x, y, r, '#e0284f', '#8f0f2c', '#ff8aa0');
const blackberry = (c, x, y, r) => drupes(c, x, y, r, '#2a1638', '#0c0512', '#7b5a96', true);
const BERRIES = { blueberry, raspberry, blackberry };

// ---- profile picture -----------------------------------------------------
function avatar() {
  const cv = createCanvas(1920, 1080), c = cv.getContext('2d'); K.use(c); K.setTime(0);
  const g = c.createRadialGradient(960, 480, 0, 960, 540, 620); g.addColorStop(0, '#ff9a52'); g.addColorStop(1, '#e0651f');
  c.fillStyle = g; c.fillRect(0, 0, 1920, 1080);
  bust(BERRY, 960, 540, 4.0, 'happy');
  blueberry(c, 1250, 830, 115);
  const out = createCanvas(800, 800); out.getContext('2d').drawImage(cv, 420, 0, 1080, 1080, 0, 0, 800, 800);
  // preview of how it looks once YouTube crops it to a circle
  const prev = createCanvas(800, 800), p = prev.getContext('2d'); p.fillStyle = '#0f0f0f'; p.fillRect(0, 0, 800, 800);
  p.save(); p.beginPath(); p.arc(400, 400, 400, 0, Math.PI * 2); p.clip(); p.drawImage(out, 0, 0); p.restore();
  fs.writeFileSync(path.join(OUT, 'profile.png'), out.toBuffer('image/png'));
  fs.writeFileSync(path.join(OUT, 'profile-circle-preview.png'), prev.toBuffer('image/png'));
}

// ---- banner --------------------------------------------------------------
function banner() {
  const cv = createCanvas(2560, 1440), c = cv.getContext('2d'); K.use(c); K.setTime(0);
  const g = c.createRadialGradient(1280, 720, 0, 1280, 720, 1500); g.addColorStop(0, '#1d2540'); g.addColorStop(1, '#090b14');
  c.fillStyle = g; c.fillRect(0, 0, 2560, 1440);
  // scattered berries of all three kinds outside the safe area (TV only)
  const kinds = [blueberry, raspberry, blackberry]; let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 24; i++) { const x = rnd() * 2560, y = rnd() * 1440; if (Math.abs(x - 1280) < 860 && Math.abs(y - 720) < 260) continue; c.globalAlpha = 0.28; kinds[i % 3](c, x, y, 40 + rnd() * 45); }
  c.globalAlpha = 1;
  // safe area: Berry left, words, the three berries right
  c.save(); c.beginPath(); c.rect(507, 508, 1546, 423); c.clip();
  bust(BERRY, 680, 640, 1.7, 'happy');
  c.restore();
  K.T('SUBSCRIBE FOR A', 860, 615, 84, '#ffffff', { weight: 900, spacing: 2, align: 'left' });
  K.T('BLUEBERRY', 852, 740, 140, '#7d95ff', { weight: 900, spacing: 3, glow: '#7d95ff', blur: 40, align: 'left' });
  K.T("(or a raspberry. or maybe a blackberry. I don't know)", 862, 850, 36, '#9aa3c0', { weight: 600, align: 'left' });
  raspberry(c, 1820, 665, 56); blackberry(c, 1980, 670, 52); blueberry(c, 1900, 760, 72);
  fs.writeFileSync(path.join(OUT, 'banner.png'), cv.toBuffer('image/png'));
}

avatar();
banner();
console.log('wrote', fs.readdirSync(OUT).join(', '));
