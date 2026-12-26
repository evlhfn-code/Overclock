import { clamp, lerp } from '../shared/num.js';
import { TAU, pick } from '../shared/util.js';
import { traces, along, plen, CPU, SLOT } from './geo.js';
import { ADS } from './data.js';
const R = Math.random, MAXP = 900, PK = ['x', 'y', 'vx', 'vy', 't', 'm', 's', 'c', 'k', 'g', 'd'];
export const WARM = [0xffe27a, 0xffffff, 0xffa02e], RAINBOW = [0xff5a43, 0xffd23f, 0x7ce38b, 0x62d2ff, 0xc79bff, 0xff9ec4];
// Everything loose around the machine: packets, bugs and other targets, bits flying to the monitor, bolts, smoke, sparks, numbers.
export class World {
  constructor(core) {
    this.core = core; this.W = 390; this.H = 844; this.bot = 220; this.col = 1; this.L = this.D = this.DW = 0; this.pk = []; this.fl = []; this.shake = 0; this.nextPk = 6; this.nextAd = 40; this.smoke = 0; this.lx = this.ly = 0; this.on = () => {}; this.quiet = false; const n = MAXP; this.p = { n: 0 }; for (const k of PK) this.p[k] = k === 'c' ? new Uint32Array(n) : k === 'k' ? new Uint8Array(n) : new Float32Array(n);
    this.tg = []; this.bits = []; this.bolts = []; this.rings = []; this.waves = []; this.words = []; this.pop = new Float32Array(13); this.popV = new Float32Array(13); this.lit = new Float32Array(13); this.bump = 0; this.pkRate = 1; this.goldP = 0.12;
  }
  // The part of the screen the PC is in. On a phone that is everything between the monitor and the front panel, on a wide screen the column in the middle
  get x0() { return this.L; } get x1() { return this.W - this.D; } get cx() { return (this.L + this.W - this.D) / 2; } get zw() { return this.W - this.D - this.L; }
  get top() { return this.L ? 0 : this.mon.y + this.mon.h; } get y0() { return this.L ? 44 : this.top; } get y1() { return this.H - this.bot; } get mx() { return this.mon.x + this.mon.w / 2; }
  // kinds: 0 dot, 1 streak, 2 spark, 3 puff, 4 square, 5 heart
  part(k, x, y, vx, vy, life, size, col, grav = 0, drag = 1) { const p = this.p; let i = p.n; if (i >= MAXP) i = Math.floor(R() * MAXP); else p.n++; p.x[i] = x; p.y[i] = y; p.vx[i] = vx; p.vy[i] = vy; p.t[i] = 0; p.m[i] = life; p.s[i] = size; p.c[i] = col; p.k[i] = k; p.g[i] = grav; p.d[i] = drag; }
  burst(x, y, n, col, sp, size = 9, k = 0, life = 0.6, grav = 0) { for (let i = 0; i < n; i++) { const a = R() * TAU, v = sp * (0.3 + R() * 0.9); this.part(k, x, y, Math.cos(a) * v, Math.sin(a) * v, life * (0.5 + R()), size * (0.5 + R()), Array.isArray(col) ? pick(col) : col, grav, 1.8); } }
  float(s, x, y, z, c, m = 1) { z = Math.min(z, ((this.x1 - this.x0) * 1.95) / Math.max(1, String(s).length)); if (this.fl.length > 11) this.fl.shift(); this.fl.push({ s, x: clamp(x, this.x0 + 46, this.x1 - 46), y, z, c, t: 0, m }); }
  // Bits leave a spot on the board and land in the number on the monitor
  send(x, y, n, col = 0xffe3a6, size = 15) { const m = this.mon; if (!m) return; for (let i = 0; i < n && this.bits.length < 90; i++) this.bits.push({ x, y, cx: lerp(x, m.x + m.w * 0.3, 0.35) + (R() - 0.5) * 240, cy: lerp(y, m.y, 0.3) + (R() - 0.5) * 90, x1: m.x + m.w * (0.13 + R() * 0.32), y1: m.y + m.h * 0.27, t: -i * 0.022, m: 0.42 + R() * 0.26, g: R() < 0.5 ? 'g_0' : 'g_1', c: col, z: size }); }
  bolt(x0, y0, x1, y1, c = 0xffffff, w = 3, m = 0.28) { this.bolts.push({ x0, y0, x1, y1, c, w, t: 0, m }); }
  ringAt(x, y, r0, r1, c = 0xffffff, m = 0.4, a = 1) { this.rings.push({ x, y, r0, r1, c, t: 0, m, a }); if (this.rings.length > 24) this.rings.shift(); }
  wave(a = 1) { this.waves.push({ r: 0.6, a }); if (this.waves.length > 4) this.waves.shift(); }
  kick(i, v = 9, l = 1) { this.popV[i + 1] = v; this.lit[i + 1] = Math.max(this.lit[i + 1], l); }
  // A thing you can tap. x, y in board units. on(t) runs when it is hit, miss(t) when its time runs out
  target(o) { const t = { x: 50, y: 60, vx: 0, vy: 0, t: 0, m: 1e9, r: 36, z: 60, rot: 0, a: 1, h: 0.4, c: 0xffffff, spr: 'orb', add: 0, s: 1, ...o }; this.tg.push(t); return t; }
  drop(t) { const i = this.tg.indexOf(t); if (i >= 0) this.tg.splice(i, 1); }
  clear(tag) { for (const t of this.tg.slice()) if (!tag || t.tag === tag) this.drop(t); }
  hitT(x, y, sw) { let b = null, bd = 1e9; for (const k of this.tg) { if (!k.on || k.sx === undefined || k.t < 0 || (sw && !k.swipe)) continue; const d = Math.hypot(k.sx - x, k.sy - y) / (k.r * (sw ? 0.8 : 1)); if (d < 1 && d < bd) { bd = d; b = k; } } return b; }
  slotAt(i) { const s = SLOT(i); return [s.x, s.y]; }
  packet(gold, fast) { const c = this.core, T = this.tr && this.tk === c.s.board.seed + ':' + c.extra ? this.tr : ((this.tk = c.s.board.seed + ':' + c.extra), (this.tr = traces(c.s.board.seed, c.grid).filter(p => plen(p) > 18))); const p = pick(T), rev = R() < 0.5; this.pk.push({ p, rev, t: 0, m: (7.5 + R() * 2.5) * (c.s.board.q === 'sticky' ? 2 : 1) / (fast || 1), gold: gold ?? R() < this.goldP, x: 0, y: 0 }); }
  hit(x, y, rad = 46) { let b = null, bd = rad; for (const k of this.pk) { const d = Math.hypot(k.sx - x, k.sy - y); if (d < bd) { bd = d; b = k; } } return b; }
  step(dt) {
    dt = Math.min(dt, 0.05); const c = this.core, s = c.s; this.shake = Math.max(0, this.shake - dt * 2.2); const run = c.down <= 0 && !this.quiet; this.bump = Math.max(0, this.bump - dt * 5);
    if (run && c.pkt > 0 && (this.nextPk -= (dt * c.pkt) / 60 * 12 * this.pkRate) < 0) { this.nextPk = 8 + R() * 8; if (this.pk.length < 6) { this.packet(); this.on('packet'); } }
    for (let i = this.pk.length - 1; i >= 0; i--) { const k = this.pk[i]; k.t += dt; const q = (k.t / k.m), a = along(k.p, k.rev ? 1 - q : q); k.x = a[0]; k.y = a[1]; if (k.t >= k.m) this.pk.splice(i, 1); }
    if (run && (s.st.pkt > 2 || s.si.n) && (this.nextAd -= dt * (s.virus === 'ads' ? 1 : s.set.fuss ?? 1)) < 0) { this.nextAd = (s.virus === 'ads' ? 9 : 42) + R() * (s.virus === 'ads' ? 8 : 40); this.on('ad', Math.floor(R() * ADS.length)); }
    const at = this.at; if (at && run) { const h = (c.T - 22) / (c.crit - 22); if (h > 0.86) { this.smoke += dt * (h - 0.84) * 70; while (this.smoke > 1) { this.smoke--; const g = 90 + Math.floor(R() * 70); this.part(3, at[0] + (R() - 0.5) * at[2], at[1] - at[2] * 0.6 + (R() - 0.5) * at[2] * 0.6, (R() - 0.5) * 22, -46 - R() * 50, 1.6 + R(), 24 + R() * 30, (g << 16) | (g << 8) | (g + 6), -12, 0.5); } if (h > 0.94 && R() < dt * 9) { this.burst(at[0] + (R() - 0.5) * at[2] * 1.4, at[1] + (R() - 0.5) * at[2], 7, [0xfff2b0, 0xffb030, 0xffffff], 240, 13, 1, 0.4, 420); this.on('zap'); } } if (c.turbo > 0 && R() < dt * 50) { const a = R() * TAU, r = at[2] * (0.8 + R()); this.part(1, at[0] + Math.cos(a) * r, at[1] + Math.sin(a) * r * 0.7, -Math.cos(a) * 260, -Math.sin(a) * 200, 0.35, 16, pick([0xffffff, 0xffe27a]), 0, 0); } if (c.flow > 50 && R() < dt * (c.flow - 40) * 0.5) this.part(0, this.x0 + R() * this.zw, this.y1 - R() * 30, (R() - 0.5) * 40, -80 - R() * 160, 1 + R() * 1.1, 3 + R() * 6, pick([0xffc46b, 0xff7a2e, 0xfff0c0]), -30, 0.3); }
    const p = this.p; for (let i = p.n - 1; i >= 0; i--) { p.t[i] += dt; if (p.t[i] >= p.m[i]) { const j = --p.n; if (j !== i) for (const k of PK) p[k][i] = p[k][j]; continue; } const q = Math.exp(-dt * p.d[i]); p.vx[i] *= q; p.vy[i] = p.vy[i] * q + p.g[i] * dt; p.x[i] += p.vx[i] * dt; p.y[i] += p.vy[i] * dt; }
    for (let i = this.fl.length - 1; i >= 0; i--) { const f = this.fl[i]; f.t += dt; f.y -= dt * 40 * (1 - (f.t / f.m) * 0.6); if (f.t > f.m) this.fl.splice(i, 1); }
    for (let i = this.tg.length - 1; i >= 0; i--) { const t = this.tg[i]; if (!t) continue; t.t += dt; if (t.t < 0) continue; t.x += t.vx * dt; t.y += t.vy * dt; if (t.tick) t.tick(dt, t); if (t.t >= t.m) { this.drop(t); if (t.miss) t.miss(t); } }
    for (let i = this.bits.length - 1; i >= 0; i--) { const b = this.bits[i]; b.t += dt; if (b.t >= b.m) { this.bits.splice(i, 1); this.bump = Math.min(1, this.bump + 0.35); } }
    for (const L of [this.bolts, this.rings]) for (let i = L.length - 1; i >= 0; i--) if ((L[i].t += dt) > L[i].m) L.splice(i, 1);
    for (let i = this.waves.length - 1; i >= 0; i--) { const w = this.waves[i]; w.r += dt * 15; w.a *= Math.exp(-dt * 2.2); if (w.r > 13) this.waves.splice(i, 1); }
    for (let i = 1; i < 13; i++) if (this.pop[i] || this.popV[i] || this.lit[i]) { this.popV[i] += (-this.pop[i] * 150 - this.popV[i] * 13) * dt; this.pop[i] += this.popV[i] * dt; if (this.pop[i] < 0) { this.pop[i] = 0; this.popV[i] *= -0.35; } this.lit[i] *= Math.exp(-dt * 5); if (this.lit[i] < 0.005 && Math.abs(this.popV[i]) < 0.05 && this.pop[i] < 0.004) this.lit[i] = this.pop[i] = this.popV[i] = 0; }
  }
}
void CPU;
