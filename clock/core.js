import { D, ZERO, lg, p10, bulk, bulkQ, clamp } from '../shared/num.js';
import { Fx } from '../shared/fx.js';
import { rng, pick, shuffle } from '../shared/util.js';
import { KEYS, BENCH, HARD, PROGS, BIOS, BOARDS, CARDS, RAR, KERN, DAEMONS, VIRUS, GATES, ARCH, ADS, ERRORS, ACH } from './data.js';
import { FIN, RUN, QUIRKS, STICK, SKINS, CANS, SETS, PAIRS, PAIRF, WOKE, AWAKE, JOBS, PEOPLE, starsOf } from './more.js';
import { knownTape } from './beats.js';
import { tidy } from './posts.js';
import { Deep, freshDeep, tierOf, LAYERS, FILE, UNI, SIGNS } from './deep.js';

export const byId = a => Object.fromEntries(a.map(x => [x.id, x]));
export const HW = byId(HARD), NODE = byId(BIOS), BOARD = byId(BOARDS), CARD = byId(CARDS), KER = byId(KERN), DMN = byId(DAEMONS), VIR = byId(VIRUS), GATE = byId(GATES), ARC = byId(ARCH), QUIRK = byId(QUIRKS), STK = byId(STICK);
export const PAIR = byId(PAIRS), PK = {}; for (const u of PAIRS) { (PK[u.a] = PK[u.a] || {})[u.b] = u; (PK[u.b] = PK[u.b] || {})[u.a] = u; }
const Z = () => D(0);
export const THRG = 4.5;
export const TUNE = { bang: 18.5, bangD: 8, hd: 60, hdD: 14, ob: 107, obD: 60, bench: 24, bangS: 9, hdS: 3.3, softP: 0.75, age: 300, ageX: 16, hdAge: 1800, hdX: 16, obAge: 6000, obX: 10, dragS: 32, dragP: 0.79, pDM: 1, pDMd: 0.4, pStr: 6, pStrD: 2, pStrM: 0.5, amb: 22, siS: 30, siP: 0.6, kerS: 14, kerP: 0.6, qbS: 7, qbP: 0.6 };
const ripe = (x, max, p = 1.15) => max * Math.pow(Math.min(1, x), p);
const soft = (x, s, p) => (x <= s ? x : s * Math.pow(x / s, p));

export const makeBoard = (id, seed, q = null) => ({ id, seed, q, w: 0, cards: Array(12).fill(null) }); // w: how well it was put together, 0 to 1
export const fresh = () => ({
  v: 1, t: 0, made: Date.now(), seen: Date.now(),
  data: D(15), run: Z(), eon: Z(), top: Z(), ever: Z(),
  stage: 0, boss: -1, age: 0, hw: Object.fromEntries(HARD.map(h => [h.id, 0])), prog: PROGS.map(() => 0),
  lever: 0.55, gov: true, target: 74, up: 0, dust: 0,
  si: { n: 0, run: 0, cur: Z(), tot: Z(), best: Z(), t: 0 }, bios: {}, board: makeBoard('flea', 7), offers: [], boards: {}, cards: {},
  ker: { n: 0, cur: Z(), tot: Z(), best: Z(), t: 0 }, kern: {}, threads: 0, dm: {},
  virus: null, viruses: {}, virusT: 0,
  qb: { n: 0, cur: Z(), tot: Z(), t: 0 }, gates: {}, arch: 'stock', archs: { stock: 1 },
  ads: ADS.map(() => 0), errs: ERRORS.map(() => 0), ach: {},
  st: { pkt: 0, pop: 0, crash: 0, turbo: 0, hot: 0, red: 0, up: 0, best: 0, obs: 0, swapT: 0 },
  auto: { hw: true, prog: true, swap: false, swapX: 2, bios: true, ker: true, board: 'ask', fit: true, fitBy: 'both', run: true },
  // everything version 2 added. All of it survives every reset.
  p: { v: 2, plant: 0, chg: 0, xp: 0, lv: 1, picks: 0, offer: [], stick: {}, lid: [], fin: {}, scrap: 0, boxes: [0, 0, 0, 0, 0], opened: 0, cans: CANS.map(() => 0), jobs: [], jobN: 0, once: {}, msgs: [], sent: {}, un: 0, file: 0, skins: { amber: 1, putty: 1, ring: 1, bare: 1 }, look: { crt: 'amber', case: 'putty', tap: 'ring', hat: 'bare', tape: 'auto' }, ev: {}, evN: 0, cat: { got: 0, pet: 0, t: 0 }, arc: { on: 0, hi: {}, won: 0, day: '', fish: {}, cab: 'usb', own: { usb: 1 }, bait: { cookie: 3, pass: 3 }, hook: 'cookie', baits: 0, aur: 0, night: null, shifts: 0, sun: 0, kit: 'dale', kits: {}, nm: {}, fixed: 0, ns: { cash: 0, lv: 0, over: 0, red: 0 } }, runs: 0, ai: 0, slice: 8, caught: 0, squash: 0, bag: 0, pity: 0, fights: {}, day: '', streak: 0, last: 0, fire: {}, van: null, calls: 0, duo: {}, list: null, lists: 0, hist: { t0: -1, dt: 30, y: [], m: [] }, st: { tap: 0, perf: 0, crit: 0, sync: 0, flow: 0, melt: 0, close: 0, runx: 0, fired: 0, bug: 0, face: 0, gold: 0, best: 0, corner: 0, mile: -1 },
    // Build Day: builds by hand, how many of them clean, the best one, whether to ask (0), always build (1) or never (2), how many were started, how often each step was done, and whether the question who builds it still waits for an answer
    bld: { n: 0, clean: 0, best: 0, how: 0, seen: 0, k: {}, due: 0 },
    // the Room: the day somebody found the lamp, today and what has been done in it (days are numbers), complete days, the page on the calendar and how many went, packages it has shown, the photo, switches (curt: 1 is closed), what has arrived and when, secrets
    room: { on: 0, day: 0, done: {}, n: 0, cal: 0, torn: 0, px: 0, pic: 0, sw: { lamp: 0, post: 1, lava: 1, fairy: 1, neon: 1, curt: 0 }, seen: {}, sec: {} },
    // Beat Tape: the best result on every tape, and how many milliseconds the sound comes late
    // fc: nothing missed (1 side A, 2 side B). tap: how many milliseconds off this player likes to be. pace: how fast the notes come. n: levels played. last, side: what was played last
    tape: { hi: {}, off: 0, fc: {}, tap: 0, pace: 1, n: 0, last: '', side: 0 },
    // the forum: threads { template, seed, names and numbers, time, posts read, answer }, newest first. st, sn, sr, sa: the pinned thread, how much of it was read and when, the answers. n: posts by the player, c: threads so far, nx: when the next one is due, l: last time somebody looked, u: how often a template was used, k: what was already talked about, d: a reply that is not finished, gb: the guestbook, me: picture and signature, rg: home pages seen, w: fastest typing, hm: troll posts hit, dog: best run of BISCUIT.EXE
    forum: { on: 0, th: [], st: [], sn: 0, sr: 0, sa: {}, n: 0, c: 0, nx: 0, l: 0, day: 0, u: {}, k: [0, 0, 0], d: null, gb: null, me: [0, 0], rg: 0, w: 0, hm: 0, dog: 0, v: 0 },
  },
  deep: freshDeep(), // the long game, see deep.js
  buyN: 1, done: false, last: 0, ng: 0, tut: {}, seenX: {}, set: { music: 0.7, sfx: 0.8, hap: 1, notation: 'short', calm: false, awake: true, quality: 'auto', silent: false, ring: true, xmas: true, pulse: true, saver: true, eco: false, fuss: 1, hush: true },
});
// A save from a newer version, or a damaged one: whatever this version has never heard of is left out, so that the rest still plays
const own = (T, k) => Object.prototype.hasOwnProperty.call(T, k), WORK = byId(JOBS);
export const STEP_IDS = ['dust', 'screws', 'foil', 'paste', 'ram', 'cable', 'usb']; // the steps of Build Day, see steps.js
export function known(s) {
  const p = s.p, bd = b => !!b && own(BOARD, b.id); s.stage = clamp(Math.floor(s.stage), 0, BENCH.length - 1); if (!bd(s.board)) s.board = fresh().board; if (!own(QUIRK, s.board.q)) s.board.q = null; s.board.cards = s.board.cards.slice(0, 12).map(c => (own(CARD, c) ? c : null)); while (s.board.cards.length < 12) s.board.cards.push(null);
  s.offers = s.offers.filter(bd); if (!own(ARC, s.arch)) s.arch = 'stock'; if (!own(VIR, s.virus)) s.virus = null; for (const o of [s.bios, s.boards, s.cards, s.kern, s.dm, s.viruses, s.gates, s.archs, p.fin, p.stick]) for (const k in o) if (typeof o[k] !== 'number') { if (o[k] === true) o[k] = 1; else delete o[k]; }
  p.jobs = p.jobs.filter(j => j && own(WORK, j.id)); p.lid = p.lid.filter(L => L && own(STK, L[0])); p.msgs = p.msgs.filter(m => m && own(PEOPLE, m.w)); if (p.list && !Array.isArray(p.list.L)) p.list = null; if (p.van && !Array.isArray(p.van.L)) p.van = null; const L = fresh().p.look; for (const k in L) if (!SKINS.some(q => q.k === k && q.id === p.look[k])) p.look[k] = L[k];
  // Build Day
  { const d = p.bld; s.board.w = clamp(+s.board.w || 0, 0, 1); d.best = clamp(+d.best || 0, 0, 1); d.how = [0, 1, 2].includes(d.how) ? d.how : 0; d.due = d.due ? 1 : 0; if (!d.k || typeof d.k !== 'object') d.k = {}; for (const k in d.k) if (!STEP_IDS.includes(k) || typeof d.k[k] !== 'number') delete d.k[k]; }
  // the Room
  { const q = p.room.seen; for (const k in q) if (typeof q[k] !== 'number' || !(/^(t\d\d?|jar|plant|lava|neon|fairy|dip)$/.test(k) || (k.startsWith('b_') && own(BOARD, k.slice(2))) || SKINS.some(d => d.id === k))) delete q[k]; }
  // Beat Tape
  knownTape(p.tape);
  // the forum
  tidy(p.forum);
  // the long game. The ending moved: a save that had finished the twelve old benchmarks goes on from there
  { const d = s.deep; if (s.done && s.st.best <= 12 && !d.seen12) { s.done = false; s.last = 0; s.boss = -1; s.stage = Math.min(s.stage, 11); } d.seen12 = 1; d.dl.a = d.dl.a.filter(x => Array.isArray(x) && own(FILE, x[0]) && x[1] >= 0); d.dl.q = d.dl.q.filter(x => own(FILE, x)); for (const k in d.dl.lv) if (!own(FILE, k) || !(d.dl.lv[k] >= 0)) delete d.dl.lv[k]; if (!own(UNI, d.sky.in)) d.sky.in = ''; for (const k in d.sky.lit) if (!SIGNS.some(q => q.id === k)) delete d.sky.lit[k]; for (const L of LAYERS) for (const k in d.L[L.id].ups) if (!L.ups.some(u => u.id === k)) delete d.L[L.id].ups[k]; d.clouds.g = d.clouds.g.slice(0, 20).map(v => (Number.isInteger(v) && v >= 0 ? v : -1)); }
  return s;
}
const NB = i => { const r = [], x = i % 4, y = (i / 4) | 0; if (x > 0) r.push(i - 1); if (x < 3) r.push(i + 1); if (y > 0) r.push(i - 4); if (y < 2) r.push(i + 4); return r; };
export const neighbors = Array.from({ length: 12 }, (_, i) => NB(i));
// Slot layout for a board: which of the 12 places are live, and which are gold (x2) or hot (x1.6, a little heat).
export function layout(b, extra) {
  const def = BOARD[b.id], R = rng(b.seed * 7919 + 13), order = [], open = new Set([pick([5, 6], R)]);
  while (order.length < 12) { const a = [...open].filter(i => !order.includes(i)); const i = a.length ? a[Math.floor(R() * a.length)] : [...Array(12).keys()].find(k => !order.includes(k)); order.push(i); for (const n of neighbors[i]) open.add(n); }
  const n = Math.max(2, Math.min(12, def.slots + extra)), g = Array(12).fill(0), pg = b.q === 'plated' ? 2 : 0.1 + def.tier * 0.05;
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
// Run abilities grow slower than a card's ordinary bonus, because they multiply each other
export const runP = p => Math.pow(p, 0.42);
// Picks a card: rarer ones need more luck. Cards you do not own yet get a nudge
export function drawCard(s, luck = 1, nudge = 0.25, ok = null) { const L = ok ? CARDS.filter(ok) : CARDS, un = L.filter(c => !s.cards[c.id]), P = un.length && Math.random() < nudge ? un : L, w = P.map(c => [100, 36, 9, 1.6, 0.25][RAR[c.id]] * Math.pow(luck, RAR[c.id] * 0.33)), t = w.reduce((a, b) => a + b, 0); let r = Math.random() * t; for (let i = 0; i < P.length; i++) if ((r -= w[i]) <= 0) return P[i].id; return P[0].id; }
const W = { data: 1, prog: 1, clock: 0.55, cool: 0.55, si: 1.1, tap: 0.03, pkt: 0.04, up: 0.2, edge: 0.18, turM: 0.05, turT: 0.02, tempo: 1.3, clk: 0.4, run: 0.5, flow: 0.1, luck: 0.25, chg: 0.3, crit: 3, runS: 0.02, xp: 0.4, evt: 0.2 };

export class Core {
  constructor(s) { this.s = s; this.E = new Fx(KEYS); this.ls = []; this.autoT = 0; this.achT = 0; this.T = 40; this.theta = 0.5; this.down = 0; this.turbo = 0; this.charge = 0; this.spike = 0; this.spikeIn = 30; this.coh = 0; this.load = 0; this.flushCd = 0; this.flow = 0; this.evM = 1; this.heatK = 1; this.can = {}; this.amb = TUNE.amb; this.evA = 0; this.avgT = 0; this.deep = new Deep(this); this.recalc(); }
  on(f) { this.ls.push(f); }
  emit(k, d) { for (const f of this.ls) f(k, d); }

  // Many purchases at once, worked out once
  batch(f) { if (this.hold) return f(); this.hold = 1; this.dirty = 0; try { return f(); } finally { this.hold = 0; if (this.dirty) this.recalc(); } }
  recalc() {
    if (this.hold) { this.dirty = 1; return; } const s = this.s, E = this.E, v = E.v, vi = s.virus, dp = s.deep, un = dp.sky.in; E.reset();
    for (const h of HARD) if (h.fx && !(h.id === 'cool' && vi === 'fanless') && !(un === 'cold' && (h.id === 'cool' || h.id === 'cpu'))) E.add(h.fx, s.hw[h.id], 1 + 0.08 * tierOf(dp.mk[h.id] || 0));
    if (vi !== 'root') for (const n of BIOS) { const l = s.bios[n.id]; if (l) E.add(n.fx, l); }
    E.add(BOARD[s.board.id].fx, 1); const qk = QUIRK[s.board.q]; if (qk) E.add(qk.fx, 1); for (const k in s.p.stick) if (STK[k]) E.add(STK[k].fx, s.p.stick[k]);
    let ms = 0; for (const b of BOARDS) { const k = s.boards[b.id]; if (k) { E.add(b.m, k); if (k >= 5) ms++; } } this.mastered = ms;
    for (const d of KERN) { const l = s.kern[d.id]; if (l) E.add(d.fx, l + (d.max > 1e6 ? dp.rk.comp : 0)); } // a Build is a free level of everything without a limit
    for (const d of DAEMONS) { const l = s.dm[d.id]; if (l) E.add(d.fx, l); }
    let c = 0; for (const x of VIRUS) { const k = s.viruses[x.id]; if (k) { E.add(x.fx, k); c += k; } } this.cleaned = c;
    for (const g of GATES) { const l = s.gates[g.id]; if (l) E.add(g.fx, l + (g.max > 1e6 ? dp.rk.ent : 0)); }
    this.deep.add(E);
    E.add(ARC[s.arch].fx, 1); if (s.board.w > 0) { E.addLog('data', Math.log10(1 + s.board.w)); E.addLog('si', Math.log10(1 + 0.25 * s.board.w)); } // built by hand
    this.ads = s.ads.filter(Boolean).length; this.errs = s.errs.filter(Boolean).length; this.kinds = Object.keys(s.cards).length;
    this.museum = this.ads * 0.03 + this.errs * 0.06 + s.ads.filter(n => n >= 25).length * 0.03;
    E.addLog('data', Math.log10(1 + this.museum) + Object.keys(s.ach).length * Math.log10(1.03) + Math.min(12, s.stage) * Math.log10(2.5) + 3 * (s.ng || 0)); if (s.st.best > 12) v.exp += 0.01 * (s.st.best - 12); // the later benchmarks bend data for good
    const ld = lg(s.si.tot.add(1)), lm = lg(s.ker.tot.add(1)), ls = lg(s.qb.tot.add(1));
    if (un !== 'poor') E.addLog('data', 0.6 * ld + TUNE.pDM * lm + TUNE.pStr * ls); E.addLog('si', TUNE.pDMd * lm + TUNE.pStrD * ls); E.addLog('ker', TUNE.pStrM * ls);
    this.pool = { si: 0.6 * ld, ker: TUNE.pDM * lm, qb: TUNE.pStr * ls };
    // cards last: their strength depends on everything that says "card power"
    this.extra = Math.floor(v.slot); this.grid = layout(s.board, this.extra); this.cardM = Math.pow(10, v.card); this.power = Array(12).fill(0); this.filled = 0;
    if (vi !== 'empty' && un !== 'mute') for (let i = 0; i < 12; i++) { if (!this.grid[i]) { continue; } const p = slotPower(i, this.grid, s.board.cards, this.lv) * this.cardM; if (p) { this.power[i] = p; this.filled++; E.add(CARD[s.board.cards[i]].fx, 1, p); if (this.grid[i] === 3) E.addLog('cool', Math.log10(0.95)); } }
    this.sets = this.famCount(s.board.cards, vi === 'empty' || un === 'mute'); for (const f in SETS) { const k = this.sets[f]; if (k > 1) E.add(SETS[f].fx[k > 3 ? 1 : 0], 1); }
    const fsh = Object.keys(s.p.arc.fish || {}).length; if (fsh) E.add([['tap', 'a', 1]], fsh);
    this.found = Object.keys(s.p.duo).length; if (this.found) E.addLog('run', this.found * Math.log10(1.05)); this.links = this.duos(); { const n = Object.keys(s.p.arc.nm).length; if (n) E.addLog('run', n * Math.log10(1.03)); }

    this.mute = un === 'mute'; this.dragP = un === 'heavy' ? 0.7 : Math.min(0.97, TUNE.dragP + v.drag); this.exp = (v.exp + this.deep.bend) * (vi === 'slow' || vi === 'zip' ? 0.75 : 1); this.priceE = vi === 'price' || vi === 'zip' ? 1.4 : 1;
    this.tempo = Math.pow(10, v.tempo); this.crit = vi === 'blue' ? 70 : (s.arch === 'liquid' ? 112 : 100) - (qk && qk.crit ? 100 - qk.crit : 0); this.redAt = this.crit - 30; this.amb = TUNE.amb + (qk && qk.amb ? qk.amb : 0);
    this.clkL = v.clk; this.critC = Math.min(0.9, v.crit); this.critM = v.critM; this.flowB = v.flow; this.flowG = Math.pow(10, v.flowG); this.runL = v.run; this.runS = v.runS; this.chgM = Math.pow(10, v.chg); this.luck = Math.pow(10, v.luck); this.xpM = Math.pow(10, v.xp); this.evt = Math.pow(10, Math.min(30, v.evt));
    this.lF = v.clock; this.lC = v.cool + Math.log10(1.15); this.edgeB = v.edge; this.upB = v.up; this.upS = E.num('upS'); this.pkt = vi === 'ads' ? 0 : Math.min(24, v.pkt); this.tapS = v.tap * Math.max(1, v.pkt / 24); // more packets than that would be a storm: the rest makes each one bigger
    this.turT = v.turT; this.turM = v.turM; this.govS = Math.min(1, v.gov); this.boot = E.num('boot'); this.offline = Math.min(1.5, v.offline); this.offH = v.offH; this.offers = Math.floor(v.offers); this.obsS = v.obs; this.benchS = E.num('bench');
    const ram = vi === 'empty' ? Math.min(10, s.hw.ram) : s.hw.ram, om = v.prog + v.data + Math.log10(1 + 0.15 * ram) + Math.floor(ram / 10) * Math.log10(2) + (vi === 'ads' ? Math.log10(0.5) : 0);
    let sum = p10(Math.log10(0.4) + om); this.pl = []; // the board always trickles a little, so nobody can get stuck at zero
    for (let i = 0; i < 8; i++) { const n = s.prog[i]; if (!n || (vi === 'worm' && i > 3) || (un === 'flat' && i > 1)) { this.pl.push(ZERO); continue; } const x = p10(Math.log10(n * PROGS[i].out) + Math.floor(n / 25) * Math.log10(2) + tierOf(dp.mk['p' + i] || 0) * Math.log10(3) + om); this.pl.push(x); sum = sum.add(x); }
    this.autorun = vi !== 'root' && !!s.bios.p1; this.LP = lg(sum); this.sum = sum; this._k = null; this.runKey = null;
  }
  woke(id) { return starsOf(this.s.p.fire[id] || 0) >= WOKE; }
  cname(id) { return this.woke(id) ? AWAKE[id] : CARD[id].name; }
  lv = id => cardLevel(this.s.cards[id]) * FIN[this.s.p.fin[id] || 0].m * (1 + 0.1 * starsOf(this.s.p.fire[id] || 0));
  // Pairs that sit side by side right now: [pair, slot, slot]. Unless all is set, only the ones already found
  duos(all) { const out = [], b = this.s.board.cards, d = this.s.p.duo; for (let i = 0; i < 12; i++) { const x = this.power[i] ? PK[b[i]] : null; if (x) for (const j of [i % 4 < 3 ? i + 1 : 12, i + 4]) if (j < 12 && this.power[j] && x[b[j]] && (all || d[x[b[j]].id])) out.push([x[b[j]], i, j]); } return out; }
  famCount(cards, none) { const o = {}; if (!none) for (let i = 0; i < 12; i++) if (this.grid[i] && cards[i]) { const f = CARD[cards[i]].fam; o[f] = (o[f] || 0) + 1; } return o; }
  has(u) { return !!this.s.p.stick[u]; }
  bendL(L) { const S = TUNE.dragS, x = (L <= S ? L : S * Math.pow(L / S, this.dragP)) * (L > 0 ? this.exp : 1); return this.s.deep.dream.on ? this.deep.dreamL(x) : x; }

  // --- heat. ratio: how far the top of the lever sits past what the cooler can take
  get ratio() { return Math.pow(10, clamp(this.lF - this.lC, -6, 6)) / (1 - 0.08 * this.s.dust); }
  settle(theta, load = 0) { return this.amb + this.evA + 78 * Math.pow(theta * this.ratio, 2) * (1 + load) * this.heatK; }
  thetaFor(T, load = 0) { return clamp(Math.sqrt(Math.max(1, T - this.amb - this.evA) / 78 / (1 + load) / this.heatK) / this.ratio, 0.02, 1); }
  flowMul(f = this.flow) { return 1 + this.flowB * Math.pow(f / 100, 1.5); }
  edge(T) { const x = clamp((T - this.redAt) / (this.crit - 1 - this.redAt), 0, 1); return 1 + this.edgeB * x * x; }
  upMul(t = this.s.up) { return 1 + this.upB * (1 - Math.exp(-t * this.upS / 240)); }
  base(theta) { if (this.LP === -Infinity) return ZERO; return p10(this.bendL(this.LP + this.lF + Math.log10(Math.max(0.02, theta)))); }
  // Data per second right now
  rateNow() { if (this.down > 0) return ZERO; return this.base(this.theta).mul(this.edge(this.T) * this.upMul() * (this.turbo > 0 ? this.turM : 1) * this.flowMul() * this.evM * (this.can.cola ? 5 : 1) * (this.catOn ? 2 : 1)); }
  // Average for time away and for the balance simulation
  perSec(mode) {
    const s = this.s, act = mode === 'active', T = act ? this.crit - 6 : Math.min(s.target, this.crit - 12), th = this.thetaFor(T), ads = s.virus === 'ads';
    let m = this.edge(th >= 0.999 ? Math.min(T, this.settle(1)) : T) * this.upMul(act ? Math.min(900, s.si.t) : 1e9) * (act ? 0.985 : 0.9 + 0.1 * this.govS);
    if (!ads) m *= 1 + (this.turM - 1) * (this.turT / (this.turT + 45)) * (act ? 1 : 0.6);
    m *= this.flowMul(act ? 58 : 20) * (act ? 1.25 : 1); // Flow, and drinks and events for people who are there
    let k = 1; const crit = 1 + this.critC * (this.critM - 1), tapd = s.dm.tap || 0, rund = s.dm.run || 0;
    if (!ads) k += ((act ? 0.8 : s.dm.net ? 0.45 : 0) * this.pkt + (act ? 1.4 : s.dm.net ? 0.7 : 0)) * this.tapS / 60;
    if (!this.mute) k += (act ? 1.1 : tapd ? 0.2 : 0) * Math.pow(10, Math.min(300, this.clkL)) * crit;
    if (!this.mute && (act || rund || this.autorun)) k += this.runAvg() / ((act ? 27 : 50) / this.chgM) * (act ? 1 : rund ? 0.8 : 0.5);
    if (s.qb.n) k += (this.obsS / 60) * (act ? 1.6 : 0.7);
    return this.base(th).mul(m * k);
  }
  gain(d) { const s = this.s; s.data = s.data.add(d); s.run = s.run.add(d); if (s.run.gt(s.eon)) { s.eon = s.run; if (s.eon.gt(s.top)) { s.top = s.eon; if (s.top.gt(s.ever)) s.ever = s.top; } } }

  tick(dt, virt, eff = 1) {
    const s = this.s, g = dt * this.tempo * eff; s.t += dt; s.si.t += dt; s.ker.t += dt; s.qb.t += dt; s.age += g * (s.board.q === 'eager' ? 2 : 1); if (s.p.cat.got) s.p.cat.t += dt;
    if (virt) {
      this.gain(this.perSec(virt).mul(g)); s.up += dt; if (s.boss >= 0) this.bench(g, virt === 'active' ? 0.95 : 0.8);
      if (virt === 'active') { s.st.pkt += this.pkt * 0.8 * dt / 60; s.st.pop += 1.4 * dt / 60; s.st.red += dt * 0.8; }
    } else this.live(dt, g);
    this.deep.tick(dt * eff, dt); this.benchCheck();
    if (s.virus) { s.virusT += dt; if (lg(s.run) >= this.virusGoal(s.virus)) this.cleanVirus(); else if (s.virus === 'bomb' && s.virusT > 600) this.leaveVirus(true); }
    const pd = s.ker.n >= 20 ? 0.1 : s.ker.n >= 6 ? 0.01 : 0; if (pd && this.canSwap()) this.addSi(this.siGain().mul(pd * dt));
    const pm = s.qb.n >= 8 ? 0.01 : s.qb.n >= 2 ? 0.001 : 0; if (pm && s.eon.gte(p10(TUNE.hd))) this.addKer(this.kerGain().mul(pm * dt));
    if ((this.autoT -= dt) <= 0) { this.autoT = 0.4; this.autos(); this.deep.autos(); this.recalc(); }
    if ((this.achT -= dt) <= 0) { this.achT = 1; this.checkAch(); }
  }
  // Real-time heat, spikes, turbo, uptime, crashes
  live(dt, g) {
    const s = this.s, twin = s.arch === 'twin' ? 0.5 : 1;
    if (this.down > 0) { this.down -= dt; this.T += (this.amb + 8 - this.T) * Math.min(1, dt * 0.5); if (this.down <= 0) { this.down = 0; this.emit('boot'); } return; }
    if ((this.spikeIn -= dt) <= 0) { if (!this.warn) { this.warn = true; this.spikeIn = 1.6; this.emit('warn'); } else { this.warn = false; this.spike = 4; this.spikeIn = (26 + Math.random() * 40) * (s.board.q === 'jumpy' ? 0.5 : 1); this.emit('spike'); } }
    if (this.spike > 0) this.spike -= dt;
    this.load = (this.spike > 0 ? 0.3 * twin : 0) + (s.boss >= 0 ? 0.12 : 0) + (this.turbo > 0 && s.arch !== 'photon' ? 0.35 : 0);
    const want = s.gov ? this.thetaFor(Math.min(s.target, this.crit - 3), this.load * this.govS) : s.lever;
    this.theta += (want - this.theta) * Math.min(1, dt * (s.gov ? 1.2 + 3 * this.govS : 9));
    const eq = Math.min(this.crit + 70, this.settle(this.theta, this.load)); this.T += (eq - this.T) * Math.min(1, dt / 3.4) + (Math.random() - 0.5) * dt * 2.2;
    if (this.flush > 0) { this.flush -= dt; this.T -= dt * 26; } if (this.flushCd > 0) this.flushCd -= dt; this.T = Math.max(this.amb, this.T);
    s.dust = s.dm.heat ? 0 : Math.min(1, s.dust + dt / 1500);
    if (this.turbo > 0) { this.turbo -= dt; if (this.turbo <= 0) { this.turbo = 0; this.emit('turboend'); } } else if (s.virus !== 'ads') this.charge = Math.min(1, this.charge + dt / 45);
    s.up += dt; if (s.up > s.st.up) s.st.up = s.up; if (this.T > s.st.hot) s.st.hot = this.T; if (this.T >= this.redAt + 15) s.st.red += dt; if (this.T >= this.crit - 3.5) this.brink = 1; else if (this.brink && this.T < this.crit - 9) { this.brink = 0; this.emit('close'); }
    if (s.qb.n) this.coh = Math.min(1, this.coh + dt / 60);
    this.gain(this.rateNow().mul(g)); if (s.boss >= 0) this.bench(g, this.theta * this.ratio > 1 ? 1 : 0.45 + 0.55 * this.theta);
    if (this.T >= this.crit) this.crash();
  }
  crash() {
    const s = this.s; if (s.arch === 'cat' && Math.random() < 0.5) { this.T = this.crit - 22; this.brink = 0; this.emit('nocrash'); return; }
    if (this.has('airbag') && !s.p.bag) { s.p.bag = 1; this.T = this.crit - 24; this.brink = 0; this.emit('airbag'); this.emit('close'); return; }
    const un = s.errs.map((n, i) => (n ? -1 : i)).filter(i => i >= 0), i = un.length && Math.random() < 0.75 ? pick(un) : Math.floor(Math.random() * ERRORS.length), isNew = !s.errs[i]; s.errs[i]++;
    s.st.crash++; const lost = s.up; s.up = 0; this.turbo = 0; this.down = 9 / this.boot * (s.board.q === 'haunted' ? 2 : 1); this.brink = 0; if (s.boss >= 0) s.boss = Math.max(0, s.boss - 0.35); this.spike = 0; this.warn = false; this.spikeIn = 20; this.recalc(); this.emit('crash', { i, isNew, lost });
  }
  startTurbo() { if (this.charge < 1 || this.down > 0 || this.s.virus === 'ads') return false; this.turbo = this.turT; this.charge = 0; this.s.st.turbo++; return true; }
  coolant() { if (this.flushCd > 0 || this.down > 0) return false; this.flush = 1.1; this.flushCd = 40; return true; }
  // --- Runs: every card on the board fires in order. The whole thing is worked out first, so the screen can replay it step by step.
  runPlan(o = {}) {
    const s = this.s, b = s.board, live = []; for (let i = 0; i < 12; i++) if (this.grid[i] && b.cards[i] && this.power[i]) live.push(i); if (b.q === 'left') live.reverse();
    const rnd = o.rnd || Math.random, pw = this.power, wk = b.cards.map(id => id && this.woke(id)); let cur = null, depth = 0, at = 0; const R = {
      s, order: live, sec: this.runS, mul: 1, n: 0, fired: 0, T: this.T, hot: clamp((this.T - 30) / (this.crit - 32), 0, 1), flow: this.flow, sync: o.sync || 0, runs: s.p.runs, cat: !!o.cat, empty: 12 - live.length, last: -1, boost: 1, twice: false, stop: false, steps: [], cooling: 0, fill: 0, tfill: 0, si: 0, warm: 0, calls: 0, drag: 0, rnd, taught: 0, ate: 0,
      odds: p => Math.min(0.9, p * Math.min(2, Math.pow(this.luck, 0.3))), inner: i => { const x = i % 4, y = (i / 4) | 0; return x > 0 && x < 3 && y === 1; }, fam: f => live.filter(i => CARD[b.cards[i]].fam === f).length, fams: () => new Set(live.map(i => CARD[b.cards[i]].fam)).size,
      add: x => { x *= R.boost; R.boost = 1; R.sec += x; cur.out.push(['s', x, R.sec, R.mul]); return true; }, x: m => { m = 1 + (m - 1) * R.boost; R.boost = 1; R.mul *= m; cur.out.push(['x', m, R.sec, R.mul]); return true; }, miss: t => { cur.out.push(['m', t, R.sec, R.mul]); return false; }, note: t => cur.out.push(['n', t, R.sec, R.mul]),
      cool: d => (R.cooling += d), charge: x => (R.fill += x), turbo: x => (R.tfill += x), skim: x => (R.si += x), heatUp: x => (R.warm += x), packets: k => (R.calls += k), pull: () => { const k = o.packets || 0; R.drag = 1; return k; }, learn: () => (R.taught = 1), eat: () => (R.ate = 1), grow: () => (R.grew = 1), day: o.day ?? (h => h >= 7 && h < 19)(new Date().getHours()),
      again: j => { if (depth > 1 || !live.includes(j)) return false; depth++; fire(j, true); depth--; return true; },
      copy: (j, p) => { const id = live.includes(j) ? b.cards[j] : null; if (!id || depth > 2) return false; cur.as = id; depth++; RUN[id].f(R, p, j); depth--; return true; },
      random: p => { const k = CARDS[Math.floor(rnd() * CARDS.length)].id, id = ['chipz', 'capt', 'mirror', 'raid', 'tape', 'router'].includes(k) ? 'gfx' : k; cur.as = id; RUN[id].f(R, p, at); return true; },
    };
    const fire = (i, echo) => { if (R.stop || R.steps.length >= 60) return; const st = { i, id: b.cards[i], echo: !!echo, out: [] }, was = cur; cur = st; at = i; R.steps.push(st); R.fired++; RUN[st.id].f(R, runP(pw[i]) * (wk[i] ? 1.5 : 1), i); cur = was; if (!echo) { R.n++; R.last = i; } };
    live.forEach((i, k) => { const tw = R.twice; R.twice = false; fire(i); if (tw) fire(i, true); if (b.q === 'haunted') fire(i, true); if (o.sup) fire(i, true); if (b.q === 'echo' && k === live.length - 1) { fire(i, true); fire(i, true); } });
    let nw = 0; if (!R.stop && live.length > 1) for (const [u, i, j] of this.duos(o.all)) { if (R.steps.length >= 60) break; if (!s.p.duo[u.id] && ++nw > 2) continue; // two discoveries a Run are plenty
      cur = { i, j, id: b.cards[i], duo: u.id, out: [] }; at = i; R.steps.push(cur); PAIRF[u.k].f(R, runP(Math.sqrt(pw[i] * pw[j])), i, j); }
    R.L = Math.log10(Math.max(1, R.sec)) + Math.log10(Math.max(1, R.mul)) + this.runL; return R;
  }
  // What a Run is worth on average, in seconds of data
  runAvg() { if (this.runKey === null || this.s.t - this.avgT > 45) { this.runKey = 1; this.avgT = this.s.t; const R = rng(77), n = 7; let t = 0; if (!this.filled) t = this.runS; else for (let i = 0; i < n; i++) { const p = this.runPlan({ rnd: R, sync: 14, cat: i % 2, packets: 2 }); t += p.sec * p.mul / n; } this.avgV = t; } return this.avgV * Math.pow(10, Math.min(200, this.runL)); }
  // A caught packet or closed pop-up
  tapGain(mul = 1) { const d = this.rateNow().mul(this.tapS * mul); this.gain(d); return d; }
  observe(q) { if (this.coh < 1) return null; this.coh = 0; const s = this.s; if (q > s.st.obs) s.st.obs = q; const d = this.rateNow().mul(this.obsS * (0.4 + 2.1 * q)); this.gain(d); return d; }

  benchCheck() {
    const s = this.s, N = BENCH.length - 1; if (s.done && s.stage >= N) return;
    for (let i = 0; i <= N; i++) { const need = BENCH[s.stage].need, L = lg(s.run); if (s.boss < 0 && L >= need) { s.boss = 0; this.emit('bench', s.stage); } if (s.boss >= 0 && s.ker.n >= 3 && L >= need + 1 && s.stage < N) { this.pass(true); continue; } break; }
  }
  // Benchmarks near your record turn into a fight and fill slower by themselves. Old ones fly by
  get frontier() { return this.s.stage >= this.s.st.best - 1 && !this.s.virus; }
  bench(g, k) { const s = this.s, over = lg(s.run) - BENCH[s.stage].need; s.boss += g * k * (this.frontier ? 0.62 : 3) * this.benchS * Math.pow(10, clamp(over * 0.12, 0, 1)) / TUNE.bench; if (s.boss >= 1) this.pass(false); }
  pass(quick) { const s = this.s, i = s.stage; s.boss = -1; s.st.best = Math.max(s.st.best, i + 1); if (i === BENCH.length - 1) { s.done = true; s.last = 1; this.emit('finale'); return; } s.stage++; this.recalc(); this.emit('stage', { from: i, to: s.stage, quick }); }

  // --- buying
  buyHW(id, n, dry) { const h = HW[id], s = this.s, r = bulkQ(s.data, h.cost ** this.priceE, h.g ** this.priceE, s.hw[id], h.max, n, 400, 400); if (dry) return r; if (!r.n) return 0; s.data = s.data.sub(r.cost); if (s.data.lt(0)) s.data = Z(); s.hw[id] += r.n; this.recalc(); return r.n; }
  buyProg(i, n, dry) { const o = PROGS[i], s = this.s, r = bulkQ(s.data, o.cost ** this.priceE, o.g ** this.priceE, s.prog[i], 1e9, n, 2000, 2000); if (dry) return r; if (!r.n) return 0; s.data = s.data.sub(r.cost); if (s.data.lt(0)) s.data = Z(); s.prog[i] += r.n; this.recalc(); return r.n; }
  open(n) { return !n.req.length || n.req.some(r => this.s.bios[r]); }
  spend(def, lvls, pool, n, dry) { const l = lvls[def.id] || 0, r = bulk(pool.cur, def.cost, def.g > 1 ? def.g : 1.0000001, l, def.max, n); if (dry) return r; if (!r.n) return 0; pool.cur = pool.cur.sub(r.cost); if (pool.cur.lt(0)) pool.cur = Z(); lvls[def.id] = l + r.n; this.recalc(); return r.n; }
  // Every Version of the BIOS makes room for more levels
  nodeMax(d) { return d.max > 1e6 || d.max === 1 ? d.max : Math.ceil(d.max * (1 + 0.2 * this.s.deep.rk.flash)); }
  buyNode(id, n = 1, dry) { const d = NODE[id]; if (!this.open(d)) return dry ? { n: 0, cost: D(d.cost), show: 1 } : 0; return this.spend({ id, cost: d.cost, g: d.g, max: this.nodeMax(d) }, this.s.bios, this.s.si, n, dry); }
  buyKern(id, n = 1, dry) { return this.spend(KER[id], this.s.kern, this.s.ker, n, dry); }
  buyThread(n = 1, dry) { return this.spend({ id: 'threads', cost: 3, g: THRG, max: 1e9 }, this.s, this.s.ker, n, dry); }
  buyGate(id, n = 1, dry) { return this.spend(GATE[id], this.s.gates, this.s.qb, n, dry); }
  setArch(id) { const s = this.s; if (!s.archs[id]) { if (s.qb.cur.lt(ARC[id].cost)) return false; s.qb.cur = s.qb.cur.sub(ARC[id].cost); s.archs[id] = 1; } s.arch = id; this.recalc(); return true; }
  freeThreads() { let u = 0; for (const k in this.s.dm) u += this.s.dm[k]; return (this.s.threads || 0) - u; }
  assign(id, n) { const s = this.s, c = s.dm[id] || 0; n = Math.max(-c, Math.min(this.freeThreads(), n)); if (!n) return false; s.dm[id] = c + n; if (!s.dm[id]) delete s.dm[id]; this.recalc(); return true; }

  // --- cards
  putCard(i, id) { const b = this.s.board; if (id) { const k = b.cards.indexOf(id); if (k >= 0) b.cards[k] = b.cards[i]; } b.cards[i] = id; this.recalc(); }
  score(cards) { let t = 0; const n = this.famCount(cards), val = (k, op, v) => (W[k] || 0.1) * (op === '+' ? Math.log10(1 + v) * 10 : op === 'x' ? Math.log10(v) * 10 : v); for (const f in SETS) if (n[f] > 1) for (const [k, op, v] of SETS[f].fx[n[f] > 3 ? 1 : 0]) t += val(k, op, v); for (let i = 0; i < 12; i++) { const p = slotPower(i, this.grid, cards, this.lv) * this.cardM; if (p) for (const [k, op, v] of CARD[cards[i]].fx) t += (W[k] || 0.1) * (op === '+' ? Math.log10(1 + v * p) * 10 : v * p); } return t; }
  autofit(by = this.s.auto.fitBy || 'both') {
    const s = this.s, own = CARDS.map(c => c.id).filter(id => s.cards[id]), R = rng(s.board.seed + own.length); const worth = a => { const out = by === 'run' ? 0 : this.score(a); if (by === 'out') return out; const old = s.board.cards, pw = this.power; s.board.cards = a; this.power = a.map((_, i) => slotPower(i, this.grid, a, this.lv) * this.cardM); let t = 0; const Q = rng(5); for (let i = 0; i < 4; i++) { const q = this.runPlan({ rnd: Q, sync: 14, cat: i % 2, packets: 2 }); t += Math.log10(q.sec * q.mul + 1); } s.board.cards = old; this.power = pw; return out + t * (by === 'run' ? 1 : 0.9); };
    let best = s.board.cards.map((c, i) => (this.grid[i] ? c : null)), bs = worth(best);
    const live = [...Array(12).keys()].filter(i => this.grid[i]);
    for (let k = 0; k < (by === 'out' ? 420 : 300); k++) { const a = best.slice(), i = pick(live, R), id = pick(own, R); if (!id) break; const j = a.indexOf(id); if (j >= 0) a[j] = a[i]; a[i] = id; const sc = worth(a); if (sc > bs) { bs = sc; best = a; } }
    s.board.cards = best; this.recalc();
  }

  autos() {
    const s = this.s, h = s.ker.n; if (h >= 2 && s.auto.prog) this.buyAllProgs(); if (h >= 1 && s.auto.hw) this.buyAllHW(); if (h >= 8 && s.auto.bios) this.buyAllNodes(); if (s.qb.n >= 3 && s.auto.ker) this.buyAllKern();
    if (h >= 4 && s.auto.swap && !s.virus && !s.offers.length && this.canSwap() && s.si.t > 8 && this.siGain().gte(s.si.tot.mul(s.auto.swapX))) { this.swap(); this.takeBoard(this.bestOffer(s.auto.board)); this.emit('autoswap'); }
  }
  buyAllProgs() { this.batch(() => { for (let i = 7; i >= 0; i--) this.buyProg(i, Infinity); }); }
  buyAllHW() { this.batch(() => { for (const h of [...HARD].reverse()) { const r = this.buyHW(h.id, Infinity, true); if (r.n) this.buyHW(h.id, h.id === 'cpu' || h.id === 'cool' ? Math.max(1, r.n >> 1) : Infinity); } }); }
  buyAllNodes() { this.batch(() => this.nodes_()); }
  nodes_() { const s = this.s; for (let k = 0; k < 3; k++) for (const n of BIOS) { const l = s.bios[n.id] || 0; if (l < this.nodeMax(n) && this.open(n)) { const c = p10(Math.log10(n.cost) + Math.log10(n.g) * l); if (c.lte(s.si.cur.mul(n.max > 1e6 ? 0.5 : 1))) this.buyNode(n.id, n.max > 1e6 ? 1 : Infinity); } } }
  buyAllGates() { this.batch(() => this.gates_()); }
  gates_() { const s = this.s; if (!s.qb.n) return; for (const t of [...GATES].reverse()) { const r = this.buyGate(t.id, Infinity, true); if (r.n) this.buyGate(t.id, Math.max(1, Math.floor(r.n * 0.6))); } for (const f of ARCH) if (!s.archs[f.id] && s.qb.cur.gte(f.cost * 1.5)) this.setArch(f.id); }
  buyAllKern() { this.batch(() => this.kern_()); }
  kern_() { const s = this.s; for (const d of KERN) s.ker.cur.gte(d.cost) && this.buyKern(d.id, d.max > 1e6 ? Math.max(1, Math.floor(this.buyKern(d.id, Infinity, true).n * 0.7)) : Infinity); const n = this.buyThread(Infinity, true).n; if (n) { this.buyThread(Math.max(1, Math.floor(n * 0.7))); if (s.auto.dm !== false) this.spread(); } }
  // Hand out spare threads in proportion to what is already there, or evenly to start
  spread() { const s = this.s; let f = this.freeThreads(); if (f <= 0) return; const ids = DAEMONS.map(d => d.id), tot = ids.reduce((a, i) => a + (s.dm[i] || 0), 0), w = { cron: 3, heat: 2, scrap: 2, net: 1, watch: 1, idle: 1, fork: 2, time: 1.5, run: 2, tap: 1.5 }, W0 = 17; for (const i of ids) { const give = Math.min(f, Math.floor(tot ? f * (s.dm[i] || 0) / tot : f * w[i] / W0)); if (give) s.dm[i] = (s.dm[i] || 0) + give; } f = this.freeThreads(); const o = ids.sort((a, b) => (s.dm[a] || 0) / w[a] - (s.dm[b] || 0) / w[b]); for (let k = 0; f > 0; k++, f--) s.dm[o[k % o.length]] = (s.dm[o[k % o.length]] || 0) + 1; this.recalc(); }

  // --- resets
  ageT() { return TUNE.age / (this.deep.feat('flash', 'burn') ? 2 : 1); }
  kerT() { return TUNE.hdAge / (this.deep.feat('comp', 'burn') ? 2 : 1); }
  qbT() { return TUNE.obAge / (this.deep.feat('ent', 'burn') ? 2 : 1); }
  age() { return ripe(this.s.age / this.ageT(), TUNE.ageX); }
  kerAge() { return ripe(this.s.ker.t / this.kerT(), TUNE.hdX); }
  qbAge() { return ripe(this.s.qb.t / this.qbT(), TUNE.obX, 1.6); }
  addSi(d) { const b = this.s.si; b.cur = b.cur.add(d); b.tot = b.tot.add(d); if (b.tot.gt(b.best)) b.best = b.tot; }
  addKer(d) { const h = this.s.ker; h.cur = h.cur.add(d); h.tot = h.tot.add(d); if (h.tot.gt(h.best)) h.best = h.tot; }
  canSwap() { return this.s.stage >= 4; }
  siGain() { const L = lg(this.s.run), v = this.E.v; if (L < TUNE.bang) return ZERO; const x = p10(soft(Math.log10(2 * this.age()) + soft((L - TUNE.bang) / TUNE.bangD, TUNE.bangS, TUNE.softP) + v.si, TUNE.siS, TUNE.siP)); return (v.siE === 1 || x.lt(1) ? x : x.pow(v.siE)).floor(); }
  swap() {
    const s = this.s; if (!this.canSwap()) return null; const g = this.siGain(); this.addSi(g); const id = s.board.id, k = s.boards[id] || 0; if (k < 5) { s.boards[id] = k + 1; this.emit('mastery', { id, k: k + 1 }); }
    s.si.n++; s.si.run++; this.newRun(); s.offers = this.dealBoards(); return g;
  }
  newRun() { const s = this.s; s.deep.rk.volt = 0; s.data = D(15); s.run = Z(); s.stage = 0; s.boss = -1; s.si.t = 0; s.age = 0; for (const k in s.hw) s.hw[k] = 0; s.prog = PROGS.map(() => 0); s.up = 0; s.dust = 0; s.p.slice = 8; s.p.caught = 0; s.p.squash = 0; s.p.bag = 0; this.brink = 0; this.T = 35; this.down = 0; this.turbo = 0; this.spike = 0; this.warn = false; this.spikeIn = 30; s.virus = null; s.virusT = 0; this.recalc(); }
  dealBoards() {
    const n = this.s.si.n, w = [60, 24 + Math.min(20, n), Math.min(30, n * 0.8), n > 12 ? Math.min(12, n * 0.12) : 0], out = []; let pool = BOARDS.slice();
    while (out.length < this.offers && pool.length) { const tot = pool.reduce((a, b) => a + w[b.tier], 0); let r = Math.random() * tot, k = 0; while (k < pool.length - 1 && (r -= w[pool[k].tier]) > 0) k++; const b = pool[k]; pool.splice(k, 1);  out.push({ id: b.id, seed: 1 + Math.floor(Math.random() * 1e6), card: drawCard(this.s, this.luck * (1 + b.tier), 0, c => !out.some(o => o.card === c.id)), copies: 1 + b.tier + (this.s.ker.n >= 4 ? Math.floor(Math.log2(1 + this.s.ker.n)) : 0), q: Math.random() < (n < 2 ? 0.4 : 0.62) ? this.pickQuirk(b.tier) : null }); }
    return out;
  }
  pickQuirk(tier) { const L = QUIRKS.filter(q => (q.t || 0) <= tier), tot = L.reduce((a, q) => a + q.w, 0); let r = Math.random() * tot; for (const q of L) if ((r -= q.w) <= 0) return q.id; return L[0].id; }
  takeBoard(k) { const s = this.s, o = s.offers[k]; if (!o) return; const old = s.board.cards.filter(Boolean); s.board = makeBoard(o.id, o.seed, o.q || null); s.cards[o.card] = (s.cards[o.card] || 0) + o.copies; s.offers = []; this.recalc(); if (s.auto.fit) this.autofit(); else { let i = 0; for (const c of old) { while (i < 12 && !this.grid[i]) i++; if (i < 12) s.board.cards[i++] = c; } this.recalc(); } this.emit('board'); }
  bestOffer(how) { const s = this.s; if (!s.offers.length) return 0; const val = o => { const b = BOARD[o.id]; let t = b.slots * 0.12 + b.tier * 0.3; for (const [k, op, v] of b.fx.concat(o.q ? QUIRK[o.q].fx : [])) t += (W[k] || 0.1) * (op === '+' ? Math.log10(1 + v) * 3 : v * 0.5); if (how === 'new' && (s.boards[o.id] || 0) < 5) t += 5 + b.tier; if (!s.cards[o.card]) t += 1; return t; }; return s.offers.map((o, i) => [val(o), i]).sort((a, b) => b[0] - a[0])[0][1]; }

  canFormat() { return this.s.stage >= 8 || this.s.eon.gte(p10(BENCH[7].need + 1)); }
  kerGain() { const L = lg(this.s.eon), v = this.E.v; if (L < TUNE.hd) return ZERO; const x = p10(soft(soft((L - TUNE.hd) / TUNE.hdD, TUNE.hdS, TUNE.softP) + Math.log10(this.kerAge()) + v.ker, TUNE.kerS, TUNE.kerP)); return (v.kerE === 1 ? x : x.pow(v.kerE)).floor(); }
  format() {
    const s = this.s; if (!this.canFormat()) return null; const g = this.kerGain(); this.addKer(g); s.ker.n++; this.emit('mark', 'f'); if (s.qb.n >= 12) { this.recalc(); return g; }
    const keep = s.ker.n >= 12; for (const k in s.bios) { s.bios[k] = keep ? Math.ceil(s.bios[k] / 2) : 0; if (!s.bios[k]) delete s.bios[k]; }
    s.deep.rk.flash = 0; s.si.cur = Z(); s.si.tot = Z(); if (s.qb.n >= 1 || this.deep.feat('comp', 'keep')) this.addSi(s.si.best.mul(this.deep.feat('comp', 'keep') ? 0.05 : 0.01).floor()); s.si.run = 0; s.eon = Z(); s.ker.t = 0; this.newRun(); return g;
  }
  canLeap() { return this.s.stage >= 10 || this.s.top.gte(p10(BENCH[9].need + 1)); }
  qbGain() { const L = lg(this.s.top); if (L < TUNE.ob) return ZERO; return p10(soft(soft((L - TUNE.ob) / TUNE.obD, 4, 0.75) + Math.log10(this.qbAge()) + this.E.v.qb, TUNE.qbS, TUNE.qbP)).floor(); }
  leap() {
    const s = this.s; if (!this.canLeap()) return null; const g = this.qbGain(); s.qb.cur = s.qb.cur.add(g); s.qb.tot = s.qb.tot.add(g); s.qb.n++; s.qb.t = 0; this.emit('mark', 'q');
    if (this.deep.has('lan', 10)) { this.recalc(); return g; } this.deep.low(2); this.newRun(); return g;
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
    if (sec > T) this.deep.clock(sec - T); // downloads do not care about the offline limit
    return { sec, T, eff, data: s.run.sub(s.si.n === b.n ? b.d : 0), si: s.si.tot.sub(b.si), ker: s.ker.tot.sub(b.ker), stage: s.stage - b.stage, swaps: s.si.n - b.n };
  }
}
