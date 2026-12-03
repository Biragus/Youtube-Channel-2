// SHOW UP ANYWAY. Kai's first talk: rows of empty chairs, one person. He speaks anyway. Week by week the seats fill until the room is standing.
const K = require('../engine/kit'); const M = require('../engine/motion'); const A = require('../engine/actions'); const D = require('./detail');
const { GREEN, GOLD, lerp, prog, at, card, line, circle, rnd } = K;
const { dark, label, makeShort, title, camera, pill, confetti, spot, npc } = require('./lib');
const CUT = 6.8; const FY = 1000; const S = 0.72; const COLS = ['#1c7ed6', '#e8590c', '#9c36b5', '#2f9e44', '#f59f00', '#e03131'];
const seats = []; for (let r = 0; r < 3; r++) for (let q = 0; q < 6; q++) seats.push([170 + q * 130 + (r % 2) * 30, 1180 + r * 120, r]);
module.exports = makeShort(CUT, (t) => {
  dark(800); const week = Math.max(1, Math.floor(lerp(1, 52, prog(t, 0.8, 5.6) ** 1.2))); const filledF = lerp(1, seats.length, prog(t, 0.8, 5.6) ** 1.4); const full = t > 5.6;
  camera({ x: 540, y: 1050, z: 1.05, t }, () => {
    D.grad(-200, 200, 1480, 900, '#1c1a28', '#0e0d16'); for (let i = 0; i < 12; i++) D.hgrad(-200 + i * 50, 300, 50, 700, i % 2 ? '#5a1820' : '#7a2430', i % 2 ? '#3a1016' : '#5a1820'); for (let i = 0; i < 12; i++) D.hgrad(880 + i * 50, 300, 50, 700, i % 2 ? '#5a1820' : '#7a2430', i % 2 ? '#3a1016' : '#5a1820');
    D.grad(-200, 260, 1480, 70, '#7a2430', '#4a1219'); for (let i = 0; i < 20; i++) { const cx = K.ctx(); cx.fillStyle = '#5a1820'; cx.beginPath(); cx.arc(-180 + i * 76, 330, 38, 0, Math.PI); cx.fill(); }
    D.grad(-200, FY, 1480, 90, '#6b4a2f', '#3b2a20'); for (let i = 0; i < 20; i++) line([[-200 + i * 80, FY], [-200 + i * 80, FY + 90]], 'rgba(0,0,0,0.25)', 2); D.grad(-200, FY + 90, 1480, 900, '#15131c', '#09080c');
    D.mono('#2a2440', 0.3); D.cone(330, 340, 520, FY - 300, 'rgba(255,240,200,0.16)'); D.glow(330, FY, 200, 'rgba(255,240,200,0.15)');
    D.grad(140, 560, 800, 360, '#0f1a24', '#0a1218', 10); K.ctx().strokeStyle = '#3a3f4b'; K.ctx().lineWidth = 8; K.ctx().strokeRect(140, 560, 800, 360); D.glow(540, 740, 300, 'rgba(120,180,255,0.12)'); label(full ? 'SOLD OUT' : 'HOW I STARTED FROM ZERO', 540, 660, full ? 52 : 30, full ? GOLD : '#ced4da', { spacing: 3 }); spot(540, 760, 300, 'rgba(120,140,190,0.18)');
    card(0, FY, 1080, 80, '#2b2f3a', 0); D.grad(150, FY - 44, 120, 44, '#8a5a3c', '#5c3d24', 4); line([[210, FY - 40], [210, FY - 170]], '#adb5bd', 5); D.grad(198, FY - 194, 24, 36, '#495057', '#212529', 10);
    // Kai at the mic, one hand out as he talks
    A.work(full ? 'kai2' : 'kai', 330, FY, S, t, { flip: false, handR: [430 + Math.sin(t * 3) * 30, FY - 170 + Math.cos(t * 4) * 20], handL: [216, FY - 180], expr: full ? 'happy' : 'determined' });
    // the audience, seen from behind: heads and shoulders filling the rows
    seats.forEach(([x, y, r], i) => { D.grad(x - 50, y + 16, 100, 70, '#7a2430', '#4a1219', 10); const k = Math.max(0, Math.min(1, (filledF - i) * 1.5)); if (k > 0) K.alpha(k, () => { const dy = (1 - M.smooth(k)) * 70 - (full ? Math.abs(Math.sin(t * 7 + i)) * 8 : 0); const col = COLS[(i * 7) % 6]; D.grad(x - 40, y - 30 + dy, 80, 70, col, '#1a1d24', 24); circle(x, y - 54 + dy, 34, '#111114'); }); });
    if (full) confetti(t, 5.6, 540, 600, 700);
  });
  D.finish(t, { vignette: 0.6 });
  K.at(540, 430, 1, () => pill(full ? 'FULL ROOM' : `WEEK ${week}`, 0, 0, 30, full ? GOLD : '#ffffff', { border: full ? GOLD : undefined }));
  title(full ? 'THEY CAME BECAUSE YOU KEPT SHOWING UP.' : 'SHOW UP ANYWAY.', full ? GOLD : '#ffffff', 300, full ? 38 : 76, full ? GOLD : undefined);
});
