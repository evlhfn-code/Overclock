// The inside of the fish tank: whoever was caught in Phishing swims here, as far as it fits. The really big ones only pass through.
import { TAU, rng } from '../shared/util.js';
import { clamp, lerp } from '../shared/num.js';
import { hap } from '../shared/native.js';
import { INK, S, box, oval, line, arc, at, text, hatch, pen } from './ink.js';
import { TANK } from './things.js';
import { PH, PHISH, phish } from './phish.js';
const { sin, cos, abs, min, max, floor, hypot } = Math, Q = Math.random, [X, Y, W, H] = TANK, L = X + 5, R = X + W - 5, T = Y + 5, B = Y + H - 5, BED = B - 15;
const GIANT = ['blue', 'mega', 'krak', 'ness', 'levi'], MOST = 9;

export class Tank {
  constructor(room) { this.r = room; this.fish = []; this.food = []; this.pop = []; this.sc = 0; this.big = null; this.bigT = 9 + Q() * 9; this.f = null; this.snail = { x: 60 + Q() * 120, s: 1, in: 0 }; this.bub = Array.from({ length: 9 }, (_, i) => [0, i / 9, 1.6 + Q() * 2.4]); this.stock(); }
  get wet() { return this.all.length > 0; }
  // Nine fit. The rare ones always, the others take turns
  stock() {
    const own = this.r.p0.arc.fish || {}, day = this.r.today; this.all = PHISH.filter(q => own[q.id]); const small = this.all.filter(q => !GIANT.includes(q.id)), rn = rng(day * 31 + 7), L0 = small.map(q => [q.r * 0.6 + rn() * 2, q]).sort((a, b) => b[0] - a[0]).slice(0, MOST).map(q => q[1]); this.huge = this.all.filter(q => GIANT.includes(q.id)); if (this.fish.length === L0.length && this.fish.every((f, i) => f.q === L0[i])) return;
    this.fish = L0.map((q, i) => { const s = clamp(0.25 + q.r * 0.018 + Math.log10(1 + q.kg) * 0.045, 0.25, 0.42), low = ['sock', 'boot', 'crab', 'flat'].includes(q.sh); return { q, i, s, low, x: L + 30 + Q() * (W - 70), y: low ? BED - 12 : T + 26 + Q() * (H - 74), vx: 0, vy: 0, d: Q() < 0.5 ? 1 : -1, t: Q() * 9, v: low ? 9 : 16 + Q() * 20, w: 0 }; });
  }
  aim(f) { f.tx = L + 22 + Q() * (W - 54); f.ty = f.low ? BED - 8 - Q() * 6 : T + 22 + Q() * (H - 66); f.w = 2 + Q() * 5; }
  feed(n) { for (let i = 0; i < n; i++) this.food.push([X + W * (0.3 + Q() * 0.4), T + 4 + Q() * 4, 7 + Q() * 8, Q() * 9]); }
  // A knock on the glass
  knock(x, y) { this.sc = 0.9; this.sx = x; this.sy = y; for (let i = 0; i < 5; i++) this.pop.push([x + (Q() - 0.5) * 20, y, 2 + Q() * 3]); if (abs(x - L - this.snail.x) < 16 && y > BED - 26) { this.snail.in = 2.4; return 'snail'; } if (this.big) return 'big'; let best = null; for (const f of this.fish) { const d = hypot(f.x - x, f.y - y); if (d < 34 && (!best || d < best[0])) best = [d, f]; } return best ? best[1] : null; }
  tick(dt) {
    if (!this.wet) return; const F = this.f; this.sc = max(0, this.sc - dt); this.snail.in = max(0, this.snail.in - dt); if (!this.snail.in) { const n = this.snail; n.x += n.s * dt * 2.2; if (n.x > W - 34) n.s = -1; if (n.x < 26) n.s = 1; }
    for (const p of this.food) { p[1] += p[2] * dt; p[0] += sin(p[3] + p[1] * 0.2) * dt * 6; } this.food = this.food.filter(p => p[1] < BED); for (const b of this.pop) b[1] -= dt * (26 + b[2] * 6); this.pop = this.pop.filter(b => b[1] > T + 6); if (F && Q() < dt * 9) this.pop.push([F[0] + (Q() - 0.5) * 8, F[1], 1.4 + Q() * 2.4]);
    if (this.big) { this.big.t += dt; if (this.big.t > this.big.d) { this.big = null; this.bigT = 24 + Q() * 26; } } else if (this.huge.length && !F && (this.bigT -= dt) < 0) { const q = this.huge[floor(Q() * this.huge.length)]; this.big = { q, t: 0, d: 11, s: Q() < 0.5 ? 1 : -1 }; if (this.r.near(X + W / 2)) { hap(1, 0.5); this.r.g.synth.v({ t: 0, f: 58, fe: 41, d: 1.4, v: 0.11, w: 'sine', a: 0.3 }); } }
    for (const f of this.fish) {
      f.t += dt; f.w -= dt; if (f.w < 0 || f.tx === undefined) this.aim(f); let tx = f.tx, ty = f.ty, v = f.v; const b = this.big;
      if (F) { const a = f.i * 2.4 + f.t * 0.8; tx = F[0] + cos(a) * (15 + f.i * 3.4); ty = F[1] + sin(a) * (9 + f.i * 1.8); v = f.low ? 40 : 105; } else if (this.food.length && !f.low) { let n = null, m = 1e9; for (const p of this.food) { const d = hypot(p[0] - f.x, p[1] - f.y); if (d < m) { m = d; n = p; } } tx = n[0]; ty = n[1]; v = 95; if (m < 11) { this.food.splice(this.food.indexOf(n), 1); f.yum = 0.3; if (this.r.near(f.x)) { this.r.g.sfx.pop(floor(Q() * 9)); hap(3, 0.25, 0.06); } } } else if (this.sc > 0) { const d = hypot(f.x - this.sx, f.y - this.sy) || 1; if (d < 90) { tx = f.x + (f.x - this.sx) / d * 90; ty = f.y + (f.y - this.sy) / d * 50; v = 170; } } else if (b) { tx = b.s > 0 ? R - 16 : L + 16; if (b.t > b.d * 0.6) tx = b.s > 0 ? L + 16 : R - 16; ty = f.low ? f.y : T + 26 + f.i * 11; v = 80; }
      f.yum = max(0, (f.yum || 0) - dt); const dx = clamp(tx, L + 16, R - 16) - f.x, dy = clamp(ty, T + 15, BED - 7) - f.y, d = hypot(dx, dy) || 1, k = min(1, dt * (v > 60 ? 4 : 1.6)), q = min(1, d / 18) * v; f.vx += (dx / d * q - f.vx) * k; f.vy += (dy / d * q * 0.75 - f.vy) * k; f.x += f.vx * dt; f.y += f.vy * dt; if (abs(f.vx) > 5) f.d = f.vx > 0 ? 1 : -1;
    }
  }
  // Water, gravel and an old PC. Painted once
  back(c) {
    const wet = this.wet; pen(c); c.save(); c.translate(-X, -Y); const g = c.createLinearGradient(0, T, 0, B); if (wet) { g.addColorStop(0, '#7fdcf0'); g.addColorStop(0.45, '#3aa3cf'); g.addColorStop(1, '#1f5f9c'); } else { g.addColorStop(0, '#8d90b4'); g.addColorStop(1, '#6a6b92'); } c.fillStyle = g; c.fillRect(X, Y, W, H);
    if (wet) { c.fillStyle = 'rgba(255,255,255,.13)'; for (const [a, b] of [[24, 26], [84, 40], [170, 20], [214, 32]]) { c.beginPath(); c.moveTo(X + a, T); c.lineTo(X + a + b, T); c.lineTo(X + a + b - 34, B); c.lineTo(X + a - 52, B); c.fill(); } } else for (let i = 0; i < 7; i++) line(c, [X + 30 + i * 34, T + 4, X + 12 + i * 34, T + 40], 'rgba(255,255,255,.08)', 9);
    // a computer that has seen things
    at(c, X + 200, BED + 5, 0.13, 1, () => { box(c, -31, -13, 62, 15, 2, wet ? '#8fa9a0' : '#cbbf9f', 2.4); box(c, -21, -7, 24, 3, 1, INK, 0); box(c, -25, -56, 50, 41, 4, wet ? '#a3bcae' : '#e3d8ba', 2.6); box(c, -19, -50, 38, 27, 3, '#142a30', 2); hatch(c, 8, -54, 16, 38, 5); if (wet) { for (const [a, b, q] of [[-22, -54, 5], [-13, -58, 4], [20, -14, 6]]) oval(c, a, b, q, q * 0.7, '#4f9a5a', 0); } });
    const r = rng(12); c.fillStyle = wet ? '#c9a46a' : '#b39a72'; c.beginPath(); c.moveTo(X, B + 6); for (let x = 0; x <= W; x += 12) c.lineTo(X + x, BED + 4 + sin(x * 0.05) * 3); c.lineTo(X + W, B + 6); c.fill(); for (let i = 0; i < 90; i++) { const x = X + r() * W, y = BED + 4 + r() * 13, q = 2 + r() * 2.6; oval(c, x, y, q, q * 0.75, ['#e8c98a', '#a8804e', '#d9b374', '#8f9db0', '#e0785a'][floor(r() * 5)], 0); } c.beginPath(); for (let x = 0; x <= W; x += 12) c.lineTo(X + x, BED + 4 + sin(x * 0.05) * 3); c.lineWidth = 1.8; c.strokeStyle = 'rgba(23,25,31,.55)'; c.stroke();
    if (!wet) at(c, X + 84, BED + 2, -0.05, 1, () => { line(c, [0, 4, 0, -34], INK, 5.4); line(c, [0, 4, 0, -34], '#b98a52', 2.4); box(c, -44, -72, 88, 40, 3, '#fff6dc', 2.6); text(c, 'VACANCY', 0, -51, 19, '#c8443a', 'Saira Extra Condensed', 'center', 800); text(c, 'fish welcome', 0, -39, 9.4, '#5a5260'); }); c.restore();
  }
  // In the units of the scene
  draw(c, t) {
    this.r.pin(c, this.wet ? 'tankw' : 'tankd', W, H, C => this.back(C), X, Y); if (!this.wet) return; c.save(); c.beginPath(); c.rect(X + 3, Y + 3, W - 6, H - 6); c.clip(); pen(c);
    const b = this.big; if (b) { const k = b.t / b.d, x = lerp(X - 190, X + W + 190, b.s > 0 ? k : 1 - k); at(c, x, Y + H * 0.52 + sin(b.t * 1.2) * 7, 0, 1, () => phish(c, b.q, 3.3, t * 0.55, { flip: b.s < 0 })); }
    for (const [x, n, k, s] of [[24, 5, '#3f9a55', 1], [40, 4, '#56b56a', 0.8], [130, 5, '#3f9a55', 0.9], [246, 4, '#56b56a', 1]]) { const w = i => sin(t * 1.1 + i * 0.8 + x) * i * 1.7, y = i => BED + 6 - i * 15 * s; c.beginPath(); c.moveTo(X + x, y(0)); for (let i = 1; i <= n; i++) c.quadraticCurveTo(X + x + w(i - 0.5) + (i % 2 ? 7 : -7), y(i - 0.5), X + x + w(i), y(i)); c.lineWidth = 8; c.strokeStyle = INK; c.stroke(); c.lineWidth = 4.4; c.strokeStyle = k; c.stroke(); }
    for (const p of this.food) oval(c, p[0], p[1], 2, 1.5, '#ff9a3c', 0);
    for (const f of this.fish) at(c, f.x, f.y + sin(f.t * 1.5) * 1.2, clamp(f.vy / 90, -0.4, 0.4) * f.d, f.s * (1 + f.yum * 0.6), () => phish(c, f.q, 1, f.t * (1 + hypot(f.vx, f.vy) / 60), { flip: f.d < 0 }));
    c.lineWidth = 1.2; c.strokeStyle = 'rgba(255,255,255,.85)'; for (const u of this.bub) { const k = (t * 0.13 * (2.4 / u[2]) + u[1]) % 1; if (k < 0.96) oval(c, X + 192 + sin(k * 11 + u[1] * 9) * 5, lerp(BED - 38, T + 6, k), u[2] * (0.6 + k * 0.5), u[2] * (0.6 + k * 0.5), 'rgba(255,255,255,.3)', 1.1, 0, 'rgba(255,255,255,.85)'); } for (const p of this.pop) oval(c, p[0], p[1], p[2], p[2], 'rgba(255,255,255,.3)', 1.1, 0, 'rgba(255,255,255,.85)');
    { const n = this.snail, q = min(1, n.in * 3); at(c, L + n.x, BED - 4, 0, 1, () => { c.scale(n.s, 1); if (q < 1) { S(c, 'M-13 3C-10 -2 10 -1 15 -1C21 -2 21 3 16 4L-10 4Z', '#f3d59a', 1.8); line(c, [16, -1, 18, -8], INK, 1.5); line(c, [13, -1, 13, -8], INK, 1.5); oval(c, 18, -8.6, 1.3, 1.3, INK, 0); oval(c, 13, -8.6, 1.3, 1.3, INK, 0); } oval(c, -1, -5, 9.4, 8.6, '#ff8fb4', 2); arc(c, -1, -4.4, 5, 0.6, 5.6, INK, 1.5); arc(c, -1, -4.4, 2, 3.4, 7, INK, 1.4); }); }
    c.fillStyle = 'rgba(255,255,255,.3)'; c.beginPath(); c.moveTo(X, T + 3); for (let x = 0; x <= W; x += 14) c.lineTo(X + x, T + 4 + sin(t * 1.6 + x * 0.06) * 1.5); c.lineTo(X + W, Y); c.lineTo(X, Y); c.fill(); if (this.f) { const [x, y] = this.f; arc(c, x, y, 11 + sin(t * 8) * 2, 0, TAU, 'rgba(255,255,255,.55)', 2); } c.restore();
  }
  name(f) { return PH[f.q.id]; }
}
