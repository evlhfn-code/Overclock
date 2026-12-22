// Players for Night Shift. node tools/run.mjs sim/night.mjs n=200 skill=bad|mid|good kit=dale
// A player for Night Shift: tries every purchase and order it can think of and keeps the best one
import { Night, MODES, TOOLS, need, TUNE, LAST } from '../clock/night.js';
const args = Object.fromEntries(process.argv.slice(2).map(a => a.split('='))); const N = +(args.n || 200), skill = args.skill || 'good'; for (const k in TUNE) if (args[k]) TUNE[k] = +args[k];
const mul = seed => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const est = (g, k = 14) => { const r = mul(7), ph = g.ph, job = g.job; g.ph = 'job'; g.job = job || { rule: null, burnt: [], dead: [], T: 36, tries: 4 }; let s = 0; for (let i = 0; i < k; i++) s += Math.log(1 + g.plan(0, r).sum); g.ph = ph; g.job = job; return s / k; };
const arrange = (g, k = 60) => { let b = est(g), L = g.open; for (let i = 0; i < k; i++) { const a = L[Math.floor(g.rnd() * L.length)], c = L[Math.floor(g.rnd() * L.length)]; if (!g.move(g.cards[a] ? a : c, g.cards[a] ? c : a)) continue; const v = est(g); if (v < b - 1e-9) { g.move(g.cards[c] ? c : a, g.cards[c] ? a : c); } else b = v; } return b; };
const clone = g => { const q = new Night(g.save(), g.rnd); return q; };
// somebody who reads the cards but does no sums: seconds first, × last, buys what it can, opens slots when full
const MULT = new Set(['sound', 'gfx', 'modem', 'volt', 'turbo', 'rgb', 'clock2', 'ai', 'fuse', 'sub', 'laser', 'lotto', 'neon', 'dice', 'solar', 'mic']), COPY = new Set(['capt', 'mirror', 'raid', 'tape', 'router', 'usb', 'chipz']);
const tidy = g => { const L = g.open.slice().sort((a, b) => a - b), C = Object.values(g.cards).sort((a, b) => ((a.id === 'punch' ? -2 : a.id === 'sub' ? 9 : MULT.has(a.id) ? 2 : COPY.has(a.id) ? 1 : 0) - (b.id === 'punch' ? -2 : b.id === 'sub' ? 9 : MULT.has(b.id) ? 2 : COPY.has(b.id) ? 1 : 0))); g.cards = {}; C.forEach((c, i) => (g.cards[L[i]] = c)); };
function shop(g) {
  if (skill === 'mid') { for (let t = 0; t < 9; t++) { let did = 0; for (let i = 0; i < 5; i++) { const o = g.shelf[i]; if (!o || g.price(o) > g.cash) continue; if (o.k === 'card') { if (g.has(o.id) >= 0 || g.free().length) { if (!g.buy(i).no) did = 1; } } else if (TOOLS[o.id].on) { if (g.rnd() < 0.5) { const k = Object.keys(g.cards).map(Number); if (!g.buy(i, k[Math.floor(g.rnd() * k.length)]).no) did = 1; } } else if (g.rnd() < 0.3) { if (!g.buy(i).no) did = 1; } } if (!g.free().length && g.slotCost <= g.cash) { g.addSlot(); did = 1; } if (!did) { if (g.cash >= g.rr + 3 && g.rnd() < 0.5) g.reroll(); else break; } } tidy(g); return; }
  if (skill === 'bad') { for (let i = 0; i < 5; i++) if (g.rnd() < 0.7) g.buy(i, g.rnd() < 0.5 ? +Object.keys(g.cards)[0] : -1); if (g.rnd() < 0.5) g.addSlot(); return; }
  for (let t = 0; t < 12; t++) {
    const base = est(g); let best = null, bv = 0.012; for (let i = 0; i < 5; i++) { const o = g.shelf[i]; if (!o || g.price(o) > g.cash) continue; const tg = o.k === 'tool' ? (TOOLS[o.id].on ? Object.keys(g.cards).map(Number) : [-1]) : g.has(o.id) >= 0 ? [-1] : g.free().length ? [-1] : Object.keys(g.cards).map(Number);
      for (const j of tg) { const q = clone(g); if (o.k === 'card' && g.has(o.id) < 0 && !g.free().length) { if (!q.sell(j)) continue; } const r = q.buy(i, j); if (r.no) continue; let v; if (o.k === 'tool' && !TOOLS[o.id].on) v = { coffee: 0.2, soda: 0.22, tape: 0.12, treat: 0.05, ice: 0.06, coupon: 0.08, crate: 0.3 }[o.id]; else v = arrange(q, 10) - base; v /= g.price(o); if (v > bv) { bv = v; best = [i, j]; } } }
    const sl = g.slotCost, room = g.free().length; if (!room && sl <= g.cash && (0.3 / sl > bv)) { g.addSlot(); continue; }
    if (best) { const o = g.shelf[best[0]]; if (o.k === 'card' && g.has(o.id) < 0 && !g.free().length) g.sell(best[1]); g.buy(best[0], best[1]); arrange(g, 12); continue; }
    if (g.cash >= g.rr + 6 && g.rr < 4) { g.reroll(); continue; } break;
  } arrange(g, 50);
}
function play(seed) {
  const g = new Night(null, mul(seed), args.kit || 'dale'); let runs = 0; for (;;) {
    shop(g); g.next(); if (skill === 'good') arrange(g, 30); let out;
    (LOG[g.n] = LOG[g.n] || []).push(est(g) / Math.LN10); do { const J = g.job, left = J.need - J.got, tr = J.tries; let m = 0; if (skill === 'bad') m = Math.floor(g.rnd() * 3); else { const e = Math.exp(est(g)); const val = q => { const p = 1 - g.risk(q), hit = e * MODES[q].m; return hit >= left ? p * 3 + (tr > 1 ? 0.5 : 0) : p * Math.min(1, hit * 1.0 / left * tr) - (1 - p) * 0.25 * (tr < 2 ? 0 : 1); }; const L = [0, 1, 2].filter(q => !(g.rule.nosafe && q === 0)); m = L.sort((a, b) => val(b) - val(a))[0]; } if (g.rule.nosafe && m === 0) m = 1; out = g.resolve(m, g.plan(m)); runs++; } while (!out.done && !out.fail);
    if (out.fail) return { n: g.n, runs, top: g.top, cards: Object.values(g.cards).length, cash: g.cash, rule: g.job.rule, k: Object.values(g.cards).map(c => c.id + c.lv + (c.f ? 'f' + c.f : '')) }; if (g.n >= +(args.cap || 40)) return { n: g.n, runs, top: g.top, cards: Object.values(g.cards).length, cash: g.cash, rule: 'CAP', k: [] }; g.shop();
  }
}
const LOG = []; const t0 = Date.now(), L = []; for (let i = 0; i < N; i++) L.push(play(1000 + i + (+args.seed || 0))); L.sort((a, b) => a.n - b.n); const q = p => L[Math.floor((L.length - 1) * p)].n, av = k => (L.reduce((a, r) => a + r[k], 0) / L.length).toFixed(1);
console.log(skill, 'customers p10/50/90/max', q(0.1), q(0.5), q(0.9), q(1), 'mean', av('n'), 'sunrise', (L.filter(r => r.n >= LAST).length / L.length * 100).toFixed(1) + '%', 'runs', av('runs'), 'cards', av('cards'), 'cash', av('cash'), 'top', L[L.length - 1].top.toExponential(1), 'ms', Date.now() - t0);
const hist = {}; for (const r of L) hist[r.n] = (hist[r.n] || 0) + 1; console.log(JSON.stringify(hist)); const rl = {}; for (const r of L) rl[r.rule] = (rl[r.rule] || 0) + 1; console.log(JSON.stringify(rl)); if (args.show) console.log(L.slice(-3).map(r => r.k.join(' ')).join('\n'));

if (args.log) console.log(LOG.map((a, i) => { a.sort((x, y) => x - y); return i + ':' + a[Math.floor(a.length * 0.2)].toFixed(1) + '/' + a[Math.floor(a.length * 0.5)].toFixed(1) + '/' + a[Math.floor(a.length * 0.8)].toFixed(1) + '(' + Math.log10(need(i)).toFixed(1) + ')'; }).join(' '));
