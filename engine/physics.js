// A small deterministic 2D rigid-body simulator for props (balls, pins, boxes).
// Bodies are made of circles fixed in the body's frame (a pin is a stack of circles, a ball is one).
// The world has a floor, optional walls, static circles (a rim) and drag zones (a net).
// Everything is simulated once, up front, at a fixed step; frames then look up the state by time,
// so any frame can be rendered on its own and the motion is identical every render.
const G = 2600; // px/s² (the scenes are about 2.2 m per 1000 px)

function body(o) {
  const parts = o.parts ?? [[0, 0, o.r ?? 20]]; let m = 0; let I = 0;
  for (const [x, y, r] of parts) { const a = r * r; m += a; I += a * (x * x + y * y + r * r / 2); }
  const scale = (o.mass ?? 1) / m;
  return { x: o.x, y: o.y, a: o.a ?? 0, vx: o.vx ?? 0, vy: o.vy ?? 0, w: o.w ?? 0, parts, m: o.mass ?? 1, I: I * scale, e: o.e ?? 0.35, f: o.f ?? 0.5,
    asleep: !!o.asleep, wake: o.wake ?? Infinity, name: o.name, roll: o.roll ?? 0 };
}
const world = (b, p) => { const c = Math.cos(b.a); const s = Math.sin(b.a); return [b.x + p[0] * c - p[1] * s, b.y + p[0] * s + p[1] * c]; };

// apply an impulse j (vector) at world point (px, py)
function impulse(b, jx, jy, px, py) { if (b.static) return; b.vx += jx / b.m; b.vy += jy / b.m; b.w += ((px - b.x) * jy - (py - b.y) * jx) / b.I; }
function velAt(b, px, py) { return [b.vx - b.w * (py - b.y), b.vy + b.w * (px - b.x)]; }

// resolve a contact between body a and (maybe static) body b at point p with normal n (pointing from b to a) and depth d
function contact(a, b, px, py, nx, ny, d) {
  const va = velAt(a, px, py); const vb = b ? velAt(b, px, py) : [0, 0]; const rvx = va[0] - vb[0]; const rvy = va[1] - vb[1]; const vn = rvx * nx + rvy * ny;
  const ra = (px - a.x) * ny - (py - a.y) * nx; let k = 1 / a.m + ra * ra / a.I; let rb = 0; if (b && !b.static) { rb = (px - b.x) * ny - (py - b.y) * nx; k += 1 / b.m + rb * rb / b.I; }
  if (vn < 0) { const e = Math.min(a.e, b ? b.e : a.e); const j = -(1 + (vn < -60 ? e : 0)) * vn / k; impulse(a, j * nx, j * ny, px, py); if (b) impulse(b, -j * nx, -j * ny, px, py);
    // friction along the tangent
    const tx = -ny; const ty = nx; const va2 = velAt(a, px, py); const vb2 = b ? velAt(b, px, py) : [0, 0]; const vt = (va2[0] - vb2[0]) * tx + (va2[1] - vb2[1]) * ty;
    const rat = (px - a.x) * ty - (py - a.y) * tx; let kt = 1 / a.m + rat * rat / a.I; if (b && !b.static) { const rbt = (px - b.x) * ty - (py - b.y) * tx; kt += 1 / b.m + rbt * rbt / b.I; }
    let jt = -vt / kt; const lim = Math.min(a.f, b ? b.f : a.f) * j; jt = Math.max(-lim, Math.min(lim, jt)); impulse(a, jt * tx, jt * ty, px, py); if (b) impulse(b, -jt * tx, -jt * ty, px, py); }
  // push apart so they don't sink in
  const corr = Math.max(0, d - 0.5) * 0.6; const ia = 1 / a.m; const ib = b && !b.static ? 1 / b.m : 0; const tot = ia + ib;
  a.x += nx * corr * ia / tot; a.y += ny * corr * ia / tot; if (ib) { b.x -= nx * corr * ib / tot; b.y -= ny * corr * ib / tot; }
}

// simulate: bodies, scene { floor, walls: [[x, side]], statics: [[x, y, r]], zones: [{x0,y0,x1,y1,drag}], gravity }, from t0 to t1
function simulate(bodies, scene, t0, t1, fps = 120) {
  const dt = 1 / 480; const frames = []; const g = scene.gravity ?? G; let t = t0; let next = t0; const hits = [];
  while (t <= t1 + 1e-9) {
    if (t >= next - 1e-9) { frames.push(bodies.map((b) => [b.x, b.y, b.a])); next += 1 / fps; }
    for (const b of bodies) { if (b.asleep && t < b.wake) continue; b.asleep = false; b.vy += g * dt; for (const z of scene.zones ?? []) if (b.x > z.x0 && b.x < z.x1 && b.y > z.y0 && b.y < z.y1) { const k = Math.exp(-z.drag * dt); b.vx *= k; b.vy *= k; b.w *= k; }
      b.x += b.vx * dt; b.y += b.vy * dt; b.a += b.w * dt; }
    for (let it = 0; it < 2; it++) {
      for (const b of bodies) { if (b.asleep) continue; for (const p of b.parts) { const [px, py] = world(b, p); const r = p[2];
        if (scene.floor !== undefined && py + r > scene.floor) contact(b, null, px, scene.floor, 0, -1, py + r - scene.floor);
        for (const [wx, side] of scene.walls ?? []) { if (side > 0 && px - r < wx) contact(b, null, wx, py, 1, 0, wx - (px - r)); if (side < 0 && px + r > wx) contact(b, null, wx, py, -1, 0, px + r - wx); }
        for (const [sx, sy, sr] of scene.statics ?? []) { const dx = px - sx; const dy = py - sy; const dd = Math.hypot(dx, dy); if (dd < r + sr && dd > 0) { contact(b, { static: true, e: 0.55, f: 0.3, x: sx, y: sy, vx: 0, vy: 0, w: 0, m: 1e9, I: 1e9 }, sx + dx / dd * sr, sy + dy / dd * sr, dx / dd, dy / dd, r + sr - dd); hits.push([t, b.name, 'static']); } } } }
      for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) { const A = bodies[i]; const B = bodies[j]; if (A.asleep && B.asleep) continue; if (Math.hypot(A.x - B.x, A.y - B.y) > 400) continue;
        for (const pa of A.parts) for (const pb of B.parts) { const [ax, ay] = world(A, pa); const [bx, by] = world(B, pb); const dx = ax - bx; const dy = ay - by; const dd = Math.hypot(dx, dy); const rr = pa[2] + pb[2];
          if (dd < rr && dd > 0) { if (A.asleep) A.asleep = false; if (B.asleep) B.asleep = false; contact(A, B, bx + dx / dd * pb[2], by + dy / dd * pb[2], dx / dd, dy / dd, rr - dd); hits.push([t, A.name, B.name]); } } }
    }
    t += dt;
  }
  // state at any time (linear interpolation between stored frames)
  const at = (time, i) => { const f = Math.max(0, Math.min(frames.length - 1.001, (time - t0) * fps)); const k = Math.floor(f); const u = f - k; const A = frames[k][i]; const B = frames[k + 1][i]; return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, A[2] + (B[2] - A[2]) * u]; };
  return { at, hits, t0, t1 };
}
// launch velocity that sends a projectile from p0 to p1 in time T
const aim = (p0, p1, T, g = G) => [(p1[0] - p0[0]) / T, (p1[1] - p0[1]) / T - 0.5 * g * T];
module.exports = { body, simulate, aim, G };
