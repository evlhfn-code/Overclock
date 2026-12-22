import { clamp, fmt, lerp } from '../shared/num.js';
import { TAU, pick } from '../shared/util.js';
import { traces, along, plen, CPU } from './geo.js';
import { ADS } from './data.js';
const R = Math.random, MAXP = 700, PK = ['x', 'y', 'vx', 'vy', 't', 'm', 's', 'c', 'k', 'g', 'd'];
// Loose things around the machine: bonus packets, smoke, sparks, floating numbers, pop-up ads.
export class World {
  constructor(core) { this.core = core; this.W = 390; this.H = 844; this.bot = 220; this.pk = []; this.fl = []; this.shake = 0; this.nextPk = 6; this.nextAd = 40; this.smoke = 0; this.lx = this.ly = 0; this.on = () => {}; this.quiet = false; const n = MAXP; this.p = { n: 0 }; for (const k of PK) this.p[k] = k === 'c' ? new Uint32Array(n) : k === 'k' ? new Uint8Array(n) : new Float32Array(n); }
  // kinds: 0 dot, 1 streak, 2 spark, 3 puff
  part(k, x, y, vx, vy, life, size, col, grav = 0, drag = 1) { const p = this.p; let i = p.n; if (i >= MAXP) i = Math.floor(R() * MAXP); else p.n++; p.x[i] = x; p.y[i] = y; p.vx[i] = vx; p.vy[i] = vy; p.t[i] = 0; p.m[i] = life; p.s[i] = size; p.c[i] = col; p.k[i] = k; p.g[i] = grav; p.d[i] = drag; }
  burst(x, y, n, col, sp, size = 9, k = 0, life = 0.6, grav = 0) { for (let i = 0; i < n; i++) { const a = R() * TAU, v = sp * (0.3 + R() * 0.9); this.part(k, x, y, Math.cos(a) * v, Math.sin(a) * v, life * (0.5 + R()), size * (0.5 + R()), Array.isArray(col) ? pick(col) : col, grav, 1.8); } }
  float(s, x, y, z, c, m = 1) { if (this.fl.length > 9) this.fl.shift(); this.fl.push({ s, x: clamp(x, 46, this.W - 46), y, z, c, t: 0, m }); }
  packet(gold) { const c = this.core, T = this.tr && this.tk === c.s.board.seed + ':' + c.extra ? this.tr : ((this.tk = c.s.board.seed + ':' + c.extra), (this.tr = traces(c.s.board.seed, c.grid).filter(p => plen(p) > 18))); const p = pick(T), rev = R() < 0.5; this.pk.push({ p, rev, t: 0, m: 7.5 + R() * 2.5, gold: gold ?? R() < 0.12, x: 0, y: 0 }); }
  hit(x, y) { let b = null, bd = 46; for (const k of this.pk) { const d = Math.hypot(k.sx - x, k.sy - y); if (d < bd) { bd = d; b = k; } } return b; }
  step(dt) {
    dt = Math.min(dt, 0.05); const c = this.core, s = c.s; this.shake = Math.max(0, this.shake - dt * 2.2); const run = c.down <= 0 && !this.quiet;
    if (run && c.pkt > 0 && (this.nextPk -= (dt * c.pkt) / 60 * 12) < 0) { this.nextPk = 8 + R() * 8; if (this.pk.length < 6) { this.packet(); this.on('packet'); } }
    for (let i = this.pk.length - 1; i >= 0; i--) { const k = this.pk[i]; k.t += dt; const q = (k.t / k.m), a = along(k.p, k.rev ? 1 - q : q); k.x = a[0]; k.y = a[1]; if (k.t >= k.m) this.pk.splice(i, 1); }
    if (run && (s.st.pkt > 2 || s.si.n) && (this.nextAd -= dt) < 0) { this.nextAd = (s.virus === 'ads' ? 9 : 42) + R() * (s.virus === 'ads' ? 8 : 40); this.on('ad', Math.floor(R() * ADS.length)); }
    const at = this.at; if (at && run) { const h = (c.T - 22) / (c.crit - 22); if (h > 0.86) { this.smoke += dt * (h - 0.84) * 90; while (this.smoke > 1) { this.smoke--; const g = 90 + Math.floor(R() * 70); this.part(3, at[0] + (R() - 0.5) * at[2], at[1] + (R() - 0.5) * at[2] * 0.6, (R() - 0.5) * 22, -46 - R() * 50, 1.6 + R(), 24 + R() * 30, (g << 16) | (g << 8) | (g + 6), -12, 0.5); } if (h > 0.94 && R() < dt * 9) { this.burst(at[0] + (R() - 0.5) * at[2] * 1.4, at[1] + (R() - 0.5) * at[2], 7, [0xfff2b0, 0xffb030, 0xffffff], 240, 13, 1, 0.4, 420); this.on('zap'); } } if (c.turbo > 0 && R() < dt * 50) { const a = R() * TAU, r = at[2] * (0.8 + R()); this.part(1, at[0] + Math.cos(a) * r, at[1] + Math.sin(a) * r * 0.7, -Math.cos(a) * 260, -Math.sin(a) * 200, 0.35, 16, pick([0xffffff, 0xffe27a]), 0, 0); } }
    const p = this.p; for (let i = p.n - 1; i >= 0; i--) { p.t[i] += dt; if (p.t[i] >= p.m[i]) { const j = --p.n; if (j !== i) for (const k of PK) p[k][i] = p[k][j]; continue; } const q = Math.exp(-dt * p.d[i]); p.vx[i] *= q; p.vy[i] = p.vy[i] * q + p.g[i] * dt; p.x[i] += p.vx[i] * dt; p.y[i] += p.vy[i] * dt; }
    for (let i = this.fl.length - 1; i >= 0; i--) { const f = this.fl[i]; f.t += dt; f.y -= dt * 40 * (1 - (f.t / f.m) * 0.6); if (f.t > f.m) this.fl.splice(i, 1); }
  }
}
