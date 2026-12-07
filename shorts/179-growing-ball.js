// CAN 8 BALLS BREAK OUT BEFORE 1 BALL THAT GROWS? A bigger ball has less room, so it hits the walls more often. 1 hit = 1 HP.
const { duel } = require('./race/duel');
module.exports = duel({ title: ['CAN 8 BALLS BREAK OUT', 'BEFORE 1 BALL THAT GROWS?'], winner: 1, margin: 0.015, pitch: [1400, 700],
  sides: [{ name: '8 BALLS', sub: 'STAY SMALL', color: ['#38bdf8', '#075985'], stat: 'balls', arena: { size: 400, r: 8, balls: 8, speed: 350, seed: 3 } },
    { name: '1 BALL', sub: 'GROWS EVERY BOUNCE', color: ['#f87171', '#991b1b'], stat: 'size', arena: { size: 400, r: 8, balls: 1, speed: 350, grow: 1.02, seed: 7 } }] });
