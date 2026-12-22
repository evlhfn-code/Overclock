import { D, ZERO, lg, p10, bulk, clamp } from '../shared/num.js';
import { Fx } from '../shared/fx.js';
import { pick } from '../shared/util.js';
import { KEYS, STAGES, SNACKS, CLS, CLSW, CLSAVG, GROWTH, ORBS, TREE, LAWS, DMUP, LINGS, CURSES, LOOM, FORMS, HDM, OBM, ACH, STARS } from './data.js';

export const byId = a => Object.fromEntries(a.map(x => [x.id, x]));
export const GROW = byId(GROWTH), NODE = byId(TREE), LAW = byId(LAWS), DMU = byId(DMUP), LING = byId(LINGS), CURSE = byId(CURSES), THREAD = byId(LOOM), FORM = byId(FORMS);
const Z = () => D(0);
export const LINGG = 4.5;
export const TUNE = { bang: 10, bangD: 8, hd: 38, hdD: 13, ob: 80, obD: 55, chew: 22, bangS: 9, hdS: 3.3, softP: 0.75, age: 300, ageX: 16, hdAge: 1800, hdX: 16, obAge: 14400, obX: 10, dragS: 30, dragP: 0.79, pDM: 1, pDMd: 0.4, pStr: 6, pStrD: 2, pStrM: 0.5 };

const ripe = (x, max, p = 1.15) => max * Math.pow(Math.min(1, x), p);
const soft = (x, s, p) => (x <= s ? x : s * Math.pow(x / s, p));

export const fresh = () => ({
  v: 1, t: 0, made: Date.now(), seen: Date.now(),
  mass: Z(), uni: Z(), eon: Z(), top: Z(), ever: Z(),
  stage: 0, boss: -1, age: 0, up: Object.fromEntries(GROWTH.map(g => [g.id, 0])), orb: ORBS.map(() => 0),
  bb: { n: 0, run: 0, dust: Z(), tot: Z(), best: Z(), t: 0 }, tree: {}, law: null, deal: [], laws: {},
  hd: { n: 0, dm: Z(), tot: Z(), t: 0 }, dmu: {}, ling: {}, eq: [],
  curse: null, curses: {}, curseT: 0,
  ob: { n: 0, str: Z(), tot: Z(), t: 0 }, loom: {}, form: 'single', forms: { single: 1 },
  menu: SNACKS.map(() => 0), bossN: STAGES.map(() => 0), ach: {},
  st: { munch: 0, gold: 0, fren: 0, comet: 0, rival: 0, combo: 0, best: 0, bangT: 0 },
  auto: { grow: true, orb: true, bang: false, bangX: 2, tree: true, dm: true, law: 'ask', fren: true },
  buyN: 1, done: false, ng: 0, tut: {}, seenX: {}, set: { music: 0.7, sfx: 0.8, hap: 1, notation: 'short', calm: false, awake: true, quality: 'auto', silent: false },
});

export class Core {
  constructor(s) { this.s = s; this.E = new Fx(KEYS); this.ls = []; this.autoT = 0; this.achT = 0; this.fren = 0; this.combo = 0; this.meter = 0; this.rush = 0; this.recalc(); }
  on(f) { this.ls.push(f); }
  emit(k, d) { for (const f of this.ls) f(k, d); }

  recalc() {
    const s = this.s, E = this.E, cu = s.curse; E.reset();
    for (const g of GROWTH) if (g.fx) E.add(g.fx, this.gl(g.id));
    if (cu !== 'blank') for (const n of TREE) { const l = s.tree[n.id]; if (l) E.add(n.fx, l); }
    if (s.law) E.add(LAW[s.law].fx, 1);
    let ms = 0; for (const l of LAWS) { const k = s.laws[l.id]; if (k) { E.add(l.m, k); if (k >= 5) ms++; } } this.mastered = ms;
    for (const d of DMUP) { const l = s.dmu[d.id]; if (l) E.add(d.fx, l); }
    this.hatched = LINGS.filter(l => s.ling[l.id]).length;
    if (cu !== 'alone') for (const id of s.eq) if (s.ling[id]) E.add(LING[id].fx, s.ling[id]);
    let c = 0; for (const x of CURSES) { const k = s.curses[x.id]; if (k) { E.add(x.fx, k); c += k; } } this.cursed = c;
    for (const t of LOOM) { const l = s.loom[t.id]; if (l) E.add(t.fx, l); }
    E.add(FORM[s.form].fx, 1);
    let st = 0; for (const m of s.menu) for (const q of STARS) if (m >= q) st++; this.stars = st;
    E.addLog('mass', Math.log10(1 + 0.02 * st) + Object.keys(s.ach).length * Math.log10(1.03) + s.stage * Math.log10(2.5) + 3 * (s.ng || 0));
    // What you have earned in each layer also lifts everything below it.
    const ld = lg(s.bb.tot.add(1)), lm = lg(s.hd.tot.add(1)), ls = lg(s.ob.tot.add(1));
    E.addLog('mass', 0.6 * ld + TUNE.pDM * lm + TUNE.pStr * ls); E.addLog('dust', TUNE.pDMd * lm + TUNE.pStrD * ls); E.addLog('dm', TUNE.pStrM * ls);
    this.poolMass = { dust: 0.6 * ld, dm: TUNE.pDM * lm, str: TUNE.pStr * ls };

    const v = E.v;
    this.exp = v.exp * (cu === 'slow' || cu === 'all' ? 0.75 : 1);
    this.dragP = Math.min(0.97, TUNE.dragP + v.drag);
    this.priceE = cu === 'price' || cu === 'all' ? 1.4 : 1;
    this.tempo = Math.pow(10, v.tempo);
    this.spawn = Math.max(0.7, v.spawn) * (cu === 'sticky' ? 0.5 : 1);
    this.pull = Math.max(0.45, v.pull) * (cu === 'sticky' ? 0.5 : 1);
    this.cap = Math.min(110, Math.max(14, v.cap));
    this.comboCap = cu === 'sticky' ? 0 : Math.max(5, Math.floor(v.combo)); this.hold = clamp(v.hold, 0.7, 6);
    this.goldP = cu === 'alone' ? 0 : clamp(v.gold, 0, 0.35); this.goldM = p10(v.goldV + Math.log10(12));
    this.frenT = Math.max(3, v.frenT); this.frenM = v.frenM; this.frenOK = cu !== 'alone';
    this.siphon = v.siphon; this.speed = v.speed; this.offline = Math.min(1.5, v.offline); this.offH = v.offH; this.slots = Math.floor(v.slots); this.deal = Math.floor(v.deal);
    this.jaw = E.num('jaw');
    // orbiters
    const om = v.orb + v.mass; let sum = ZERO; this.orbOut = [];
    for (let i = 0; i < ORBS.length; i++) {
      const n = s.orb[i]; if (!n || cu === 'bare') { this.orbOut.push(ZERO); continue; }
      const x = p10(Math.log10(n * ORBS[i].out) + Math.floor(n / 25) * Math.LOG10E * Math.LN2 + om); this.orbOut.push(x); sum = sum.add(x);
    }
    this.mps = this.bend(sum);
    if (this.exp !== 1 && sum.gt(0)) { const k = this.mps.div(sum); this.orbOut = this.orbOut.map(o => o.mul(k)); }
    const b = this.gl('bite');
    this.biteV = cu === 'gum' ? ZERO : this.bend(p10(Math.log10(1 + b) + Math.floor(b / 10) * Math.log10(2) + v.munch + v.mass));
    this.munchV = this.biteV.add(cu === 'gum' ? ZERO : this.mps.mul(this.siphon));
  }
  // Cosmic drag: past a point, every extra power of ten counts for less. Exponent bonuses apply after it.
  bend(x) { const L = lg(x); if (L <= 0) return x; const S = TUNE.dragS, d = L <= S ? L : S * Math.pow(L / S, this.dragP); return d === L && this.exp === 1 ? x : p10(d * this.exp); }
  gl(id) { const l = this.s.up[id] || 0; return this.s.curse === 'frail' ? Math.min(10, l) : l; }

  gain(d) { const s = this.s; s.mass = s.mass.add(d); s.uni = s.uni.add(d); if (s.uni.gt(s.eon)) { s.eon = s.uni; if (s.eon.gt(s.top)) { s.top = s.eon; if (s.top.gt(s.ever)) s.ever = s.top; } } }

  // One snack swallowed. Returns what it paid.
  munch(cls, gold, helper, n = 1) {
    const s = this.s, st = s.st; st.munch += n; s.menu[s.stage * 6 + cls] += n;
    if (!helper) { this.combo++; this.comboT = this.hold; if (this.combo > st.combo) st.combo = this.combo; }
    let v = this.munchV.mul(CLS[cls] * n * this.comboMul() * (this.fren > 0 ? this.frenM : 1) * (this.rush > 0 ? 5 : 1));
    if (gold) { v = v.mul(this.goldM); st.gold++; }
    this.gain(v);
    if (this.fren <= 0 && this.frenOK) this.meter = Math.min(1, (this.meter || 0) + (gold ? 0.06 : 0.01 * Math.min(4, n)));
    return v;
  }
  comboMul() { return 1 + 0.02 * Math.min(this.combo, this.comboCap); }
  startFrenzy() { if (this.fren > 0 || (this.meter || 0) < 1) return false; this.fren = this.frenT; this.meter = 0; this.s.st.fren++; return true; }
  secs(n) { return this.mps.mul(n).add(this.munchV.mul(CLSAVG * this.spawn * 0.6 * this.comboMul() * n)); }

  // Average munching, for time away and for the balance simulation.
  rate(mode) { return this.spawn * (mode === 'active' ? 0.92 : clamp(0.38 + 0.12 * (this.speed - 1) + 0.12 * (this.pull - 1), 0.2, 0.85)); }
  perSec(mode) {
    const r = this.rate(mode), cm = 1 + 0.02 * this.comboCap * (mode === 'active' ? 0.9 : r * this.hold > 1.6 ? 0.6 : 0.15);
    const u = this.frenOK ? this.frenT / (this.frenT + 100 / r) : 0, fm = 1 + u * (this.frenM - 1) * (mode === 'active' ? 1 : 0.8);
    const g = this.goldM.mul(this.goldP).add(1);
    return this.munchV.mul(r * CLSAVG * cm * fm).mul(g);
  }

  tick(dt, virt, eff = 1) {
    const s = this.s, g = dt * this.tempo * eff; s.t += dt; s.bb.t += dt; s.age += g; s.hd.t += dt; s.ob.t += dt;
    if (this.mps.gt(0)) this.gain(this.mps.mul(g * (this.rush > 0 && !virt ? 5 : 1)));
    if (virt) {
      this.gain(this.perSec(virt).mul(g)); const n = this.rate(virt) * g; s.st.munch += n; s.st.gold += n * this.goldP; s.st.fren += this.frenOK ? g / (this.frenT + 100 / this.rate(virt)) : 0;
      for (let i = 0; i < 6; i++) s.menu[s.stage * 6 + i] += n * CLSW[i] / 100;
      if (s.boss >= 0) this.chew(g * (virt === 'active' ? 0.95 : 0.7));
    } else {
      if (this.rush > 0) this.rush -= dt;
      if (this.fren > 0) { this.fren -= dt; if (this.fren <= 0) this.emit('calm'); }
      if (this.combo > 0) { this.comboT -= dt; if (this.comboT <= 0) { if (this.combo >= 15) this.emit('combo', this.combo); this.combo = 0; } }
    }
    this.bossCheck();
    if (s.curse) { s.curseT += dt; if (lg(s.uni) >= this.curseGoal(s.curse)) this.breakCurse(); else if (s.curse === 'brief' && s.curseT > 600) this.leaveCurse(true); }
    const pd = s.hd.n >= 20 ? 0.1 : s.hd.n >= 6 ? 0.01 : 0;
    if (pd && this.canBang()) this.addDust(this.bangGain().mul(pd * dt));
    const pm = s.ob.n >= 8 ? 0.01 : s.ob.n >= 2 ? 0.001 : 0;
    if (pm && s.eon.gte(p10(TUNE.hd))) this.addDM(this.hdGain().mul(pm * dt));
    if ((this.autoT -= dt) <= 0) { this.autoT = 0.4; this.autos(); this.recalc(); }
    if ((this.achT -= dt) <= 0) { this.achT = 1; this.checkAch(); }
  }
  addDust(d) { const b = this.s.bb; b.dust = b.dust.add(d); b.tot = b.tot.add(d); if (b.tot.gt(b.best)) b.best = b.tot; }
  addDM(d) { const h = this.s.hd; h.dm = h.dm.add(d); h.tot = h.tot.add(d); }

  bossCheck() {
    const s = this.s; if (s.done && s.stage >= 11) return;
    for (let i = 0; i < 12; i++) {
      const need = STAGES[s.stage].need, L = lg(s.uni);
      if (s.boss < 0 && L >= need) { s.boss = 0; this.emit('boss', s.stage); }
      if (s.boss >= 0 && s.hd.n >= 3 && L >= need + 1 && s.stage < 11) { this.eatBoss(true); continue; }
      break;
    }
  }
  chewRate() { const over = lg(this.s.uni) - STAGES[this.s.stage].need; return (this.jaw * Math.pow(10, clamp(over * 0.12, 0, 1))) / TUNE.chew; }
  chew(dt) { const s = this.s; if (s.boss < 0) return; s.boss += this.chewRate() * dt; if (s.boss >= 1) this.eatBoss(false); }
  eatBoss(quick) {
    const s = this.s, i = s.stage; s.bossN[i]++; s.boss = -1; s.st.best = Math.max(s.st.best, i + 1);
    if (i === 11) { s.done = true; this.emit('finale'); return; }
    this.gain(this.secs(quick ? 0 : 20)); s.stage++; this.recalc(); this.emit('stage', { from: i, to: s.stage, quick });
  }

  // --- buying
  buyGrowth(id, n, dry) {
    const g = GROW[id], s = this.s, r = bulk(s.mass, g.cost ** this.priceE, g.g ** this.priceE, s.up[id], s.curse === 'frail' ? Math.min(10, g.max) : g.max, n);
    if (dry) return r; if (!r.n) return 0; s.mass = s.mass.sub(r.cost); if (s.mass.lt(0)) s.mass = Z(); s.up[id] += r.n; this.recalc(); return r.n;
  }
  buyOrb(i, n, dry) {
    const o = ORBS[i], s = this.s, r = bulk(s.mass, o.cost ** this.priceE, o.g ** this.priceE, s.orb[i], 1e9, n);
    if (dry) return r; if (!r.n) return 0; s.mass = s.mass.sub(r.cost); if (s.mass.lt(0)) s.mass = Z(); s.orb[i] += r.n; this.recalc(); return r.n;
  }
  open(n) { return !n.req.length || n.req.some(r => this.s.tree[r]); }
  spend(def, lvls, pool, key, n, dry) {
    const l = lvls[def.id] || 0, r = bulk(pool[key], def.cost, def.g > 1 ? def.g : 1.0000001, l, def.max, n);
    if (dry) return r; if (!r.n) return 0; pool[key] = pool[key].sub(r.cost); if (pool[key].lt(0)) pool[key] = Z(); lvls[def.id] = l + r.n; this.recalc(); return r.n;
  }
  buyNode(id, n = 1, dry) { const d = NODE[id]; if (!this.open(d)) return dry ? { n: 0, cost: D(d.cost), show: 1 } : 0; return this.spend(d, this.s.tree, this.s.bb, 'dust', n, dry); }
  buyDM(id, n = 1, dry) { return this.spend(DMU[id], this.s.dmu, this.s.hd, 'dm', n, dry); }
  buyLing(id, n = 1, dry) {
    const d = LING[id], s = this.s, had = s.ling[id], r = this.spend({ ...d, g: LINGG, max: 1e9 }, s.ling, s.hd, 'dm', n, dry);
    if (!dry && r && !had) { if (s.eq.length < this.slots) s.eq.push(id); this.recalc(); this.emit('hatch', { id, auto: this.busy }); } return r;
  }
  lingOpen(i) { return i < 2 || !!this.s.ling[LINGS[i - 1].id]; }
  toggleLing(id) { const s = this.s, k = s.eq.indexOf(id); if (k >= 0) s.eq.splice(k, 1); else { if (s.eq.length >= this.slots) s.eq.shift(); s.eq.push(id); } this.recalc(); }
  buyThread(id, n = 1, dry) { return this.spend(THREAD[id], this.s.loom, this.s.ob, 'str', n, dry); }
  setForm(id) { const s = this.s; if (!s.forms[id]) { if (s.ob.str.lt(FORM[id].cost)) return false; s.ob.str = s.ob.str.sub(FORM[id].cost); s.forms[id] = 1; } s.form = id; this.recalc(); return true; }

  // --- automation
  autos() {
    const s = this.s, h = s.hd.n;
    if (h >= 2 && s.auto.orb) this.buyAllOrbs(); if (h >= 1 && s.auto.grow) this.buyAllGrowth();
    if (h >= 8 && s.auto.tree) this.buyAllNodes();
    if (s.ob.n >= 3 && s.auto.dm) { this.busy = true; this.buyAllDM(); this.busy = false; }
    if (h >= 4 && s.auto.bang && !s.curse && this.canBang() && s.bb.t > 8 && this.bangGain().gte(s.bb.tot.mul(s.auto.bangX))) { this.bang(); this.takeLaw(this.bestLaw(s.auto.law)); this.emit('autobang'); }
  }
  buyAllOrbs() { for (let i = 7; i >= 0; i--) this.buyOrb(i, Infinity); }
  buyAllGrowth() { for (const g of GROWTH) { const r = this.buyGrowth(g.id, Infinity, true); if (r.n) this.buyGrowth(g.id, Infinity); } }
  buyAllNodes() { for (let k = 0; k < 3; k++) for (const n of TREE) if (this.open(n) && (this.s.tree[n.id] || 0) < n.max) { const c = p10(Math.log10(n.cost) + Math.log10(n.g) * (this.s.tree[n.id] || 0)); if (c.lte(this.s.bb.dust.mul(n.max > 1e6 ? 0.5 : 1))) this.buyNode(n.id, n.max > 1e6 ? 1 : Infinity); } }
  buyAllDM() {
    const s = this.s; for (const d of DMUP) this.s.hd.dm.gte(d.cost) && this.buyDM(d.id, d.max > 1e6 ? Math.max(1, Math.floor(this.buyDM(d.id, Infinity, true).n * 0.7)) : Infinity);
    LINGS.forEach((l, i) => { if (this.lingOpen(i)) { const n = this.buyLing(l.id, Infinity, true).n; if (n) this.buyLing(l.id, Math.max(1, Math.floor(n * 0.7))); } });
  }

  // --- resets
  // Older universes leave more behind. Full value once one is five minutes old.
  age() { return ripe(this.s.age / TUNE.age, TUNE.ageX); }
  canBang() { return this.s.stage >= 4; }
  bangGain() { const L = lg(this.s.uni); if (L < TUNE.bang) return ZERO; const x = p10(Math.log10(2 * this.age()) + soft((L - TUNE.bang) / TUNE.bangD, TUNE.bangS, TUNE.softP) + this.E.v.dust); return (this.E.v.dustE === 1 || x.lt(1) ? x : x.pow(this.E.v.dustE)).floor(); }
  bang() {
    const s = this.s; if (!this.canBang()) return null; const g = this.bangGain(); this.addDust(g);
    if (s.law) { const k = s.laws[s.law] || 0; if (k < 5) { s.laws[s.law] = k + 1; this.emit('mastery', { id: s.law, k: k + 1 }); } }
    s.bb.n++; s.bb.run++; this.newUniverse(); s.deal = this.dealLaws(); return g;
  }
  newUniverse() {
    const s = this.s; s.mass = Z(); s.uni = Z(); s.stage = 0; s.boss = -1; s.bb.t = 0; s.age = 0; s.law = null; s.deal = []; for (const k in s.up) s.up[k] = 0; s.orb = ORBS.map(() => 0);
    this.combo = 0; this.fren = 0; this.meter = 0; s.curse = null; s.curseT = 0; this.recalc();
  }
  dealLaws() {
    const s = this.s, n = s.bb.n, w = [60, 24 + Math.min(20, n), Math.min(30, n * 0.8), Math.min(12, n > 12 ? n * 0.12 : 0)], out = [];
    let pool = LAWS.slice();
    while (out.length < this.deal && pool.length) { const tot = pool.reduce((a, l) => a + w[l.tier], 0); let r = Math.random() * tot, k = 0; while (k < pool.length - 1 && (r -= w[pool[k].tier]) > 0) k++; out.push(pool[k].id); pool.splice(k, 1); }
    return out;
  }
  takeLaw(id) { const s = this.s; s.law = id; s.deal = []; this.recalc(); }
  bestLaw(how) {
    const s = this.s; if (!s.deal.length) return null;
    if (how === 'new') { const m = s.deal.filter(l => (s.laws[l] || 0) < 5); if (m.length) return m.sort((a, b) => LAW[b].tier - LAW[a].tier)[0]; }
    let best = null, bv = -Infinity; const old = s.law; for (const id of s.deal) { s.law = id; this.recalc(); const v = this.E.v.mass + Math.max(this.E.v.munch, this.E.v.orb) + this.E.v.dust * 1.5 + this.E.v.tempo + this.E.v.goldV * 0.3; if (v > bv) { bv = v; best = id; } }
    s.law = old; this.recalc(); return best;
  }

  canHD() { return this.s.stage >= 8 || this.s.eon.gte(p10(STAGES[7].need + 1)); }
  hdAge() { return ripe(this.s.hd.t / TUNE.hdAge, TUNE.hdX); }
  obAge() { return ripe(this.s.ob.t / TUNE.obAge, TUNE.obX, 1.6); }
  hdGain() { const L = lg(this.s.eon); if (L < TUNE.hd) return ZERO; const x = p10(soft((L - TUNE.hd) / TUNE.hdD, TUNE.hdS, TUNE.softP) + Math.log10(this.hdAge()) + this.E.v.dm); return (this.E.v.dmE === 1 ? x : x.pow(this.E.v.dmE)).floor(); }
  heatDeath() {
    const s = this.s; if (!this.canHD()) return null; const g = this.hdGain(); this.addDM(g); s.hd.n++;
    if (s.ob.n >= 12) { this.recalc(); return g; }
    const keep = s.hd.n >= 12; for (const k in s.tree) { s.tree[k] = keep ? Math.ceil(s.tree[k] / 2) : 0; if (!s.tree[k]) delete s.tree[k]; }
    s.bb.dust = Z(); s.bb.tot = Z(); if (s.ob.n >= 1) this.addDust(s.bb.best.mul(0.01).floor()); s.bb.run = 0; s.eon = Z(); s.hd.t = 0; this.newUniverse(); return g;
  }
  canOB() { return this.s.stage >= 10 || this.s.top.gte(p10(STAGES[9].need + 1)); }
  obGain() { const L = lg(this.s.top); if (L < TUNE.ob) return ZERO; return p10((L - TUNE.ob) / TUNE.obD + Math.log10(this.obAge()) + this.E.v.str).floor(); }
  eatSelf() {
    const s = this.s; if (!this.canOB()) return null; const g = this.obGain(); s.ob.str = s.ob.str.add(g); s.ob.tot = s.ob.tot.add(g); s.ob.n++; s.ob.t = 0;
    s.hd.dm = Z(); s.hd.tot = Z(); s.dmu = {}; if (s.ob.n < 5) for (const k in s.ling) s.ling[k] = 1;
    s.tree = {}; s.bb.dust = Z(); s.bb.tot = Z(); this.addDust(s.bb.best.mul(0.01).floor()); s.bb.run = 0; s.eon = Z(); s.top = Z(); s.hd.t = 0; this.newUniverse(); return g;
  }

  curseGoal(id) { if (!id) return Infinity; const t = this.s.curses[id] || 0; return t >= 5 ? Infinity : CURSE[id].goal[t]; }
  enterCurse(id) { const s = this.s; if ((s.curses[id] || 0) >= 5) return; this.newUniverse(); s.curse = id; s.curseT = 0; this.recalc(); this.emit('curse', id); }
  leaveCurse(fail) { const id = this.s.curse; this.newUniverse(); this.s.deal = this.dealLaws(); this.emit('uncurse', { id, fail }); }
  breakCurse() { const s = this.s, id = s.curse; s.curses[id] = (s.curses[id] || 0) + 1; this.newUniverse(); s.deal = this.dealLaws(); this.emit('broke', { id, tier: s.curses[id] }); }

  checkAch() { const s = this.s; for (const a of ACH) if (!s.ach[a[0]] && a[3](s, this)) { s.ach[a[0]] = 1; this.emit('ach', a); } }

  // Time away, played out in chunks through the same rules.
  away(sec) {
    const s = this.s, before = { mass: s.uni, dust: s.bb.tot, dm: s.hd.tot, stage: s.stage, bangs: s.bb.n }; const T = Math.min(sec, this.offH * 3600), N = Math.min(600, Math.ceil(T / 4)), eff = this.offline;
    if (s.deal.length) this.takeLaw(this.bestLaw('best'));
    for (let i = 0; i < N; i++) { this.autoT = 0; this.tick(T / N, 'auto', eff); }
    return { sec, T, eff, mass: s.uni.sub(s.bb.n === before.bangs ? before.mass : 0), dust: s.bb.tot.sub(before.dust), dm: s.hd.tot.sub(before.dm), stage: s.stage - before.stage, bangs: s.bb.n - before.bangs };
  }
}
