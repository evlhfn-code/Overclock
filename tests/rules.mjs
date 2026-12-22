// The rules without a screen: every card can run on every kind of board, and an old save loads. node tools/run.mjs tests/rules.mjs
import { Core, fresh } from '../clock/core.js';
import { RUN, FIN } from '../clock/more.js';
import { CARDS } from '../clock/data.js';
import { merge } from '../shared/util.js';
import { fmt, p10 } from '../shared/num.js';
import fs from 'fs';
const s = fresh(), c = new Core(s); s.board.id = 'proto'; s.board.seed = 5; let bad = 0;
for (const k of CARDS) { if (!RUN[k.id]) { console.log('no run for', k.id); bad++; } }
CARDS.forEach((k, i) => (s.cards[k.id] = 1 + i % 9)); c.recalc();
for (const k of CARDS) { s.board.cards = Array(12).fill(null); s.board.cards[5] = k.id; s.board.cards[6] = 'fan'; s.board.cards[9] = 'gfx'; c.recalc(); c.T = 85; c.flow = 50; for (let i = 0; i < 40; i++) { const p = c.runPlan({ sync: 12, cat: 1, packets: 2 }); if (!(p.sec >= 0 && p.mul >= 0 && isFinite(p.L))) { console.log('BAD', k.id, p.sec, p.mul); bad++; break; } } const d = RUN[k.id].d(c.power[5], s); if (/NaN|undefined/.test(d)) { console.log('text', k.id, d); bad++; } }
for (const q of [null, 'haunted', 'left', 'echo', 'half', 'plated']) { s.board.q = q; s.board.cards = Array(12).fill(null); c.recalc(); const t = Date.now(); c.autofit('both'); const ms = Date.now() - t, a = c.runPlan({ sync: 10, packets: 1 }); c.autofit('run'); const r = c.runPlan({ sync: 10 }); console.log(q, 'slots', c.grid.filter(Boolean).length, 'filled', c.filled, 'fit ms', ms, '| both', a.sec.toFixed(0) + 's x' + a.mul.toFixed(1), 'steps', a.steps.length, '| run', r.sec.toFixed(0) + 's x' + r.mul.toFixed(1), 'fired', r.fired, '|', r.steps.slice(0, 4).map(z => z.id + ':' + z.out.map(o => o[0] + (typeof o[1] === 'number' ? o[1].toFixed(1) : o[1])).join('/')).join(' ')); }
// an old save must load
const old = JSON.parse(JSON.stringify({ v: 1, t: 5000, stage: 3, data: '1e9', cards: { fan: 3 }, si: { n: 4, tot: '500' }, board: { id: 'beige', seed: 9, cards: Array(12).fill(null) }, tut: { hi: 1 } })); const m = merge(fresh(), old), oc = new Core(m); oc.tick(1); console.log('old save ok', m.p.lv, m.board.id, m.board.q, m.hw.keyb, m.p.cans, 'data', fmt(m.data)); console.log('bad', bad, 'perSec', fmt(c.perSec('active')), fmt(c.perSec('auto')));
process.exit(bad ? 1 : 0);
