// SHOW UP ANYWAY. Kai's first talk: rows of empty chairs, one person. He speaks anyway. Week by week the seats fill until the room is standing.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions');
const { GREEN, GOLD, lerp, prog, at, card, line, circle, rnd } = K;
const { dark, label, makeShort, title, camera, pill, confetti, spot, npc } = require('./lib');
const CUT = 6.8; const FY = 1000; const S = 0.72; const COLS = ['#1c7ed6', '#e8590c', '#9c36b5', '#2f9e44', '#f59f00', '#e03131'];
const seats = []; for (let r = 0; r < 3; r++) for (let q = 0; q < 6; q++) seats.push([170 + q * 130 + (r % 2) * 30, 1180 + r * 120, r]);
module.exports = makeShort(CUT, (t) => {
  dark(800); const week = Math.max(1, Math.floor(lerp(1, 52, prog(t, 0.8, 5.6) ** 1.2))); const filled = Math.floor(lerp(1, seats.length, prog(t, 0.8, 5.6) ** 1.4)); const full = t > 5.6;
  camera({ x: 540, y: 1050, z: 1.05, t }, () => {
    card(0, 520, 1080, 480, '#1a1e28', 0); card(140, 560, 800, 360, '#0d1018', 10, '#2b3142', 4); label(full ? 'SOLD OUT' : 'HOW I STARTED FROM ZERO', 540, 660, full ? 52 : 30, full ? GOLD : '#ced4da', { spacing: 3 }); spot(540, 760, 300, 'rgba(120,140,190,0.18)');
    card(0, FY, 1080, 80, '#2b2f3a', 0); card(140, FY - 40, 140, 40, '#3b2a20', 4); line([[210, FY - 40], [210, FY - 170]], '#868e96', 5); circle(210, FY - 176, 12, '#212529');
    // Kai at the mic, one hand out as he talks
    A.work(full ? 'kai2' : 'kai', 330, FY, S, t, { flip: false, handR: [430 + Math.sin(t * 3) * 30, FY - 170 + Math.cos(t * 4) * 20], handL: [216, FY - 180], expr: full ? 'happy' : 'determined' });
    // the audience, seen from behind: heads and shoulders filling the rows
    seats.forEach(([x, y, r], i) => { card(x - 46, y + 20, 92, 60, '#3a3f4d', 8); const on = i < filled; if (on) { const col = COLS[(i * 7) % 6]; card(x - 40, y - 30, 80, 70, col, 24); circle(x, y - 54, 34, '#111114'); if (full) circle(x - 50 + (i % 2) * 100, y - 90 - Math.abs(Math.sin(t * 9 + i)) * 20, 12, '#111114'); } });
    if (full) confetti(t, 5.6, 540, 600, 700);
  });
  K.at(540, 430, 1, () => pill(full ? 'FULL ROOM' : `WEEK ${week}`, 0, 0, 30, full ? GOLD : '#ffffff', { border: full ? GOLD : undefined }));
  title(full ? 'THEY CAME BECAUSE YOU KEPT SHOWING UP.' : 'SHOW UP ANYWAY.', full ? GOLD : '#ffffff', 300, full ? 38 : 76, full ? GOLD : undefined);
});
