// CAN 300 BALLS BREAK OUT BEFORE 1 BALL THAT GROWS EVERY BOUNCE? (bigger balls hit harder)
const { duel } = require('./race/duel');
module.exports = duel({ title: ['CAN 300 BALLS BREAK OUT', 'BEFORE 1 BALL THAT GROWS?'], warp: 2.6, winner: 1, margin: 0.06, target: 28, pitch: [1400, 700],
  sides: [{ name: '300 BALLS', sub: 'STAY SMALL', color: ['#38bdf8', '#075985'], stat: 'balls', arena: { size: 400, r: 7, balls: 300, speed: 500, seed: 3 } },
    { name: '1 BALL', sub: 'GROWS EVERY BOUNCE', color: ['#f87171', '#991b1b'], stat: 'size', arena: { size: 400, r: 6, balls: 1, speed: 250, grow: 1.015, seed: 7 } }] });
