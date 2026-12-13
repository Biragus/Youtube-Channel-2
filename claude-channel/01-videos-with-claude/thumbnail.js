// Thumbnails for video 01 -> out/thumbnail-a.png ("THE LAZY WAY").
// One big generic revenue dashboard (no platform logo). The words sit inside the chart, top left,
// above the flat start of the line, which only climbs once it is past the text.
const path = require('path');
const K = require('../../engine/kit');
const { render } = require('../../engine/thumb');

const L = 70, R = 1850, TOP = 40, BOT = 1040; // card
const CL = 150, CR = 1770, CB = 980, CH = 540; // chart area
const PTS = [0.04, 0.06, 0.05, 0.08, 0.07, 0.1, 0.12, 0.15, 0.24, 0.36, 0.5, 0.66, 0.82, 0.97];

function scene(line1, line2, col2) {
  return () => {
    const c = K.ctx();
    K.bg('#14301f', '#05080a', 960, 540, 1300);
    K.card(L + 16, TOP + 22, R - L, BOT - TOP, 'rgba(0,0,0,0.45)', 40);
    K.card(L, TOP, R - L, BOT - TOP, '#ffffff', 40);
    c.save(); c.beginPath(); c.roundRect(L, TOP, R - L, BOT - TOP, 40); c.clip();
    // stat tabs across the top, revenue selected: reads as a channel analytics page without any logo
    const TABS = [['Views', '1.4M', '▲ 280%'], ['Watch time (hours)', '96.2K', '▲ 241%'], ['Subscribers', '+18.6K', '▲ 355%'], ['Estimated revenue', '$27,480', '▲ 312%']];
    const tw = (CR - CL + 60) / 4;
    TABS.forEach(([lab, val, up], i) => {
      const x0 = CL - 30 + i * tw, on = i === 3;
      if (on) { K.card(x0, TOP, tw, 300, '#f3f6fb', 0); c.fillStyle = '#065fd4'; c.fillRect(x0, TOP + 294, tw, 8); }
      K.T(lab, x0 + 30, 125, 36, '#5f6368', { weight: 700, align: 'left' });
      K.T(val, x0 + 26, 210, on ? 96 : 84, '#0d0f16', { weight: 900, align: 'left' });
      K.T(up, x0 + 30, 290, 34, '#188038', { weight: 800, align: 'left' });
      if (i) { c.fillStyle = '#e3e5e8'; c.fillRect(x0, TOP + 40, 3, 220); }
    });
    c.fillStyle = '#e3e5e8'; c.fillRect(L, TOP + 302, R - L, 3);
    // chart
    const X = (i) => CL + (i / (PTS.length - 1)) * (CR - CL); const Y = (v) => CB - v * CH;
    c.strokeStyle = '#eceef1'; c.lineWidth = 3;
    for (let g = 0; g < 4; g++) { c.beginPath(); c.moveTo(CL, CB - g * (CH / 3)); c.lineTo(CR, CB - g * (CH / 3)); c.stroke(); }
    const grad = c.createLinearGradient(0, CB - CH, 0, CB); grad.addColorStop(0, 'rgba(52,168,83,0.45)'); grad.addColorStop(1, 'rgba(52,168,83,0.02)');
    c.beginPath(); c.moveTo(X(0), CB); PTS.forEach((v, i) => c.lineTo(X(i), Y(v))); c.lineTo(X(PTS.length - 1), CB); c.closePath(); c.fillStyle = grad; c.fill();
    c.beginPath(); PTS.forEach((v, i) => (i ? c.lineTo(X(i), Y(v)) : c.moveTo(X(i), Y(v))));
    c.strokeStyle = '#34a853'; c.lineWidth = 16; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke();
    const ex = X(PTS.length - 1), ey = Y(PTS[PTS.length - 1]); K.circle(ex, ey, 24, '#34a853'); K.circle(ex, ey, 11, '#ffffff');
    c.restore();
    // the words on one line, on a dark rounded backdrop, above the flat start of the line
    const size = 140, w1 = K.textWidth(line1 + ' ', size, false, 2), w = w1 + K.textWidth(line2, size, false, 2), bx = CL - 10, by = 545;
    c.save(); c.shadowColor = 'rgba(0,0,0,0.35)'; c.shadowBlur = 30; c.shadowOffsetY = 12; K.card(bx, by - 105, w + 80, 210, '#0d0f16', 34); c.restore();
    K.T(line1 + ' ', bx + 40, by + 4, size, '#ffffff', { weight: 900, align: 'left', spacing: 2 });
    K.T(line2, bx + 40 + w1, by + 4, size, col2, { weight: 900, align: 'left', spacing: 2 });
  };
}
render(path.join(__dirname, 'out', 'thumbnail-a.png'), scene('THE', 'LAZY WAY', '#ff8a3d'));
