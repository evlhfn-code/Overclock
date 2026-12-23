// BeigeBoard, a forum from the nineties, on the monitor: the rules. Who writes what and when, what the player answered, what it pays.
// Nothing in here needs a screen, tests/forum.mjs runs it in Node. The show is bbs.js, the texts are threads.js and posts.js.
import { fmt, lg, clamp, D } from '../shared/num.js';
import { pick, rng, shuffle } from '../shared/util.js';
import { BENCH, ERRORS } from './data.js';
import { AWAKE, FIN, TEXTS, TIERS, TITLES } from './more.js';
import { BOARD, CARD, PAIR, VIR } from './core.js';
import { JOB, SKIN } from './play.js';
import { BUMP, LOCKS, POST, RANKED, SIGN, STORY, THREADS, TICS, USERS, knows } from './posts.js';
// A long title, the way a board shortens it
const brief = t => (t.length <= 44 ? t : t.slice(0, 43).replace(/\s+\S*$/, '') + '..');
const R = Math.random, HOUR = 3600, DAY = 86400, MAX = 24;
const hash = t => { let k = 2166136261; for (let i = 0; i < t.length; i++) k = Math.imul(k ^ t.charCodeAt(i), 16777619); return k >>> 0; };
// Nothing is written with a name or a number missing. If one is missing all the same, people call it something else
const SPARE = { board: 'new board', old: 'old board', up: 'a while', card: 'that card', boss: 'that test', code: 'blue screen', say: 'ow', x: 'a lot', tier: 'Great', fin: 'shiny', one: 'one card', two: 'other card', pair: 'a pair', hat: 'A hat', v: 'something', view: '41', title: 'Button Presser', num: 'a lot', e: '12', who: 'the other one', fish: 'strange fish', pct: '90%', tape: 'that tape', side: 'A', d: 'a while', n: '2' };
export const an = t => (/^(?:[aeio]|u(?!ni|se|sb)|RGB|8|11\b|18\b)/i.test(t) ? 'an ' : 'a ') + t;
// Puts names and numbers into a text, the way that person would type them: Kev, Dale, fan_fan, Pete and nobody know no capitals, Doug knows nothing else
export function fill(x, p, w) {
  const t = x.replace(/\{(a |A )?(\w+)\}/g, (m, a, k) => {
    const id = k.toLowerCase(), up = k !== id; let v = String(p[id] === undefined || p[id] === null || p[id] === '' ? SPARE[id] || 'thing' : p[id]); if ('kdfpn'.includes(w) && !up) v = v.toLowerCase(); if (a) { v = an(v); if (a === 'A ') v = v[0].toUpperCase() + v.slice(1); } return up ? v.toUpperCase() : v;
  }); return w === 'D' ? (t[0] === '_' ? t.slice(1) : t.toUpperCase()) : t;
}
export const span = s => { const n = (x, w) => `${x} ${w}${x === 1 ? '' : 's'}`; return s < 5400 ? n(Math.max(2, Math.round(s / 60)), 'minute') : s < 36 * HOUR ? n(Math.round(s / HOUR), 'hour') : s < 14 * DAY ? n(Math.round(s / DAY), 'day') : n(Math.round(s / DAY / 7), 'week'); };
export const clock = t => { const d = new Date(t * 1000), H = d.getHours(); return `${H % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')} ${H < 12 ? 'am' : 'pm'}`; };
// How a time looks on the board. It has been 1998 there for a while
export const ago = (t, now) => { const s = now - t; if (s < 45) return 'just now'; if (s < HOUR) return Math.max(1, Math.round(s / 60)) + ' min ago'; const a = new Date(t * 1000), b = new Date(now * 1000), y = new Date((now - DAY) * 1000); if (a.toDateString() === b.toDateString()) return 'today, ' + clock(t); if (a.toDateString() === y.toDateString()) return 'yesterday, ' + clock(t); return `${String(a.getMonth() + 1).padStart(2, '0')}-${String(a.getDate()).padStart(2, '0')}-98`; };
// Days, times and seasons some threads wait for
const WD = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
export function fits(w, t) {
  if (!w) return true; const d = new Date(t * 1000), H = d.getHours(), wd = d.getDay(), x = (d.getMonth() + 1) * 100 + d.getDate(); if (WD.includes(w)) return WD[wd] === w && H > 5;
  return { weekend: wd === 0 || wd === 6, night: H >= 23 || H < 5, morning: H >= 5 && H < 10, evening: H >= 17 && H < 22, hallow: x >= 1028 && x <= 1031, xmas: x >= 1218 && x <= 1227, ny: x >= 1231 || x <= 102, april: x === 401, valen: x === 214, summer: x >= 615 && x <= 831, autumn: x >= 922 && x <= 1127, spring: x >= 320 && x <= 520 }[w] || false;
}
// What there is to talk about: how much people like it, and how many minutes they need before they start with it again
const KINDS = { swap: [5, 45], format: [9, 30], leap: [9, 30], again: [2.5, 110], crash: [4, 70], run: [6, 55], card: [6, 45], fin: [5, 80], pair: [6, 35], wake: [9, 5], cat: [4, 140], virus: [7, 60], event: [5, 35], level: [4, 90], mile: [5, 110], melt: [4, 140], shift: [5, 110], drag: [5, 110], phish: [5, 140], plant: [4, 1400], box: [4, 700], corner: [9, 5], streak: [4, 1400], build: [6, 60], tape: [6, 60], room: [4, 500], jobs: [4, 110], gone: [8, 600], night: [4, 1200], day: [3.5, 1000], season: [7, 2800], chat: [3, 12], poll: [2.4, 240], gift: [1.6, 5000], chain: [1.2, 3000], spam: [1.8, 900] };
// Some talk goes back and forth within a minute, the rest takes its time
const FAST = { harold: 1, welcome: 1, first: 1, spam: 1, mod: 1 }, GAPS = [[22, 40], [45, 120], [150, 500], [600, 2400], [2400, 9000], [7000, 20000]];

export class Forum {
  constructor(g) {
    this.g = g; this.acc = 0; this.wait = 0; this.hot = {}; this.due = []; this.o = null; this.un = 0; this.memo = new WeakMap(); this.pin = { i: 'story' }; this.now = () => Math.floor(Date.now() / 1000); if (!g || !g.core) return;
    g.core.on((k, d) => this.core(k, d)); g.play.on((k, d) => this.play(k, d));
    // Nobody is told how a Run went, so the forum listens at the door
    const end = g.play.endRun; g.play.endRun = plan => { const r = end.call(g.play, plan); this.ran(r.m); return r; };
  }
  get s() { return this.g.s; }
  get f() { return this.g.s.p.forum; }

  // --- what happens in the game
  // Something people might talk about. The best of it gets a thread when it is time for one
  hear(kind, p = {}, id = null, w = 1) { if (!this.f.on || (this.g.play && this.g.play.away && kind !== 'jobs' && w < 2)) return; const o = this.hot[kind]; if (o && o.w > w && this.now() - o.t < 600) return; this.hot[kind] = { p, id, w, t: this.now() }; }
  // Something that gets a thread in any case
  must(kind, p = {}, id = null) { if (this.f.on) this.due.push({ kind, p, id }); }
  core(k, d) {
    const s = this.s; if (k === 'crash' && ERRORS[d.i]) this.hear('crash', { code: ERRORS[d.i][0], say: ERRORS[d.i][1], n: fmt(s.st.crash) }, null, d.isNew ? 1.6 : 1); else if (k === 'virus' && VIR[d]) this.hear('virus', { v: VIR[d].name }, d, 1.3);
    else if (k === 'stage' && !d.quick && d.to <= this.f.k[0] && BENCH[d.from]) this.hear('again', { boss: BENCH[d.from].name });
  }
  play(k, d) {
    const s = this.s, p = s.p; if (k === 'eventend') { const L = s.board.cards.filter(Boolean); this.hear('event', { view: fmt(40 + Math.floor((d.score || 0) * 7)), board: BOARD[s.board.id].name, card: L.length ? CARD[pick(L)].name : '' }, d.id); } else if (k === 'pair' && PAIR[d]) { const q = PAIR[d]; this.hear('pair', { pair: q.name, say: q.say, one: CARD[q.a].name, two: CARD[q.b].name }, null, 1.5); } else if (k === 'star' && d.k === 4) this.must('wake', { old: CARD[d.id].name, card: AWAKE[d.id] });
    else if (k === 'level' && d % 5 === 0) this.hear('level', { n: String(d), title: TITLES[clamp(d / 5 - 1, 0, TITLES.length - 1)] }, null, 1.5); else if (k === 'mile') this.hear('mile', { num: fmt(D('1e' + d.e)), e: String(d.e) }, null, 1.2 + d.t * 0.3); else if (k === 'melt') this.hear('melt', { n: fmt(p.st.melt) });
  }
  ran(m) { const st = this.s.p.st, i = TIERS.reduce((a, q, k) => (m >= q[0] ? k : a), 0), rec = m >= st.runx; if (i >= 2 || rec) this.hear('run', { x: fmt(m >= 100 ? Math.floor(m) : +m.toFixed(1)), tier: TIERS[i][1] }, null, 0.6 + i * 0.12 + (rec ? 0.6 : 0)); }
  // The other new parts call this: a board built by hand, a tape played, something done in the room. Only good news gets around, a bad day stays between the player and the PC
  tell(k, d = {}) {
    if (k === 'build') { const w = clamp(d.w || 0, 0, 1); if (w > 0.75) this.hear('build', { board: BOARD[this.s.board.id].name, pct: Math.round(w * 100) + '%' }, null, d.first ? 2 : d.clean ? 1.6 : 1); } else if (k === 'room') this.hear('room', {}, d.k || null);
    else if (k === 'tape') { const q = SKIN[d.id], pct = Math.round(d.pct || 0); if (pct >= 70) this.hear('tape', { tape: d.name || (q ? q.name : ''), side: d.side === 1 || d.side === 'B' || d.side === 'b' ? 'B' : 'A', pct: pct + '%' }, null, 1 + (d.medal || 0) * 0.3 + (d.full ? 0.5 : 0)); }
  }
  // Everything that has no event of its own shows up as a number that grew
  look() {
    const s = this.s, p = s.p, a = p.arc, st = p.st, N = { best: s.st.best, si: s.si.n, ker: s.ker.n, qb: s.qb.n, board: s.board.id, siT: s.si.t, cards: Object.keys(s.cards).length, fin: Object.values(p.fin).reduce((x, y) => x + y, 0), pet: p.cat.pet, hat: p.look.hat, fixed: a.fixed || 0, drag: a.hi.drag || 0, fish: Object.keys(a.fish || {}).length, plant: Math.floor((p.plant || 0) / 10), box: Math.floor(p.opened / 50), corner: st.corner, streak: p.streak, jobN: p.jobN };
    const o = this.o; if (!o) { this.o = { ...N, C: { ...s.cards }, F: { ...p.fin }, W: { ...a.fish } }; return; } const f = this.f, up = k => N[k] > o[k];
    if (N.best > f.k[0]) { f.k[0] = N.best; if (BENCH[N.best - 1] && N.best < 12) this.must('fight', {}, String(N.best - 1)); } if (N.ker > f.k[1]) { f.k[1] = N.ker; if (N.ker < 4) this.must('format', { n: fmt(N.ker) }); else this.hear('format', { n: fmt(N.ker) }, null, 1.4); } if (N.qb > f.k[2]) { f.k[2] = N.qb; if (N.qb < 3) this.must('leap', { n: fmt(N.qb) }); else this.hear('leap', { n: fmt(N.qb) }, null, 1.4); }
    // The number goes up when the old board goes out. There is something to say when the new one has been picked
    if (up('si') && s.offers.length) { N.si = o.si; N.siT = o.siT; N.board = o.board; } else if (up('si') && BOARD[N.board]) this.hear('swap', { board: BOARD[N.board].name, n: fmt(N.si), ...(BOARD[o.board] && o.board !== N.board ? { old: BOARD[o.board].name, up: span(o.siT) } : {}) }, N.board);
    if (up('cards')) { const id = Object.keys(s.cards).find(k => s.cards[k] && !o.C[k]); if (CARD[id]) this.hear('card', { card: CARD[id].name, say: CARD[id].say || CARD[id].txt, n: fmt(N.cards) }, id, 1.2); } if (up('fin')) { const id = Object.keys(p.fin).find(k => p.fin[k] > (o.F[k] || 0)); if (CARD[id] && FIN[p.fin[id]]) this.hear('fin', { card: CARD[id].name, fin: FIN[p.fin[id]].name }, null, 0.8 + p.fin[id] * 0.2); }
    if (N.hat !== o.hat && N.hat !== 'bare' && SKIN[N.hat]) this.hear('cat', { hat: SKIN[N.hat].name }, 'hat', 2); else if (N.pet >= o.pet + 60 || (N.pet > 4 && o.pet <= 4)) { this.hear('cat', { n: fmt(N.pet) }); o.pet = N.pet; } if (up('plant')) this.hear('plant', { n: String(N.plant * 10) }); if (up('box')) this.hear('box', { n: fmt(N.box * 50) }); if (up('corner')) this.must('corner'); if (up('streak') && N.streak > 1) this.hear('streak', { n: String(N.streak) });
    if (up('jobN') && this.g.play && JOB[this.g.play.lastJob]) this.hear('jobs', { n: fmt(N.jobN) }, JOB[this.g.play.lastJob].who);
    if (!(this.g.arcade && this.g.arcade.on)) { const X = Forum.names; if (N.fixed > o.fixed + 1) this.hear('shift', { n: String(N.fixed - o.fixed) }, null, 1.3); if (up('drag')) this.hear('drag', { who: X.rivals[N.drag - 1] || '', n: String(N.drag) }, null, 1.4); if (up('fish')) { const id = Object.keys(a.fish).find(k => !o.W[k]), q = X.fish[id] || ['', '']; this.hear('phish', { fish: q[0], say: q[1], n: String(N.fish) }, null, 1.3); } } else { N.fixed = o.fixed; N.drag = o.drag; N.fish = o.fish; }
    this.o = { ...N, pet: o.pet, C: { ...s.cards }, F: { ...p.fin }, W: N.fish === o.fish ? o.W : { ...a.fish } };
  }

  // --- time
  // Called every frame, does something once a second
  tick(dt) { if ((this.acc += dt) < 1) return; const d = this.acc; this.acc = 0; if (this.g.mute || !this.g.s) return; this.beat(this.now(), d); if (this.badge) this.badge(); }
  beat(now, d = 1) {
    const s = this.s, f = this.f; if (!f.on) { if (s.si.n >= 2 && s.p.arc.on) this.invite(now, d); return; }
    // The clock of the phone was set back: everything written so far moves along with it
    if (f.l && now < f.l - 90) this.shift(now - f.l); if (f.l && now - f.l > 1500) this.absent(f.l, now); f.l = now; this.look();
    this.tale(now); if (f.n >= 50 && !f.u.md1) this.must('mod'); if (this.un < 9 || this.due.length) { if (this.due.length && now >= (this.quiet || 0)) { const q = this.due.shift(); this.write(q.kind, q.p, q.id, now); this.quiet = now + 25; } else if (now >= f.nx) this.next(now); } this.count();
  }
  // Kev sends the address. The normal way is TEXTS in more.js, but with a full phone that can take very long
  invite(now, d) { const p = this.s.p; this.wait += d; if (!p.sent.fot) { if (this.wait < 40 || !this.g.play || (this.g.stage && this.g.stage.f)) return; const T = TEXTS.find(q => q[0] === 'fot'); p.sent.fot = 1; this.g.play.say('kev', T[3], 'fot'); } this.open(now); }
  open(now) { const f = this.f, s = this.s; f.on = 1; f.l = now; f.k = [s.st.best, s.ker.n, s.qb.n]; f.nx = now + 200; this.o = null; this.look(); this.past(now); this.count(); if (this.g.save) this.g.save(); }
  shift(d) { const f = this.f; for (const h of f.th) { h.t += d; if (h.a) h.a[1] += d; if (h.b) h.b += d; } f.st = f.st.map(t => t + d); for (const k in f.sa) f.sa[k][1] += d; f.nx = Math.min(f.nx + d, this.now() + 1800); f.sr = Math.min(f.sr + d, this.now()); if (f.gb) f.gb[1] += d; this.memo = new WeakMap(); for (const k in this.hot) this.hot[k].t += d; this.quiet = 0; }
  // Nobody was here for a while. They kept on talking, about each other and about that
  absent(a, b) { const h = (b - a) / HOUR, n = Math.min(3, Math.floor(h / 4) + (h > 0.8 ? 1 : 0)), at = []; for (let i = 0; i < n; i++) at.push(a + (b - a) * (0.15 + 0.7 * (i + R()) / n)); this.hot = {}; at.forEach((t, i) => { if (h >= 20 && i === n - 1) this.write('gone', { d: span(b - a) }, null, Math.round(b - Math.min(HOUR * 5, (b - a) * 0.2))); else this.next(Math.round(t), 1); }); this.f.nx = b + 150; }
  // The next thread, from everything that happened and what there is always to talk about. Whatever was said least often comes first
  next(t, idle) {
    const f = this.f, L = [], was = {}; for (const h of f.th) { const k = POST[h.i].kind; was[k] = Math.max(was[k] || 0, h.t); } const last = f.th[0] && POST[f.th[0].i].kind, add = (kind, o) => { const K = KINDS[kind]; if (!K || t - (was[kind] || 0) < K[1] * 60) return; const T = this.choice(kind, o.id, t, o.p); if (!T.length) return; const low = f.u[T[0].id] || 0; L.push([K[0] * o.w * (0.6 + R() * 0.8) / (1 + 1.4 * low) * (kind === last ? 0.3 : 1), kind, o]); };
    for (const k in this.hot) if (t - this.hot[k].t > 1500) delete this.hot[k]; else add(k, this.hot[k]); for (const k of ['chat', 'poll', 'night', 'day', 'season', 'gift', 'chain', 'spam']) add(k, { p: {}, id: null, w: 1 });
    if (!L.length) { f.nx = t + 180; return null; } L.sort((x, y) => y[0] - x[0]); const [, k, o] = L[0]; delete this.hot[k]; const away = this.g.play && this.g.play.away, n = f.c, min = n < 8 ? 3 + R() * 2 : n < 30 ? 6 + R() * 4 : n < 120 ? 10 + R() * 7 : 17 + R() * 12; f.nx = Math.round(t + 60 * min * (this.un > 5 ? 2 : 1) * (away && !idle ? 4 : 1)); return this.write(k, o.p, o.id, t);
  }
  // Threads of a kind that fit now, the least used ones only, and before those the ones about exactly this. One that needs a name nobody knows is not written at all
  choice(kind, id, t, p = {}) { const u = this.f.u, L = THREADS.filter(q => q.kind === kind && (q.on === null || q.on === String(id)) && knows(q, p) && fits(q.when, t) && (kind === 'harold' || this.here(q.who))), own = L.filter(q => q.on !== null && !u[q.id]); if (own.length) return own; const m = Math.min(...L.map(q => u[q.id] || 0)); return L.filter(q => (u[q.id] || 0) === m); }
  // Harold and Mrs. Finch are not on the board from the start
  here(w) { return w === 'h' ? !!this.f.u.h1 : w === 's' ? this.f.st.length > 5 : true; }
  write(kind, p, id, t) {
    const f = this.f, T = this.choice(kind, id, t, p); if (!T.length) return null; const q = pick(T), turn = f.u[q.id] || 0, h = { i: q.id, s: turn * 4096 + Math.floor(R() * 4096), p: {}, t, n: 0 }; for (const k of q.need) h.p[k] = String(p[k]);
    if (this.here('h')) h.z = 1; const old = f.th.filter(o => t - o.t > 1800 && o.i !== q.id); if (R() < 0.14 && old.length && !FAST[kind]) h.p.then = brief(this.title(pick(old.slice(0, 9)))); f.u[q.id] = turn + 1; f.c++;
    f.th.push(h); f.th.sort((a, b) => b.t - a.t); while (f.th.length > MAX) { const i = f.th.length - 1, k = f.d && f.d[0] === this.key(f.th[i]) ? i - 1 : i; f.th.splice(k, 1); } return h;
  }

  // --- reading
  key(h) { return h === this.pin ? 'story' : h.i + ':' + h.s; }
  find(k) { return k === 'story' ? this.pin : this.f.th.find(h => this.key(h) === k) || null; }
  title(h) { if (h === this.pin) return STORY.title; const q = POST[h.i], turn = h.s >> 12; return fill(q.ti[(turn + hash(h.i)) % q.ti.length], { ...h.p, time: clock(h.t) }, q.who); }
  who(h) { return h === this.pin ? STORY.who : POST[h.i].who; }
  // All posts of a thread in order, with their times, also the ones that nobody has written yet. The same entry in the save always gives the same posts
  posts(h) {
    const mark = h === this.pin ? this.f.st.join() + JSON.stringify(this.f.sa) : (h.a ? h.a.join() : '') + '|' + (h.b || 0) + '|' + h.t, old = this.memo.get(h); if (old && old.mark === mark) return old.L; const L = h === this.pin ? this.tales() : this.lines(h); L.sort((a, b) => a.t - b.t || a.i - b.i); this.memo.set(h, { mark, L }); return L;
  }
  lines(h) {
    const q = POST[h.i], turn = h.s >> 12, r = rng(h.s * 31 + hash(h.i)), H = rng(hash(h.i)), p = { ...h.p, time: clock(h.t) }, out = [], put = (w, x, t, k) => out.push({ w, x: fill(x, p, w), t: Math.round(t), k, i: out.length, by: w === 'x' ? q.x : null }), vary = a => a[(turn + hash(a[0])) % a.length]; put(q.who, vary(q.op), h.t, 'op');
    // Lines that belong together stay together. Two readings of the same thread get different ones
    const U = []; for (const l of q.re) if (l.after && U.length) U[U.length - 1].push(l); else U.push([l]); const ok = u => (u[0].w !== 'h' || h.z), free = shuffle(U.filter(u => !u[0].must && ok(u)), H), on = new Set(U.filter(u => u[0].must && ok(u))), take = Math.min(free.length, 3 + Math.floor(r() * 2.6) - Math.min(1, Math.floor(on.size / 3))); for (let i = 0; i < take; i++) on.add(free[(turn * take + i) % free.length]);
    let t = h.t, k = 0, end = h.t; for (const u of U) { if (!on.has(u)) continue; const G = FAST[q.kind] ? [12, 40] : GAPS[Math.min(k, 5)]; k++; let b; if (u[0].w === 'p' && !u[0].must && q.kind !== 'day') b = h.t + DAY * (1 + r() * 2); else b = t = t + G[0] + r() * G[1]; put(u[0].w, vary(u[0].x), b, 're'); for (const l of u.slice(1)) { if (!l.must && r() > 0.85) break; b += 9 + r() * 34; put(l.w, vary(l.x), b, 're'); } if (b > t && b < h.t + DAY) t = b; if (u[0].must) end = Math.max(end, b); }
    if (h.p.then) put('p', fill(pick(TICS.p, r), h.p, 'p'), h.t + HOUR * (0.3 + r() * 5), 're'); else if (r() < 0.16 && !FAST[q.kind]) { const w = pick('nDftbmakd'.split('').filter(x => x !== q.who && !out.some(o => o.w === x)), r); if (w) put(w, pick(TICS[w], r), t + HOUR * (0.2 + r() * 3), 're'); }
    if (h.a) { const e = rng(h.s * 7 + 5), A = q.an[h.a[0]]; let b = h.a[1]; put('u', A[0], b, 'me'); A[1].filter(([w]) => w !== 'h' || h.z).forEach(([w, v], i) => { b += [4 + e() * 2, 7 + e() * 9, 20 + e() * 50][Math.min(i, 2)]; put(w, vary(v), b, 're'); }); if (e() < 0.16 && !q.gift && !FAST[q.kind]) { b = Math.max(b + 500 + e() * 2600, end + 90); for (let i = out.length - 1; i >= 0; i--) if (out[i].t > b) out.splice(i, 1); put('m', pick(LOCKS, e), b, 're'); put('y', 'mod_lim has locked this thread.', b + 1, 'sys'); } }
    if (h.b) { const e = rng(h.s * 3 + 1), B = pick(BUMP, e); put('u', 'bump', h.b, 'me'); put(B[0], B.slice(2), h.b + 5 + e() * 5, 're'); } return out;
  }
  tales() { const f = this.f, out = []; f.st.forEach((t0, k) => { const P = STORY.parts[k], r = rng(k * 977 + 11); let t = t0; if (!P) return; for (const l of P.posts) { out.push({ w: l[0], x: fill(l.slice(2), {}, l[0]), t: Math.round(t), k: l[0] === 'y' ? 'sys' : out.length ? 're' : 'op', i: out.length, c: k }); t += 7 + l.length * 0.12 + r() * 9; } const A = f.sa[k]; if (A && P.an) { let b = A[1]; out.push({ w: 'u', x: P.an[A[0]][0], t: b, k: 'me', i: out.length, c: k }); for (const l of P.an[A[0]][1]) { b += 6 + l.length * 0.06; out.push({ w: l[0], x: fill(l.slice(2), {}, l[0]), t: Math.round(b), k: 're', i: out.length, c: k }); } } }); return out; }
  // How many posts are there by now, and how many of them are new
  size(h, now = this.now()) { const L = this.posts(h); let n = 0; while (n < L.length && L[n].t <= now) n++; return n; }
  seen(h) { return h === this.pin ? this.f.sn : h.n; }
  fresh(h, now = this.now()) { return Math.max(0, this.size(h, now) - this.seen(h)); }
  last(h, now = this.now()) { const L = this.posts(h), n = this.size(h, now); return n ? L[n - 1].t : h.t || 0; }
  // Who is writing right now
  typing(h, now = this.now()) { const q = this.posts(h)[this.size(h, now)]; return q && q.k !== 'sys' && q.t - now <= 7 ? q.w : null; }
  read(h) { const now = this.now(), n = this.size(h, now); if (h === this.pin) { if (n > this.f.sn) { this.f.sn = n; if (n === this.posts(h).length) this.f.sr = now; } } else h.n = Math.max(h.n, n); this.count(now); }
  count(now = this.now()) { let n = 0; for (const h of this.list(now)) if (this.fresh(h, now)) n++; return (this.un = n); }
  // The board itself: the pinned thread, then whatever was talked about last
  list(now = this.now()) { const f = this.f, L = f.th.filter(h => h.t <= now); if (this.lst && this.lst.now === now && this.lst.n === L.length) return this.lst.L; const T = new Map(L.map(h => [h, this.last(h, now)])); L.sort((a, b) => T.get(b) - T.get(a)); if (f.st.length) L.unshift(this.pin); this.lst = { now, n: f.th.length, L }; return L; }
  locked(h, now = this.now()) { return h !== this.pin && !!h.a && this.posts(h).some(q => q.k === 'sys' && q.t <= now); }

  // --- the pinned thread, and the two letters
  tale(now) {
    const s = this.s, f = this.f, n = f.st.length, ok = [1, s.ker.n >= 1, s.st.best >= 7 || s.ker.n >= 3, s.st.best >= 8, s.qb.n >= 1, s.st.best >= 10, s.st.best >= 11, s.done, s.done && now - (f.st[7] || now) > 20 * HOUR];
    // The next part only comes after the last one was read, and never right away
    if (n < STORY.parts.length && ok[n] && f.sn >= this.posts(this.pin).length && now - f.sr > (n > 6 ? 600 : 2400) && (!STORY.parts[n - 1] || !STORY.parts[n - 1].an || f.sa[n - 1])) { f.st.push(now); this.lst = null; }
    const H = [s.ker.n >= 1 && n > 1, f.st.length > 3 && s.st.best >= 9, f.st.length > 6]; for (let i = 0; i < 3; i++) if (!f.u['h' + (i + 1)]) { const was = f.th.find(h => h.i === 'h' + i); if (H[i] && !this.due.some(q => q.kind === 'harold') && (!i || !was || (was.n && now - was.t > 2 * HOUR))) this.must('harold', {}, String(i + 1)); break; }
  }
  get tells() { return this.f.st.length > 6 && this.posts(this.pin).slice(0, this.f.sn).some(q => q.k === 'sys'); } // nobody is somebody by now, and the player has read it
  // A save that is far beyond the second board finds everything that people wrote back then. The dates come from how long it has been played
  past(now) {
    const s = this.s, p = s.p, f = this.f, L = [], T = Math.max(60, s.t), made = s.made > 0 && s.made / 1000 < now - 1800 ? s.made / 1000 : now - 1800 - T, end = Math.max(made + 60, now - 1500), at = t => Math.round(made + (end - made) * clamp(t / T, 0, 1)), add = (k, d, id, t) => L.push([k, d, id, t]), M = k => (p.hist && p.hist.m ? p.hist.m : []).filter(q => q[1] === k);
    add('first', {}, null, at(T * 0.01)); const best = Math.min(11, s.st.best); for (let i = Math.max(0, best - 5); i < best; i++) add('fight', {}, String(i), at(T * Math.pow((i + 1) / (best + 0.35), 1.4) * 0.98)); const F = M('f'), Q = M('q'), W = M('s'); if (F[0]) add('format', { n: '1' }, null, at(F[0][0])); if (F.length > 3) add('format', { n: fmt(s.ker.n) }, null, at(F[F.length - 1][0])); if (Q[0]) add('leap', { n: fmt(s.qb.n) }, null, at(Q[0][0]));
    if (s.si.n >= 2) add('swap', { board: BOARD[s.board.id].name, n: fmt(s.si.n) }, s.board.id, W.length ? at(W[W.length - 1][0]) : at(T * 0.96)); if (s.st.crash > 0) add('crash', { code: ERRORS[Math.max(0, s.errs.findIndex(Boolean))][0], say: ERRORS[Math.max(0, s.errs.findIndex(Boolean))][1], n: fmt(s.st.crash) }, null, at(T * 0.55)); if (p.st.runx > 8) add('run', { x: fmt(Math.floor(p.st.runx)), tier: TIERS.reduce((a, q) => (p.st.runx >= q[0] ? q : a))[1] }, null, at(T * 0.88));
    if (p.cat.pet > 4) add('cat', { n: fmt(p.cat.pet) }, null, at(T * 0.62)); const e = Math.floor(Math.max(0, lg(s.ever))); if (e > 12) add('mile', { num: fmt(D('1e' + e)), e: String(e) }, null, at(T * 0.93)); if (p.jobN > 3 && L.length < 12) add('jobs', { n: fmt(p.jobN) }, 'kev', at(T * 0.7)); if (p.streak > 2) add('streak', { n: String(p.streak) }, null, now - 2 * HOUR);
    L.sort((a, b) => a[3] - b[3]); f.th = []; for (const [k, d, id, t] of L) { const h = this.write(k, d, id, t); if (h) h.n = 0; } this.write('welcome', {}, null, now - 100); f.th.forEach((h, i) => { if (i > 5) h.n = this.size(h, now); });
    // As much of the pinned thread as has happened already, but never all of it at once
    const S = [1, s.ker.n >= 1, s.st.best >= 7 || s.ker.n >= 3], n = S.findIndex(x => !x), k = n < 0 ? 3 : n; f.st = Array.from({ length: k }, (_, i) => at(T * (0.35 + 0.2 * i))); f.st[k - 1] = Math.min(f.st[k - 1], now - 900); f.sn = 0; f.sr = now;
  }

  // --- writing
  // What the player can answer here. Every thread gets one answer
  options(h, now = this.now()) { if (h === this.pin) { const k = this.f.st.findIndex((_, i) => STORY.parts[i].an && !this.f.sa[i]); return k >= 0 && this.posts(h).every(q => q.c > k || q.t <= now) ? STORY.parts[k].an.map(a => a[0]) : []; } return h.a ? [] : POST[h.i].an.map(a => fill(a[0], { ...h.p, time: clock(h.t) }, 'u')); }
  ask(k, o) { if (k === 'gb') return this.f.gb ? null : SIGN[o]; const h = this.find(k); return h ? this.options(h)[o] : null; }
  begin(k, o) { const t = this.ask(k, o); if (!t) return null; const d = this.f.d; if (!d || d[0] !== k || d[1] !== o) this.f.d = [k, o, 0]; return t; }
  // n letters go in. The sentence is ready when all of them are there
  type(n) { const d = this.f.d; if (!d) return 0; const t = this.ask(d[0], d[1]); if (!t) { this.f.d = null; return 0; } const was = d[2]; d[2] = Math.min(t.length, d[2] + n); return d[2] - was; }
  // Off it goes. It is paid and saved in the same step, because the phone can close the app at any moment
  send() {
    const f = this.f, d = f.d, now = this.now(); if (!d) return null; const t = this.ask(d[0], d[1]); if (!t || d[2] < t.length) return null; f.d = null; const out = { k: d[0], win: [], rank: 0 }; if (d[0] === 'gb') { if (f.gb) return null; f.gb = [d[1], now]; this.pay(out, { xp: 5, box: 0 }); } else {
      const h = this.find(d[0]); if (h === this.pin) { const k = f.st.findIndex((_, i) => STORY.parts[i].an && !f.sa[i]); f.sa[k] = [d[1], now]; this.pay(out, k > 5 ? { xp: 40, box: 3, pick: 1 } : { xp: 20, box: 1 }); } else { h.a = [d[1], now]; const G = POST[h.i].gift; this.pay(out, { xp: 6, scrap: 3 }); if (G === 'box0') this.pay(out, { box: 0 }); else if (G === 'can') this.pay(out, { can: 0 }); else if (G === 'pick') this.pay(out, { pick: 1 }); else if (G === 'scrap') this.pay(out, { scrap: 25 }); }
      f.n++; const z = Math.floor(now / 86400 - new Date(now * 1000).getTimezoneOffset() / 1440); if (z > f.day) { f.day = z; this.pay(out, { box: 0 }); } else if (z < f.day - 1) f.day = z; /* a clock that was set back only waits */ this.rise(out); if (this.g.play && this.g.play.count) this.g.play.count('post');
    }
    this.lst = null; this.count(now); if (this.g.save) this.g.save(); return out;
  }
  rise(out) { const f = this.f, i = this.rank; if (RANKED[i][0] === f.n && i > 1) { out.rank = i; const [, , b, st] = RANKED[i]; this.pay(out, { box: b, pick: st || 0 }); } }
  pay(out, o) { const P = this.g.play, p = this.s.p; if (o.xp) { P.xp(o.xp); out.win.push(`+${fmt(Math.round(o.xp * ((this.g.core && this.g.core.xpM) || 1)))} XP`); } if (o.scrap) { p.scrap += o.scrap; out.win.push(`+${o.scrap} SCRAP${o.scrap === 1 ? '' : 'S'}`); } if (o.box !== undefined) { P.box(o.box); out.win.push('box' + o.box); } if (o.pick) { p.picks += o.pick; out.win.push('+1 STICKER'); } if (o.can !== undefined) { p.cans[o.can]++; out.win.push('+1 COLD DRINK'); } }
  get rank() { let i = 0; while (RANKED[i + 1] && this.f.n >= RANKED[i + 1][0]) i++; return i; }
  get mod() { return this.f.n >= 50; }
  vote(h, o) { const q = POST[h.i]; if (!q || !q.po || h.v !== undefined || !q.po[o]) return false; h.v = o; this.g.play.xp(2); if (this.g.save) this.g.save(); return true; }
  // The votes of the others, and the one of the player. In percent
  poll(h) { const q = POST[h.i], r = rng(h.s + 77), a = q.po.map(() => 1 + Math.floor(r() * r() * 14)); if (h.v !== undefined) a[h.v]++; const n = a.reduce((x, y) => x + y); return { a, n, pc: a.map(x => Math.round((x / n) * 100)) }; }
  // An old thread goes back to the top. Once each
  canBump(h, now = this.now()) { return h !== this.pin && !!h.a && !h.b && now - this.last(h, now) > 1200 && !this.locked(h, now); }
  bump(h) { if (!this.canBump(h)) return false; h.b = this.now(); this.f.n++; const out = { win: [], rank: 0 }; this.pay(out, { xp: 2 }); this.rise(out); this.lst = null; if (this.g.save) this.g.save(); return out; }
  // Posts of a troll. A moderator can take the hammer, everybody else has to wait for Lim
  trolls(h, now = this.now()) { if (h === this.pin || !POST[h.i].x) return []; return this.posts(h).filter(q => q.w === 'x' && q.t <= now).map((q, i) => ({ q, i, hit: !!((h.h || 0) >> i & 1), lim: !this.mod && now - q.t > 5 * HOUR })); }
  hammer(h, i) { const T = this.trolls(h); if (!this.mod || !T[i] || T[i].hit) return null; h.h = (h.h || 0) | (1 << i); this.f.hm++; const out = { win: [], all: T.every((q, k) => k === i || q.hit) }; this.pay(out, { scrap: 1 }); if (out.all) this.pay(out, { xp: 6, scrap: 5 }); if (this.g.save) this.g.save(); return out; }
  // Who is on the board. nobody always is when the player is
  online(now = this.now()) { const r = rng(Math.floor(now / 420)), H = new Date(now * 1000).getHours(), L = ['k', 'm', 'b', 'a', 'f', 't', 'd', 'D', 'p', 'r'].filter(w => r() < (w === 'D' ? 0.8 : w === 'p' ? 0.15 : H < 6 ? 0.3 : 0.55)); if (this.here('h') && r() < 0.3) L.push('h'); if (this.here('s') && r() < 0.5) L.push('s'); return [...L, 'n']; }
  posted(w) { const u = USERS[w]; return u.p + (w === 'n' ? Math.floor(this.f.c / 3) : w === 'u' ? this.f.n : w === 'x' || w === 'g' ? 0 : Math.floor(this.f.c * (hash(w) % 5 + 1) * 0.4)); }
}
// Filled by bbs.js: who can be raced and what can be fished
Forum.names = { fish: {}, rivals: [] };
