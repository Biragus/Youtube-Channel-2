// Volume shading for pixel art drawn in code.
// A part is a closed outline; it gets a height map (rounded from its edges, plus muscle bumps and fold grooves),
// normals from that height, and light from the top-left, banded onto a colour ramp (light -> dark).
const { createCanvas } = require('@napi-rs/canvas');

const add = (a, b) => [a[0] + b[0], a[1] + b[1]]; const sub = (a, b) => [a[0] - b[0], a[1] - b[1]]; const mul = (a, k) => [a[0] * k, a[1] * k];
const len = (a) => Math.hypot(a[0], a[1]); const norm = (a) => mul(a, 1 / (len(a) || 1));

function curve(c, pts, o = [0, 0]) {
  const n = pts.length; const p = (i) => add(pts[(i + n) % n], o); c.beginPath(); c.moveTo(...p(0));
  for (let i = 0; i < n; i++) { const p0 = p(i - 1); const p1 = p(i); const p2 = p(i + 1); const p3 = p(i + 2);
    c.bezierCurveTo(p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6, p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6, p2[0], p2[1]); }
  c.closePath();
}

const LIGHT = (() => { const v = [-0.55, -0.8, 0.75]; const l = Math.hypot(...v); return v.map((x) => x / l); })();

// o: { round: edge radius, bumps: [[x, y, rx, ry, amp, rot]], grooves: [[[x1,y1],[x2,y2], width, depth]], amb, bands, clip: pts (only draw inside) }
function volume(c, pts, ramp, o = {}) {
  let x0 = Infinity; let y0 = Infinity; let x1 = -Infinity; let y1 = -Infinity; pts.forEach(([x, y]) => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); });
  const m = 12; x0 = Math.floor(x0 - m); y0 = Math.floor(y0 - m); const w = Math.ceil(x1 + m) - x0; const h = Math.ceil(y1 + m) - y0; if (w <= 0 || h <= 0) return;
  const cv = createCanvas(w, h); const g = cv.getContext('2d'); g.translate(-x0, -y0); g.fillStyle = '#fff'; curve(g, pts); g.fill();
  if (o.clip) { g.globalCompositeOperation = 'destination-in'; curve(g, o.clip); g.fill(); g.globalCompositeOperation = 'source-over'; }
  const img = g.getImageData(0, 0, w, h); const a = img.data; const N = w * h; const D = new Float32Array(N); const BIG = 1e6;
  for (let i = 0; i < N; i++) D[i] = a[i * 4 + 3] > 127 ? BIG : 0;
  const at = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : D[y * w + x]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!D[i]) continue; D[i] = Math.min(D[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.414, at(x + 1, y - 1) + 1.414); }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; if (!D[i]) continue; D[i] = Math.min(D[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.414, at(x - 1, y + 1) + 1.414); }
  const R = o.round ?? 24; const Hm = new Float32Array(N);
  for (let i = 0; i < N; i++) { if (!D[i]) continue; const t = Math.min(D[i], R) / R; Hm[i] = R * Math.sqrt(1 - (1 - t) * (1 - t)); }
  (o.bumps || []).forEach(([bx, by, rx, ry, amp, rot = 0]) => { const cs = Math.cos(rot); const sn = Math.sin(rot); const ex = Math.ceil(Math.max(rx, ry) * 2.2);
    for (let y = Math.max(0, Math.floor(by - y0 - ex)); y < Math.min(h, by - y0 + ex); y++) for (let x = Math.max(0, Math.floor(bx - x0 - ex)); x < Math.min(w, bx - x0 + ex); x++) { const i = y * w + x; if (!D[i]) continue;
      const dx = x + x0 - bx; const dy = y + y0 - by; const u = (dx * cs + dy * sn) / rx; const v = (-dx * sn + dy * cs) / ry; Hm[i] += amp * Math.exp(-(u * u + v * v) * 1.2); } });
  (o.grooves || []).forEach(([p, q, gw, dep]) => { const d = sub(q, p); const L2 = d[0] * d[0] + d[1] * d[1] || 1; const ex = gw * 2.5;
    const xa = Math.max(0, Math.floor(Math.min(p[0], q[0]) - x0 - ex)); const xb = Math.min(w, Math.ceil(Math.max(p[0], q[0]) - x0 + ex)); const ya = Math.max(0, Math.floor(Math.min(p[1], q[1]) - y0 - ex)); const yb = Math.min(h, Math.ceil(Math.max(p[1], q[1]) - y0 + ex));
    for (let y = ya; y < yb; y++) for (let x = xa; x < xb; x++) { const i = y * w + x; if (!D[i]) continue; const px = x + x0 - p[0]; const py = y + y0 - p[1]; const t = Math.max(0, Math.min(1, (px * d[0] + py * d[1]) / L2)); const ddx = px - d[0] * t; const ddy = py - d[1] * t;
      const taper = Math.sin(Math.PI * t) ** 0.6; Hm[i] -= dep * taper * Math.exp(-(ddx * ddx + ddy * ddy) / (gw * gw)); } });
  const amb = o.amb ?? 0.22; const n = ramp.length; const bandsGamma = o.gamma ?? 1; const out = img.data;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!D[i]) { out[i * 4 + 3] = 0; continue; }
    const hx = (Hm[y * w + Math.min(w - 1, x + 1)] - Hm[y * w + Math.max(0, x - 1)]) / 2; const hy = (Hm[Math.min(h - 1, y + 1) * w + x] - Hm[Math.max(0, y - 1) * w + x]) / 2;
    const nl = Math.hypot(hx, hy, 1); const nx = -hx / nl; const ny = -hy / nl; const nz = 1 / nl;
    let I = amb + (1 - amb) * Math.max(0, nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]); I = Math.min(1, I) ** bandsGamma;
    let k; if (o.cel) { const th = o.cel === true ? [0.86, 0.6, 0.36] : o.cel; const J = I - (o.shift ?? 0) * 0.12; k = J > th[0] ? 0 : J > th[1] ? 1 : J > th[2] ? 2 : 3; k = Math.min(n - 1, k + (o.base ?? 0)); }
    else k = Math.max(0, Math.min(n - 1, Math.round((1 - I) * (n - 1) + (o.shift ?? 0)))); const col = ramp[k];
    out[i * 4] = parseInt(col.slice(1, 3), 16); out[i * 4 + 1] = parseInt(col.slice(3, 5), 16); out[i * 4 + 2] = parseInt(col.slice(5, 7), 16); }
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, w, h); g.putImageData(img, 0, 0); c.drawImage(cv, x0, y0);
  if (o.line) { c.save(); c.strokeStyle = o.line; c.lineWidth = o.lineW ?? 2.5; curve(c, pts); if (o.clip) { /* outline only the part's own edge */ } c.stroke(); c.restore(); }
}

// a limb from A to B: outline from a width profile [[s, front, back]] (front = left of A->B), and a frame F(s, t) for placing bumps
function limb(A, B, prof, capA = 0.5, capB = 0.6) {
  const d = sub(B, A); const L = len(d); const u = mul(d, 1 / L); const nn = [-u[1], u[0]]; const f = []; const b = [];
  prof.forEach(([s, wf, wb]) => { const p = add(A, mul(d, s)); f.push(add(p, mul(nn, wf))); b.unshift(add(p, mul(nn, -wb))); });
  const pts = [sub(A, mul(u, prof[0][1] * capA)), ...f, add(B, mul(u, prof[prof.length - 1][1] * capB)), ...b];
  const F = (s, t) => add(A, add(mul(d, s), mul(nn, t))); const rot = Math.atan2(u[1], u[0]);
  return { pts, F, rot, u, n: nn, L };
}

module.exports = { volume, limb, curve, add, sub, mul, len, norm };
