// Richer drawing helpers for the detailed shorts: gradients, soft shadows, light, textures, depth and a film finish.
const K = require('../engine/kit');
const { rnd } = K;
const c = () => K.ctx();

function grad(x, y, w, h, top, bottom, r = 0) { const cx = c(); const g = cx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, top); g.addColorStop(1, bottom); cx.fillStyle = g; cx.beginPath(); cx.roundRect(x, y, w, h, r); cx.fill(); }
function hgrad(x, y, w, h, left, right, r = 0) { const cx = c(); const g = cx.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, left); g.addColorStop(1, right); cx.fillStyle = g; cx.beginPath(); cx.roundRect(x, y, w, h, r); cx.fill(); }
function glow(x, y, r, color) { const cx = c(); const g = cx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.fillRect(x - r, y - r, r * 2, r * 2); }
function shadow(x, y, w, a = 0.35) { const cx = c(); cx.save(); cx.translate(x, y); cx.scale(1, 0.22); const g = cx.createRadialGradient(0, 0, 0, 0, 0, w); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); cx.fillStyle = g; cx.fillRect(-w, -w, w * 2, w * 2); cx.restore(); }
function blurred(px, fn) { const cx = c(); cx.save(); cx.filter = `blur(${px}px)`; fn(); cx.restore(); }
// a cone of light from a lamp down to the ground
function cone(x, y, w, h, color = 'rgba(255,214,140,0.16)') { const cx = c(); const g = cx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, color); g.addColorStop(1, 'rgba(255,214,140,0)'); cx.fillStyle = g; cx.beginPath(); cx.moveTo(x - 18, y); cx.lineTo(x + 18, y); cx.lineTo(x + w / 2, y + h); cx.lineTo(x - w / 2, y + h); cx.closePath(); cx.fill(); }
// a brick wall with mortar lines and slight tone changes per brick
function bricks(x, y, w, h, base = [92, 52, 40], seed = 1) { const cx = c(); cx.save(); cx.beginPath(); cx.rect(x, y, w, h); cx.clip(); cx.fillStyle = '#2a1a16'; cx.fillRect(x, y, w, h); const bw = 46; const bh = 22;
  for (let r = 0; r * bh < h; r++) for (let q = -1; q * bw < w; q++) { const v = rnd(seed * 97 + r * 31 + q) * 26 - 13; cx.fillStyle = `rgb(${base[0] + v},${base[1] + v * 0.6},${base[2] + v * 0.5})`; cx.fillRect(x + q * bw + (r % 2) * bw / 2 + 2, y + r * bh + 2, bw - 4, bh - 4); }
  const g = cx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, 'rgba(0,0,0,0.45)'); g.addColorStop(1, 'rgba(0,0,0,0.1)'); cx.fillStyle = g; cx.fillRect(x, y, w, h); cx.restore(); }
// a lit (or dark) window with frame, sill, glass and a curtain
function win(x, y, w, h, lit = true, o = {}) { const cx = c(); grad(x - 6, y - 6, w + 12, h + 12, '#3a3f4d', '#23262e', 4); if (lit) { grad(x, y, w, h, o.top ?? '#ffe3a1', o.bottom ?? '#f0a84a'); } else grad(x, y, w, h, '#1c2433', '#111722');
  cx.fillStyle = lit ? 'rgba(160,70,40,0.55)' : 'rgba(0,0,0,0.3)'; cx.beginPath(); cx.moveTo(x, y); cx.quadraticCurveTo(x + w * 0.28, y + h * 0.5, x + w * 0.16, y + h); cx.lineTo(x, y + h); cx.closePath(); cx.fill();
  K.line([[x + w / 2, y], [x + w / 2, y + h]], '#2b2f3a', 4); K.line([[x, y + h / 2], [x + w, y + h / 2]], '#2b2f3a', 4); grad(x - 10, y + h + 4, w + 20, 10, '#4a4f5e', '#2b2f3a', 3); if (lit) glow(x + w / 2, y + h / 2, Math.max(w, h) * 1.1, 'rgba(255,190,100,0.22)'); }
// a row of bulbs hanging on a sagging wire
function bulbs(x0, x1, y, sag, n, t, color = '#ffe8a3') { const cx = c(); cx.strokeStyle = '#2b2f3a'; cx.lineWidth = 3; cx.beginPath(); for (let i = 0; i <= 20; i++) { const u = i / 20; const x = x0 + (x1 - x0) * u; const yy = y + Math.sin(u * Math.PI) * sag; i ? cx.lineTo(x, yy) : cx.moveTo(x, yy); } cx.stroke();
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n; const x = x0 + (x1 - x0) * u; const yy = y + Math.sin(u * Math.PI) * sag + 10; const fl = 0.75 + 0.25 * Math.sin(t * 6 + i * 1.7); glow(x, yy, 34, `rgba(255,220,140,${0.35 * fl})`); K.circle(x, yy, 7, color); } }
// soft out-of-focus lights in the distance
function bokeh(t, n = 14, seed = 3, y0 = 600, y1 = 1100) { for (let i = 0; i < n; i++) { const x = (rnd(i + seed) * 1300 + t * 8 * (rnd(i) - 0.5)) % 1300 - 110; const y = y0 + rnd(i + seed + 40) * (y1 - y0); const r = 12 + rnd(i + 7) * 26; glow(x, y, r * 2, `rgba(255,${180 + Math.floor(rnd(i) * 60)},120,${0.10 + rnd(i + 2) * 0.12})`); } }
// film finish: a colour wash, vignette and moving grain
let GRAIN = null;
function finish(t, o = {}) { const cx = c(); cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0);
  if (o.tint) { cx.fillStyle = o.tint; cx.globalCompositeOperation = 'soft-light'; cx.fillRect(0, 0, 1080, 1920); cx.globalCompositeOperation = 'source-over'; }
  const g = cx.createRadialGradient(540, 900, 500, 540, 900, 1250); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${o.vignette ?? 0.55})`); cx.fillStyle = g; cx.fillRect(0, 0, 1080, 1920);
  if (!GRAIN) { const { createCanvas } = require('@napi-rs/canvas'); GRAIN = createCanvas(256, 256); const gx = GRAIN.getContext('2d'); const img = gx.createImageData(256, 256); for (let i = 0; i < img.data.length; i += 4) { const v = Math.random() * 255; img.data[i] = img.data[i + 1] = img.data[i + 2] = v; img.data[i + 3] = 14; } gx.putImageData(img, 0, 0); }
  const ox = Math.floor(rnd(Math.floor(t * 24)) * 256); const oy = Math.floor(rnd(Math.floor(t * 24) + 7) * 256); for (let y = -oy; y < 1920; y += 256) for (let x = -ox; x < 1080; x += 256) cx.drawImage(GRAIN, x, y);
  cx.restore(); }
// turn everything drawn so far into one dark hue (the background), so the colourful subjects drawn after it stand out
function mono(hue = '#25304d', dim = 0.35) { const cx = c(); cx.save(); cx.setTransform(1, 0, 0, 1, 0, 0); cx.globalCompositeOperation = 'color'; cx.fillStyle = hue; cx.fillRect(0, 0, 1080, 1920); cx.globalCompositeOperation = 'source-over'; cx.fillStyle = `rgba(6,8,14,${dim})`; cx.fillRect(0, 0, 1080, 1920); cx.restore(); }
module.exports = { mono, grad, hgrad, glow, shadow, blurred, cone, bricks, win, bulbs, bokeh, finish };
