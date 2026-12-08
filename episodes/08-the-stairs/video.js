// Episode 08, "The Stairs": a wordless short film. A long staircase to a lit door; next to it, a GET RICH QUICK escalator.
// Everyone rides the escalator; it breaks. Kai takes the stairs one step at a time, learns video editing night by night,
// sells his editing presets, and every sale lights a step until he reaches the door.
const K = require('../../engine/kit'); const M = require('../../engine/motion'); const A = require('../../engine/actions'); const WL = require('../../engine/wordless');
const { GREEN, GOLD, RED, lerp, prog, easeOut, pop, at, alpha, card, line, circle, T, rnd } = K;
const { W, H, FLOOR, sm, c, room, glow, vignette, cam, dayTag, caption, desk, chair, laptopAt, screen, poofAt } = WL;
const L = require('../../shorts/lib');
const npc = (col, hair = 'short', top = 'tee') => ({ hair: { type: hair, color: '#2b2b33' }, top: { type: top, color: col }, pants: '#3b4252', shoes: '#e5e5e5' });
const RIDERS = [npc('#1c7ed6', 'curly'), npc('#e8590c', 'bun', 'hoodie'), npc('#9c36b5', 'long'), npc('#2f9e44', 'short', 'hoodie')];
const SW = 150; const SH = 70; const N = 14; const X0 = 300; // stair geometry: step i spans x X0+i*SW .. +SW at height FLOOR - (i+1)*SH
const LABELS = ['CUT', 'TRIM', 'MUSIC', 'COLOR', 'TEXT', 'PACE', 'HOOKS', 'SOUND', 'STYLE', 'PRESETS', 'SELL', 'REPEAT', 'GROW', 'DOOR'];
const stepTop = (i) => FLOOR - (i + 1) * SH; const stepX = (i) => X0 + i * SW + SW / 2;
const groundAt = (x) => (x < X0 ? FLOOR : stepTop(Math.min(N - 1, Math.floor((x - X0) / SW))));

// the whole set: stairs (lit steps in green), the escalator behind, the door at the top
function stairsWorld(lt, o = {}) { const lit = o.lit ?? 0; const broken = o.broken ?? 0;
  const gb = c().createRadialGradient(X0 + N * SW, stepTop(N - 1) - 200, 0, X0 + N * SW, stepTop(N - 1) - 200, 2600); gb.addColorStop(0, '#1a2236'); gb.addColorStop(1, '#030407'); c().fillStyle = gb; c().fillRect(-3000, -3000, 9000, 6000); for (let i = 0; i < 50; i++) circle(rnd(i) * 3000 - 200, rnd(i + 9) * 800 - 400, 1.6, 'rgba(255,255,255,0.35)');
  // the escalator: a bright diagonal belt behind the stairs, with moving steps and a sign
  const e0 = [X0 - 260, FLOOR]; const e1 = [X0 - 260 + N * SW, FLOOR - N * SH]; c().save(); c().translate(0, 0); const ang = Math.atan2(e1[1] - e0[1], e1[0] - e0[0]);
  c().save(); if (broken) { c().translate(e0[0], e0[1]); c().rotate(broken * 0.12); c().translate(-e0[0], -e0[1]); }
  c().strokeStyle = broken > 0.5 ? '#4a4f5e' : '#868e96'; c().lineWidth = 70; c().beginPath(); c().moveTo(e0[0], e0[1] - 20); c().lineTo(e1[0], e1[1] - 20); c().stroke();
  if (broken < 0.5) for (let i = 0; i < 30; i++) { const u = ((i / 30 + lt * 0.12) % 1); line([[lerp(e0[0], e1[0], u) - 10, lerp(e0[1], e1[1], u) - 40], [lerp(e0[0], e1[0], u) + 10, lerp(e0[1], e1[1], u) - 40]], '#dee2e6', 4); }
  c().restore(); c().restore();
  at(X0 - 140, FLOOR - 300, 1, () => { card(-150, -40, 300, 80, broken > 0.5 ? '#3a1f1f' : '#2b8a3e', 12, broken > 0.5 ? RED : '#69db7c', 4); T(broken > 0.5 ? 'OUT OF ORDER' : 'GET RICH QUICK', 0, 2, 28, '#ffffff', { spacing: 2 }); }, broken * 0.3);
  // the stairs
  for (let i = 0; i < N; i++) { const x = X0 + i * SW; const y = stepTop(i); const on = i < lit; card(x, y, SW, FLOOR - y + 200, on ? '#1e3b26' : '#1d2232', 3, on ? GREEN : '#2b3248', 4); if (on) glow(x + SW / 2, y, 90, 'rgba(57,255,20,0.25)'); T(LABELS[i], x + SW / 2, y + 30, 18, on ? '#b2f2bb' : '#5c6478', { spacing: 2 }); }
  card(-3000, FLOOR, 3000 + X0, 2000, '#14161d', 0);
  // the door at the top
  const dx = X0 + N * SW; const dy = stepTop(N - 1); card(dx - 20, dy - 300, 180, 300, '#3a2a20', 8); const open = o.open ?? 0; c().fillStyle = `rgba(255,236,170,${0.3 + 0.7 * open})`; c().fillRect(dx - 8, dy - 288, 156 * (0.1 + 0.9 * open), 288); glow(dx + 70, dy - 150, 260 + 400 * open, `rgba(255,220,150,${0.3 + 0.4 * open})`); }
// a rider on the escalator at progress u (0 bottom .. 1 top)
function rider(spec, u, lt, o = {}) { const x = lerp(X0 - 260, X0 - 260 + N * SW, u); const g = lerp(FLOOR, FLOOR - N * SH, u) - 50; M.idle(spec, x, g, 0.8, lt, { expr: o.expr ?? 'happy', armR: o.cheer ? [150, 10] : [24, -128], prop: o.cheer ? undefined : 'phone' }); }
// Kai climbing: position along the stairs as a step index (float); profile walk, feet on the step edges
function climber(spec, s, lt, o = {}) { const x = s <= 0 ? X0 - 60 + s * 0 : stepX(0) + (s - 0.5) * SW; const p = M.gait(0, x, 0, 1.0, 'walk', { profile: true, lean: 10, stride: 90 }); M.figure({ spec, ...M.onGround(p, groundAt), expr: o.expr ?? 'determined' }); return [x, groundAt(x)]; }
const camFollow = (x, y, z, fn) => { c().save(); c().translate(960, 620); c().scale(z, z); c().translate(-x, -y); fn(); c().restore(); };
const timelineScreen = (lt) => { screen('#14161d'); card(20, 20, 380, 210, '#2b2f3a', 6); const g = c().createLinearGradient(20, 20, 400, 230); g.addColorStop(0, '#e8590c'); g.addColorStop(1, '#9c36b5'); c().fillStyle = g; c().fillRect(30, 30, 360, 190);
  for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) card(20 + q * 100 + (r % 2) * 30, 250 + r * 34, 80, 26, ['#1c7ed6', '#2f9e44', '#f59f00', '#e64980'][r], 4); line([[60 + (lt * 80) % 520, 240], [60 + (lt * 80) % 520, 390]], '#ff6b6b', 3); card(420, 20, 200, 210, '#1a1d24', 6); for (let i = 0; i < 6; i++) card(434, 34 + i * 32, 172 * (0.4 + 0.6 * rnd(i)), 16, '#495057', 4); };
const presetsCover = () => { screen('#1a1d24'); const g = c().createLinearGradient(0, 0, 640, 400); g.addColorStop(0, '#9c36b5'); g.addColorStop(1, '#1c7ed6'); c().fillStyle = g; c().fillRect(0, 0, 640, 400); T('EDIT PRESETS', 320, 120, 52, '#ffffff', { spacing: 3 }); T('50 TRANSITIONS · LUTS · SFX', 320, 190, 24, '#e9ecef', { spacing: 2 }); };
const sitType = (spec, x, lt, o = {}) => { const k = Math.sin(lt * 18) * (o.still ? 0 : 1); M.sit(spec, x, FLOOR, 1.05, lt, { seat: 745, lean: o.lean ?? 10, handL: [x + 180, 668 + k * 4], handR: [x + 220, 668 - k * 4], elbow: -1, expr: o.expr ?? 'determined', look: 0.4 }); };

// ---- scenes ----------------------------------------------------------------------------------------
const S = []; const add = (d, draw, sfx = [], o = {}) => S.push({ d, draw, sfx, ...o });
add(5, (lt) => { K.bg('#0b0c10', '#000000'); caption('Everyone wanted the top.', 540, lt, 0.6, 4.6, '#ffffff', 60, { weight: 700 }); }, [['heartbeat', 0.4, 0.6], ['heartbeat', 2.4, 0.5]], { quietCut: true });
// the wide view: the stairs climb into the dark to a lit door; the escalator hums beside them
add(9, (lt) => { const z = lerp(0.42, 0.5, sm(lt / 9)); camFollow(lerp(1500, 1200, sm(lt / 9)), FLOOR - 450, z, () => { stairsWorld(lt); RIDERS.forEach((r, i) => { const u = prog(lt, 1 + i * 1.2, 7 + i * 1.2) * 0.9; if (u > 0) rider(r, u, lt); });
  A.work('kai', X0 - 80, FLOOR, 1.0, lt, { expr: 'neutral', look: 0.6 }); }); vignette(0.5); dayTag('STEP 0', lt); }, [['rumble', 0, 0.3], ['rumble', 4, 0.3]]);
// they ride past laughing; Kai takes the first step
add(8, (lt) => { const s = lerp(0, 1.6, sm(prog(lt, 3.5, 7.5))); camFollow(lerp(700, 900, sm(lt / 8)), FLOOR - 220, 0.9, () => { stairsWorld(lt); RIDERS.forEach((r, i) => { const u = 0.08 + prog(lt, i * 0.8, 6 + i * 0.8) * 0.35; rider(r, u, lt, { cheer: true }); });
  if (lt < 3.5) A.work('kai', X0 - 60, FLOOR, 1.0, lt, { expr: 'determined', look: 0.5 }); else climber('kai', s, lt); }); vignette(0.5); dayTag('STEP ' + Math.floor(s), lt); }, [['laugh', 1.0, 0.6], ['punch', 4.4, 0.15], ['punch', 6.0, 0.15]]);
// step by step: the counter climbs slowly; the camera rises with him
add(9, (lt) => { const s = lerp(1.6, 4.6, prog(lt, 0, 9)); const [kx, ky] = [stepX(0) + (s - 0.5) * SW, groundAt(stepX(0) + (s - 0.5) * SW)]; camFollow(kx + 200, ky - 150, 0.85, () => { stairsWorld(lt); climber('kai', s, lt); RIDERS.forEach((r, i) => rider(r, 0.5 + i * 0.05 + lt * 0.01, lt)); }); vignette(0.5); dayTag('STEP ' + Math.floor(s), lt); },
  Array.from({ length: 6 }, (_, k) => ['punch', 0.8 + k * 1.4, 0.12]));
// the escalator breaks down and everyone slides back to the bottom; Kai watches, then keeps going
add(9, (lt) => { const brk = sm(prog(lt, 1.5, 2.4)); const s = 4.6 + sm(prog(lt, 6, 9)) * 0.9; const [kx, ky] = [stepX(0) + (s - 0.5) * SW, groundAt(stepX(0) + (s - 0.5) * SW)]; camFollow(kx + 100, ky - 120, lerp(0.8, 0.6, sm(prog(lt, 1.5, 3))), () => { stairsWorld(lt, { broken: brk, lit: 0 });
  RIDERS.forEach((r, i) => { const u = lt < 2.4 ? 0.55 + i * 0.05 : Math.max(0, 0.55 + i * 0.05 - (lt - 2.4) ** 1.6 * 0.12); const x = lerp(X0 - 260, X0 - 260 + N * SW, u); const g = lerp(FLOOR, FLOOR - N * SH, u) - 50; if (u > 0) M.figure({ spec: r, hip: [x, g - 90], ground: g, s: 0.8, footL: [x - 60, g - 30], footR: [x - 40, g - 10], lean: -40, armL: [150, 30], armR: [130, 20], expr: 'shock' }); else M.sit(r, X0 - 300 + i * 70, FLOOR, 0.8, lt, { seat: FLOOR - 40, tilt: 20, expr: 'sad' }); });
  if (lt > 1.5 && lt < 2.6) for (let i = 0; i < 8; i++) circle(X0 + 200 + rnd(i + Math.floor(lt * 20)) * 600, FLOOR - 300 - rnd(i) * 300, 4, '#ffd43b');
  if (lt < 6) A.work('kai', kx, ky, 1.0, lt, { flip: lt > 2.4 && lt < 5, expr: lt > 2.4 ? 'worried' : 'determined', look: 0.5 }); else climber('kai', s, lt); }); vignette(0.5); dayTag('STEP ' + Math.floor(s), lt); },
  [['boom', 1.6, 0.5], ['error', 1.8, 1], ['rumble', 2.4, 0.6]]);
// a slip: he slides back two steps, sits for a moment, gets up
add(8, (lt) => { const slip = 1.4; const s = lt < slip ? 5.5 + lt * 0.3 : Math.max(3.9, 5.9 - (lt - slip) * 4); const [kx, ky] = [stepX(0) + (s - 0.5) * SW, groundAt(stepX(0) + (s - 0.5) * SW)]; camFollow(kx + 120, ky - 140, 0.9, () => { stairsWorld(lt, { broken: 1 });
  if (lt < slip) climber('kai', s, lt); else if (lt < 3) M.figure({ spec: 'kai', hip: [kx, ky - 70], ground: ky, s: 1.0, footL: [kx + 60, ky - 10], footR: [kx + 80, ky - 20], lean: -30, armL: [150, 10], armR: [120, 10], expr: 'shock' });
  else if (lt < 5.5) M.sit('kai', kx, ky, 1.0, lt, { seat: ky - 50, lean: 20, tilt: 24, expr: 'sad' }); else M.transition(lt, 5.5, 0.5, () => M.sit('kai', kx, ky, 1.0, lt, { seat: ky - 50, lean: 20, tilt: 24, expr: 'sad' }), () => A.work('kai', kx, ky, 1.0, lt, { expr: 'determined', look: 0.6 })); }); vignette(0.55); dayTag('STEP ' + Math.floor(s), lt, '#ff6b6b'); },
  [['punch', 1.4, 0.4], ['punch', 1.8, 0.3], ['punch', 2.2, 0.3], ['heartbeat', 3.4, 0.5]], { fadeOut: 0.4 });
// ACT II: the real work, at night: learning to edit, step by step
add(8, (lt) => { cam(lt, 8, 1.08, 1.0, 1000, 560, () => { room({ wx: 1500, sky: '#060a18' }); WL.typingAt('kai', 700, lt, () => timelineScreen(lt), { glow: 'rgba(200,120,255,0.18)' }); vignette(); }); dayTag('NIGHT 1', lt, GREEN); }, [['typing', 0.3, 0.5, 7]], { music: 'drive' });
add(8, (lt) => { const pub = 2.2; const zero = lt > 3.0; cam(lt, 8, 1.06, 1.14, 1060, 540, () => { room({ wx: 1500, sky: '#060a18' }); desk(1020); chair(760);
  laptopAt(1080, 680, 0.42, () => { if (lt < pub + 0.3) { presetsCover(); const pr = sm(prog(lt, pub - 0.4, pub)) * (1 - sm(prog(lt, pub + 0.1, pub + 0.3))); card(200, 280 + pr * 4, 240, 70, '#2f9e44', 18); T('PUBLISH  $29', 320, 316 + pr * 4, 28, '#ffffff', { spacing: 2 }); } else { screen('#f8f9fa'); T('SALES', 320, 130, 44, '#868e96', { spacing: 8 }); T('0', 320, 240, 150, RED); } });
  const tap = sm(prog(lt, pub - 0.6, pub - 0.1)) * (1 - sm(prog(lt, pub + 0.1, pub + 0.5))); M.sit('kai', 770, FLOOR, 1.05, lt, { seat: 745, lean: zero ? lerp(10, -6, sm(prog(lt, 3, 3.8))) : 12, handL: [950, 668], handR: [lerp(990, 1080, tap), lerp(668, 640, tap)], elbow: -1, expr: zero ? (lt > 5.5 ? 'determined' : 'sad') : 'hopeful', look: 0.4 }); vignette(); }); dayTag('NIGHT 60', lt, GREEN); },
  [['send', 2.2, 0.2], ['heartbeat', 3.2, 0.5]]);
// first sale: back on the stairs, the first step lights up green
add(8, (lt) => { const sale = 1.6; const lit = lt > sale + 1 ? 1 : 0; camFollow(stepX(0) + 300, FLOOR - 200, 0.8, () => { stairsWorld(lt, { broken: 1, lit }); const r = A.work('kai', stepX(3), stepTop(3), 1.0, lt, { expr: lt > sale ? 'happy' : 'determined', handR: lt > sale && lt < sale + 2 ? [stepX(3) + 30, stepTop(3) - 190] : undefined, prop: lt > sale && lt < sale + 2 ? 'phone' : undefined, look: lit ? -0.6 : 0.3 }); });
  if (lt > sale) at(960, 150, pop(lt, sale), () => { card(-330, -70, 660, 140, '#ffffff', 30); circle(-250, 0, 40, '#2f9e44'); T('$', -250, 4, 44, '#ffffff'); T('New sale!', -40, -22, 38, '#16161a', { align: 'left' }); T('Edit Presets  +$29', -40, 24, 28, '#2f9e44', { align: 'left', weight: 800 }); }); vignette(0.5); dayTag('SALES 1', lt, GREEN); },
  [['buzz', 1.6, 0.33], ['notif', 1.8, 0.33], ['cash', 2.6, 0.6], ['chime', 2.7, 0.2]]);
// sales come in and the steps light up one after another as he climbs; the camera rises with him
add(14, (lt) => { const k = prog(lt, 0, 13.5); const s = lerp(3.5, N - 0.5, k); const lit = Math.min(N, Math.floor(lerp(1, N + 1, k))); const sales = Math.round(lerp(1, 1590, k ** 1.6)); const [kx, ky] = [stepX(0) + (s - 0.5) * SW, groundAt(stepX(0) + (s - 0.5) * SW)];
  camFollow(kx + 150, ky - 160, 0.8, () => { stairsWorld(lt, { broken: 1, lit }); climber(s > 9 ? 'kai2' : 'kai', s, lt, { expr: 'happy' }); const ph = (lt * 1.3) % 1; if (ph < 0.5) L.coin(kx + 40, ky - 260 - ph * 160, 18, ph * 10); }); vignette(0.45);
  dayTag('SALES ' + sales.toLocaleString('en-US'), lt, GREEN); }, Array.from({ length: 12 }, (_, k) => ['punch', 0.6 + k * 1.1, 0.1]).concat([['counter', 0, 0.2, 13.5], ['riser', 12.2, 0.7]]));
// the door at the top opens; light floods out
add(8, (lt) => { const open = sm(prog(lt, 2.0, 3.6)); const dx = X0 + N * SW; const dy = stepTop(N - 1); camFollow(dx + 40, dy - 120, lerp(0.9, 1.15, sm(lt / 8)), () => { stairsWorld(lt, { broken: 1, lit: N, open });
  if (lt < 2.0) A.work('kai2', dx - 60, dy, 1.0, lt, { handR: [dx + 130, dy - 150], expr: 'determined' }); else if (lt < 5) A.work('kai2', dx - 60, dy, 1.0, lt, { expr: 'shock', look: 0.6 }); else M.walk('kai2', lerp(dx - 60, dx + 80, sm(prog(lt, 5, 7.5))), dy, 1.0, { expr: 'happy' }); });
  if (open > 0) { c().fillStyle = `rgba(255,240,200,${0.6 * prog(lt, 6, 8)})`; c().fillRect(0, 0, W, H); } dayTag('STEP ' + N, lt, GREEN); }, [['riser', 1.6, 0.6], ['boom', 3.0, 0.3], ['chime', 3.4, 0.25]], { fadeOut: 0.5 });
// ACT III
add(9, (lt) => WL.sunriseScene(lt, 9, 'DAY 400', 46110, 'from one $29 preset pack'), [['counter', 4.2, 0.2, 2.2], ['chime', 6.4, 0.2]], { music: 'warm', fadeIn: 0.6 });
add(8, (lt) => cam(lt, 8, 1.04, 1.12, 1100, 620, () => { room({ wx: 1500, sky: '#6d9eea', moon: false, inner: '#3a3f52', outer: '#141620', floor: '#1a1c26' }); glow(1650, 320, 400, 'rgba(255,220,150,0.3)'); WL.typingAt('kai2', 700, lt, () => timelineScreen(lt), { expr: 'happy', glow: 'rgba(200,120,255,0.18)' }); vignette(0.35); }), [['typing', 0.5, 0.3, 6]]);
add(6, (lt) => WL.strikeScene(lt, 'SHORTCUTS', 'STEPS.'), [['slam', 1.4, 0.45], ['boom', 2.5, 0.45]]);
add(10, (lt) => cam(lt, 10, 1.0, 1.05, 960, 540, () => WL.guideScene(lt, 'What could you teach, step by step?')), [['chime', 0.6, 0.2], ['chime', 3.6, 0.2]], { fadeOut: 1.2 });

const F = WL.film(S); const at0 = (m) => S.find((s) => s.music === m).start;
module.exports = { ...F, music: [['music-intro-tense', 0.3], ['music-drive', at0('drive')], ['music-warm', at0('warm')]], clip: [at0('warm') - 21, 20] };
