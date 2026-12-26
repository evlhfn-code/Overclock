import { D, ZERO, p10, lg, clamp } from '../shared/num.js';
import { pick, rng, shuffle } from '../shared/util.js';
import { RANKS, JOBS, TEXTS, FILES, EVENTS, CANS, BOXES, STICK, SKINS, FIN, DAILY, starsOf, CALLS, MISSED, PAIRS, TODAY } from './more.js';
import { CARDS, RAR } from './data.js';
import { byId, STK, drawCard, neighbors } from './core.js';
export const JOB = byId(JOBS), EVT = byId(EVENTS), SKIN = byId(SKINS), CAN = byId(CANS);
const R = Math.random;
export const xpNeed = lv => Math.round(24 + 24 * lv + 0.9 * lv * lv);
export const rankOf = f => { let k = 0; while (k < RANKS.length - 1 && f >= RANKS[k + 1][0]) k++; return k; };
const nice = n => (n < 12 ? Math.round(n) : n < 60 ? Math.round(n / 5) * 5 : n < 400 ? Math.round(n / 10) * 10 : n < 4000 ? Math.round(n / 50) * 50 : Math.round(n / 1000) * 1000);

// Where the beat is, as the player hears it. Follows the song when there is one and keeps time by itself when there is not.
export class Beat {
  constructor(synth) { this.s = synth; this.cal = 0; this.vt = 0; this.hit = -1; }
  tick(dt) { this.vt += dt; }
  now() { const S = this.s, c = S.ctx; if (c && c.state === 'running' && S.song && S.beats && S.beats.length) { const b = S.beats[S.beats.length - 1], lat = c.outputLatency || c.baseLatency || 0.02; return [c.currentTime - lat - this.cal, b[0], b[1]]; } const per = 60 / (S.song ? S.song.bpm * (S.rate || 1) : 104); return [this.vt - this.cal * 0.5, 0, per]; }
  phase() { const [n, b, per] = this.now(), k = (n - b) / per; return k - Math.floor(k); }
  get per() { return this.now()[2]; }
  // Signed distance to the nearest beat in seconds, and which beat it is
  near() { const [n, b, per] = this.now(), k = Math.round((n - b) / per); return [n - b - k * per, Math.round((b + k * per) * 8)]; }
  judge() { const [d, id] = this.near(); if (Math.abs(d) < 0.2) this.cal = clamp(this.cal + d * 0.05, -0.24, 0.24); if (id === this.hit) return 0; const a = Math.abs(d), q = a < 0.072 ? 2 : a < 0.13 ? 1 : 0; if (q) this.hit = id; return q; }
}

export class Play {
  constructor(core) { this.c = core; this.s = core.s; this.ls = []; this.sync = 0; this.chg = clamp(core.s.p.chg || 0, 0, 1); this.fever = 0; this.ev = null; this.evIn = 95; this.last = ''; this.can = core.can = {}; this.busy = false; this.jobT = 1.5; this.slow = 0; this.txtT = 6; this.rank = 0; this.hotT = 0; this.readyT = 0; this.call = null; this.callIn = 260; this.lastCall = ''; this.chain = 0; this.chainT = 0; this.now = 0; this.tapT = 0; if (this.s.board.q && this.has('jump')) this.chg = 1; core.on((k, d) => this.hear(k, d)); }
  on(f) { this.ls.push(f); } emit(k, d) { for (const f of this.ls) f(k, d); }
  get p() { return this.s.p; } has(u) { return !!this.s.p.stick[u]; }

  hear(k, d) {
    const p = this.p; if (k === 'crash') { this.c.flow = this.has('parachute') ? this.c.flow * 0.5 : 0; this.fever = 0; this.sync = 0; this.count('crash'); } else if (k === 'close') { p.st.close++; this.flow(14); this.xp(5); const g = this.c.rateNow().mul(8); this.c.gain(g); this.count('close'); this.emit('close', g); }
    else if (k === 'stage') { this.count('bench'); if (!d.quick) { this.xp(8 + d.from * 2); if (!p.fights[d.from]) { p.fights[d.from] = 1; this.box(d.from > 8 ? 3 : d.from > 5 ? 2 : d.from > 2 ? 1 : 0); } else if (R() < 0.12) this.box(R() < 0.7 ? 0 : 1); } } else if (k === 'mastery') { this.log('s'); this.count('swap'); this.xp(20); if (d.k === 5) this.box(2); } else if (k === 'board') { if (this.has('jump')) this.chg = 1; this.sync = 0; } else if (k === 'clean') { this.xp(60); this.box(2); } else if (k === 'ach') this.xp(12); else if (k === 'mark') this.log(d);
  }

  // --- taps
  // q: 0 off the beat, 1 on it, 2 dead on it. auto: made by a held finger or by tapd
  pulse(q, auto) {
    const c = this.c, s = this.s, st = this.p.st; if (c.down > 0) return null; let u = c.mute ? 0 : 1;
    if (q) { this.sync += s.board.q === 'loud' ? 2 : 1; u *= 3 + Math.min(this.sync, 60) * 0.16; if (this.sync > st.sync) st.sync = this.sync; if (q === 2) { st.perf++; this.count('perfect'); } this.count('sync', this.sync); } else if (!auto) this.sync = Math.floor(this.sync * 0.6);
    if (q && this.ev && this.ev.id === 'disco') { u *= 2; this.sync++; this.ev.score += q === 2 ? 1 : 0.5; } const crit = this.fever > 0 ? R() < 0.5 : R() < c.critC * (this.can.lemon ? 4 : 1) * (this.ev && this.ev.id === 'gold' ? 2 : 1); if (crit) { u *= c.critM; st.crit++; this.count('crit'); }
    if (this.can.cherry) u *= 8; if (this.ev && this.ev.id === 'flare') u *= R() < 0.25 ? 0 : 30 * R() * R(); if (auto) u *= 0.8;
    const k = Math.pow(10, Math.min(200, c.clkL)), g = c.rateNow().mul(0.2 * u * k).add(u * Math.min(k, 1e6)); c.gain(g); if (!auto || auto === 1) { st.tap++; this.count('tap'); }
    this.flow(q ? (q === 2 ? 1.7 : 1.1) + Math.min(this.sync, 50) * 0.02 : auto ? 0.05 : 0.18, 1); if (crit) this.flow(1.2, 1); this.charge(q ? 0.008 : auto ? 0.0015 : 0.004); return { g, u, crit, q };
  }
  // Steady tapping and heat fill it less and less the higher it gets. The last stretch takes something big: a Run, a catch, a close call.
  flow(n, steady) { const c = this.c; if (c.down > 0) return; c.flow = clamp(c.flow + n * c.flowG * (steady ? this.easy(c.flow) : 1), 0, 100); }
  easy(f) { return clamp(1.08 - f / 90, 0.05, 1); }
  charge(n) { const was = this.chg; this.chg = Math.min(1, this.chg + n * this.c.chgM * (this.can.grape ? 3 : 1)); if (was < 1 && this.chg >= 1) { this.readyT = 0; this.emit('ready'); } }
  // Something got caught, squashed or closed: k is the job counter, sec the payoff in seconds of data
  catch(k, mul = 1) { const p = this.p; if (k === 'pkt' || k === 'gold' || k === 'pop') p.caught++; if (k === 'bug') { p.squash++; p.st.bug++; } if (k === 'pkt' || k === 'gold') { this.chain = this.now - this.chainT < 2.4 ? this.chain + 1 : 1; this.chainT = this.now; mul *= 1 + 0.15 * Math.min(24, this.chain - 1); } const g = this.c.tapGain(mul * (k === 'bug' && this.s.board.q === 'infested' ? 3 : 1)); this.count(k); if (k === 'gold') { this.count('pkt'); p.st.gold++; } this.flow(k === 'bug' ? 1.5 : k === 'gold' ? 5 : 2); this.charge(k === 'bug' ? 0.02 : 0.03); return g; }

  // --- Runs
  startRun(o = {}) { if (this.chg < 1 || this.c.down > 0) return null; const sup = this.super, plan = this.c.runPlan({ sync: this.sync, sup, all: 1, ...o }); plan.sup = sup; this.chg = 0; return plan; }
  get super() { return this.p.runs % 10 === 9; }
  endRun(plan) {
    const c = this.c, p = this.p, st = p.st, g = c.mute ? ZERO : c.rateNow().mul(p10(plan.L)), m = plan.mul * Math.pow(10, Math.min(200, c.runL)); c.gain(g); p.runs++; if (m > st.runx) st.runx = m; st.fired = Math.max(st.fired, plan.fired); c.T = Math.max(c.amb, c.T - plan.cooling); c.charge = Math.min(1, c.charge + plan.tfill); if (plan.si && c.canSwap()) c.addSi(c.siGain().mul(plan.si)); if (plan.taught) p.ai++; if (plan.grew) p.plant = Math.min(60, (p.plant || 0) + 0.1); if (plan.ate && p.slice > 0) p.slice--; let up = 0; const met = []; for (const q of plan.steps) { if (q.duo) { if (!p.duo[q.duo]) { p.duo[q.duo] = 1; met.push(q.duo); up = 1; } continue; } const a = p.fire[q.id] || 0; p.fire[q.id] = a + 1; const k = starsOf(a + 1); if (k > starsOf(a)) { up = 1; this.emit('star', { id: q.id, k }); } } if (up) c.recalc(); for (const id of met) { p.scrap += 20; this.xp(40); this.count('pair'); this.emit('pair', id); }
    this.count('run'); this.count('runx', m); this.count('fire', plan.fired); this.flow(6 + Math.min(10, plan.fired * 0.7) + plan.warm); this.xp(4 + Math.min(20, plan.fired)); this.chg = Math.min(1, plan.fill); c.runKey = null; const again = this.has('encore') && !plan.encore && R() < 0.2; if (again) this.chg = 1; return { g, m, again };
  }

  // --- XP, levels, stickers
  xp(n) { const p = this.p; p.xp += n * this.c.xpM; let up = 0; while (p.xp >= xpNeed(p.lv)) { p.xp -= xpNeed(p.lv); p.lv++; p.picks++; up++; } if (up) this.emit('level', p.lv); }
  offer() { const p = this.p; if (!p.offer.length) { const L = STICK.filter(k => (p.stick[k.id] || 0) < k.n), out = []; while (out.length < 3 && L.length) { const w = L.map(k => (k.u ? (p.lv < 4 ? 0.2 : 0.7) : 1)), tot = w.reduce((a, b) => a + b, 0); let r = R() * tot, i = 0; while (i < L.length - 1 && (r -= w[i]) > 0) i++; out.push(L[i].id); L.splice(i, 1); } p.offer = out; } return p.offer; }
  choose(id) { const p = this.p; p.stick[id] = (p.stick[id] || 0) + 1; let at = null, far = -1; for (let i = 0; i < 26; i++) { const x = 0.12 + R() * 0.76, y = 0.12 + R() * 0.76, d = Math.min(...p.lid.slice(-40).map(q => Math.hypot(q[1] - x, q[2] - y)), 0.3) - Math.max(0, 0.22 - Math.hypot(x - 0.82, y - 0.2)); if (d > far) { far = d; at = [x, y]; } } p.lid.push([id, at[0], at[1], (R() - 0.5) * 0.7]); if (p.lid.length > 90) p.lid.shift(); p.picks = Math.max(0, p.picks - 1); p.offer = []; this.c.recalc(); }

  // --- packages
  box(t, n = 1) { this.p.boxes[Math.min(4, t)] += n; this.emit('box', t); }
  get boxN() { return this.p.boxes.reduce((a, b) => a + b, 0); }
  roll(luck) { for (let f = 5; f > 0; f--) if (R() < Math.min(0.7, FIN[f].p * luck)) return f; return 0; }
  openBox(t, more = 0) {
    const p = this.p, s = this.s, c = this.c, B = BOXES[t], out = []; if (!p.boxes[t]) return null; p.boxes[t]--; p.opened++; this.count('box'); const luck = B.luck * c.luck, no = p.opened, bonus = s.ker.n >= 4 ? Math.floor(Math.log2(1 + s.ker.n)) : 0;
    const card = (id, f = this.roll(luck)) => { const fresh = !s.cards[id], n = 1 + Math.floor(R() * (1 + t)) + bonus, was = p.fin[id] || 0; s.cards[id] = (s.cards[id] || 0) + n; let up = false, dust = 0; if (f > was) { p.fin[id] = f; up = true; } else if (f) { dust = Math.round(FIN[f].cost * 0.2); p.scrap += dust; } out.push({ k: 'card', id, n, f, fresh, up, dust, r: Math.max(fresh ? Math.max(1, RAR[id]) : Math.min(2, RAR[id]) , f) }); };
    if (no === 1) { card('punch', 0); card('gfx', 0); } else if (no === 2) { card('ram2', 1); card('sound', 0); this.nudge = 1; } else for (let i = 0; i < B.items - 1 + more; i++) {
      const r = R(); if (i === 0 || r < 0.42) { const id = drawCard(s, luck, 0.02 + p.pity * 0.013); p.pity = s.cards[id] ? p.pity + 1 : 0; card(id); } else if (r < 0.62) { const m = Math.round((2 + R() * 5) * (1 + t) * (t > 2 ? 3 : 1)), g = c.rateNow().add(c.base(0.6).mul(0.5)).mul(60 * m); c.gain(g); out.push({ k: 'data', g, m, r: m > 25 ? 3 : m > 10 ? 1 : 0 }); } else if (r < 0.79) { const tot = CANS.reduce((a, k) => a + k.w, 0); let q = R() * tot, j = 0; while (j < CANS.length - 1 && (q -= CANS[j].w) > 0) j++; p.cans[j]++; out.push({ k: 'can', i: j, r: j === 5 ? 2 : 1 }); } else if (r < 0.89) { const L = SKINS.filter(k => k.r && !p.skins[k.id] && R() < 0.5 * luck / Math.pow(4, k.r)); if (L.length) { this.wear(pick(L), out); } else { const n = Math.round(12 * (1 + t)); this.xp(n); out.push({ k: 'xp', n, r: 0 }); } } else { const n = Math.round((B.scrap[0] + B.scrap[1]) * (1 + R())); p.scrap += n; out.push({ k: 'scrap', n, r: 1 }); } }
    if (no === 5 && !SKINS.some(k => k.k === 'tape' && k.r && p.skins[k.id])) this.wear(pick(SKINS.filter(k => k.k === 'tape' && k.r === 1)), out);
    this.plugIn(out); if (this.nudge) { this.nudge = 0; this.seat('gfx', 'sound'); } if (p.file < FILES.length && no > 2 && R() < 0.13 + t * 0.07) { out.push({ k: 'file', i: p.file, r: 3 }); p.file++; } const n = Math.round(B.scrap[0] + R() * (B.scrap[1] - B.scrap[0])); p.scrap += n; out.push({ k: 'scrap', n, r: 0 }); out.sort((a, b) => a.r - b.r); c.recalc(); this.xp(4 + t * 6); return out;
  }
  // A card you did not have goes straight into a free slot
  plugIn(items) { const s = this.s, c = this.c, b = s.board; for (const it of items) { if (it.k !== 'card' || b.cards.includes(it.id)) continue; const L = [...Array(12).keys()].filter(i => c.grid[i] && !b.cards[i]); if (!L.length) break; b.cards[L.sort((x, y) => (c.grid[y] === 2) - (c.grid[x] === 2) || x - y)[0]] = it.id; it.in = 1; } }
  // A new look. Tapes go straight into the deck
  wear(k, out) { this.p.skins[k.id] = 1; out && out.push({ k: 'skin', id: k.id, r: k.r + 1 }); if (k.k === 'tape') { const L = this.p.look; if (L.tape === 'auto') L.tape = 'shuf'; this.emit('tape', k); } }
  // Swaps cards round so that these two end up side by side. Used once, so that everybody meets their first pair early
  seat(a, b) { const c = this.c, B = this.s.board.cards, keep = B.indexOf('punch'), sw = (i, j) => { const x = B[i]; B[i] = B[j]; B[j] = x; }; if (!B.includes(a) || !B.includes(b) || neighbors[B.indexOf(a)].includes(B.indexOf(b))) return; const L = []; for (let i = 0; i < 12; i++) if (c.grid[i]) for (const j of neighbors[i]) if (c.grid[j]) L.push([i, j, (i === keep) + (j === keep)]); L.sort((x, y) => x[2] - y[2]); if (!L.length) return; sw(B.indexOf(a), L[0][0]); sw(B.indexOf(b), L[0][1]); }
  polish(id) { const p = this.p, f = (p.fin[id] || 0) + 1; if (f > 5 || p.scrap < FIN[f].cost) return false; p.scrap -= FIN[f].cost; p.fin[id] = f; this.c.recalc(); return true; }

  drink(i) { const p = this.p; if (!p.cans[i]) return false; p.cans[i]--; const C = CANS[i]; this.count('soda'); if (C.id === 'mystery') { const L = CANS.slice(0, 5).filter(() => R() < 0.55); L.forEach(k => (this.can[k.id] = Math.max(this.can[k.id] || 0, 0) + C.d)); return L; } this.can[C.id] = (this.can[C.id] || 0) + C.d; return [C]; }

  // --- jobs
  count(k, n = 1) { for (const j of this.p.jobs) { const d = JOB[j.id]; if (!d || d.k !== k || j.ok) continue; j.got = d.max || d.one ? Math.max(j.got, n) : j.got + n; if (j.got >= j.goal) { j.got = j.goal; j.ok = 1; this.emit('jobok', j); } } const T = this.p.list; if (T && !T.ok) { let hit = 0; for (const q of T.L) if (q.k === k && q.got < q.n) { q.got = Math.min(q.n, q.got + n); if (q.got >= q.n) { hit = 1; this.emit('todo', q); } } if (hit && T.L.every(q => q.got >= q.n)) { T.ok = 1; this.p.lists++; this.box(2); this.box(1); this.xp(80); this.emit('list', 1); } } }
  newJob() {
    const p = this.p, s = this.s, act = new Set(p.jobs.map(j => j.id)), who = p.jobs.map(j => JOB[j.id].who), L = JOBS.filter(j => !act.has(j.id) && j.id !== this.lastJob && !(j.one && p.once[j.id]) && (!j.need || j.need(s)) && who.filter(w => w === j.who).length < 2); if (!L.length) return; const d = p.jobN === 0 && !p.jobs.length ? JOB.k3 : p.jobN < 3 ? pick(L.filter(j => ['tap', 'pkt', 'part', 'app', 'perfect', 'pop', 'hotT', 'cool'].includes(j.k))) || pick(L) : pick(L);
    const x = Math.pow(p.jobN, 0.8), goal = d.one || d.k === 'hitT' ? d.g : d.k === 'runx' ? Math.max(3, nice(Math.max(d.g, p.st.runx * (0.4 + R() * 0.4)))) : d.k === 'sync' ? Math.min(200, nice(d.g * (1 + d.up * x))) : nice((p.jobN < 2 ? 0.5 : 1) * d.g * (0.8 + R() * 0.5) * (1 + d.up * x)) || 1, r = R(), t = Math.min(3, (r < 0.6 ? 0 : r < 0.93 ? 1 : 2) + (this.has('vip') ? 1 : 0)); const j = { id: d.id, goal: Math.max(1, goal), got: 0, t, xp: Math.round((16 + p.lv * 1.6) * (0.8 + R() * 0.5)) }; p.jobs.push(j); this.emit('job', j);
  }
  claim(j) { const p = this.p, i = p.jobs.indexOf(j); if (i < 0 || !j.ok) return false; p.jobs.splice(i, 1); p.jobN++; if (JOB[j.id].one) p.once[j.id] = 1; this.lastJob = j.id; this.box(j.t); this.xp(j.xp); this.say(JOB[j.id].who, JOB[j.id].done); this.jobT = 4; return true; }
  drop(j) { const p = this.p, i = p.jobs.indexOf(j); if (i >= 0) { p.jobs.splice(i, 1); this.lastJob = j.id; this.jobT = 1.2; } }
  say(w, t, k) { const p = this.p; p.msgs.push({ w, t, n: 1 }); if (p.msgs.length > 40) p.msgs.shift(); p.un++; this.emit('msg', { w, t, k }); }

  // --- every frame
  tick(dt) {
    const c = this.c, s = this.s, p = this.p, up = c.down <= 0; this.now += dt;
    if (this.call) { if (!this.quiet && (this.call.t -= dt) < 0) this.miss(); } else if (up && !this.busy && !this.quiet && !this.ev && s.boss < 0 && s.t > 420 && !s.virus && !this.away && (this.callIn -= dt * (s.set.fuss ?? 1)) < 0) this.ring(); if (this.later && !this.quiet) { const e = this.later; this.later = null; if (!this.ev && s.boss < 0) this.startEvent(e); }
    for (const k in this.can) if ((this.can[k] -= dt) <= 0) { delete this.can[k]; this.emit('canend', k); }
    const ev = this.ev, x = clamp((c.T - c.redAt) / (c.crit - 1 - c.redAt), 0, 1); c.heatK = (this.can.mint ? 0.35 : 1) * (ev && ev.id === 'cold' ? 0.42 : 1); c.evA = ev && ev.id === 'heat' ? 14 : 0;
    if (up) {
      if (this.fever > 0) { this.fever -= dt; c.flow = 100; if (this.fever <= 0) { this.fever = 0; c.flow = 42; this.emit('meltend'); } }
      else { const g = (x > 0 ? (0.6 + 2.6 * x * x) * (s.gov ? 1 : 1.4) : 0) * c.flowG * (ev && ev.id === 'heat' ? 2 : 1) * this.easy(c.flow) + (c.turbo > 0 ? 1.2 : 0), d = 1 + 2.4 * Math.pow(c.flow / 100, 2) + (x > 0 ? 0 : 1.2), lo = this.has('night') && s.up > 20 ? Math.min(23, c.flow) : 0; c.flow = clamp(c.flow + (g - d) * dt, lo, 100); if (c.flow >= 99) { this.fever = this.has('overtime') ? 24 : 12; p.st.melt++; this.count('melt'); this.emit('melt'); } }
      if (c.flow > p.st.flow) p.st.flow = c.flow; let r = rankOf(c.flow); if (r < this.rank && c.flow > RANKS[this.rank][0] - 4) r = this.rank; if (r !== this.rank) { this.emit('rank', { r, was: this.rank }); this.rank = r; this.count('flow', c.flow); } if (c.flow > 37) this.count('flow', c.flow);
      this.charge((dt / 125) * (1 + c.flow / 100)); if (this.chg >= 1) this.readyT += dt; if (x > 0) this.count('hotT', dt); this.count('calm', dt); if (c.T > 90) this.count('hitT', c.T);
      if (s.dm.tap && (this.tapT -= dt) < 0) { this.tapT = 0.8; this.emit('tapd'); } if (s.auto.run && this.readyT > (s.dm.run ? 3 : 9) && (s.dm.run || c.autorun)) { this.readyT = 0; this.emit('autorun'); }
    } else { for (const j of p.jobs) if (!j.ok && JOB[j.id].k === 'calm') j.got = 0; }
    c.evM = (this.fever > 0 ? 3 : 1) * (ev ? ev.mul || 1 : 1);
    if (p.jobs.length < 3 && s.t > 25 && (this.jobT -= dt) < 0) { this.jobT = p.jobN < 2 ? 14 : 5; this.newJob(); }
    if ((this.logT = (this.logT ?? 1) - dt) < 0) { this.logT = 5; this.log(); this.miles(); }
    if ((this.dayT = (this.dayT ?? 12) - dt) < 0) { this.dayT = 60; this.daily(); }
    if ((this.txtT -= dt) < 0) { this.txtT = TEXTS.filter(([id, , ok]) => !p.sent[id] && ok(s)).length > 2 ? 50 : 9; for (const [id, w, ok, t] of TEXTS) if (!p.sent[id] && ok(s)) { p.sent[id] = 1; this.say(w, t, id); if (id === 't1') this.box(0); if (id === 't3') p.cat.got = 1; if (id === 't22') p.arc.on = 1; break; } }
    if (!this.busy && up && !s.virus && s.t > 110) { if (!ev && this.quiet) return; if (ev) { ev.t += dt; if (ev.t >= ev.d) this.endEvent(); } else if (s.boss < 0 && (this.evIn -= dt * (s.set.fuss ?? 1)) < 0) this.startEvent(); }
  }
  // --- Dale's van: four things at a time, paid for in scraps
  get van() { const p = this.p; if (!p.van || !p.van.L || Date.now() >= p.van.t || p.van.t - Date.now() > 36e5) this.restock(); return p.van; }
  restock() {
    const s = this.s, p = this.p, L = []; for (let i = 0; i < 2; i++) { const id = drawCard(s, this.c.luck * 2.5, 0.4, k => !L.some(o => o.id === k.id)), r = RAR[id], f = this.roll(2 * this.c.luck), up = f > (p.fin[id] || 0); L.push({ k: 'card', id, f: up ? f : 0, n: [6, 4, 3, 2, 1][r], c: Math.round([14, 32, 85, 230, 700][r] * (up ? [1, 1.6, 2.6, 5, 11, 26][f] : 1)) }); }
    if (R() < 0.5) { const q = R(), t = q < 0.5 ? 0 : q < 0.8 ? 1 : q < 0.95 ? 2 : 3; L.push({ k: 'box', t, c: [18, 45, 130, 420][t] }); } else L.push({ k: 'can', i: Math.floor(R() * 6), n: 2, c: 16 }); const S = SKINS.filter(k => k.r && !p.skins[k.id]); if (S.length && R() < 0.7) { const k = pick(S); L.push({ k: 'skin', id: k.id, c: [0, 40, 90, 220, 600][k.r] }); } else L.push({ k: 'pick', c: 150 + 14 * p.lv }); p.van = { t: Date.now() + 30 * 6e4, L };
  }
  buyVan(i) { const p = this.p, o = p.van.L[i], s = this.s; if (!o || o.got || p.scrap < o.c) return false; p.scrap -= o.c; o.got = 1; if (o.k === 'card') { const it = { k: 'card', id: o.id }; s.cards[o.id] = (s.cards[o.id] || 0) + o.n; if (o.f > (p.fin[o.id] || 0)) p.fin[o.id] = o.f; this.plugIn([it]); } else if (o.k === 'box') this.box(o.t); else if (o.k === 'can') p.cans[o.i] += o.n; else if (o.k === 'skin') this.wear(SKIN[o.id]); else p.picks++; this.c.recalc(); this.count('van'); this.xp(3); return true; }
  restockNow() { const p = this.p; if (p.scrap < 15) return false; p.scrap -= 15; this.restock(); return true; }
  // A few days of the year are special
  holiday(d) { const p = this.p, y = d.getFullYear(), m = d.getMonth(), n = d.getDate(), once = (k, f) => { if (!p.sent[k]) { p.sent[k] = 1; f(); } }; if (m === 11 && n >= 24 && n <= 26) once('xm' + y, () => { this.box(4); p.skins.santa = 1; this.say('dale', 'merry xmas. wrapped it myself. sorry. theres a hat in there for the cat too', 'xm'); }); if ((m === 11 && n === 31) || (m === 0 && n === 1)) once('ny' + (y + (m ? 1 : 0)), () => { this.box(3); this.say('nul', 'happy new year. i counted down out loud. nobody said it back, so i said it back', 'ny'); }); if (m === 9 && n === 31) once('hw' + y, () => { this.box(2); p.skins.wizard = 1; this.say('kev', 'happy halloween. put the hat on the cat. do it', 'hw'); }); }
  // Every ten zeros is a record worth a package. Later on, every five
  miles() { const st = this.p.st, v = lg(this.s.ever), at = m => (m <= 12 ? m * 10 : 120 + (m - 12) * 5), m = v < 120 ? Math.floor(Math.max(0, v) / 10) : 12 + Math.floor((v - 120) / 5); if (st.mile < 0) { st.mile = m; return; } if (m <= st.mile) return; st.mile = m; const e = at(m), t = e % 100 === 0 ? 3 : e > 300 ? 2 : e > 90 ? 1 : 0; this.box(t); this.xp(12); this.emit('mile', { e, t }); }
  // --- the history of the whole thing: one number every so often, thinned out as it gets long
  log(kind) { const s = this.s, H = this.p.hist; if (kind) { H.m.push([Math.round(s.t), kind]); if (H.m.length > 60) { let i = -1; for (const q of ['s', 'f', 'q', 'lan', 'mind', 'cld', 'sky', 'tim']) if ((i = H.m.findIndex(z => z[1] === q)) >= 0) break; H.m.splice(i < 0 ? 0 : i, 1); } return; } const v = +Math.max(0, lg(s.ever)).toFixed(1); let n = 0; if (H.t0 < 0) H.t0 = Math.floor(s.t); while (H.y.length * H.dt <= s.t - H.t0 && n++ < 400) { H.y.push(v); if (H.y.length > 180) { H.y = H.y.filter((_, i) => i % 2 === 0); H.dt *= 2; } } }
  // --- calls
  ring(id) { const s = this.s, L = CALLS.filter(q => q.id !== this.lastCall && (!q.need || q.need(s))); const q = id ? CALLS.find(k => k.id === id) : pick(L); this.lastCall = q.id; this.call = { q, t: 26, r: 0 }; this.emit('call', q); }
  miss() { const q = this.call && this.call.q; this.call = null; this.callIn = 280 + R() * 260; if (q) { this.say(q.who, MISSED[q.who], 'miss'); this.emit('callend'); } }
  answer(k) {
    const q = this.call && this.call.q; if (!q) return null; const A = k ? q.b : q.a; let f = A[1], t = A[2]; if (f.p) { const ok = R() < f.p; t = ok ? A[2] : A[3]; f = ok ? f.y : f.n; } this.call = null; this.callIn = 300 + R() * 280; this.p.calls++; this.count('call'); const p = this.p, c = this.c, s = this.s, out = [];
    if (f.d > 0) { const g = c.rateNow().add(c.base(0.5).mul(0.3)).mul(60 * f.d); c.gain(g); out.push(['data', g]); } else if (f.d < 0) { const g = c.rateNow().mul(-60 * f.d), l = s.data.mul(0.3), x = g.gt(l) ? l : g; s.data = s.data.sub(x); out.push(['lost', x]); }
    if (f.b !== undefined) { this.box(f.b); out.push(['box', f.b]); } if (f.s) { p.scrap += f.s; out.push(['scrap', f.s]); } if (f.x) { this.xp(f.x); out.push(['xp', f.x]); } if (f.c !== undefined) { p.cans[f.c]++; out.push(['can', f.c]); } if (f.f) { this.flow(f.f); out.push(['flow', f.f]); } if (f.h && c.down <= 0) { c.T = clamp(c.T + f.h, c.amb, c.crit - 4); out.push(['heat', f.h]); } if (f.r) { this.charge(9); out.push(['run', 1]); } if (f.k) { this.emit('cat'); out.push(['cat', 1]); } if (f.g) { this.race = 1; out.push(['race', 1]); } if (f.z) { const B = (p.arc.bait ||= {}); B[f.z] = (B[f.z] || 0) + 6; out.push(['bait', 6]); } if (f.e && !this.ev && s.boss < 0) { out.push(['event', f.e]); this.later = f.e; } this.emit('callend'); return { t, out };
  }
  // The same three things for everybody on the same day
  today(d) { const p = this.p, s = this.s, day = d.toDateString(); if (p.list && p.list.day === day) return; const n = Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5), L = shuffle(TODAY.slice(), rng(n * 7919 + 5)).filter(q => !q[3] || q[3](s)).slice(0, 3).map(q => ({ k: q[0], n: q[1], got: 0 })); p.list = { day, L, ok: 0 }; this.emit('list', 0); }
  // One package for every day you come back, better ones for a streak
  daily() { const p = this.p, d = new Date(), day = d.toDateString(); if (this.s.t > 300) this.holiday(d); if (this.s.si.n) this.today(d); if (p.day === day) return; const n = Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5); if (n === p.last - 1) return; /* flown west, or a clock set back: yesterday again changes nothing */ p.streak = n - p.last === 1 ? p.streak + 1 : 1; p.day = day; p.last = n; if (this.s.t < 900) return; const t = p.streak % 7 === 0 ? 3 : p.streak % 3 === 0 ? 1 : 0; this.box(t); this.say('dale', pick(DAILY) + (p.streak > 1 ? `. thats ${p.streak} days in a row` : ''), 'daily'); }
  startEvent(id) { const p = this.p, L = EVENTS.filter(e => e.id !== this.last && (!e.need || e.need(this.s))), un = L.filter(e => !p.ev[e.id]); const e = id ? EVT[id] : pick(un.length && R() < 0.6 ? un : L); this.last = e.id; this.ev = { id: e.id, t: 0, d: e.d, mul: 1, score: 0 }; p.ev[e.id] = (p.ev[e.id] || 0) + 1; this.emit('event', e); }
  endEvent() { const e = this.ev; if (!e) return; this.ev = null; this.evIn = 120 + R() * 110; this.p.evN++; this.count('event'); this.xp(18); const g = this.c.rateNow().mul((20 + Math.min(120, e.score * 6)) * this.c.evt); this.c.gain(g); if (R() < 0.3 + Math.min(0.4, e.score * 0.015)) this.box(R() < 0.75 ? 0 : 1); this.emit('eventend', { ...e, g }); }

  // --- for the balance simulator only: what an hour of ordinary play brings in
  sim(dt, act) {
    const p = this.p; this.simT = (this.simT || 0) + dt * (act ? 1 : 0.22); while (this.simT > 210) { this.simT -= 210; p.jobN++; this.box(R() < 0.6 ? 0 : R() < 0.85 ? 1 : 2); this.xp(16 + p.lv * 1.6 + 95); p.runs += 6; for (const id of this.s.board.cards) if (id) p.fire[id] = (p.fire[id] || 0) + 6; if (R() < 0.7) { p.evN++; if (R() < 0.45) this.box(0); } for (let t = 0; t < 5; t++) while (p.boxes[t]) this.openBox(t); while (p.picks) { const o = this.offer(); this.choose(R() < 0.6 ? o.slice().sort((a, b) => (STK[b].u ? 1 : 0) - (STK[a].u ? 1 : 0))[0] : pick(o)); } let b = null; for (const k in this.s.cards) { const f = (p.fin[k] || 0) + 1; if (f <= 5 && FIN[f].cost <= p.scrap * 0.6 && (!b || FIN[f].cost < b[1])) b = [k, FIN[f].cost]; } if (b) this.polish(b[0]); if (R() < 0.3) { const u = pick(PAIRS); if (!p.duo[u.id] && this.s.cards[u.a] && this.s.cards[u.b]) { p.duo[u.id] = 1; this.xp(40); } } }
  }
}
void D; void ZERO; void lg;
