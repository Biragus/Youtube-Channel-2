// General ball-cage simulation for the "can X before Y" races.
// Rules per arena: balls, speed, radius; on every wall hit a ball can clone (p = chance), speed up (speedMul), grow (grow).
// Cages can be layered: layers = [{ size, hp }...] inner first; when one breaks the balls are held by the next one out.
// Damage per hit = weight (radius-scaled when balls grow); past the ball cap each drawn ball stands for several.
const { rng } = require('./cage');
class Arena {
  constructor(o) { this.o = o; this.reset(); }
  reset() { const o = this.o; this.t = 0; this.rand = rng(o.seed ?? 1); this.cap = o.cap ?? 120000; this.n = 0; this.virtual = 0;
    this.layers = (o.layers ?? [{ size: o.size, hp: o.hp }]).map((l) => ({ ...l, hp0: l.hp, broke: null })); this.li = 0; this.outer = this.layers[this.layers.length - 1].size;
    this.x = new Float64Array(this.cap); this.y = new Float64Array(this.cap); this.vx = new Float64Array(this.cap); this.vy = new Float64Array(this.cap); this.r = new Float64Array(this.cap);
    this.free = false; this.broke = null; this.events = []; this.dealt = 0;
    const L0 = this.layers[0].size; const off = (this.outer - L0) / 2;
    for (let i = 0; i < o.balls; i++) { const a = this.rand() * Math.PI * 2; this.add(off + L0 * (0.3 + this.rand() * 0.4), off + L0 * (0.3 + this.rand() * 0.4), Math.cos(a) * o.speed, Math.sin(a) * o.speed, o.r); }
    this.virtual = this.n; }
  add(x, y, vx, vy, r) { if (this.n >= this.cap) return false; const i = this.n++; this.x[i] = x; this.y[i] = y; this.vx[i] = vx; this.vy[i] = vy; this.r[i] = r; return true; }
  bounds() { const L = this.layers[this.li].size; const off = (this.outer - L) / 2; return [off, off + L]; }
  hp() { return this.layers.reduce((s, l) => s + Math.max(0, l.hp), 0); }
  hp0() { return this.layers.reduce((s, l) => s + l.hp0, 0); }
  step(dt) { const o = this.o; const n = this.n; let w = 0; let hits = 0; const [lo, hi] = this.bounds(); const maxR = (hi - lo) * (o.maxFrac ?? 0.46);
    for (let i = 0; i < n; i++) { this.x[i] += this.vx[i] * dt; this.y[i] += this.vy[i] * dt;
      if (this.free) { this.vy[i] += 1800 * dt; continue; }
      const r = this.r[i]; let hit = 0;
      // a bounce counts only when the ball is moving into the wall (a ball that just grew into a wall is pushed back, not counted)
      if (this.x[i] < lo + r) { if (this.vx[i] < 0) { this.x[i] = 2 * (lo + r) - this.x[i]; this.vx[i] = -this.vx[i]; hit = 1; } } else if (this.x[i] > hi - r) { if (this.vx[i] > 0) { this.x[i] = 2 * (hi - r) - this.x[i]; this.vx[i] = -this.vx[i]; hit = 1; } }
      if (this.y[i] < lo + r) { if (this.vy[i] < 0) { this.y[i] = 2 * (lo + r) - this.y[i]; this.vy[i] = -this.vy[i]; hit = 1; } } else if (this.y[i] > hi - r) { if (this.vy[i] > 0) { this.y[i] = 2 * (hi - r) - this.y[i]; this.vy[i] = -this.vy[i]; hit = 1; } }
      // keep a ball inside even if it moved more than a cage width in one step
      this.x[i] = Math.min(hi - r, Math.max(lo + r, this.x[i])); this.y[i] = Math.min(hi - r, Math.max(lo + r, this.y[i]));
      if (!hit) continue; if (this.stopAt !== undefined && this.t >= this.stopAt) continue; hits++; w += 1; // every hit takes exactly 1 HP
      if (o.speedMul) { const sp = Math.hypot(this.vx[i], this.vy[i]); const k = Math.min(o.maxSpeed ?? 40000, sp * o.speedMul) / sp; this.vx[i] *= k; this.vy[i] *= k; }
      if (o.grow) this.r[i] = Math.min(maxR, r * o.grow);
      if (o.clone && this.rand() < o.clone) { const a = (this.rand() - 0.5) * 1.6; const c = Math.cos(a); const s = Math.sin(a); if (this.add(this.x[i], this.y[i], this.vx[i] * c - this.vy[i] * s, this.vx[i] * s + this.vy[i] * c, r)) this.virtual += 1; else this.overflow = true; } }
    if (!this.free && hits) { const dmg = w; this.dealt += dmg; this.events.push([this.t, hits]);
      const L = this.layers[this.li]; L.hp -= dmg; if (L.hp <= 0) { L.hp = 0; L.broke = this.t; if (this.li < this.layers.length - 1) this.li++; else { this.free = true; this.broke = this.t; } } }
    this.t += dt; }
  to(t) { if (t < this.t - 1e-9) this.reset(); const dt = 1 / 240; while (this.t + dt <= t + 1e-9) this.step(dt); }
}
// damage curves with unlimited HP, to tune a race: returns a function t -> damage dealt
function curve(o, T, every = 0.1) { const a = new Arena({ ...o, layers: undefined, size: o.layers ? o.layers[0].size : o.size, hp: 1e18 }); const pts = []; for (let t = 0; t <= T; t += every) { a.to(t); pts.push([t, a.dealt]); } return pts; }
module.exports = { Arena, curve };
