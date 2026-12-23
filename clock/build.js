// Build Day: at a board swap the new PC gets put together by hand. The film in cine.js waits here until it is done.
// In this file: which steps, Dale's list, the question, Skip, the music, what it pays, and the tag at the end. The steps are in steps.js, the tools in bench.js.
import { screws } from './cine.js';
import { Bench, toolbox, clamp } from './bench.js';
import { STEPS, TAKE, ORDER, Button } from './steps.js';
import { BOARD } from './core.js';
import { sq, tri, fm, maj } from './band.js';
import { portrait } from './phone.js';
import { gpic } from './art.js';
import { Cine, h, setT, ease } from '../shared/ui.js';
import { hits, mtof } from '../shared/audio.js';
import { pick, shuffle } from '../shared/util.js';
import { hap, hapNote, hapPattern } from '../shared/native.js';
const R = Math.random, { min, max, sin, cos, PI } = Math, HOME = { x: 0, y: 0, z: 0.15, yaw: 0, tilt: 1, k: 0 };

// Which steps this build has: three, or four on a fancy board, first the ones done least often. Some boards bring a joke that has to be told
const FIRST = ['foil', 'paste', 'ram'], MUST = { moon: 'dust', toast: 'paste', mom: 'paste', cafe: 'paste', white: 'foil', drag: 'screws', karaoke: 'cable' };
export function plan(s) {
  const d = s.p.bld, id = s.board.id, tier = BOARD[id].tier, no = { screws: id === 'proto', foil: s.arch === 'twin' || s.arch === 'cat', paste: s.arch === 'twin' || s.arch === 'cat' }, start = !Object.keys(d.k).length, k = q => (d.k[q] || 0) + (start ? (FIRST.includes(q) ? -9 : 0) : q === MUST[id] ? -99 : 0);
  return shuffle(ORDER.filter(q => !no[q])).sort((a, b) => k(a) - k(b)).slice(0, tier > 1 && !start ? 4 : 3).sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
}
const LIST = { dust: 'blow the dust off', screws: 'screws', foil: 'peel the foil', paste: 'paste. a pea', ram: 'memory', cable: 'the big plug', usb: 'usb. good luck' };
// One line per step, short enough for one strip of tape on the smallest phone: 30 letters
const SAY = {
  dust: ['it sat in my van. blow it off', 'thats patina. ok its dust', 'if one has eyes let it go'], foil: ['peel the foil. all in ONE GO', 'slow. this is the best part', 'if u rip it i will hear it'],
  paste: ['a pea. not a whole dinner', 'squeeze. it always drips after', 'chip on top. thats how i do it'], ram: ['memory. one end then the other', 'push till it goes KLACK', 'harder. no really. it likes it'],
  screws: ['stop before it goes creak', 'righty tighty. its on my hand', 'there used to be six of these'], cable: ['orange clip goes to orange', 'dont ask what yellow does', 'its the only plug i trust'], usb: ['usb. u know how this goes', 'ok the usb thing. deep breath'], button: ['ok. big moment. press it', 'press it. ill stand over here', 'if it smells thats normal'],
};
const OWN = {
  toast: { paste: 'were out of paste. use butter' }, mom: { paste: 'she sent hand cream. it works', ram: 'she packed a spare. of course' }, cafe: { paste: 'we dont ask whats in this tube' }, moon: { dust: 'real moon dust. do NOT sell it' }, white: { foil: 'peel it. touch nothing else' }, gold: { paste: 'liquid metal. it ate my desk', screws: 'gold screws. i counted them' }, time: { paste: 'liquid metal. very modern', screws: 'brass. its older than me' },
  proto: { paste: 'liquid metal. dont blink', ram: 'its warm. why is it warm' }, cold: { ram: 'its frozen. push', paste: 'quick before ur fingers freeze' }, drag: { screws: 'pit stop. GO GO GO', ram: 'faster. this isnt a museum' }, karaoke: { cable: 'thats the mic cable. its fine' }, subm: { cable: 'if it gurgles unplug it' }, casino: { ram: 'come on lucky sevens', screws: 'the house keeps one screw' }, school: { ram: 'kev chewed on this one' }, beige: { ram: 'theres a name on it. ignore it' },
};
// A workshop with the radio on. Every finished step brings a player
const TUNE = [[[0, 83, 3], [4, 86, 2], [6, 88, 2], [8, 86, 3], [12, 83, 3]], [[0, 88, 3], [4, 86, 2], [6, 83, 2], [8, 79, 6]], [[0, 81, 3], [4, 84, 2], [6, 88, 2], [8, 86, 3], [12, 84, 3]], [[0, 86, 6], [8, 81, 3], [12, 78, 3]], [[0, 83, 3], [4, 86, 2], [6, 91, 2], [8, 88, 3], [12, 86, 3]], [[0, 88, 3], [4, 91, 2], [6, 88, 2], [8, 83, 6]], [[0, 84, 3], [4, 88, 2], [6, 84, 2], [8, 81, 3], [12, 84, 3]], [[0, 81, 3], [4, 78, 3], [8, 79, 7]]];
const BRUSH = hits('x..4x..4x..4x.44'), WOOD = hits('....x.....x.....'), WALK = [0, 0, 7, 0, 12, 0, 7, 4];
export const SHOP = {
  gain: 1, bpm: 116, swing: 0.3, scale: maj, root: 67, echo: 3, prog: [[43, [59, 62, 67, 71]], [40, [59, 64, 67, 71]], [45, [60, 64, 69, 72]], [38, [60, 62, 66, 72]]],
  play(S, t, i, bar, [b, ch]) {
    const n = S.crew || 0, q = 60 / 116 / 4; if (BRUSH[i]) S.n({ t, d: 0.05, v: 0.05 * BRUSH[i], f: 5200, ft: 'bandpass', q: 0.6, m: 1, p: i % 8 ? 0.3 : -0.3 }); if (WOOD[i]) S.tick(t, 0.09, 980); if (i % 2 === 0 && WALK[i / 2] !== undefined && (i % 4 === 0 || i === 6 || i === 14)) tri(S, t, b + WALK[i / 2], 0.24, 0.24);
    if (n > 0 && (i === 4 || i === 12 || (bar % 2 && i === 10))) ch.forEach((m, k) => fm(S, t + k * 0.012, m, 0.075, 0.3, k * 0.4 - 0.6)); if (n > 1) for (const [a, m, l] of TUNE[bar % 8]) if (a === i) S.v({ t, f: mtof(m - 0.7), fe: mtof(m), ft2: 0.06, w: 'sine', a: 0.03, d: l * q, s: 0.9, r: 0.09, v: 0.085, vib: [5.6, 16], m: 1, rv: 0.5, dl: 0.2, p: 0.15 });
    if (n > 2) { if (i === 4 || i === 12) S.clap(t, 0.09); if (i % 2 === 0) sq(S, t, ch[(i / 2 * 3) % 4] + 12, 0.028, 0.06, i % 4 ? 0.6 : -0.6, 2600); } if (n > 3 && i % 4 === 0) S.kick(t, 0.34);
  },
};

export async function buildDay(g, k) {
  const s = g.s, d = s.p.bld; if (k.fast > 1 || d.how === 2) { await screws(g, k, false); return; } g.save(); // whatever happens now, the new board is in
  if (d.how === 0 && d.seen >= 3) { d.due = 1; g.save(); const me = await ask(g); d.due = 0; g.save(); if (!me) { g.sfx.talk(); await screws(g, k, false); return; } } d.seen++; const B = new Build(g); g.build = B; return B.play(k);
}
// From the fourth board on it is an offer
const ask = g => new Promise(done => {
  const n = plan(g.s).length, on = v => () => { hap(1, 0.7); done(v); }, card = (pic, t, p) => [pic, h('b', {}, t), h('span', {}, p)]; g.sfx.drawer(1); const m = g.layer.modal({ cls: 'clear bldq', shut: false, body: h('h2', {}, 'Who builds it?'), buttons: [['a', on(false)], ['b', on(true), 'go']] }), [a, b] = m.querySelectorAll('.btns .btn');
  a.textContent = b.textContent = ''; a.append(...card(portrait('dale', 6), 'Snap it together', 'Dale does it. It holds.')); b.append(...card(gpic('parts', 72), 'Build it yourself', `${n} steps by hand. Clean work, better board.`));
});

export class Build {
  constructor(g) { this.g = g; this.T = new Cine(); this.U = []; this.q = toolbox(g.synth); this.b = new Bench(g); this.ids = plan(g.s); this.got = this.ids.map(() => 0); this.i = -1; this.cur = null; this.first = !g.s.p.bld.n; this.idle = 0; this.was = g.skipB.classList.contains('ok'); this.keyed = {}; }
  // --- time. Whoever waits here never wakes up again once the build is over
  tw(sec, f) { return this.T.tween(sec, f); }
  until(f) { return new Promise(r => this.U.push([f, r])); }
  // A step that breaks must not hold up the film: Dale does the rest
  tick(dt) { try { this.step(dt); } catch (e) { console.error(e); if (this.over) return; this.over = true; this.T.a.length = this.U.length = 0; this.g.skip(0); this.leave(false); } }
  step(dt) {
    if (!this.g.cine.on) { this.end(); return; } if (this.g.stopT > 0) dt *= 0.14; const W = this.g.world; if (this.el && (W.W !== this.pw || W.H !== this.ph || W.top !== this.pt)) this.place(); this.b.tick(dt); this.T.tick(dt); if (this.over && !this.tag) return; const c = this.cur; if (c) c.tick(dt); for (let i = this.U.length - 1; i >= 0; i--) if (this.U[i][0]()) this.U.splice(i, 1)[0][1]();
    if (this.line && this.ln < this.line.length) { this.ln = min(this.line.length, this.ln + dt * 46); const n = Math.floor(this.ln); if (n !== this.lk) { this.lk = n; setT(this.tx, this.line.slice(0, n)); setT(this.ty, this.line.slice(n)); if (n % 4 === 1) this.g.sfx.talk(); } } this.tips(dt);
  }
  // --- fingers and keys
  still() { const n = performance.now(), ok = n - (this.lt || 0) > 700; this.lt = n; return ok; }
  down(x, y) { const st = this.still(); if (this.tag) { if (st) this.shut(); return; } const c = this.cur; if (!c || !c.on) return; this.busy(); this.dn = true; c.down(x, y); } move(x, y) { if (this.dn && this.cur) { this.idle = 0; this.cur.move(x, y); } } up() { if (this.dn && this.cur) this.cur.up(); this.dn = false; }
  get grip() { const c = this.cur; return this.dn && !!c && c.on && c.hold; }
  hover(x, y, on) { const c = this.cur; if (c && c.on && on && c.hover) c.hover(x, y); const q = on && ((c && c.on) || this.tag) ? 'grab' : ''; if (this.cu !== q) this.g.cv.style.cursor = this.cu = q; }
  key(c, on, r) {
    const n = { Space: 'go', Enter: 'go', ArrowLeft: 'l', ArrowRight: 'r', ArrowUp: 'u', ArrowDown: 'd' }[c], q = this.cur; if (!on) { for (const k in this.keyed) if (!c || k === c) { delete this.keyed[k]; if (q) q.key(k === 'Space' || k === 'Enter' ? 'go' : n || 'go', false); } return; } if (c === 'Escape') { if (!r) this.tag ? this.shut() : this.skip(); return; } if (!n) return false; if (r) return;
    { const st = this.still(); if (this.tag) { if (st && (c !== 'Space' || this.g.keys.calm)) this.shut(); return; } } if (!q || !q.on || (c === 'Space' && !this.warm && !this.g.keys.calm)) return; this.warm = true; this.busy(); this.keyed[c] = 1; q.key(n, true);
  }
  busy() { this.idle = 0; if (this.tip) this.untip(); }
  // --- the scene
  async play(k) {
    const { g, b } = this, s = g.s, def = BOARD[s.board.id], O = { toast: 'butter', mom: 'cream', cafe: 'gum' }; const out = new Promise(r => (this.leave = r)); g.top = this; g.synth.crew = 0; let ok = false;
    try { this.dom(); b.open(O[def.id] || (def.tier > 2 ? 'metal' : 'goo'), [...new Set(this.ids.flatMap(q => TAKE[q] || []))]); g.skip(1); ok = await Promise.race([this.go().then(() => true), out]); } catch (e) { console.error(e); } if (!ok) { await this.home(k); return; } return () => Promise.race([this.stamp().catch(e => console.error(e)), k.wait(12)]).then(() => this.end());
  }
  async go() {
    const { b, g, q } = this; await this.apart(); g.synth.play(SHOP); for (let i = 0; i < this.ids.length; i++) { const id = this.ids[i], c = new STEPS[id](this); this.i = i; this.new = !g.s.p.bld.k[id]; c.enter(); this.cur = c; b.fly(c.rig(), i ? 0.6 : 0.7, 0.14); q.whoosh(); this.mark(); await this.tw(0.18); this.say(this.pickSay(id)); await this.tw(i ? 0.34 : 0.44); this.fresh(); c.on = true; await c.play(); c.on = false; c.leave(); this.unword(); }
    this.pay(); g.synth.play(null); g.synth.song = null; this.i = this.ids.length; const c = new Button(this); this.new = false; c.enter(); this.cur = c; b.fly(c.rig(), 0.8, 0.1); q.whoosh(); this.mark(); this.say(this.pickSay('button')); await this.tw(0.62); g.skip(0); this.fresh(); c.on = true; await c.play(); this.untip(); this.say(''); await this.tw(0.34); this.lights();
  }
  pickSay(id) { const o = OWN[this.b.def.id]; return (o && o[id]) || (this.first && { foil: 'peel the foil. all in ONE GO', paste: 'a pea. not a whole dinner', ram: 'memory. one end then the other', button: 'ok. big moment. press it' }[id]) || pick(SAY[id]); }
  // What is not screwed on jumps off when the board lands. It goes up, past the camera, and out
  async apart() {
    const { b, g, q } = this, w = g.world, L = [], calm = g.s.set.calm; q.lamp(); this.tw(0.5, k => { b.lamp = k; }); for (const k in b.P) b.P[k].forEach((a, i) => { let x = 0, y = 0, z = 0, n = 0; for (let j = 0; j < a.length; j += 14) { x += a[j]; y += a[j + 1]; z += a[j + 2]; n++; } const c = [x / n, y / n, z / n], it = b.add(b.raw(k + i, a), { tex: k === 'die' ? b.v.lab : null }), o = Math.atan2(c[2] - 1, c[0]) + (R() - 0.5) * 0.7; L.push({ it, c, p: c.slice(), v: [cos(o) * (5 + R() * 5), 26 + R() * 12, sin(o) * (4 + R() * 4) + 3], r: [0, 0, 0], s: [(R() - 0.5) * 12, (R() - 0.5) * 12, (R() - 0.5) * 12], d: R() * 0.14, k }); });
    hapPattern([[0, 0.9, 0.6], [0.06, 0.6, 0.9], [0.12, 0.7, 0.8], [0.2, 0.4, 1]]); if (!calm) w.shake = 0.6; q.crack(); this.big('Build Day'); const T0 = 1.05; let t = 0; this.tw(T0, (k, dt) => { t += dt; for (const o of L) { if (t < o.d) continue; if (!o.go) { o.go = 1; o.k === 'screw' ? q.tink(0.9 + R() * 0.5) : q.pop(); const e = b.see(...o.c); w.burst(e[0], e[1], 7, [0xffe27a, 0xffffff], 240, 10, 1, 0.4, 400); } for (let i = 0; i < 3; i++) { o.p[i] += o.v[i] * dt; o.r[i] += o.s[i] * dt; } o.v[1] -= 52 * dt; o.p[2] += dt * k * 9; fly(o); } }).then(() => b.drop(L.map(o => o.it)));
    await this.tw(0.42); this.deal(); this.say(this.first ? 'fell apart in the van. ur turn' : pick(['some assembly required', 'came apart again. heres a list', 'u know the drill. list is up', 'ok nice board. put it together'])); await this.tw(this.first ? 1.5 : 0.7); this.big('');
  }
  // A new thing to do: the hint comes at once the first time, later only to a finger that does nothing
  fresh(again) { this.idle = again ? 0.6 : this.new ? 1.75 : 0; this.untip(); } hintNow() { this.idle = this.new ? 1.8 : 0.9; this.untip(); }
  result(w, words) {
    const { g, b } = this, i = this.i, n = clamp(w, 0, 1), clean = n > 0.985; if (this.got[i]) return; this.got[i] = clean ? 1 : n; if (!this.paid) { g.s.board.w = this.w; g.save(); } this.untip(); this.q.good(i, clean); if (clean) { hapNote(0); g.view.flash(1, 0.95, 0.8, 0.22, 3); } else hap(1, 0.6); this.word(pick(words), clean); this.mark(); g.synth.crew = min(4, i + 1); const p = b.see(b.cur.x, b.cur.y, b.cur.z), W = g.world; if (clean) { W.burst(p[0], p[1], 34, [0xffe27a, 0xffffff, 0xffd23f, 0x8dffb0], 420, 13, 2, 0.9); W.ringAt(p[0], p[1], 40, 260, 0xffe27a, 0.5); }
  }
  get w() { return Math.round(this.got.reduce((a, b) => a + b, 0) / this.ids.length * 100) / 100; }
  get clean() { return this.got.every(x => x >= 1); }
  // Count, pay and save in one step, before the button gets pressed
  pay() { const { g } = this, s = g.s, d = s.p.bld; if (this.paid) return; this.paid = true; s.board.w = this.w; d.n++; if (this.clean) d.clean++; d.best = max(d.best, this.w); for (const id of this.ids) d.k[id] = (d.k[id] || 0) + 1; g.core.recalc(); g.play.count('build'); g.play.xp(this.clean ? 12 : 6); g.save(); }
  // The button is in: the board is whole again, the camera goes back up while the film switches everything on
  lights() { const { b } = this; this.cur = null; b.whole(); for (const q of b.L.slice()) if (!b.panel || !b.panel.all.includes(q)) b.drop(q); b.fly(HOME, 1.35, 0.02); b.lum = 0.65; this.tw(0.7, k => { b.lamp = 1 - k; }); const P = b.panel; this.tw(0.9, k => { const e = ease.in3(k) * 7; for (const q of P.all) q.M[13] -= e - (q.e || 0); P.all.forEach(q => (q.e = e)); }).then(() => b.drop(P.all)); if (b.quack) b.quack(); this.el.classList.add('out'); }
  // Skip, or Esc: what is done counts, Dale snaps the rest together
  skip() { if (this.over || this.i >= this.ids.length) return; this.over = true; this.T.a.length = 0; this.U.length = 0; this.g.skip(0); this.leave(false); }
  async home(k) {
    const { g, b } = this, s = g.s; this.over = true; this.cur = null; this.T.a.length = 0; b.L.length = 0; b.whole(); if (!this.paid && this.w > 0) { this.paid = true; s.board.w = this.w; g.core.recalc(); g.save(); } b.fly(HOME, 0.6, 0); this.T.tween(0.5, t => { b.lamp = min(b.lamp, 1 - t); }); this.el.classList.add('out'); g.sfx.talk(); await screws(g, k, false); await k.wait(0.1); this.end();
  }
  end() { const { g } = this; if (this.gone) return; this.gone = this.over = true; if (g.top === this) g.top = null; g.build = null; g.cv.style.cursor = ''; g.synth.crew = 0; if (g.synth.song === SHOP || g.synth.next === SHOP) { g.synth.play(null); g.synth.song = null; } this.b.close(); g.view.u.dark = 0; const e = this.el; if (e) { e.classList.add('out'); setTimeout(() => e.remove(), 400); } if (this.tag) this.tag.classList.add('bye'); if (g.cine.on) g.skip(this.was); }

  // --- paper and tape on top of it
  dom() {
    const g = this.g, L = this.ids.map(id => h('li', {}, h('i'), h('span', {}, LIST[id]))); L.push(h('li', {}, h('i'), h('span', {}, 'turn it on'))); this.li = L; this.el = h('div', { id: 'bld' }, (this.pp = h('div', { class: 'bl-list' }, h('ol', {}, L))), (this.sy = h('div', { class: 'bl-say' }, h('p', {}, (this.tx = h('span')), (this.ty = h('span'))))), (this.wd = h('div', { class: 'bl-word' })), (this.hn = h('div', { class: 'bl-hint' })), (this.gh = h('div', { class: 'bl-hand' }))); g.tEl.before(this.el); this.place();
  }
  place() { const w = this.g.world, m = w.mon, e = this.el.style; this.pw = w.W; this.ph = w.H; this.pt = w.top; e.setProperty('--x0', w.x0 + 'px'); e.setProperty('--x1', w.W - w.x1 + 'px'); e.setProperty('--ty', (w.L ? 14 : w.top + 8) + 'px'); const P = this.pp.style; P.left = m.x + 'px'; P.top = m.y + 'px'; P.width = m.w + 'px'; P.height = m.h + 'px'; P.setProperty('--k', Math.min(1.25, (m.h + 14) / (this.li.length * 30 + 40)).toFixed(3)); }
  deal() { this.pp.classList.add('in'); this.q.marker(); hap(0, 0.5); }
  mark() { this.li.forEach((e, i) => { const v = this.got[i], on = i === this.i; e.className = v ? (v >= 1 ? 'ok star' : 'ok') : on ? 'on' : ''; if (v && !e.did) { e.did = 1; this.q.marker(); } }); }
  say(t) { if (this.over) return; this.line = t; this.ln = 0; this.lk = -1; setT(this.tx, ''); setT(this.ty, t); const e = this.sy; if (!t) { e.classList.remove('in'); return; } e.classList.remove('in'); void e.offsetWidth; e.classList.add('in'); e.style.setProperty('--r', (R() - 0.5) * 2.4 + 'deg'); }
  big(t) { this.word(t, true, 'huge'); } word(t, clean, c = '') { const e = this.wd, n = t.length * (c ? 30.5 : 22.8), W = this.g.world.zw - 34; e.className = 'bl-word'; if (!t) return; e.textContent = t; e.style.fontSize = n > W ? Math.floor((c ? 84 : 62) * W / n) + 'px' : ''; void e.offsetWidth; e.className = 'bl-word in ' + (clean ? 'clean ' : '') + c; e.style.setProperty('--r', (clean ? -5 : 3) + R() * 2 + 'deg'); } unword() { this.wd.className = 'bl-word'; }
  tips(dt) {
    const c = this.cur; if (!c || !c.on || this.dn || Object.keys(this.keyed).length) { if (this.gh._on) { this.gh._on = 0; this.gh.classList.remove('in'); } return; } this.idle += dt; if (this.idle < 2) return; const by = this.g.by, t = c.hint()[by] || c.hint().touch; if (!this.tip) { this.tip = true; this.tt = 0; this.hn.classList.add('in'); } setT(this.hn, t); this.hn.style.bottom = this.i === this.ids.length && !this.g.world.L ? 'calc(var(--sb) + 20px)' : ''; if (by === 'key') { this.gh.classList.remove('in'); return; } this.tt += dt; const p = c.ghost(this.tt); if (!this.gh._on) { this.gh._on = 1; this.gh.classList.add('in'); } this.gh.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; if (this.gh._d !== !!p[2]) { this.gh._d = !!p[2]; this.gh.classList.toggle('dn', !!p[2]); }
  }
  untip() { if (!this.hn) return; this.tip = false; this.hn.classList.remove('in'); this.gh._on = 0; this.gh.classList.remove('in'); }

  // --- the tag on the finished PC. The film shows it once the lights are on
  async stamp() {
    const { g } = this, w = this.w, C = this.clean, s = g.s, lim = C || w > 0.9, first = this.first, d = s.p.bld; const say = C ? pick(d.clean > 1 ? ['Again. Good.', 'I looked for a mistake. I had time.', 'Quiet hands, quiet machine.', 'A clean build is a quiet night.'] : ['I could not do it better. I tried.']) : w > 0.9 ? pick(['Almost. Almost is a good word.', 'One small thing. It gives character.']) : w > 0.75 ? pick(['better than mine. dont tell anyone', 'ok who taught u this', 'id buy that. from me']) : w > 0.55 ? pick(['it holds. mostly', 'some screws left over. normal', 'dont shake it']) : pick(['it boots. thats the bar', 'its together. in a way']); const pc = Math.round(w * 100);
    const T = (this.tag = h('div', { class: 'bl-tag' + (C ? ' gold' : '') }, h('i'), h('small', {}, 'Built by hand'), h('h3', {}, this.b.def.name), h('ul', {}, this.ids.map((id, i) => h('li', { class: this.got[i] >= 1 ? 'star' : '' }, { dust: 'Dust', screws: 'Screws', foil: 'Foil', paste: 'Paste', ram: 'Memory', cable: 'Plug', usb: 'USB' }[id]))), h('div', { class: 'pc' }, h('b', {}, pc + '%'), h('span', {}, C ? 'clean' : 'workmanship')), h('p', { class: 'by' }, say, h('em', {}, lim ? '- Lim' : '- dale')), h('p', { class: 'get' }, h('b', {}, `+${pc}% data`), ' from this board, ', h('b', {}, `+${Math.round(w * 25)}% Silicon`), ' when it goes')));
    this.el.classList.remove('out'); this.pp.remove(); this.sy.remove(); this.el.append(T); this.q.whoosh(); await this.tw(0.62); this.q.stamp(); hapPattern([[0, 1, 0.4], [0.04, 0.8, 0.2, 0.1]]); T.classList.add('hit'); if (!s.set.calm) g.world.shake = 0.5; const r = T.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height * 0.55; g.world.burst(x, y, C ? 60 : 16, C ? [0xffe27a, 0xffffff, 0xffd23f] : [0xd9c9a0, 0xffffff], C ? 460 : 200, 12, C ? 2 : 3, 0.9);
    if (C) { this.q.choir(); hapPattern([[0, 0.5, 0.3, 1.4]], [[0, 0.2], [0.5, 1], [1.4, 0]]); g.stage.confetti(70); g.view.ring(x, y, 20, 520); this.tw(1.6, k => (g.view.u.gold = 0.55 * sin(k * PI))); } else this.q.good(this.ids.length, w > 0.75); g.forum.tell('build', { w, clean: C, first }); const go = new Promise(r => (this.shut = () => { if (this.T0) r(); })); await this.tw(0.5); this.T0 = 1; await Promise.race([go, this.tw(first ? 6.5 : 3.6)]); T.classList.add('bye'); this.q.fwip(); await this.tw(0.26); this.end();
  }
  shut() {}
}
const fly = o => { const M = o.it.M, [a, b, c] = o.r, A = cos(a), B = sin(a), C = cos(b), D = sin(b), E = cos(c), F = sin(c); M[0] = A * E + B * D * F; M[1] = C * F; M[2] = A * D * F - B * E; M[4] = B * D * E - A * F; M[5] = C * E; M[6] = B * F + A * D * E; M[8] = B * C; M[9] = -D; M[10] = A * C; for (let i = 0; i < 3; i++) M[12 + i] = o.p[i] - (M[i] * o.c[0] + M[4 + i] * o.c[1] + M[8 + i] * o.c[2]); };
