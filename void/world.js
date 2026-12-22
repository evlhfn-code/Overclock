import { clamp, lerp, lg, fmt } from '../shared/num.js';
import { pick, TAU } from '../shared/util.js';
import { STAGES, CLSW, LINGS } from './data.js';
import { LING } from './core.js';
const R = Math.random, SIZE = [21, 26, 32, 40, 50, 62], CHEW = [0, 0, 0.05, 0.16, 0.3, 0.5];
export const HIT = { MAXP: 1100 };

export class World {
  constructor(core) {
    this.core = core; this.W = 390; this.H = 844; this.top = 130; this.bot = 100; this.objs = []; this.fl = []; this.lings = []; this.t = 0; this.acc = 0; this.idle = 9; this.touch = null; this.slow = 1; this.shake = 0;
    this.h = { x: 195, y: 430, vx: 0, vy: 0, r: 26, R: 26, tx: 195, ty: 430, sq: 0, mouth: 0, blink: 0, nb: 2, lx: 0, ly: 0, joy: 0, heat: 0, spin: 0 };
    this.h2 = null; this.boss = null; this.comet = null; this.rival = null; this.nextComet = 45; this.nextRival = 170; this.feast = 0; this.zoom = null; this.shock = { x: 0, y: 0, r: 0, a: 0, v: 0 }; this.frozen = false; this.pend = null; this.pendT = 0; this.sfx = () => {}; this.on = () => {};
    const n = HIT.MAXP; this.p = { n: 0, x: new Float32Array(n), y: new Float32Array(n), vx: new Float32Array(n), vy: new Float32Array(n), t: new Float32Array(n), m: new Float32Array(n), s: new Float32Array(n), c: new Uint32Array(n), k: new Uint8Array(n), g: new Float32Array(n), d: new Float32Array(n) };
  }
  size(w, h) { this.W = w; this.H = h; }
  get fx0() { return 26; } get fx1() { return this.W - 26; } get fy0() { return this.top + 14; } get fy1() { return this.H - this.bot - 24; }

  // kinds: 0 dot, 1 streak, 2 spark, 3 shard, 4 puff, 5 ring
  part(k, x, y, vx, vy, life, size, col, grav = 0, drag = 1) { const p = this.p; let i = p.n; if (i >= HIT.MAXP) i = Math.floor(R() * HIT.MAXP); else p.n++; p.x[i] = x; p.y[i] = y; p.vx[i] = vx; p.vy[i] = vy; p.t[i] = 0; p.m[i] = life; p.s[i] = size; p.c[i] = col; p.k[i] = k; p.g[i] = grav; p.d[i] = drag; }
  burst(x, y, n, col, sp, size = 9, k = 0, life = 0.6, grav = 0) { for (let i = 0; i < n; i++) { const a = R() * TAU, v = sp * (0.3 + R() * 0.9); this.part(k, x, y, Math.cos(a) * v, Math.sin(a) * v, life * (0.5 + R()), size * (0.5 + R()), Array.isArray(col) ? pick(col) : col, grav, 2.2); } }
  float(txt, x, y, size, col, life = 0.9) { if (this.fl.length > 9) this.fl.shift(); this.fl.push({ s: txt, x: clamp(x, 44, this.W - 44), y: Math.max(y, this.top + 18), z: size, c: col, t: 0, m: life }); }
  ring(x, y, a = 26, v = 620) { this.shock = { x, y, r: 6, a, v }; }

  down(x, y) { this.touch = { x, y, hx: this.h.tx, hy: this.h.ty }; this.idle = 0; }
  move(x, y) { const t = this.touch; if (!t) return; const k = 1.45; this.h.tx = clamp(this.h.tx + (x - t.x) * k, this.fx0, this.fx1); this.h.ty = clamp(this.h.ty + (y - t.y) * k, this.fy0, this.fy1); t.x = x; t.y = y; this.idle = 0; this.moved = (this.moved || 0) + 1; }
  up() { if (this.touch && this.core.s.form === 'worm') { this.h2 = { x: this.h.x, y: this.h.y, r: this.h.R * 0.8 }; this.ring(this.h.x, this.h.y, 14); } this.touch = null; }

  spawn(gold, x, y, k) {
    const c = this.core; if (k === undefined) { let r = R() * 100; k = 0; while (k < 5 && (r -= CLSW[k]) > 0) k++; }
    let i = 0; if (x === undefined) do { x = this.fx0 + R() * (this.fx1 - this.fx0); y = this.fy0 + R() * (this.fy1 - this.fy0); } while (++i < 7 && Math.hypot(x - this.h.x, y - this.h.y) < this.pullR() * 0.95 + 14);
    const o = { k, x, y, vx: (R() - 0.5) * 22, vy: (R() - 0.5) * 22, a: R() * TAU, va: (R() - 0.5) * 1.1, s: SIZE[k] * (0.9 + R() * 0.24), t: 0, hp: CHEW[k], g: gold ?? R() < c.goldP * (this.feast > 0 ? 2 : 1), w: 0 }; if (this.core.s.stage < 6) o.a = (R() - 0.5) * 0.9; this.objs.push(o); return o;
  }
  pullR() { return this.h.r * 1.35 + 42 * this.core.pull * (this.core.fren > 0 ? 1.6 : 1); }

  target() { // what the hole goes after when nobody is steering
    const h = this.h; if (this.boss && this.boss.t > 0.8) return this.boss; if (this.comet && this.comet.x > 10 && this.comet.x < this.W - 10) return this.comet; if (this.rival && this.rival.t > 1) return this.rival;
    let b = null, bv = 0; for (const o of this.objs) { if (o.t < 0.3) continue; const d = Math.hypot(o.x - h.x, o.y - h.y) + 40, v = (o.g ? 30 : 2 + o.k * 2) / (d * d); if (v > bv) { bv = v; b = o; } } return b;
  }

  step(dt) {
    const c = this.core, s = c.s, h = this.h; dt = Math.min(dt, 0.05); this.t += dt; const real = dt; dt *= this.slow; this.idle += real;
    // size grows through the scale, then snaps small again after the zoom out
    const need = STAGES[s.stage].need, prev = s.stage ? STAGES[s.stage - 1].need : 0, prog = clamp((lg(s.uni) - prev) / (need - prev), 0, 1); h.R = (24 + 17 * prog + Math.min(6, h.joy * 5)) * (c.fren > 0 ? 1.22 : 1) * (this.holeK ?? 1); h.r += (h.R - h.r) * Math.min(1, real * 7);
    h.heat += ((c.fren > 0 ? 1 : Math.min(0.75, c.combo / Math.max(30, c.comboCap))) - h.heat) * Math.min(1, real * 3); h.joy = Math.max(0, h.joy - real * 1.4); h.sq *= Math.exp(-real * 9); h.mouth *= Math.exp(-real * 7); h.spin += real * (0.6 + h.heat);
    if ((h.nb -= real) < 0) { h.nb = 1.6 + R() * 3.4; h.blink = 1; } h.blink = Math.max(0, h.blink - real * 7);
    if (this.frozen) { this.parts(real); return; }

    // steering
    if (this.idle > 2.2 && !this.touch) { const g = this.target(); if (g) { const v = Math.min(420, (22 + 26 * c.speed)) * (c.fren > 0 ? 1.5 : 1) * dt, dx = g.x - h.tx, dy = g.y - h.ty, d = Math.hypot(dx, dy) || 1; const st = g === this.boss ? Math.max(0, d - g.s * 0.5 - h.r * 0.75) : d; h.tx += (dx / d) * Math.min(v, st); h.ty += (dy / d) * Math.min(v, st); } h.tx = clamp(h.tx, this.fx0, this.fx1); h.ty = clamp(h.ty, this.fy0, this.fy1); }
    h.ty = clamp(h.ty, this.fy0, this.fy1); const ox = h.x, oy = h.y, k = 1 - Math.exp(-real * 17); h.x += (h.tx - h.x) * k; h.y += (h.ty - h.y) * k; h.vx = (h.x - ox) / real; h.vy = (h.y - oy) / real;
    // second mouth
    if (s.form === 'binary') { const a = this.t * 2.6, d = h.r * 2.1; this.h2 = { x: clamp(h.x + Math.cos(a) * d, 14, this.W - 14), y: h.y + Math.sin(a) * d, r: h.r * 0.72 }; } else if (s.form !== 'worm') this.h2 = null;

    const pr = this.pullR(), swirl = s.form === 'kerr' ? 1.35 : 0.42, objs = this.objs, h2 = this.h2, jet = s.form === 'quasar';
    // spawning. Beyond what a screen can show, each snack simply stands for several.
    if (!this.zoom && !this.quiet) { let want = c.spawn * c.tempo * (c.fren > 0 ? 1.5 : 1) * (this.feast > 0 ? 3 : 1), vis = Math.min(13, want); this.n = want / vis; this.acc += vis * dt; if (this.feast > 0) this.feast -= dt; const cap = Math.min(110, c.cap * (this.feast > 0 ? 1.4 : 1)) * ((this.fy1 - this.fy0) / 600); while (this.acc >= 1) { this.acc--; if (objs.length < cap) this.spawn(); } }

    let near = null, nd = 1e9;
    for (let i = objs.length - 1; i >= 0; i--) {
      const o = objs[i]; if ((o.t += dt) < 0) continue; let hx = h.x, hy = h.y, hr = h.r, main = true; let dx = hx - o.x, dy = hy - o.y, d = Math.hypot(dx, dy) || 0.01;
      if (h2) { const ex = h2.x - o.x, ey = h2.y - o.y, e = Math.hypot(ex, ey) || 0.01; if (e < d) { dx = ex; dy = ey; d = e; hr = h2.r; main = false; } }
      const reach = pr + o.s * 0.35; let pullK = 0;
      if (d < reach) { const q = 1 - d / reach, f = (260 + 2300 * q * q) * (c.fren > 0 ? 1.7 : 1); o.vx += (dx / d) * f * dt - (dy / d) * f * swirl * dt; o.vy += (dy / d) * f * dt + (dx / d) * f * swirl * dt; const dr = Math.exp(-dt * (2.2 + 5 * q)); o.vx *= dr; o.vy *= dr; o.va += (o.va > 0 ? 6 : -6) * q * dt; pullK = q; }
      else if (jet && Math.abs(o.x - h.x) < 30) { o.vy += Math.sign(h.y - o.y) * 900 * dt; o.vx += (h.x - o.x) * 9 * dt; o.vy *= 1 - 1.5 * dt; }
      else { const sp = Math.hypot(o.vx, o.vy); if (sp > 26) { o.vx *= 1 - 2 * dt; o.vy *= 1 - 2 * dt; } if (o.x < this.fx0 - 6) o.vx += 60 * dt; if (o.x > this.fx1 + 6) o.vx -= 60 * dt; if (o.y < this.fy0 - 6) o.vy += 60 * dt; if (o.y > this.fy1 + 10) o.vy -= 60 * dt; }
      o.w = pullK; o.x += o.vx * dt; o.y += o.vy * dt; o.a += o.va * dt; if (d < nd && o.t > 0.3) { nd = d; near = o; }
      if (d < hr * 1.06 + o.s * 0.12) {
        if (o.hp > 0) { o.hp -= dt * c.jaw; const m = hr * 0.98; if (d < m) { o.x -= (dx / d) * (m - d); o.y -= (dy / d) * (m - d); } o.vx *= 0.8; o.vy *= 0.8; h.mouth = Math.max(h.mouth, 0.55 + 0.35 * Math.sin(this.t * 34)); if (R() < dt * 26) this.part(3, o.x, o.y, (R() - 0.5) * 120, (R() - 0.5) * 120, 0.4, 5 + R() * 5, 0xffffff, 900, 1); }
        else if (d < hr * 0.72 || o.hp < -0.12) { objs.splice(i, 1); this.eat(o, main); } else o.hp -= dt;
      }
    }
    // eyes follow whatever is closest
    { let lx = clamp(h.vx * 0.0016, -1, 1), ly = clamp(h.vy * 0.0016, -1, 1); const g = this.boss || (nd < pr * 1.8 ? near : null); if (g) { const d = Math.hypot(g.x - h.x, g.y - h.y) || 1; lx = lerp(lx, (g.x - h.x) / d, 0.7); ly = lerp(ly, (g.y - h.y) / d, 0.7); } h.lx += (lx - h.lx) * Math.min(1, real * 9); h.ly += (ly - h.ly) * Math.min(1, real * 9); if (nd < pr * 0.9) h.mouth = Math.max(h.mouth, 0.35 * (1 - nd / pr)); }

    this.helpers(dt); this.events(dt); this.parts(real);
    if (this.pend && (this.pendT -= real) <= 0) { this.float('+' + fmt(this.pend), h.x, h.y - h.r * 1.75 - 12, this.pendN > 6 ? 21 : 17, 0xffffff); this.pend = null; }
  }

  eat(o, main) {
    const c = this.core, h = this.h, n = this.n || 1, v = c.munch(o.k, o.g, false, n); h.sq = Math.min(1, h.sq + 0.28 + o.k * 0.08); h.mouth = 1; const x = main ? h.x : this.h2.x, y = main ? h.y : this.h2.y;
    const cols = this.cols || [0xffffff]; const m = o.g ? 13 : 3 + o.k; for (let i = 0; i < m; i++) { const a = R() * TAU, q = h.r * (1 + R() * 0.3), sp = 110 + R() * 200; this.part(o.g ? 2 : i % 3 ? 0 : 1, x + Math.cos(a) * q, y + Math.sin(a) * q, Math.cos(a + 1.2) * sp, Math.sin(a + 1.2) * sp, 0.3 + R() * 0.4, o.g ? 12 + R() * 12 : 7 + R() * 8, o.g ? pick([0xffe27a, 0xffc22e, 0xfff6d0]) : pick(cols), 1100, 1.2); }
    if (o.g && this.t - (this.gT || -9) > 0.7) { this.gT = this.t; this.float('+' + fmt(v), x, y - h.r * 1.75 - 26, 25, 0xffd84a, 1.2); h.joy = 1; this.ring(x, y, 10, 420); } else { this.pend = this.pend ? this.pend.add(v) : v; if (this.pendT <= 0) { this.pendT = c.tempo > 2 || this.n > 1.5 ? 0.34 : 0.17; this.pendN = 0; } this.pendN++; }
    this.sfx('munch', { k: o.k, gold: o.g, combo: c.combo }); if (c.combo && c.combo % 25 === 0) { this.float('×' + c.combo, x, y - h.r * 1.75 - 46, 32, 0xff9ec4, 1.1); this.sfx('combo', c.combo); }
  }

  helpers(dt) {
    const c = this.core, s = c.s; const ids = s.curse === 'alone' ? [] : s.eq; while (this.lings.length > ids.length) this.lings.pop(); ids.forEach((id, i) => { if (!this.lings[i]) this.lings[i] = { x: this.h.x + (R() - 0.5) * 80, y: this.h.y + (R() - 0.5) * 80, vx: 0, vy: 0, sq: 0, bl: R() * 3, tg: null, cd: 0 }; const l = this.lings[i]; l.id = id; l.col = LING[id].col; });
    for (const l of this.lings) {
      l.cd -= dt; l.sq *= Math.exp(-dt * 8); if (!l.tg || l.tg.dead || this.objs.indexOf(l.tg) < 0) { l.tg = null; let bd = 1e9; for (const o of this.objs) { if (o.k > 3 || o.g || o.t < 0.4) continue; const d = Math.hypot(o.x - l.x, o.y - l.y) + Math.max(0, 90 - Math.hypot(o.x - this.h.x, o.y - this.h.y)); if (d < bd && !this.lings.some(m => m !== l && m.tg === o)) { bd = d; l.tg = o; } } }
      const g = l.tg || { x: this.h.x + Math.sin(this.t + l.bl * 9) * 70, y: this.h.y + Math.cos(this.t * 0.8 + l.bl * 9) * 70 }, dx = g.x - l.x, dy = g.y - l.y, d = Math.hypot(dx, dy) || 1; l.vx += (dx / d) * 620 * dt; l.vy += (dy / d) * 620 * dt; l.vx *= Math.exp(-dt * 3.4); l.vy *= Math.exp(-dt * 3.4); l.x += l.vx * dt; l.y += l.vy * dt; l.lx = dx / d; l.ly = dy / d;
      if (l.tg && d < 15 + l.tg.s * 0.2 && l.cd <= 0) { const i = this.objs.indexOf(l.tg); if (i >= 0) { const o = this.objs[i]; this.objs.splice(i, 1); l.cd = 0.25; l.sq = 1; const v = c.munch(o.k, false, true, this.n || 1); this.pend = this.pend ? this.pend.add(v) : v; this.burst(l.x, l.y, 4, parseInt(l.col.slice(1), 16), 90, 7, 0, 0.35); this.sfx('nib', o.k); } l.tg = null; }
    }
  }

  events(dt) {
    const c = this.core, s = c.s, h = this.h;
    // boss
    if (s.boss >= 0 && !this.boss && !this.zoom) { this.boss = { x: this.W / 2, y: lerp(this.fy0, this.fy1, 0.34), s: 172, t: 0, i: s.stage, a: 0 }; this.ring(this.W / 2, this.boss.y, 30); this.shake = 1; this.on('bossin', s.stage); }
    const b = this.boss; if (b) {
      if (s.boss < 0 && !b.dying) this.boss = null; else {
        b.t += dt; b.y += (lerp(this.fy0 + 70, this.fy1 - 60, 0.36) - b.y) * dt * 1.5; b.x = this.W / 2 + Math.sin(b.t * 0.7) * this.W * 0.16; b.a = Math.sin(b.t * 1.7) * 0.07; const pr = Math.max(0, s.boss); b.s = lerp(172, 118, pr) * Math.min(1, b.t * 2.2); const d = Math.hypot(h.x - b.x, h.y - b.y); b.on = d < b.s * 0.52 + h.r + 14;
        if (b.on && b.t > 0.6 && !b.dying) { const was = s.boss; c.chew(dt); h.mouth = Math.max(h.mouth, 0.6 + 0.4 * Math.sin(this.t * 26)); b.a += (R() - 0.5) * 0.14; this.shake = Math.max(this.shake, 0.18); if (R() < dt * 34) { const a = Math.atan2(h.y - b.y, h.x - b.x) + (R() - 0.5) * 1.6; this.part(3, b.x + Math.cos(a) * b.s * 0.35, b.y + Math.sin(a) * b.s * 0.35, Math.cos(a) * 160, Math.sin(a) * 160, 0.55, 8 + R() * 8, pick(this.cols || [0xffffff]), 700, 1); } if ((b.cr = (b.cr || 0) - dt) < 0) { b.cr = 0.13; this.sfx('chew', s.boss); } if (Math.floor(was * 4) < Math.floor(s.boss * 4) && s.boss < 1) { this.ring(b.x, b.y, 16); this.sfx('crack'); this.burst(b.x, b.y, 14, this.cols || [0xffffff], 240, 12, 3, 0.7); } }
      }
    }
    // comet
    if ((this.nextComet -= dt) < 0 && !this.zoom && !b) { this.nextComet = 60 + R() * 50; const l = R() < 0.5, y0 = lerp(this.fy0, this.fy1, 0.1 + R() * 0.4); this.comet = { x: l ? -40 : this.W + 40, y: y0, vx: (l ? 1 : -1) * (92 + R() * 40), vy: 40 + R() * 50, t: 0 }; this.on('comet'); }
    const k = this.comet; if (k) { k.t += dt; k.x += k.vx * dt; k.y += k.vy * dt; const d = Math.hypot(h.x - k.x, h.y - k.y); if (d < this.pullR() * 1.2) { k.x += (h.x - k.x) * dt * 5; k.y += (h.y - k.y) * dt * 5; } if (R() < dt * 60) this.part(R() < 0.3 ? 2 : 0, k.x + (R() - 0.5) * 12, k.y + (R() - 0.5) * 12, -k.vx * 0.3 + (R() - 0.5) * 40, -k.vy * 0.3 + (R() - 0.5) * 40, 0.9, 10 + R() * 12, pick([0x9ff0ff, 0xffffff, 0x7fb8ff])); if (d < h.r + 16) { this.comet = null; this.catchComet(k.x, k.y); } else if (k.t > 1 && (k.x < -60 || k.x > this.W + 60 || k.y > this.H)) this.comet = null; }
    // rival hole
    if ((s.bb.n > 0 || s.stage > 3) && (this.nextRival -= dt) < 0 && !this.zoom && !b) { this.nextRival = 170 + R() * 120; this.rival = { x: R() < 0.5 ? -30 : this.W + 30, y: lerp(this.fy0, this.fy1, R()), vx: 0, vy: 0, r: 21, hp: 1, t: 0, n: 0 }; this.on('rival'); }
    const r = this.rival; if (r) {
      r.t += dt; const dx = r.x - h.x, dy = r.y - h.y, d = Math.hypot(dx, dy) || 1; let ax = 0, ay = 0; if (r.t > 24) { ax = r.x < this.W / 2 ? -500 : 500; } else if (d < 150) { ax = (dx / d) * 330; ay = (dy / d) * 330; } else { let o = null, bd = 1e9; for (const q of this.objs) { const e = Math.hypot(q.x - r.x, q.y - r.y); if (e < bd) { bd = e; o = q; } } if (o) { ax = ((o.x - r.x) / bd) * 260; ay = ((o.y - r.y) / bd) * 260; if (bd < r.r) { this.objs.splice(this.objs.indexOf(o), 1); r.n++; r.r = Math.min(34, r.r + 0.8); this.burst(r.x, r.y, 4, 0xff5b6e, 90, 8, 0, 0.3); } } }
      if (r.t < 24) { if (r.x < 34) ax += 700; if (r.x > this.W - 34) ax -= 700; if (r.y < this.fy0 + 10) ay += 700; if (r.y > this.fy1 - 10) ay -= 700; } r.vx = (r.vx + ax * dt) * Math.exp(-dt * 2); r.vy = (r.vy + ay * dt) * Math.exp(-dt * 2); r.x += r.vx * dt; r.y += r.vy * dt; r.lx = clamp(-dx / d, -1, 1); r.ly = clamp(-dy / d, -1, 1);
      r.hit = d < h.r + r.r + 12; if (r.hit) { r.hp -= dt / 1.7; h.mouth = 1; this.shake = Math.max(this.shake, 0.25); if (R() < dt * 40) this.part(0, r.x, r.y, (R() - 0.5) * 300, (R() - 0.5) * 300, 0.5, 12, 0xff5b6e, 1400); if ((r.cr = (r.cr || 0) - dt) < 0) { r.cr = 0.1; this.sfx('chew', 1 - r.hp); } if (r.hp <= 0) { this.rival = null; s.st.rival++; const v = c.secs(75); c.gain(v); this.float('+' + fmt(v), r.x, r.y - 30, 28, 0xff8fa3, 1.6); this.burst(r.x, r.y, 46, [0xff5b6e, 0xffb0bb, 0xffffff], 420, 14, 0, 0.9); this.ring(r.x, r.y, 34); for (let i = 0; i < 6; i++) this.spawn(true, r.x + (R() - 0.5) * 60, r.y + (R() - 0.5) * 60, 0); h.joy = 1.6; this.sfx('rival'); this.on('rivaldead', v); } }
      if (this.rival && r.t > 24 && (r.x < -40 || r.x > this.W + 40)) this.rival = null;
    }
    this.shake = Math.max(0, this.shake - dt * 2.4); if (this.shock.a) { this.shock.r += this.shock.v * dt; this.shock.a *= Math.exp(-dt * 3.2); if (this.shock.a < 0.4) this.shock.a = 0; }
  }
  catchComet(x, y) {
    const c = this.core; c.s.st.comet++; this.ring(x, y, 34); this.burst(x, y, 40, [0x9ff0ff, 0xffffff, 0x7fb8ff], 380, 13, 2, 0.9); this.h.joy = 1.6; this.sfx('comet'); const r = R();
    if (r < 0.36) { c.rush = 15; this.on('comettook', ['Rush', 'All mass ×5 for 15 seconds']); } else if (r < 0.68) { this.feast = 12; this.on('comettook', ['Feast', 'Three times the snacks for 12 seconds']); } else { const v = c.secs(100); c.gain(v); this.float('+' + fmt(v), x, y - 40, 30, 0x9ff0ff, 1.8); this.on('comettook', ['Windfall', '+' + fmt(v) + ' mass']); }
  }

  parts(dt) {
    const p = this.p, hx = this.h.x, hy = this.h.y, hr = this.h.r;
    for (let i = p.n - 1; i >= 0; i--) {
      p.t[i] += dt; let dead = p.t[i] >= p.m[i]; if (p.g[i]) { const dx = hx - p.x[i], dy = hy - p.y[i], d = Math.sqrt(dx * dx + dy * dy) || 1; if (d < hr * 0.8) dead = true; const f = (p.g[i] / (0.4 + d / 90)) * dt; p.vx[i] += (dx / d) * f; p.vy[i] += (dy / d) * f; }
      if (dead) { const j = --p.n; if (j !== i) for (const k of PK) p[k][i] = p[k][j]; continue; } const q = Math.exp(-dt * p.d[i]); p.vx[i] *= q; p.vy[i] *= q; p.x[i] += p.vx[i] * dt; p.y[i] += p.vy[i] * dt;
    }
    for (let i = this.fl.length - 1; i >= 0; i--) { const f = this.fl[i]; f.t += dt; f.y -= dt * (f.m > 1.8 ? 6 : 42) * (1 - f.t / f.m * 0.6); if (f.t > f.m) this.fl.splice(i, 1); }
  }
  fill(n = 16) { for (let i = 0; i < n; i++) { const o = this.spawn(); o.t = -i * 0.035; } }
  clear() { this.objs.length = 0; this.boss = null; this.rival = null; this.comet = null; this.feast = 0; }
}
const PK = ['x', 'y', 'vx', 'vy', 't', 'm', 's', 'c', 'k', 'g', 'd'];
