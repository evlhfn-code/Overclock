// Secret pairs: each one fires, says what it does and is found exactly once. node tools/run.mjs tests/pairs.mjs
import { Core, fresh, PAIR } from '../clock/core.js';
import { Play } from '../clock/play.js';
import { ACH } from '../clock/data.js';
import { PAIRS, PAIRF, RUN } from '../clock/more.js';
const ids = ACH.map(a => a[0]); console.log('awards', ids.length, 'unique', new Set(ids).size);
let ok = 0, bad = 0, wrong = 0; const no = (...a) => { wrong++; console.log(...a); };
for (let k = 0; k < 400; k++) { const s = fresh(); s.board.seed = 1 + Math.floor(Math.random() * 1e6); const c = new Core(s), p = new Play(c); p.box(0); p.openBox(0); p.box(0); p.openBox(0); const B = s.board.cards; const d = c.duos(1); if (d.some(x => x[0].id === 'scene')) ok++; else { bad++; if (bad < 3) console.log(B, c.grid); } if (new Set(B.filter(Boolean)).size !== B.filter(Boolean).length) no('DUPE', B); }
console.log('first pair seated', ok, 'missed', bad);
// every pair: fires, says what it does, is found once
for (const u of PAIRS) { const s = fresh(); s.board = { id: 'proto', seed: 5, q: null, cards: Array(12).fill(null) }; s.cards = { [u.a]: 3, [u.b]: 3, usb: 1 }; const c = new Core(s), p = new Play(c); const L = []; for (let i = 0; i < 12; i++) if (c.grid[i] && c.grid[i + 1] && i % 4 < 3) L.push(i); s.board.cards[L[0]] = u.a; s.board.cards[L[0] + 1] = u.b; c.recalc(); if (c.links.length) no('known too early', u.id); let got = []; p.on((k, d) => k === 'pair' && got.push(d)); p.chg = 1; const plan = p.startRun(); const st = plan.steps.find(x => x.duo); if (!st && !plan.stop) no('no step', u.id); p.endRun(plan); if (got.length !== 1 && !plan.stop) no('not found', u.id, got); if (c.links.length !== 1 && !plan.stop) no('no link', u.id); const t = PAIRF[u.k].d(2); if (/undefined|NaN/.test(t)) no('text', t); p.chg = 1; const p2 = p.startRun(); p.endRun(p2); if (got.length > 1) no('twice', u.id); }
console.log('pairs checked', PAIRS.length); console.log(PAIRS.slice(0, 8).map(u => u.name + ': ' + PAIRF[u.k].d(2)).join('\n'));
process.exit(wrong || bad ? 1 : 0);
