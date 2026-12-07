// CAN 10 BALLS BREAK OUT BEFORE 1 BALL THAT DOUBLES IN SIZE EVERY BOUNCE? Once it fills the cage it has almost no room,
// so it hits the walls constantly. 1 hit = 1 HP.
const { duel } = require('./race/duel');
module.exports = duel({ title: ['CAN 10 BALLS BREAK OUT', 'BEFORE 1 BALL ×2 BIGGER?'], winner: 1, margin: 0.015, pitch: [1400, 520],
  sides: [{ name: '10 BALLS', sub: 'STAY SMALL', color: ['#38bdf8', '#075985'], stat: 'balls', arena: { size: 400, r: 8, balls: 10, speed: 200, seed: 3 } },
    { name: '1 BALL', sub: '×2 SIZE EVERY BOUNCE', color: ['#f87171', '#991b1b'], stat: 'size', arena: { size: 400, r: 3, balls: 1, speed: 100, grow: 2, maxFrac: 0.49, seed: 7 } }] });
