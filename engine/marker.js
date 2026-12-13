// Marker look: draws anything (a character, a prop) with thick black outlines and the colour laid
// slightly off the line, like a drawing outlined in black marker and coloured in by hand.
//   marker(ctx, () => who(BERRY, {...}), { width: 6, offset: [3, 2] })
// It wraps the context's fill and stroke for the duration of fn: every solid fill gets a black
// outline, and every thick coloured stroke (arms, legs, neck) gets a wider black stroke under it.
const INK = '#141416';
function solid(style) { return typeof style === 'string' && !style.startsWith('rgba') && style !== 'transparent'; }
function marker(ctx, fn, o = {}) {
  const width = o.width ?? 6; const [ox, oy] = o.offset ?? [3, 2]; const skip = new Set((o.skip ?? []).map((s) => s.toLowerCase()));
  const fill = ctx.fill.bind(ctx); const stroke = ctx.stroke.bind(ctx);
  ctx.fill = (...a) => {
    const fs = ctx.fillStyle; if (!solid(fs) || skip.has(String(fs).toLowerCase())) return fill(...a);
    ctx.save(); ctx.translate(ox, oy); fill(...a); ctx.restore(); // the colour, a little off the line
    ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = width; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; stroke(); ctx.restore();
  };
  ctx.stroke = (...a) => {
    const ss = ctx.strokeStyle; if (ctx.lineWidth >= 10 && solid(ss) && String(ss).toLowerCase() !== INK) { ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth += width * 2; stroke(...a); ctx.restore(); }
    return stroke(...a);
  };
  const { DETAIL } = require('./characters'); DETAIL.marker = true;
  try { fn(); } finally { DETAIL.marker = false; ctx.fill = fill; ctx.stroke = stroke; delete ctx.fill; delete ctx.stroke; }
}
module.exports = { marker };
