import { D, ZERO, lg, p10, bulk, clamp } from '../shared/num.js';
import { Fx } from '../shared/fx.js';
import { rng, pick, shuffle } from '../shared/util.js';
import { KEYS, BENCH, HARD, PROGS, BIOS, BOARDS, CARDS, KERN, DAEMONS, VIRUS, GATES, ARCH, ADS, ERRORS, ACH } from './data.js';

export const byId = a => Object.fromEntries(a.map(x => [x.id, x]));
export const HW = byId(HARD), NODE = byId(BIOS), BOARD = byId(BOARDS), CARD = byId(CARDS), KER = byId(KERN), DMN = byId(DAEMONS), VIR = byId(VIRUS), GATE = byId(GATES), ARC = byId(ARCH);
const Z = () => D(0);
export const THRG = 4.5;
export const TUNE = { bang: 10, bangD: 8, hd: 48, hdD: 14, ob: 98, obD: 60, bench: 24, bangS: 9, hdS: 3.3, softP: 0.75, age: 300, ageX: 16, hdAge: 1800, hdX: 16, obAge: 14400, obX: 10, dragS: 32, dragP: 0.79, pDM: 1, pDMd: 0.4, pStr: 6, pStrD: 2, pStrM: 0.5, amb: 22 };
const ripe = (x, max, p = 1.15) => max * Math.pow(Math.min(1, x), p);
const soft = (x, s, p) => (x <= s ? x : s * Math.pow(x / s, p));

export const makeBoard = (id, seed) => ({ id, seed, cards: Array(12).fill(null) });
export const fresh = () => ({
  v: 1, t: 0, made: Date.now(), seen: Date.now(),
  data: D(15), run: Z(), eon: Z(), top: Z(), ever: Z(),
  stage: 0, boss: -1, age: 0, hw: Object.fromEntries(HARD.map(h => [h.id, 0])), prog: PROGS.map(() => 0),
  lever: 0.55, gov: true, target: 74, up: 0, dust: 0,
  si: { n: 0, run: 0, cur: Z(), tot: Z(), best: Z(), t: 0 }, bios: {}, board: makeBoard('flea', 7), offers: [], boards: {}, cards: {},
  ker: { n: 0, cur: Z(), tot: Z(), t: 0 }, kern: {}, threads: 0, dm: {},
  virus: null, viruses: {}, virusT: 0,
  qb: { n: 0, cur: Z(), tot: Z(), t: 0 }, gates: {}, arch: 'stock', archs: { stock: 1 },
  ads: ADS.map(() => 0), errs: ERRORS.map(() => 0), ach: {},
  st: { pkt: 0, pop: 0, crash: 0, turbo: 0, hot: 0, red: 0, up: 0, best: 0, obs: 0, swapT: 0 },
  auto: { hw: true, prog: true, swap: false, swapX: 2, bios: true, ker: true, board: 'ask', fit: true },
  buyN: 1, done: false, ng: 0, tut: {}, seenX: {}, set: { music: 0.7, sfx: 0.8, hap: 1, notation: 'short', calm: false, awake: true, quality: 'auto', silent: false },
});
const NB = i => { const r = [], x = i % 4, y = (i / 4) | 0; if (x > 0) r.push(i - 1); if (x < 3) r.push(i + 1); if (y > 0) r.push(i - 4); if (y < 2) r.push(i + 4); return r; };
export const neighbors = Array.from({ length: 12 }, (_, i) => NB(i));
// Slot layout for a board: which of the 12 places are live, and which are gold (x2) or hot (x1.6, a little heat).
export function layout(b, extra) {
  const def = BOARD[b.id], R = rng(b.seed * 7919 + 13), order = [], open = new Set([pick([5, 6], R)]);
  while (order.length < 12) { const a = [...open].filter(i => !order.includes(i)); const i = a.length ? a[Math.floor(R() * a.length)] : [...Array(12).keys()].find(k => !order.includes(k)); order.push(i); for (const n of neighbors[i]) open.add(n); }
  const n = Math.min(12, def.slots + extra), g = Array(12).fill(0), pg = 0.1 + def.tier * 0.05;
  order.forEach((i, k) => { const r = R(); if (k < n) g[i] = r < pg ? 2 : r < pg + 0.14 ? 3 : 1; });
  return g;
}
export const cardLevel = c => (c ? 1 + Math.floor(Math.log2(c) + 1e-9) : 0);
// Power of the card in slot i, given everything around it.
export function slotPower(i, grid, cards, lv) {
  const id = cards[i]; if (!id || !grid[i]) return 0; const c = CARD[id], nb = neighbors[i].filter(k => grid[k] && cards[k]);
  let p = lv(id) * (grid[i] === 2 ? 2 : grid[i] === 3 ? 1.6 : 1); const x = i % 4, y = (i / 4) | 0, rim = x === 0 || x === 3 || y === 0 || y === 2;
  if (c.rule === 'crowd') p *= 1 + 0.25 * nb.length; else if (c.rule === 'loner') p *= nb.length ? 1 : 2.5; else if (c.rule === 'twin') p *= 1 + 0.7 * nb.filter(k => CARD[cards[k]].fam === c.fam).length;
  else if (c.rule === 'rim') p *= rim ? 1.6 : 1; else if (c.rule === 'core') p *= rim ? 1 : 1.8; else if (c.rule === 'row') { let n = 0; for (let k = y * 4; k < y * 4 + 4; k++) if (k !== i && grid[k] && cards[k]) n++; p *= 1 + 0.15 * n; }
  for (const k of nb) if (CARD[cards[k]].rule === 'riser') p *= 1.4;
  return p;
}
const W = { data: 1, prog: 1, clock: 0.55, cool: 0.55, si: 1.1, tap: 0.03, pkt: 0.04, up: 0.2, edge: 0.18, turM: 0.05, turT: 0.02, tempo: 1.3 };

export class Core {
  constructor(s) { this.s = s; this.E = new Fx(KEYS); this.ls = []; this.autoT = 0; this.achT = 0; this.T = 40; this.theta = 0.5; this.down = 0; this.turbo = 0; this.charge = 0; this.spike = 0; this.spikeIn = 30; this.coh = 0; this.load = 0; this.flushCd = 0; this.recalc(); }
  on(f) { this.ls.push(f); }
  emit(k, d) { for (const f of this.ls) f(k, d); }

  recalc() {
    const s = this.s, E = this.E, v = E.v, vi = s.virus; E.reset();
    for (const h of HARD) if (h.fx && !(h.id === 'cool' && vi === 'fanless')) E.add(h.fx, s.hw[h.id]);
    if (vi !== 'root') for (const n of BIOS) { const l = s.bios[n.id]; if (l) E.add(n.fx, l); }
    E.add(BOARD[s.board.id].fx, 1);
    let ms = 0; for (const b of BOARDS) { const k = s.boards[b.id]; if (k) { E.add(b.m, k); if (k >= 5) ms++; } } this.mastered = ms;
    for (const d of KERN) { const l = s.kern[d.id]; if (l) E.add(d.fx, l); }
    for (const d of DAEMONS) { const l = s.dm[d.id]; if (l) E.add(d.fx, l); }
    let c = 0; for (const x of VIRUS) { const k = s.viruses[x.id]; if (k) { E.add(x.fx, k); c += k; } } this.cleaned = c;
    for (const g of GATES) { const l = s.gates[g.id]; if (l) E.add(g.fx, l); }
    E.add(ARC[s.arch].fx, 1);
    this.ads = s.ads.filter(Boolean).length; this.errs = s.errs.filter(Boolean).length; this.kinds = Object.keys(s.cards).length;
    this.museum = this.ads * 0.03 + this.errs * 0.06 + s.ads.filter(n => n >= 25).length * 0.03;
    E.addLog('data', Math.log10(1 + this.museum) + Object.keys(s.ach).length * Math.log10(1.03) + s.stage * Math.log10(2.5) + 3 * (s.ng || 0));
    const ld = lg(s.si.tot.add(1)), lm = lg(s.ker.tot.add(1)), ls = lg(s.qb.tot.add(1));
    E.addLog('data', 0.6 * ld + TUNE.pDM * lm + TUNE.pStr * ls); E.addLog('si', TUNE.pDMd * lm + TUNE.pStrD * ls); E.addLog('ker', TUNE.pStrM * ls);
    this.pool = { si: 0.6 * ld, ker: TUNE.pDM * lm, qb: TUNE.pStr * ls };
    // cards last: their strength depends on everything that says "card power"
    this.extra = Math.floor(v.slot); this.grid = layout(s.board, this.extra); this.cardM = Math.pow(10, v.card); this.power = Array(12).fill(0); this.filled = 0;
    if (vi !== 'empty') for (let i = 0; i < 12; i++) { if (!this.grid[i]) { continue; } const p = slotPower(i, this.grid, s.board.cards, this.lv) * this.cardM; if (p) { this.power[i] = p; this.filled++; E.add(CARD[s.board.cards[i]].fx, 1, p); if (this.grid[i] === 3) E.addLog('cool', Math.log10(0.95)); } }

    this.dragP = Math.min(0.97, TUNE.dragP + v.drag); this.exp = v.exp * (vi === 'slow' || vi === 'zip' ? 0.75 : 1); this.priceE = vi === 'price' || vi === 'zip' ? 1.4 : 1;
    this.tempo = Math.pow(10, v.tempo); this.crit = vi === 'blue' ? 70 : s.arch === 'liquid' ? 112 : 100; this.redAt = this.crit - 30;
    this.lF = v.clock; this.lC = v.cool + Math.log10(1.15); this.edgeB = v.edge; this.upB = v.up; this.upS = E.num('upS'); this.tapS = v.tap; this.pkt = vi === 'ads' ? 0 : v.pkt;
    this.turT = v.turT; this.turM = v.turM; this.govS = Math.min(1, v.gov); this.boot = E.num('boot'); this.offline = Math.min(1.5, v.offline); this.offH = v.offH; this.offers = Math.floor(v.offers); this.obsS = v.obs; this.benchS = E.num('bench');
    const ram = vi === 'empty' ? Math.min(10, s.hw.ram) : s.hw.ram, om = v.prog + v.data + Math.log10(1 + 0.15 * ram) + Math.floor(ram / 10) * Math.log10(2) + (vi === 'ads' ? Math.log10(0.5) : 0);
    let sum = p10(Math.log10(0.4) + om); this.pl = []; // the board always trickles a little, so nobody can get stuck at zero
    for (let i = 0; i < 8; i++) { const n = s.prog[i]; if (!n || (vi === 'worm' && i > 3)) { this.pl.push(ZERO); continue; } const x = p10(Math.log10(n * PROGS[i].out) + Math.floor(n / 25) * Math.log10(2) + om); this.pl.push(x); sum = sum.add(x); }
    this.LP = lg(sum); this.sum = sum; this._k = null;
  }
  lv = id => cardLevel(this.s.cards[id]);
  bendL(L) { const S = TUNE.dragS; return (L <= S ? L : S * Math.pow(L / S, this.dragP)) * (L > 0 ? this.exp : 1); }

  // --- heat. ratio: how far the top of the lever sits past what the cooler can take
  get ratio() { return Math.pow(10, clamp(this.lF - this.lC, -6, 6)) / (1 - 0.08 * this.s.dust); }
  settle(theta, load = 0) { return TUNE.amb + 78 * Math.pow(theta * this.ratio, 2) * (1 + load); }
  thetaFor(T, load = 0) { return clamp(Math.sqrt((T - TUNE.amb) / 78 / (1 + load)) / this.ratio, 0.02, 1); }
  edge(T) { const x = clamp((T - this.redAt) / (this.crit - 1 - this.redAt), 0, 1); return 1 + this.edgeB * x * x; }
  upMul(t = this.s.up) { return 1 + this.upB * (1 - Math.exp(-t * this.upS / 240)); }
  base(theta) { if (this.LP === -Infinity) return ZERO; return p10(this.bendL(this.LP + this.lF + Math.log10(Math.max(0.02, theta)))); }
  // Data per second right now
  rateNow() { if (this.down > 0) return ZERO; return this.base(this.theta).mul(this.edge(this.T) * this.upMul() * (this.turbo > 0 ? this.turM : 1)); }
  // Average for time away and for the balance simulation
  perSec(mode) {
    const act = mode === 'active', T = act ? this.crit - 6 : Math.min(this.s.target, this.crit - 12), th = this.thetaFor(T), ads = this.s.virus === 'ads';
    let m = this.edge(th >= 0.999 ? Math.min(T, this.settle(1)) : T) * this.upMul(act ? Math.min(900, this.s.si.t) : 1e9) * (act ? 0.985 : 0.9 + 0.1 * this.govS);
    m *= 1 + (ads ? 0 : ((act ? 0.8 : this.s.dm.net ? 0.45 : 0) * this.pkt + (act ? 1.4 : this.s.dm.net ? 0.7 : 0)) * this.tapS / 60);
    if (!ads) m *= 1 + (this.turM - 1) * (this.turT / (this.turT + 45)) * (act ? 1 : 0.6);
    if (this.s.qb.n) m *= 1 + (this.obsS / 60) * (act ? 1.6 : 0.7);
    return this.base(th).mul(m);
  }
  gain(d) { const s = this.s; s.data = s.data.add(d); s.run = s.run.add(d); if (s.run.gt(s.eon)) { s.eon = s.run; if (s.eon.gt(s.top)) { s.top = s.eon; if (s.top.gt(s.ever)) s.ever = s.top; } } }

  tick(dt, virt, eff = 1) {
    const s = this.s, g = dt * this.tempo * eff; s.t += dt; s.si.t += dt; s.ker.t += dt; s.qb.t += dt; s.age += g;
    if (virt) {
      this.gain(this.perSec(virt).mul(g)); s.up += dt; if (s.boss >= 0) this.bench(g, virt === 'active' ? 0.95 : 0.8);
      if (virt === 'active') { s.st.pkt += this.pkt * 0.8 * dt / 60; s.st.pop += 1.4 * dt / 60; s.st.red += dt * 0.8; }
    } else this.live(dt, g);
    this.benchCheck();
    if (s.virus) { s.virusT += dt; if (lg(s.run) >= this.virusGoal(s.virus)) this.cleanVirus(); else if (s.virus === 'bomb' && s.virusT > 600) this.leaveVirus(true); }
    const pd = s.ker.n >= 20 ? 0.1 : s.ker.n >= 6 ? 0.01 : 0; if (pd && this.canSwap()) this.addSi(this.siGain().mul(pd * dt));
    const pm = s.qb.n >= 8 ? 0.01 : s.qb.n >= 2 ? 0.001 : 0; if (pm && s.eon.gte(p10(TUNE.hd))) this.addKer(this.kerGain().mul(pm * dt));
    if ((this.autoT -= dt) <= 0) { this.autoT = 0.4; this.autos(); this.recalc(); }
    if ((this.achT -= dt) <= 0) { this.achT = 1; this.checkAch(); }
  }
  // Real-time heat, spikes, turbo, uptime, crashes
  live(dt, g) {
    const s = this.s, twin = s.arch === 'twin' ? 0.5 : 1;
    if (this.down > 0) { this.down -= dt; this.T += (TUNE.amb + 8 - this.T) * Math.min(1, dt * 0.5); if (this.down <= 0) { this.down = 0; this.emit('boot'); } return; }
    if ((this.spikeIn -= dt) <= 0) { if (!this.warn) { this.warn = true; this.spikeIn = 1.6; this.emit('warn'); } else { this.warn = false; this.spike = 4; this.spikeIn = 26 + Math.random() * 40; this.emit('spike'); } }
    if (this.spike > 0) this.spike -= dt;
    this.load = (this.spike > 0 ? 0.3 * twin : 0) + (s.boss >= 0 ? 0.12 : 0) + (this.turbo > 0 && s.arch !== 'photon' ? 0.35 : 0);
    const want = s.gov ? this.thetaFor(Math.min(s.target, this.crit - 3), this.load * this.govS) : s.lever;
    this.theta += (want - this.theta) * Math.min(1, dt * (s.gov ? 1.2 + 3 * this.govS : 9));
    const eq = this.settle(this.theta, this.load); this.T += (eq - this.T) * Math.min(1, dt / 3.4) + (Math.random() - 0.5) * dt * 2.2;
    if (this.flush > 0) { this.flush -= dt; this.T -= dt * 26; } if (this.flushCd > 0) this.flushCd -= dt; this.T = Math.max(TUNE.amb, this.T);
    s.dust = s.dm.heat ? 0 : Math.min(1, s.dust + dt / 1500);
    if (this.turbo > 0) { this.turbo -= dt; if (this.turbo <= 0) { this.turbo = 0; this.emit('turboend'); } } else if (s.virus !== 'ads') this.charge = Math.min(1, this.charge + dt / 45);
    s.up += dt; if (s.up > s.st.up) s.st.up = s.up; if (this.T > s.st.hot) s.st.hot = this.T; if (this.T >= this.redAt + 15) s.st.red += dt;
    if (s.qb.n) this.coh = Math.min(1, this.coh + dt / 60);
    this.gain(this.rateNow().mul(g)); if (s.boss >= 0) this.bench(g, this.theta * this.ratio > 1 ? 1 : 0.45 + 0.55 * this.theta);
    if (this.T >= this.crit) this.crash();
  }
  crash() {
    const s = this.s; if (s.arch === 'cat' && Math.random() < 0.5) { this.T = this.crit - 22; this.emit('nocrash'); return; }
    const un = s.errs.map((n, i) => (n ? -1 : i)).filter(i => i >= 0), i = un.length && Math.random() < 0.75 ? pick(un) : Math.floor(Math.random() * ERRORS.length), isNew = !s.errs[i]; s.errs[i]++;
    s.st.crash++; const lost = s.up; s.up = 0; this.turbo = 0; this.down = 9 / this.boot; if (s.boss >= 0) s.boss = 0; this.spike = 0; this.warn = false; this.spikeIn = 20; this.recalc(); this.emit('crash', { i, isNew, lost });
  }
  startTurbo() { if (this.charge < 1 || this.down > 0 || this.s.virus === 'ads') return false; this.turbo = this.turT; this.charge = 0; this.s.st.turbo++; return true; }
  coolant() { if (this.flushCd > 0 || this.down > 0) return false; this.flush = 1.1; this.flushCd = 40; return true; }
  // A caught packet or closed pop-up
  tapGain(mul = 1) { const d = this.rateNow().mul(this.tapS * mul); this.gain(d); return d; }
  observe(q) { if (this.coh < 1) return null; this.coh = 0; const s = this.s; if (q > s.st.obs) s.st.obs = q; const d = this.rateNow().mul(this.obsS * (0.4 + 2.1 * q)); this.gain(d); return d; }

  benchCheck() {
    const s = this.s; if (s.done && s.stage >= 11) return;
    for (let i = 0; i < 12; i++) { const need = BENCH[s.stage].need, L = lg(s.run); if (s.boss < 0 && L >= need) { s.boss = 0; this.emit('bench', s.stage); } if (s.boss >= 0 && s.ker.n >= 3 && L >= need + 1 && s.stage < 11) { this.pass(true); continue; } break; }
  }
  bench(g, k) { const s = this.s, over = lg(s.run) - BENCH[s.stage].need; s.boss += g * k * this.benchS * Math.pow(10, clamp(over * 0.12, 0, 1)) / TUNE.bench; if (s.boss >= 1) this.pass(false); }
  pass(quick) { const s = this.s, i = s.stage; s.boss = -1; s.st.best = Math.max(s.st.best, i + 1); if (i === 11) { s.done = true; this.emit('finale'); return; } s.stage++; this.recalc(); this.emit('stage', { from: i, to: s.stage, quick }); }

  // --- buying
  buyHW(id, n, dry) { const h = HW[id], s = this.s, r = bulk(s.data, h.cost ** this.priceE, h.g ** this.priceE, s.hw[id], h.max, n); if (dry) return r; if (!r.n) return 0; s.data = s.data.sub(r.cost); if (s.data.lt(0)) s.data = Z(); s.hw[id] += r.n; this.recalc(); return r.n; }
  buyProg(i, n, dry) { const o = PROGS[i], s = this.s, r = bulk(s.data, o.cost ** this.priceE, o.g ** this.priceE, s.prog[i], 1e9, n); if (dry) return r; if (!r.n) return 0; s.data = s.data.sub(r.cost); if (s.data.lt(0)) s.data = Z(); s.prog[i] += r.n; this.recalc(); return r.n; }
  open(n) { return !n.req.length || n.req.some(r => this.s.bios[r]); }
  spend(def, lvls, pool, n, dry) { const l = lvls[def.id] || 0, r = bulk(pool.cur, def.cost, def.g > 1 ? def.g : 1.0000001, l, def.max, n); if (dry) return r; if (!r.n) return 0; pool.cur = pool.cur.sub(r.cost); if (pool.cur.lt(0)) pool.cur = Z(); lvls[def.id] = l + r.n; this.recalc(); return r.n; }
  buyNode(id, n = 1, dry) { const d = NODE[id]; if (!this.open(d)) return dry ? { n: 0, cost: D(d.cost), show: 1 } : 0; return this.spend(d, this.s.bios, this.s.si, n, dry); }
  buyKern(id, n = 1, dry) { return this.spend(KER[id], this.s.kern, this.s.ker, n, dry); }
  buyThread(n = 1, dry) { return this.spend({ id: 'threads', cost: 3, g: THRG, max: 1e9 }, this.s, this.s.ker, n, dry); }
  buyGate(id, n = 1, dry) { return this.spend(GATE[id], this.s.gates, this.s.qb, n, dry); }
  setArch(id) { const s = this.s; if (!s.archs[id]) { if (s.qb.cur.lt(ARC[id].cost)) return false; s.qb.cur = s.qb.cur.sub(ARC[id].cost); s.archs[id] = 1; } s.arch = id; this.recalc(); return true; }
  freeThreads() { let u = 0; for (const k in this.s.dm) u += this.s.dm[k]; return (this.s.threads || 0) - u; }
  assign(id, n) { const s = this.s, c = s.dm[id] || 0; n = Math.max(-c, Math.min(this.freeThreads(), n)); if (!n) return false; s.dm[id] = c + n; if (!s.dm[id]) delete s.dm[id]; this.recalc(); return true; }

  // --- cards
  putCard(i, id) { const b = this.s.board; if (id) { const k = b.cards.indexOf(id); if (k >= 0) b.cards[k] = b.cards[i]; } b.cards[i] = id; this.recalc(); }
  score(cards) { let t = 0; for (let i = 0; i < 12; i++) { const p = slotPower(i, this.grid, cards, this.lv) * this.cardM; if (p) for (const [k, op, v] of CARD[cards[i]].fx) t += (W[k] || 0.1) * (op === '+' ? Math.log10(1 + v * p) * 10 : v * p); } return t; }
  autofit() {
    const s = this.s, own = CARDS.map(c => c.id).filter(id => s.cards[id]), R = rng(s.board.seed + own.length); let best = s.board.cards.map((c, i) => (this.grid[i] ? c : null)), bs = this.score(best);
    const live = [...Array(12).keys()].filter(i => this.grid[i]);
    for (let k = 0; k < 420; k++) { const a = best.slice(), i = pick(live, R), id = pick(own, R); if (!id) break; const j = a.indexOf(id); if (j >= 0) a[j] = a[i]; a[i] = id; const sc = this.score(a); if (sc > bs) { bs = sc; best = a; } }
    s.board.cards = best; this.recalc();
  }

  autos() {
    const s = this.s, h = s.ker.n; if (h >= 2 && s.auto.prog) this.buyAllProgs(); if (h >= 1 && s.auto.hw) this.buyAllHW(); if (h >= 8 && s.auto.bios) this.buyAllNodes(); if (s.qb.n >= 3 && s.auto.ker) this.buyAllKern();
    if (h >= 4 && s.auto.swap && !s.virus && !s.offers.length && this.canSwap() && s.si.t > 8 && this.siGain().gte(s.si.tot.mul(s.auto.swapX))) { this.swap(); this.takeBoard(this.bestOffer(s.auto.board)); this.emit('autoswap'); }
  }
  buyAllProgs() { for (let i = 7; i >= 0; i--) this.buyProg(i, Infinity); }
  buyAllHW() { for (const h of [...HARD].reverse()) { const r = this.buyHW(h.id, Infinity, true); if (r.n) this.buyHW(h.id, h.id === 'cpu' || h.id === 'cool' ? Math.max(1, r.n >> 1) : Infinity); } }
  buyAllNodes() { const s = this.s; for (let k = 0; k < 3; k++) for (const n of BIOS) { const l = s.bios[n.id] || 0; if (l < n.max && this.open(n)) { const c = p10(Math.log10(n.cost) + Math.log10(n.g) * l); if (c.lte(s.si.cur.mul(n.max > 1e6 ? 0.5 : 1))) this.buyNode(n.id, n.max > 1e6 ? 1 : Infinity); } } }
  buyAllKern() { const s = this.s; for (const d of KERN) s.ker.cur.gte(d.cost) && this.buyKern(d.id, d.max > 1e6 ? Math.max(1, Math.floor(this.buyKern(d.id, Infinity, true).n * 0.7)) : Infinity); const n = this.buyThread(Infinity, true).n; if (n) { this.buyThread(Math.max(1, Math.floor(n * 0.7))); if (s.auto.dm !== false) this.spread(); } }
  // Hand out spare threads in proportion to what is already there, or evenly to start
  spread() { const s = this.s; let f = this.freeThreads(); if (f <= 0) return; const ids = DAEMONS.map(d => d.id), tot = ids.reduce((a, i) => a + (s.dm[i] || 0), 0), w = { cron: 3, heat: 2, scrap: 2, net: 1, watch: 1, idle: 1, fork: 2, time: 1.5 }, W0 = 13.5; for (const i of ids) { const give = Math.min(f, Math.floor(tot ? f * (s.dm[i] || 0) / tot : f * w[i] / W0)); if (give) s.dm[i] = (s.dm[i] || 0) + give; } f = this.freeThreads(); const o = ids.sort((a, b) => (s.dm[a] || 0) / w[a] - (s.dm[b] || 0) / w[b]); for (let k = 0; f > 0; k++, f--) s.dm[o[k % 8]] = (s.dm[o[k % 8]] || 0) + 1; this.recalc(); }

  // --- resets
  age() { return ripe(this.s.age / TUNE.age, TUNE.ageX); }
  kerAge() { return ripe(this.s.ker.t / TUNE.hdAge, TUNE.hdX); }
  qbAge() { return ripe(this.s.qb.t / TUNE.obAge, TUNE.obX, 1.6); }
  addSi(d) { const b = this.s.si; b.cur = b.cur.add(d); b.tot = b.tot.add(d); if (b.tot.gt(b.best)) b.best = b.tot; }
  addKer(d) { const h = this.s.ker; h.cur = h.cur.add(d); h.tot = h.tot.add(d); }
  canSwap() { return this.s.stage >= 4; }
  siGain() { const L = lg(this.s.run), v = this.E.v; if (L < TUNE.bang) return ZERO; const x = p10(Math.log10(2 * this.age()) + soft((L - TUNE.bang) / TUNE.bangD, TUNE.bangS, TUNE.softP) + v.si); return (v.siE === 1 || x.lt(1) ? x : x.pow(v.siE)).floor(); }
  swap() {
    const s = this.s; if (!this.canSwap()) return null; const g = this.siGain(); this.addSi(g); const id = s.board.id, k = s.boards[id] || 0; if (k < 5) { s.boards[id] = k + 1; this.emit('mastery', { id, k: k + 1 }); }
    s.si.n++; s.si.run++; this.newRun(); s.offers = this.dealBoards(); return g;
  }
  newRun() { const s = this.s; s.data = D(15); s.run = Z(); s.stage = 0; s.boss = -1; s.si.t = 0; s.age = 0; for (const k in s.hw) s.hw[k] = 0; s.prog = PROGS.map(() => 0); s.up = 0; s.dust = 0; this.T = 35; this.down = 0; this.turbo = 0; this.spike = 0; this.warn = false; this.spikeIn = 30; s.virus = null; s.virusT = 0; this.recalc(); }
  dealBoards() {
    const n = this.s.si.n, w = [60, 24 + Math.min(20, n), Math.min(30, n * 0.8), n > 12 ? Math.min(12, n * 0.12) : 0], out = []; let pool = BOARDS.slice();
    while (out.length < this.offers && pool.length) { const tot = pool.reduce((a, b) => a + w[b.tier], 0); let r = Math.random() * tot, k = 0; while (k < pool.length - 1 && (r -= w[pool[k].tier]) > 0) k++; const b = pool[k]; pool.splice(k, 1); const cp = CARDS.filter(c => !out.some(o => o.card === c.id) && (n > 6 || c.fam !== 'weird')); const un = cp.filter(c => !this.s.cards[c.id]); out.push({ id: b.id, seed: 1 + Math.floor(Math.random() * 1e6), card: pick(un.length && Math.random() < 0.6 ? un : cp).id, copies: 1 + b.tier + (this.s.ker.n >= 4 ? Math.floor(Math.log2(1 + this.s.ker.n)) : 0) }); }
    return out;
  }
  takeBoard(k) { const s = this.s, o = s.offers[k]; if (!o) return; const old = s.board.cards.filter(Boolean); s.board = makeBoard(o.id, o.seed); s.cards[o.card] = (s.cards[o.card] || 0) + o.copies; s.offers = []; this.recalc(); if (s.auto.fit) this.autofit(); else { let i = 0; for (const c of old) { while (i < 12 && !this.grid[i]) i++; if (i < 12) s.board.cards[i++] = c; } this.recalc(); } this.emit('board'); }
  bestOffer(how) { const s = this.s; if (!s.offers.length) return 0; const val = o => { const b = BOARD[o.id]; let t = b.slots * 0.12 + b.tier * 0.3; for (const [k, op, v] of b.fx) t += (W[k] || 0.1) * (op === '+' ? Math.log10(1 + v) * 3 : v * 0.5); if (how === 'new' && (s.boards[o.id] || 0) < 5) t += 5 + b.tier; if (!s.cards[o.card]) t += 1; return t; }; return s.offers.map((o, i) => [val(o), i]).sort((a, b) => b[0] - a[0])[0][1]; }

  canFormat() { return this.s.stage >= 8 || this.s.eon.gte(p10(BENCH[7].need + 1)); }
  kerGain() { const L = lg(this.s.eon), v = this.E.v; if (L < TUNE.hd) return ZERO; const x = p10(soft((L - TUNE.hd) / TUNE.hdD, TUNE.hdS, TUNE.softP) + Math.log10(this.kerAge()) + v.ker); return (v.kerE === 1 ? x : x.pow(v.kerE)).floor(); }
  format() {
    const s = this.s; if (!this.canFormat()) return null; const g = this.kerGain(); this.addKer(g); s.ker.n++; if (s.qb.n >= 12) { this.recalc(); return g; }
    const keep = s.ker.n >= 12; for (const k in s.bios) { s.bios[k] = keep ? Math.ceil(s.bios[k] / 2) : 0; if (!s.bios[k]) delete s.bios[k]; }
    s.si.cur = Z(); s.si.tot = Z(); if (s.qb.n >= 1) this.addSi(s.si.best.mul(0.01).floor()); s.si.run = 0; s.eon = Z(); s.ker.t = 0; this.newRun(); return g;
  }
  canLeap() { return this.s.stage >= 10 || this.s.top.gte(p10(BENCH[9].need + 1)); }
  qbGain() { const L = lg(this.s.top); if (L < TUNE.ob) return ZERO; return p10((L - TUNE.ob) / TUNE.obD + Math.log10(this.qbAge()) + this.E.v.qb).floor(); }
  leap() {
    const s = this.s; if (!this.canLeap()) return null; const g = this.qbGain(); s.qb.cur = s.qb.cur.add(g); s.qb.tot = s.qb.tot.add(g); s.qb.n++; s.qb.t = 0;
    s.ker.cur = Z(); s.ker.tot = Z(); s.kern = {}; if (s.qb.n < 5) { s.threads = 0; s.dm = {}; } s.bios = {}; s.si.cur = Z(); s.si.tot = Z(); this.addSi(s.si.best.mul(0.01).floor()); s.si.run = 0; s.eon = Z(); s.top = Z(); s.ker.t = 0; this.newRun(); return g;
  }
  virusGoal(id) { if (!id) return Infinity; const t = this.s.viruses[id] || 0; return t >= 5 ? Infinity : VIR[id].goal[t]; }
  enterVirus(id) { const s = this.s; if ((s.viruses[id] || 0) >= 5) return; this.newRun(); s.virus = id; s.virusT = 0; this.recalc(); this.emit('virus', id); }
  leaveVirus(fail) { const id = this.s.virus; this.newRun(); this.emit('unvirus', { id, fail }); }
  cleanVirus() { const s = this.s, id = s.virus; s.viruses[id] = (s.viruses[id] || 0) + 1; this.newRun(); this.emit('clean', { id, tier: s.viruses[id] }); }

  checkAch() { const s = this.s; for (const a of ACH) if (!s.ach[a[0]] && a[3](s, this)) { s.ach[a[0]] = 1; this.emit('ach', a); } }
  away(sec) {
    const s = this.s, b = { d: s.run, si: s.si.tot, ker: s.ker.tot, stage: s.stage, n: s.si.n }, T = Math.min(sec, this.offH * 3600), N = Math.min(600, Math.ceil(T / 4)), eff = this.offline;
    if (s.offers.length) this.takeBoard(this.bestOffer('best'));
    for (let i = 0; i < N; i++) { this.autoT = 0; this.tick(T / N, 'auto', eff); }
    return { sec, T, eff, data: s.run.sub(s.si.n === b.n ? b.d : 0), si: s.si.tot.sub(b.si), ker: s.ker.tot.sub(b.ker), stage: s.stage - b.stage, swaps: s.si.n - b.n };
  }
}
