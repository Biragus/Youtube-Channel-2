// "What happens if your left leg becomes an influencer?" — pixel brain-rot short. node shorts/build.js shorts/pixel/leg.js
const B = require('./brainrot');
const { c, clamp, prog, sm, lerp, pop, fig, room, scr, draw, drawAt, shot, pt, block, face, hud, callout, bigText, bubble, prop, ptxt, paper, phone, money, coin, sign, counter, flash, dim, ending, makeShort } = B;

// the leg's face sits on the front of the near thigh; the jealous right leg's on the far knee
const legFace = (s, z, o = {}) => { const p = [lerp(s.hip[0], s.knee[0], 0.62) - 10 * z, lerp(s.hip[1], s.knee[1], 0.62)]; face(p, Math.max(4 * z, 8), { brow: 0, browCol: '#131f38', ...o }); return p; };
const farFace = (s, z, o = {}) => { const p = [s.kneeF[0] + 6 * z, s.kneeF[1] - 40 * z]; face(p, Math.max(3.4 * z, 7), { brow: -0.8, browCol: '#131f38', mouth: 'sad', ...o }); return p; };
function heart(x, y, s, col = '#ff6b9a') { [[1, 0, 2], [4, 0, 2], [0, 1, 7], [0, 2, 7], [1, 3, 5], [2, 4, 3], [3, 5, 1]].forEach(([dx, dy, w]) => block(x + (dx - 3.5) * s, y + (dy - 3) * s, w, 1, col, s)); block(x - 2 * s, y - 2 * s, 1, 1, '#fff', s); }
const hearts = (t, n = 6) => { for (let i = 0; i < n; i++) { const k = (t * 0.7 + i / n) % 1; heart(200 + ((i * 263) % 700), 1500 - k * 1100, 9 + (i % 3) * 3); } };
const W = [480, 520];
const LEG = (name, arg, o = {}) => { const k = pt(name, arg, o, 'knee'); const h = pt(name, arg, o, 'hip'); return [lerp(h[0], k[0], 0.6), lerp(h[1], k[1], 0.6)]; };
// mirror on the left wall with the guy's reflection in it
function mirror(f, z, sx, fg) { const g = c(); const x0 = 60; const x1 = 460; const y0 = 960 + (90 - f[1]) * z; const y1 = 960 + (B.GY.G - 20 - f[1]) * z;
  g.fillStyle = '#5c3b25'; g.fillRect(x0 - 18, y0 - 18, x1 - x0 + 36, y1 - y0 + 36); g.fillStyle = '#9fc3d6'; g.fillRect(x0, y0, x1 - x0, y1 - y0);
  g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip(); draw(fg, [f[0] + 150, f[1]], z, sx, { flip: true, alpha: 0.85 }); g.fillStyle = 'rgba(255,255,255,0.12)'; g.beginPath(); g.moveTo(x0 + 40, y0); g.lineTo(x0 + 120, y0); g.lineTo(x0, y0 + 260); g.lineTo(x0, y0 + 180); g.fill(); g.restore(); }

const STORY = [
  ['What happens if your left leg becomes an influencer?', [
    (t, d) => { const s = shot('walk', t, {}, [lerp(600, 420, t / d), 520], 1.35); hud('WHAT HAPPENS IF YOUR LEFT LEG', 'BECOMES AN INFLUENCER?', '#ffa94d', t); },
    (t, d) => { const f = LEG('stand', 0); const z = lerp(3.2, 3.8, t / d); const s = shot('stand', 0, {}, f, z); legFace(s, z, { wink: t > 0.6, mouth: 'smirk' }); hud('WHAT HAPPENS IF YOUR LEFT LEG', 'BECOMES AN INFLUENCER?', '#ffa94d', 9); }]],
  ['Day one. Leg day. Your left leg sees itself in the mirror.', [
    (t) => { const s = shot('stand', 0, { expr: 'strain' }, [480, 520], 1.4, 0, 'gym'); hud('DAY 1: LEG DAY', 'MOTIVATION: LOW', '#adb5bd', t); bigText('LEG DAY', 540, 1520, 14, '#ff6b6b', pop(t, 0.3), { px: 7 }); },
    (t) => { const f = [560, 560]; const z = 1.35; const fg = fig('stand', 0, { expr: 'strain' }); const sx = room(f, z, 0, 'gym'); mirror(f, z, sx, fg); draw(fg, [f[0] - 200, f[1]], z, sx); const s = { hip: scr(fg.pts.hip, [f[0] - 200, f[1]], z, sx), knee: scr(fg.pts.knee, [f[0] - 200, f[1]], z, sx) }; legFace(s, z, { look: -1, open: sm(prog(t, 0.2, 0.5)) }); hud('DAY 1: LEG DAY', 'MIRROR CHECK', '#adb5bd', 9); }]],
  ['It likes what it sees.', [
    (t, d) => { const f = LEG('stand', 0); const z = lerp(3.4, 4.2, t / d); const s = shot('stand', 0, {}, f, z, 0, 'gym'); legFace(s, z, { mouth: 'grin', brow: 0.4, look: -1 }); hearts(t); }]],
  ['Day three. It starts posting. Calf angles only.', [
    (t) => { room(W, 1.5); phone(540, 900, 13, pop(t, 0.05), [['@LEFT.LEG', '#212529', 6], ['#CALFDAY', '#e64980', 6]], 0, { pic: '#dee2e6', drawPic: (p) => { p.fillStyle = '#3d5a8a'; p.fillRect(14, 9, 9, 15); p.fillStyle = '#eaa678'; p.fillRect(15, 24, 7, 7); p.fillStyle = '#ffffff'; p.fillRect(11, 30, 14, 5); p.fillStyle = '#4c525c'; p.fillRect(11, 34, 14, 1); } }); hud('DAY 3: LEFT LEG', 'POSTS: ' + (1 + Math.floor(t * 6)), '#e64980', t); },
    (t) => { const a = pt('stand', 0, {}, 'ankle'); const z = 3.2; const s = shot('stand', 0, {}, [a[0] + 20, a[1] - 80], z, 0, 'gym'); bigText('CALF ANGLE #' + (40 + Math.floor(t * 9)), 540, 400, 12, '#fff', 1, { px: 6 }); if (Math.floor(t * 4) % 2 && (t * 4) % 1 < 0.15) flash(0.6); }]],
  ['Ten thousand followers by Friday.', [
    (t, d) => { const s = shot('flex', 1, { expr: 'smile' }, [500, 560], 1.45, 0, 'gym'); legFace(s, 1.45, { mouth: 'grin' }); counter(540, 1540, 'FOLLOWERS', Math.round(lerp(12, 10000, sm(prog(t, 0, d - 0.2)))).toLocaleString('en-US'), '#e64980'); hearts(t, 4); }]],
  ['Day nine. A sock brand sponsors it.', [
    (t) => { const s = shot('stand', 0, { expr: 'shock' }, [500, 520], 1.4); legFace(s, 1.4, { mouth: 'O', brow: 0.6 }); paper(780, 760, 6.2, pop(t, 0.35), [['SPONSOR', '#212529', 9], ['SOCK CO.', '#e64980', 8], ['x LEFT LEG', '#868e96', 6]], 'DEAL', prog(t, 1.0, 1.15), 0.1); hud('DAY 9: SPONSORED', 'BRAND: SOCKS', '#ffa94d', t); }]],
  ['Only the left foot gets free socks.', [
    (t) => { const a = pt('stand', 0, {}, 'ankle'); const z = 2.6; const s = shot('stand', 0, {}, [a[0] + 30, a[1] - 140], z); for (let i = 0; i < 9; i++) { const k = clamp(t * 1.4 - i * 0.12); if (k <= 0) continue; sock(300 + (i % 3) * 110, lerp(-200, 1250 - Math.floor(i / 3) * 130, sm(k)), 10, i); }
      callout([330, 1200], [240, 760], 'LEFT: 400', pop(t, 0.6)); callout([760, 1360], [820, 900], 'RIGHT: 0', pop(t, 0.9)); }]],
  ['Your right leg gets jealous.', [
    (t, d) => { const f = pt('walk', 0.2, {}, 'kneeF'); const z = lerp(3, 3.4, t / d); const s = shot('walk', 0.2, { expr: 'sad' }, [f[0] - 40, f[1] - 30], z); farFace(s, z, { look: -1 }); legFace(s, z, { mouth: 'smirk', look: 1 }); }]],
  ['It stops cooperating.', [
    (t) => { const s = shot('shock', sm(prog(t, 0, 0.25)), { expr: 'shock' }, [500, 500], 1.5, t > 0.2 ? 8 : 0); farFace(s, 1.5, { brow: -1 }); hud('RIGHT LEG', 'STATUS: ON STRIKE', '#ff6b6b', t); sign(540, 1500, pop(t, 0.3), 'NO WALKING', '#c92a2a'); }]],
  ['Day fifteen. You can only walk in circles.', [
    (t) => { room([480, 700], 0.9); const g = c(); g.strokeStyle = 'rgba(255,255,255,0.35)'; g.setLineDash([18, 18]); g.lineWidth = 6; g.beginPath(); g.ellipse(540, 1350, 340, 140, 0, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
      const a = t * 2.4; const x = 540 + Math.cos(a) * 340; const y = 1350 + Math.sin(a) * 140; const fg = fig('walk', t, { expr: 'sad' }); drawAt(fg, [480, B.GY.G], [x, y], 0.85, 0, { flip: Math.sin(a) < 0 }); hud('DAY 15: WALKING', 'LAPS: ' + Math.floor(a / (2 * Math.PI) + 1), '#ffd43b', t); }]],
  ['The left leg calls it "content."', [
    (t) => { const f = LEG('walk', 0.4); const z = 2.6; const s = shot('walk', 0.4 + t * 0.4, {}, [f[0], f[1] - 60], z); const p = legFace(s, z, { mouth: 'grin' }); bubble(p[0] - 80, p[1] - 330, 'CONTENT!', pop(t, 0.2), { size: 52, tail: 1 }); bigText('● REC', 840, 300, 10, '#ff3b3b', Math.floor(t * 2) % 2 ? 1 : 0.0001, { px: 6 }); }]],
  ['Day thirty. It has a million followers.', [
    (t, d) => { const s = shot('flex', 1, { expr: 'sad' }, [500, 560], 1.45); legFace(s, 1.45, { mouth: 'grin', brow: 0.5 }); counter(540, 1540, 'FOLLOWERS', Math.round(lerp(10000, 1e6, sm(prog(t, 0, d - 0.2)))).toLocaleString('en-US'), '#e64980'); hearts(t, 6); }]],
  ["You haven't left your living room in a week.", [
    (t, d) => { const s = shot('slump', 0, { expr: 'sad' }, [480, lerp(560, 520, t / d)], 1.45, 0, 'night'); legFace(s, 1.45, { mouth: 'smirk', look: -1 }); hud('DAY 37: INDOORS', 'DAYS OUTSIDE: 0', '#adb5bd', t); }]],
  ...ending('leg', (s, t, i) => { if (i === 0) return; }),
];
function sock(x, y, s, i) { const cols = ['#ff6b6b', '#4dabf7', '#ffd43b', '#69db7c', '#e599f7']; const col = cols[i % cols.length]; block(x, y, 6, 12, '#170f0c', s); block(x + s, y + s, 4, 10, col, s); block(x - 4 * s, y + 9 * s, 10, 4, '#170f0c', s); block(x - 3 * s, y + 10 * s, 8, 2, col, s); block(x + s, y + 3 * s, 4, 1, '#fff', s); block(x + s, y + 6 * s, 4, 1, '#fff', s); }

module.exports = makeShort(STORY, { name: 'leg', sfx: [['blip', 0, 1, 0.6], ['slam', 1, 0, 0.3, 0.6], ['chime', 2, 0, 0.1], ['notif', 3, 0, 0.05], ['riser', 4, 0, 0, 0.5], ['paper', 5, 0, 0.35], ['slam', 5, 0, 1.0, 0.6], ['poof', 6, 0, 0.1, 0.5], ['scratch', 7, 0, 0.1], ['error', 8, 0, 0.3, 0.5], ['blip', 10, 0, 0.2], ['riser', 11, 0, 0, 0.5], ['cash', 14, 0, 0.4, 0.7], ['send', 15, 0, 1.9]] });
