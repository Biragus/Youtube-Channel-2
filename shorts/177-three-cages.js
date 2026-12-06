// CAN 1 DOUBLING BALL BREAK 3 CAGES BEFORE 1,000 BALLS BREAK 1?
const { duel } = require('./race/duel');
module.exports = duel({ title: ['CAN 1 BALL BREAK 3 CAGES', 'BEFORE 1,000 BALLS BREAK 1?'], warp: 1.5, winner: 1, margin: 0.06, target: 24, pitch: [1500, 820],
  sides: [{ name: '1,000 BALLS', sub: 'ONE CAGE', color: ['#a3e635', '#3f6212'], stat: 'balls', arena: { size: 400, r: 5, balls: 1000, speed: 300, seed: 3 } },
    { name: '1 BALL', sub: 'DOUBLES EVERY BOUNCE', color: ['#c084fc', '#6b21a8'], stat: 'balls', layerFrac: [0.08, 0.22, 0.7], arena: { r: 6, balls: 1, speed: 120, clone: 1, seed: 5, layers: [{ size: 160 }, { size: 280 }, { size: 400 }] } }] });
