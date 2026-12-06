// Ball-in-a-cage simulation for "can X before Y" race videos. Balls bounce off the four walls of a square cage
// (no ball-ball collisions); every wall hit damages the cage. A "doubling" cage clones the ball that hit the wall.
// Deterministic (seeded), stepped forward in time; random access restarts from zero.
function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
class Cage {
  constructor(o) { this.o = o; this.reset(); }
  reset() { const o = this.o; this.t = 0; this.r = o.r; this.L = o.size; this.rand = rng(o.seed ?? 1); this.n = 0; this.cap = o.cap ?? 8000;
    this.x = new Float64Array(this.cap); this.y = new Float64Array(this.cap); this.vx = new Float64Array(this.cap); this.vy = new Float64Array(this.cap); this.born = new Float32Array(this.cap);
    this.hp = o.hp; this.hits = 0; this.virtual = 0; this.broke = null; this.events = [];
    for (let i = 0; i < o.balls; i++) { const a = this.rand() * Math.PI * 2; this.add(this.L * (0.25 + this.rand() * 0.5), this.L * (0.25 + this.rand() * 0.5), Math.cos(a) * o.speed, Math.sin(a) * o.speed); }
    this.virtual = this.n; }
  add(x, y, vx, vy) { if (this.n >= this.cap) return false; const i = this.n++; this.x[i] = x; this.y[i] = y; this.vx[i] = vx; this.vy[i] = vy; this.born[i] = this.t; return true; }
  step(dt) { const L = this.L; const r = this.r; const n = this.n; let hits = 0;
    for (let i = 0; i < n; i++) { this.x[i] += this.vx[i] * dt; this.y[i] += this.vy[i] * dt; let hit = 0;
      if (this.broke !== null) { this.vy[i] += 1800 * dt; continue; }
      if (this.x[i] < r) { this.x[i] = 2 * r - this.x[i]; this.vx[i] = -this.vx[i]; hit = 1; } else if (this.x[i] > L - r) { this.x[i] = 2 * (L - r) - this.x[i]; this.vx[i] = -this.vx[i]; hit = 1; }
      if (this.y[i] < r) { this.y[i] = 2 * r - this.y[i]; this.vy[i] = -this.vy[i]; hit = 1; } else if (this.y[i] > L - r) { this.y[i] = 2 * (L - r) - this.y[i]; this.vy[i] = -this.vy[i]; hit = 1; }
      if (hit) { hits++; if (this.o.doubling) { const a = (this.rand() - 0.5) * 1.6; const c = Math.cos(a); const s = Math.sin(a); const grp = this.virtual / this.n; if (!this.add(this.x[i], this.y[i], this.vx[i] * c - this.vy[i] * s, this.vx[i] * s + this.vy[i] * c)) this.virtual += grp; else this.virtual += 1; } } }
    if (this.broke === null && hits) { // past the cap, each drawn ball stands for several
      const mult = this.o.doubling ? Math.max(1, this.virtual / this.n) : 1; this.hp -= hits * this.o.damage * mult; this.hits += hits * mult; this.events.push([this.t, hits]);
      if (this.hp <= 0) { this.hp = 0; this.broke = this.t; } }
    this.t += dt; }
  // run until time t (in steps of 1/240 s)
  to(t) { if (t < this.t - 1e-9) this.reset(); const dt = 1 / 240; while (this.t + dt <= t + 1e-9) this.step(dt); }
}
module.exports = { Cage, rng };
