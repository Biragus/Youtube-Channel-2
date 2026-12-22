// The "high quality" look: material shading on every card, lit characters, spring motion, a lit background,
// blended transitions with motion blur, bloom and grain. Must be required before lib.js, which copies the kit's functions.
const { createCanvas } = require('@napi-rs/canvas');
const K = require('../../engine/kit');
const { W, H, clamp, lerp, prog, rnd } = K;
const base = { card: K.card, T: K.T, who: K.who };

const hex = (h) => { const m = /^#([0-9a-f]{6})$/i.exec(h); if (!m) return null; const n = parseInt(m[1], 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const shade = (c, k) => `rgb(${c.map((v) => Math.round(k > 0 ? lerp(v, 255, k) : v * (1 + k))).join(',')})`;
const lum = (c) => (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]) / 255;
let ACCENT = '#ff8a3d'; const setAccent = (c) => { ACCENT = c; };
const rgba = (h, a) => { const c = hex(h) ?? [255, 138, 61]; return `rgba(${c.join(',')},${a})`; };

// soft fractal-ish noise tiles: one for materials, three for film grain
function noiseTile(size, amp, seed) { const c = createCanvas(size, size); const x = c.getContext('2d'); const d = x.createImageData(size, size); let s = seed * 7919 + 1; const r = () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; for (let i = 0; i < d.data.length; i += 4) { const v = 128 + (r() + r() - 1) * amp; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); return c; }
const MATTE = noiseTile(256, 90, 3); const GRAIN = [1, 2, 3].map((i) => noiseTile(512, 110, i));

const PAT = new Map(); // patterns are made once: a new one per card piles up gigabytes
const pattern = (c, img) => { if (!PAT.has(img)) PAT.set(img, c.createPattern(img, 'repeat')); return PAT.get(img); };

// ---- materials ------------------------------------------------------------------
K.card = function card(x, y, w, h, fill, r = 28, stroke, lw = 8) {
  if (K.surveying) { base.card(x, y, w, h, fill, r, stroke, lw); return; }
  const c = K.ctx(); const col = typeof fill === 'string' ? hex(fill) : null;
  if (typeof fill === 'string' && /^rgba\(0,\s*0,\s*0/.test(fill) && w > 120 && h > 80) { c.save(); c.shadowColor = 'rgba(0,0,0,0.55)'; c.shadowBlur = 46; c.shadowOffsetY = 18; base.card(x, y, w, h, 'rgba(0,0,0,0.3)', r); c.restore(); return; }
  if (!col || w < 50 || h < 34) { base.card(x, y, w, h, fill, r, stroke, lw); return; }
  const dark = lum(col) < 0.3; const g = c.createLinearGradient(x, y, x + w * 0.25, y + h); g.addColorStop(0, shade(col, dark ? 0.13 : 0.2)); g.addColorStop(0.45, shade(col, dark ? 0.03 : 0)); g.addColorStop(1, shade(col, dark ? -0.25 : -0.17));
  c.save(); if (stroke && hex(stroke) && lum(hex(stroke)) > 0.35) { c.shadowColor = stroke; c.shadowBlur = 26; } base.card(x, y, w, h, g, r, stroke, stroke ? Math.max(3, lw * 0.75) : lw); c.restore();
  if (w < 90 || h < 60) return;
  c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip();
  c.globalAlpha *= dark ? 0.16 : 0.12; c.globalCompositeOperation = 'overlay'; c.fillStyle = pattern(c, MATTE); c.fillRect(x, y, w, h); c.restore();
  // light catching the top edge, and a broad diagonal sheen
  c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); const s = c.createLinearGradient(x, y, x + w * 0.7, y + h); s.addColorStop(0, `rgba(255,255,255,${dark ? 0.1 : 0.22})`); s.addColorStop(0.38, `rgba(255,255,255,${dark ? 0.025 : 0.05})`); s.addColorStop(0.385, 'rgba(255,255,255,0)'); c.fillStyle = s; c.fillRect(x, y, w, h);
  const e = c.createLinearGradient(0, y, 0, y + Math.min(h, 60)); e.addColorStop(0, `rgba(255,255,255,${dark ? 0.35 : 0.6})`); e.addColorStop(1, 'rgba(255,255,255,0)'); c.strokeStyle = e; c.lineWidth = 3; c.beginPath(); c.roundRect(x + 3, y + 3, w - 6, h - 6, Math.max(2, r - 3)); c.stroke(); c.restore();
};
K.T = function T(str, x, y, size, color = '#ffffff', o = {}) {
  const col = typeof color === 'string' ? hex(color) : null; const c = K.ctx();
  if (size < 44 || !col || lum(col) < 0.3 || o.stroke) { base.T(str, x, y, size, color, o); return; }
  const g = c.createLinearGradient(0, y - size * 0.45, 0, y + size * 0.45); g.addColorStop(0, shade(col, 0.35)); g.addColorStop(0.55, shade(col, 0)); g.addColorStop(1, shade(col, -0.2));
  c.save(); c.shadowColor = 'rgba(0,0,0,0.5)'; c.shadowBlur = size * 0.16; c.shadowOffsetY = size * 0.07; base.T(str, x, y, size, color, { ...o, glow: null }); c.restore();
  base.T(str, x, y, size, g, o.glow ? { ...o, blur: (o.blur ?? 40) * 1.2 } : o);
};
// spring instead of a linear pop: quick, a small overshoot, then it settles
K.pop = (t, at0 = 0, dur = 0.26) => { const x = (t - at0) / (dur * 1.9); if (x <= 0) return 0; if (x >= 1) return 1; return 1 - Math.exp(-7 * x) * Math.cos(9 * x) * (1 - x * x * x); };

// ---- characters: drawn on their own layer, then lit -------------------------------
const layer = createCanvas(W, H); const lx = layer.getContext('2d');
K.who = function who(name, o = {}) {
  const c = K.ctx(); const m = c.getTransform(); const s = o.s ?? 1; if (s <= 0.02) return; if (K.surveying) { base.who(name, o); return; } const x = o.x ?? 0; const y = o.y ?? 900;
  if (s > 0.25) { c.save(); c.translate(x, y + 4 * s); c.scale(1, 0.17); const g = c.createRadialGradient(0, 0, 0, 0, 0, 150 * s); g.addColorStop(0, 'rgba(0,0,0,0.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(0, 0, 150 * s, 0, 7); c.fill(); c.restore(); }
  lx.setTransform(1, 0, 0, 1, 0, 0); lx.globalCompositeOperation = 'source-over'; lx.globalAlpha = 1; lx.clearRect(0, 0, W, H); lx.setTransform(m);
  K.use(lx); try { base.who(name, o); } finally { K.use(c); }
  lx.setTransform(m); lx.globalCompositeOperation = 'source-atop';
  const g = lx.createLinearGradient(x - 120 * s, 0, x + 120 * s, 0); g.addColorStop(0, 'rgba(255,240,225,0.26)'); g.addColorStop(0.42, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(4,6,20,0.42)'); lx.fillStyle = g; lx.fillRect(x - 500 * s, y - 900 * s, 1000 * s, 1000 * s);
  const v = lx.createLinearGradient(0, y - 520 * s, 0, y); v.addColorStop(0, 'rgba(255,255,255,0.07)'); v.addColorStop(0.5, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,10,0.32)'); lx.fillStyle = v; lx.fillRect(x - 500 * s, y - 900 * s, 1000 * s, 1000 * s);
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.shadowColor = rgba(ACCENT, 0.32); c.shadowBlur = 22 * s; const [px, py] = [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; const S = s * Math.hypot(m.a, m.b); const x0 = Math.max(0, Math.floor(px - 420 * S)); const y0 = Math.max(0, Math.floor(py - 800 * S)); const x1 = Math.min(W, Math.ceil(px + 420 * S)); const y1 = Math.min(H, Math.ceil(py + 200 * S)); if (x1 > x0 && y1 > y0) c.drawImage(layer, x0, y0, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0); c.restore();
};

// ---- background: a dark studio with two moving lights, fine grid, out-of-focus dust ----
const bokeh = createCanvas(128, 128); { const b = bokeh.getContext('2d'); const g = b.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,0.5)'); g.addColorStop(0.7, 'rgba(255,255,255,0.32)'); g.addColorStop(1, 'rgba(255,255,255,0)'); b.fillStyle = g; b.fillRect(0, 0, 128, 128); }
function background(def, t, camX, camY, second) {
  const c = K.ctx(); const [a, b] = def.bg ?? ['#1a1f33', '#07080e']; K.bg(a, b, W / 2 + camX * 0.3, 430, 1300);
  const light = (x, y, r, col, al) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(col, al)); g.addColorStop(1, rgba(col, 0)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
  c.save(); c.globalCompositeOperation = 'screen'; light(330 + Math.sin(t * 0.35) * 220 + camX, 120 + camY, 1000, ACCENT, 0.3); light(1640 + Math.cos(t * 0.28) * 200 + camX, 930 + camY, 1050, second, 0.26); c.restore();
  c.save(); c.translate(camX * 0.4, camY * 0.4); c.strokeStyle = 'rgba(190,205,255,0.05)'; c.lineWidth = 1.5; const g = 96; const off = (t * 16) % g; c.beginPath(); for (let x = -g + off; x < W + g; x += g) { c.moveTo(x, -100); c.lineTo(x, H + 100); } for (let y = -g + off * 0.5; y < H + g; y += g) { c.moveTo(-100, y); c.lineTo(W + 100, y); } c.stroke(); c.restore();
  c.save(); c.globalCompositeOperation = 'screen'; for (let i = 0; i < 16; i++) { const z = 0.4 + rnd(i + 40); const r = 10 + z * 38; const x = (((rnd(i) * 2200 + t * 14 * z + camX * z) % 2200) + 2200) % 2200 - 140; const y = (((rnd(i + 3) * 1300 - t * 11 * z + camY * z) % 1300) + 1300) % 1300 - 110; c.globalAlpha = 0.05 + rnd(i + 8) * 0.09; c.drawImage(bokeh, x - r, y - r, r * 2, r * 2); } c.restore();
}

// ---- transitions: both shots are drawn and moved together, smeared along the motion ----
const io = (k) => { k = clamp(k); return k < 0.5 ? 16 * k ** 5 : 1 - (-2 * k + 2) ** 5 / 2; };
// Smooth blur along a movement: each pass blends the picture with a copy moved half as far as the last, so 5 passes
// give 32 evenly spaced samples and no visible ghost copies.
const buf = [createCanvas(W, H), createCanvas(W, H)]; const bx = buf.map((b) => b.getContext('2d'));
function blur(amount, unit, move) { // leaves the result in buf[0]
  for (let d = amount / 2; Math.abs(d) > unit; d /= 2) { bx[1].globalCompositeOperation = 'copy'; bx[1].drawImage(buf[0], 0, 0); bx[0].save(); bx[0].globalAlpha = 0.5; move(bx[0], d); bx[0].drawImage(buf[1], 0, 0); bx[0].restore(); }
}
function reset(x) { x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.fillStyle = '#05060a'; x.fillRect(0, 0, W, H); }
const about = (x, z) => { x.translate(W / 2, H / 2); x.scale(z, z); x.translate(-W / 2, -H / 2); };
function transition(c, A, B, k, kind, dk) {
  const e = io(k); const v = io(k + dk) - io(k - dk); reset(c);
  if (kind === 'zoom' || kind === 'pull') { // dive through the old shot into the new one
    const inn = kind === 'zoom'; const za = inn ? 1 + e * 1.3 : 1 - e * 0.4; const zb = inn ? 0.6 + e * 0.4 : 2 - e; const show = clamp((e - 0.3) / 0.4);
    const put = (img, z, al) => {
      const x = bx[0]; reset(x); x.save(); about(x, z);
      if (z < 0.999) for (const mx of [-1, 0, 1]) for (const my of [-1, 0, 1]) { x.save(); x.translate(mx ? (mx > 0 ? 2 * W : 0) : 0, my ? (my > 0 ? 2 * H : 0) : 0); x.scale(mx ? -1 : 1, my ? -1 : 1); x.drawImage(img, 0, 0); x.restore(); } // mirrored edges, so shrinking never shows a border
      else x.drawImage(img, 0, 0);
      x.restore(); blur(v * 0.5, 0.003, (q, d) => about(q, 1 + d)); c.globalAlpha = al; c.drawImage(buf[0], 0, 0); c.globalAlpha = 1;
    };
    if (show < 1) put(A, za, 1); if (show > 0) put(B, zb, show); return;
  }
  const [dx, dy] = { left: [-1, 0], right: [1, 0], up: [0, -1], down: [0, 1] }[kind]; const x = bx[0]; reset(x);
  x.drawImage(A, dx * W * e, dy * H * e); x.drawImage(B, dx * W * (e - 1), dy * H * (e - 1)); // one long strip: never a gap between the shots
  blur(v * 0.75, 0.001, (q, d) => q.translate(dx * W * d, dy * H * d)); c.drawImage(buf[0], 0, 0);
}

// ---- finishing: bloom on the bright parts, vignette, grain ----
const small = createCanvas(480, 270); const sx = small.getContext('2d'); const small2 = createCanvas(480, 270); const s2 = small2.getContext('2d');
function finish(c, canvas, frame) {
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; sx.globalCompositeOperation = 'copy'; sx.drawImage(canvas, 0, 0, 480, 270);
  s2.globalCompositeOperation = 'copy'; s2.filter = 'brightness(0.75) contrast(1.7) blur(7px)'; s2.drawImage(small, 0, 0); s2.filter = 'none';
  c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = 0.3; c.imageSmoothingEnabled = true; c.drawImage(small2, 0, 0, W, H); c.restore();
  const v = c.createRadialGradient(W / 2, H / 2, H * 0.5, W / 2, H / 2, H * 1.1); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.42)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
  c.save(); c.globalCompositeOperation = 'overlay'; c.globalAlpha = 0.07; const g = GRAIN[Math.floor(frame / 2) % 3]; const ox = Math.floor(rnd(Math.floor(frame / 2)) * 400); c.translate(-ox, -ox); c.fillStyle = pattern(c, g); c.fillRect(0, 0, W + 512, H + 512); c.restore();
}
module.exports = { background, transition, finish, setAccent, prog };
