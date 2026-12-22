// The steps of Build Day. Each one is a small touch game on the workbench from bench.js: what lies there, how it reacts, how it ends.
// play() says how clean it was, from 0.5 to 1. Nothing in here can fail, and nothing in here knows about rewards.
import { Rope, put, about, spin, stretch, uvOf, hex, WX, WZ, clamp, lerp } from './bench.js';
import { ease } from '../shared/ui.js';
import { smooth } from '../shared/num.js';
import { TAU, pick } from '../shared/util.js';
import { hap, hapPattern } from '../shared/native.js';
const { sin, cos, min, max, abs, hypot, PI, floor, sqrt, pow, exp, atan2 } = Math, R = Math.random;
const CX = WX(47), CZ = WZ(39), Y0 = 0.358, H = 1.075, C = Math.SQRT1_2, DG = 2.15 * Math.SQRT2; // the metal plate in the middle: its place, its top, half its size, and corner to corner
const RED = '#ef3b30', SPARK = [0xffe27a, 0xffffff, 0xffb030], SHINE = [0xffffff, 0xd8f0ff, 0xffe9b8];

class Step {
  constructor(B) { this.B = B; this.b = B.b; this.g = B.g; this.w = B.g.world; this.S = B.g.synth; this.q = B.q; this.s = B.g.s; this.def = B.b.def; this.tier = this.def.tier; this.st = B.b.st; this.on = false; this.hold = false; }
  tw(sec, f) { return this.B.tw(sec, f); } wait(sec) { return this.B.tw(sec); } until(f) { return this.B.until(f); }
  spray(x, y, z, n, col, sp, size, kind = 1, life = 0.5, grav = 0) { const p = this.b.see(x, y, z); this.w.burst(p[0], p[1], n, col, sp, size, kind, life, grav); return p; }
  word(t, x, y, z, size = 30, col = 0xffffff, m = 0.9) { const p = this.b.see(x, y, z), w = this.w, e = size * t.length * 0.24 + 6; w.float(t, clamp(p[0], w.x0 + e, w.x1 - e), p[1], size, col, m); }
  kick(a, b = 0) { const k = this.s.set.calm ? 0.3 : 1; this.b.kick[0] += b * k; this.b.kick[1] += a * k; } shake(a) { if (!this.s.set.calm) this.w.shake = max(this.w.shake, a); }
  down() { this.hold = true; } up() { this.hold = false; } move() {} key(k, on) { this.hold = on; } tick() {} leave() {}
}
// The bare metal plate, polished. It stays when the step is over
const plate = t => t.b.plate || (t.b.plate = t.b.add(t.b.model('plate', m => { m.set('#dfe4ea', 0, 1, 0.9).box(CX, 0.155, CZ, 2.18, 0.198, 2.18, { b: 0.07 }); const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, c]) => [[CX + a * 1.02, Y0 - 0.003, CZ + c * 1.02], [a * 0.16, 0.974, c * 0.16]]); for (const i of [0, 1, 2, 0, 2, 3]) m.p(q[i][0], q[i][1]); })));
// The chip itself, cut out of the board
const chip = t => { const b = t.b; if (!b.chip) b.chip = b.add(b.raw('die', b.P.die[0]), { tex: b.v.lab, on: false }); return b.chip; };

// ---------- peel the foil off the plate, best in one go
class Foil extends Step {
  rig() { return this.b.rig(CX, 0.5, CZ, 0, 0.92, 3.9, 4.1); }
  enter() {
    const { b } = this, [u0, v0, u1, v1] = uvOf('film'); plate(this); Object.assign(this, { p: 0.16, base: 0, T: [CX + H + 0.1, 0.6, CZ + H + 0.12], F: null, off: [0, 0], lets: 0, rips: 0, stress: 0, vk: 0, k: 0, acc: 0, fly: 0, t: 0, idle: 9 }); this.air = b.hissing('bandpass', 0.6);
    const d = (this.film = b.grid(12, 48)), r = (this.tab = b.grid(2, 8)); d.skin([0.6, 0.8, 0.99], [0, 4, 0.9]); r.skin(hex(RED), [0, 0, 0.7]);
    for (let j = 0, o = 12; j <= d.nv; j++) for (let k = 0; k <= d.nu; k++, o += 14) { const D = DG * (1 - j / d.nv), e = min(D, DG - D) * (2 * k / d.nu - 1); d.A[o] = lerp(u0, u1, 1 - (D + e) * C / 2.15); d.A[o + 1] = lerp(v0, v1, 1 - (D - e) * C / 2.15); }
    this.sh = b.shadow(1, 1, 0); this.f1 = b.add(d, { glass: true, al: 0.36 }); this.f2 = b.add(r, { em: 0.12 }); this.shape();
  }
  // Where a spot of the film is: D from the near corner, e to the side. What is loose bends up and over, all the way to the finger
  spot(D, e, A, o) {
    const p = this.p, T = this.T, x = CX + H - T[0], z = CZ + H - T[2], td = (x + z) * C, te = (x - z) * C, ty = T[1]; let d = D, y = Y0 + 0.006, s = e;
    if (D < p) { const L = p - this.base + 0.42, u = min(1.1, (p - D) / L), v = 1 - u, a = 0.42 * min(1, L), x2 = lerp(p, td, 0.45) - 0.3 * min(1, L), y2 = Y0 + (ty - Y0) * 0.86; d = v * v * v * p + 3 * v * v * u * (p - a) + 3 * v * u * u * x2 + u * u * u * td; y = v * v * (v + 3 * u) * y + 3 * v * u * u * y2 + u * u * u * ty; s = e * (1 - 0.18 * u * u) + te * u * u; y += (0.02 + 0.03 * this.k) * sin(D * 8 + this.t * 16) * u + e * e * 0.12 * u; }
    if (this.fly) { const k = this.fly; d += k * k * 2.6; y += k * 2.2 + 0.25 * sin(D * 3 + k * 9) * k; s += k * 0.9 * sin(k * 5); }
    A[o] = CX + H - (d + s) * C; A[o + 1] = y; A[o + 2] = CZ + H - (d - s) * C;
  }
  shape() {
    const { film: d, tab: r, b } = this, A = d.A; for (let j = 0, o = 0; j <= d.nv; j++) { const D = DG * (1 - j / d.nv), w = min(D, DG - D); for (let k = 0; k <= d.nu; k++, o += 14) { const e = w * (2 * k / d.nu - 1), q = this.base ? this.base + 0.09 * abs(((e * 5 + 9) % 1) * 2 - 1) : 0; this.spot(max(D, q), e, A, o); } } b.smooth(d);
    if (this.f2.on) { const B = r.A; for (let j = 0, o = 0; j <= r.nv; j++) for (let k = 0; k <= r.nu; k++, o += 14) this.spot(lerp(0.3, -0.42, j / r.nv), 0.19 * (k - 1), B, o); b.smooth(r); for (let o = 0; o < B.length; o += 14) { const q = B[o + 4] < 0 ? -0.014 : 0.014; B[o] += B[o + 3] * q; B[o + 1] += B[o + 4] * q; B[o + 2] += B[o + 5] * q; } }
    const l = min(1, (this.p - this.base) / 1.6); this.sh.w = this.sh.d = 0.5 + 0.9 * l; this.sh.a0 = 0.5 * l * (1 - this.fly); this.sh.at(lerp(CX + H, this.T[0], 0.4), lerp(CZ + H, this.T[2], 0.4), this.T[1] * 0.35, Y0 + 0.003, PI / 4);
  }
  end() { return this.b.see(this.T[0], this.T[1], this.T[2]); }
  down(X, Y) { if (this.done) return; const e = this.end(); this.hold = true; this.F = [X, Y]; this.off = [e[0] - X, e[1] - Y]; this.q.pick(); hap(4, 0.45); }
  move(X, Y) { if (!this.F) return; const d = hypot(X - this.F[0], Y - this.F[1]); this.F = [X, Y]; const q = exp(-d / 90); this.off[0] *= q; this.off[1] *= q; }
  up() { if (this.hold) this.drop(); }
  key(k, on) { if (on && !this.keys) { this.hold = true; if (!this.F) { const e = this.end(); this.F = [e[0], e[1]]; this.off = [0, 0]; } } this.keys = on; }
  drop() { this.hold = false; this.F = null; this.vk = 0; if (!this.done && this.p > this.base + 0.35) { this.lets++; this.q.flop(); hap(3, 0.5); this.B.say(pick(['u let go. grab it again', 'hey. dont stop now', 'so close to one go'])); } }
  tick(dt) {
    this.t += dt; const { b } = this, was = this.p; if (this.done) { this.shape(); return; }
    if (this.F && this.keys !== undefined && (this.keys || this.vk > 0.05)) { this.vk = this.keys ? min(5.2, this.vk + dt * 3.4) : this.vk * exp(-dt * 7); const a = b.see(CX + H, Y0, CZ + H), z = b.see(CX - H * 1.5, Y0, CZ - H * 1.5), m = this.vk / 3.8 * dt; this.F[0] += (z[0] - a[0]) * m; this.F[1] += (z[1] - a[1]) * m; this.let = 0; } else if (this.F && this.keys === false && (this.let += dt) > 0.6) this.drop();
    let P = this.p; if (this.hold && this.F) {
      const X = this.F[0] + this.off[0], Y = this.F[1] + this.off[1], f = b.at(X, Y, Y0), d = (CX + H - f[0] + CZ + H - f[2]) * C; P = clamp(0.84 * (d + 0.3), this.p, DG + 0.3); const T = b.at(X, Y, Y0 + 0.24 + 0.62 * max(0, this.p - this.base * 0.7)), k = min(1, dt * 26); for (let i = 0; i < 3; i++) this.T[i] += (T[i] - this.T[i]) * k;
    } else { const w = this.idle > 0.6 && this.p < this.base + 0.4 ? 0.5 + 0.5 * sin(this.t * 7) * smooth(0, 0.3, sin(this.t * 1.7)) : 0.3, L = this.p - this.base, d = this.base + L * 0.25 - 0.2, q = CX + H - d * C, z = CZ + H - d * C, k = min(1, dt * 9); this.T[0] += (q - this.T[0]) * k; this.T[1] += (Y0 + 0.12 + 0.2 * w + 0.35 * min(1, L) - this.T[1]) * k; this.T[2] += (z - this.T[2]) * k; }
    // Glue is slow. Who pulls much faster than it lets go stretches the film until it tears
    const lag = P - this.p; this.p = min(DG, this.p + clamp(lag * 15, 0, 7.5) * dt); const v = (this.p - was) / max(dt, 1e-3); this.k += (min(1, v / 5) - this.k) * min(1, dt * 14); this.stress = clamp(this.stress + (lag > 1.0 || (this.keys && this.vk > 5) ? dt * 4.5 : -dt * 3), 0, 1); this.f1.al = 0.36 + 0.4 * this.stress; if (this.stress > 0.3 && R() < dt * 16) this.q.squeal();
    this.air.set(0.2 * this.k * (0.6 + 0.4 * this.p / DG), 1500 + 2600 * this.p / DG + 900 * this.k); this.acc += this.p - was; while (this.acc > 0.052) { this.acc -= 0.052; const q = this.p / DG; this.q.crackle(q, this.k); hap(4, 0.22 + 0.4 * q, 0); if (R() < 0.4) { const e = (R() * 2 - 1) * min(this.p, DG - this.p), x = CX + H - (this.p + e) * C, z = CZ + H - (this.p - e) * C; this.spray(x, Y0, z, 1, SHINE, 60, 6, 2, 0.35); } }
    if (this.stress >= 1 && this.p < DG * 0.86) this.rip(); this.idle = this.hold ? 0 : this.idle + dt; this.shape(); if (this.p > DG - 0.03) { this.done = true; this.hold = false; }
  }
  rip() {
    const { b, film: d } = this, t = b.grid(12, 48); t.A.set(d.A); for (let j = 0; j <= d.nv; j++) if (DG * (1 - j / d.nv) > this.p) for (let k = 0; k <= d.nu; k++) { const o = (j * 13 + k) * 14, q = (ceilRow(this.p, d.nv) * 13 + k) * 14; for (let i = 0; i < 6; i++) t.A[o + i] = d.A[q + i]; } t.up = true; const c = this.T.slice(), q = b.add(t, { glass: true, al: 0.5 }), r = R() - 0.5; this.f2.on = false;
    this.rips++; this.base = this.p; this.p += 0.14; this.stress = 0; this.vk = 0; this.drop0(); this.q.rip(); hapPattern([[0, 1, 0.9], [0.03, 0.8, 1], [0.06, 0.7, 1], [0.1, 0.9, 0.6]]); this.kick(0.6); this.shake(0.3); this.spray(c[0], c[1], c[2], 14, SHINE, 260, 9, 4, 0.7, 500); this.word('RIIIP', c[0], c[1], c[2], 44, 0xff6b5a); this.B.say(pick(['lol. theres still some left', 'classic. grab the rest', 'thats what i do every time']));
    this.tw(0.8, k => { about(put(q.M, c[0] - k * 2.4, c[1] + 2 * k - 3.4 * k * k, c[2] + k * 0.6, r * k * 5, k * 3, k * 2), c); q.al = 0.5 * (1 - k * k); }).then(() => b.drop(q));
  }
  drop0() { this.hold = false; this.F = null; this.keys = this.keys ? false : this.keys; this.let = 0; }
  hint() { return { touch: 'Grab the red tab and pull it all the way', mouse: 'Grab the red tab and pull it all the way', key: 'Hold Space to pull' }; }
  ghost(t) { const a = this.end(), z = this.b.see(CX - H * 1.4, Y0, CZ - H * 1.4), k = ease.io(clamp((t % 2 - 0.35) / 1.1, 0, 1)); return [lerp(a[0], z[0], k), lerp(a[1], z[1], k), t % 2 > 0.25 && t % 2 < 1.6]; }
  async play() {
    await this.until(() => this.done); this.air.set(0); const n = this.lets + this.rips, ok = !n; this.q.off(); hapPattern([[0, 1, 0.8], [0.05, 0.5, 0.4], [0.16, 0.4, 0.9], [0.24, 0.5, 0.9]]); this.kick(0.8); this.spray(CX - H * 0.8, Y0, CZ - H * 0.8, ok ? 30 : 12, SHINE, 340, 11, 2, 0.8);
    this.B.result(ok ? 1 : max(0.5, 1 - 0.22 * n), ok ? ['ONE GO!', 'IN ONE PIECE!', 'WHAT A PEEL!'] : this.rips ? ['MORE OR LESS PEELED', 'TWO PIECES. FINE'] : ['NEARLY IN ONE GO', 'PEELED']); const m = plate(this); this.q.shine();
    this.tw(0.75, k => (m.hot = sin(k * PI) * 1.1)).then(() => (m.hot = 0)); await this.tw(0.7, k => { this.fly = k * 1.25; this.f1.al = 0.36 * (1 - smooth(0.6, 1, k)); this.f2.al = 1 - smooth(0.75, 1, k); if (k > 0.75) this.f2.glass = true; });
  }
  leave() { this.b.drop(this.f1, this.f2, this.sh); }
}
const ceilRow = (p, n) => min(n, Math.ceil((1 - p / DG) * n));

// ---------- thermal paste: a blob that fits the ring, then the chip on top
class Paste extends Step {
  rig() { return this.b.rig(CX, 0.9, CZ - 0.05, 0, 0.82, 3.7, 4.8); }
  enter() {
    const { b } = this, G = b.goo, c = hex(G.c); plate(this); chip(this); Object.assign(this, { V: 0, f: 0, ph: 0, gap: 2.4, wob: 0, wv: 0, peak: 0, rest: 0, ax: 0, a: 0, ooze: 0, tk: 0, t: 0, z: [R() * 6, R() * 6, R() * 6], in: 0 }); this.air = b.hissing('bandpass', 2.2);
    const d = (this.d = b.grid(40, 9)); d.skin(c, [0, G.k, G.g]); this.blob = b.add(d, { on: false }); const ring = b.model('ring', m => m.set('#ffffff', 0, 2, 0).ring(0.42, 0.52));
    this.ring = b.add(ring, { glass: true, al: 0 }); put(this.ring.M, CX, Y0 + 0.004, CZ); this.sh = b.shadow(0.9, 0.9, 0); this.sh2 = b.shadow(1.3, 1.3, 0);
    const [u0, v0, u1, v1] = uvOf('tube'), W = ['#f2f0ea', 0, 0, 0.8], P = [G.paper, 0, 0, 0.6], K = [G.ink, 0, 0, 0.7];
    this.sy = b.add(b.model('syr', m => { m.set(...W).lathe([[0, 0], [0.045, 0], [0.06, 0.05], [0.1, 0.42], [0.17, 0.5], [0.17, 0.5], [0.44, 0.62], [0.47, 0.7], [0.47, 0.78], [0.47, 0.78, K], [0.475, 0.78], [0.475, 0.84], [0.475, 0.84, W], [0.46, 0.84]], 30); m.set(...P).lathe([[0.46, 0.84], [0.46, 1.56]], 30, null, [u1, v0, u0, v1, 0, PI]); m.set(...W).lathe([[0.46, 1.56], [0.47, 1.6], [0.47, 1.66], [0.6, 1.68], [0.62, 1.72], [0.6, 1.76], [0.2, 1.77], [0, 1.77]], 30); }));
    this.pl = b.add(b.model('plu', m => m.set(...K).lathe([[0, 1.7], [0.13, 1.7], [0.13, 2.5], [0.13, 2.5], [0.4, 2.5], [0.43, 2.55], [0.42, 2.62], [0.3, 2.66], [0, 2.66]], 26))); this.pose();
  }
  pose() { const k = 1 - ease.out3(clamp(this.in, 0, 1)), h = this.hgt(), j = this.f * 0.012, x = CX + k * 3.2 + this.a * 1.6 + (R() - 0.5) * j, y = Y0 + max(0.05, h + 0.02) + 0.3 * (1 - this.f) * (this.V ? 0.12 : 1) + k * 2.4 + this.a * 3.4, z = CZ - this.a * 0.8 + (R() - 0.5) * j; put(this.sy.M, x, y, z, 0.12, -0.12 - 0.1 * this.a, -0.5 - 0.3 * k - 0.2 * this.a); const M = this.pl.M, s = this.sy.M, q = -0.62 * min(1, this.V / 2.1) - 0.05 * this.f; M.set(s); for (let i = 0; i < 3; i++) M[12 + i] += s[4 + i] * q; this.sh.a0 = 0.55; this.sh.at(x + 0.5, z - 0.2, y * 0.7, Y0 + 0.002); }
  rad() { return 0.47 * sqrt(this.V) * (1 + 0.05 * this.wob); } hgt() { return this.V <= 0 ? 0 : 0.33 * pow(this.V, 0.42) * (1 - 0.12 * this.wob); }
  // The paste: a dome with a tip, and once the chip comes down a square that wants to get into the corners
  shape() {
    const { d, V, z } = this, A = d.A, r = this.rad(), h = this.hgt(), g = max(0.012, min(h, this.gap)), s = this.ph < 3 ? 0 : clamp(1 - (g - 0.012) / max(0.02, h - 0.012), 0, 1), q = lerp(r, 0.865 * sqrt(V), pow(s, 0.8)), a = 0.603; for (let j = 0, o = 0; j <= d.nv; j++) { const k = j / d.nv; for (let i = 0; i <= d.nu; i++, o += 14) { const t = (i / d.nu) * TAU, c = cos(t), n = sin(t), w = 0.05 * sin(3 * t + z[0]) + 0.045 * sin(5 * t + z[1]) + 0.03 * sin(9 * t + z[2]), edge = a / max(abs(c), abs(n)); let R0 = q * (1 + w * s), y; const over = this.ooze * (0.55 + 0.9 * max(0, sin(4 * t + z[2])) + w * 4); if (s > 0) R0 = min(R0, edge + over); const x = R0 * k; y = (s > 0 ? lerp(h, x > edge ? 0.075 : g, s) : h) * pow(1 - pow(k, lerp(2.3, 9, s)), lerp(0.62, 0.4, s)) + this.peak * exp(-pow(x / (0.09 + 0.05 * V), 2)); A[o] = CX + c * x; A[o + 1] = Y0 + max(0, y); A[o + 2] = CZ + n * x; } } this.b.smooth(d); this.r = q;
  }
  down() { this.hold = true; if (this.ph === 0 && !this.V) { this.q.pop(); hap(4, 0.5); } if (this.ph === 3) hap(3, 0.4); }
  tick(dt) {
    this.t += dt; const { b } = this, V = this.V; if (this.ph < 2) this.in += dt * 2.6; this.wv += (-this.wob * 190 - this.wv * 11) * dt; this.wob += this.wv * dt;
    if (this.ph === 0) {
      const go = this.hold && V < 2.35 && this.in > 0.8; this.f += ((go ? 1 : 0) - this.f) * min(1, dt * (go ? 10 : 8)); if (V > 0 || go) this.V += this.f * 0.84 * dt; const k = min(1.5, V); this.air.set(0.2 * this.f, 420 + 900 * k); if (this.f > 0.1) { this.peak = 0.1 * this.f; if ((this.tk -= dt) < 0) { this.tk = 0.075; this.q.blub(k); hap(3, 0.25 + 0.4 * k, 0); this.wv += 2.4; } }
      const ok = V > 0.8 && V < 1.26, was = this.ok; this.ok = ok; if (ok && !was) { this.q.ping(5); hap(1, 0.7, 0); } if (was && !ok && V > 1.26) this.q.creak(0.1); this.ring.al = min(this.in, 0.55 + 0.25 * sin(this.t * 6)) * (V > 1.5 ? 0.3 : 1); const T = this.ring.tc; T[0] = ok ? 0.3 : V > 1.26 ? 1 : 1; T[1] = ok ? 1 : V > 1.26 ? 0.35 : 0.8; T[2] = ok ? 0.42 : 0.24;
      if (V >= 2.35 && this.hold && !this.mt) { this.mt = 1; this.q.pfft(); this.B.say('ok. that was the whole tube'); } if (V > 0.12 && !this.hold) { if ((this.rest += dt) > (V < 0.45 ? 0.75 : 0.32)) { this.ph = 1; this.f = 0; this.air.set(0); this.lift(); } } else this.rest = 0;
    } else if (this.ph === 3) {
      const h = this.hgt(); if (this.gap > h) { this.gap = this.hold ? max(h - 0.001, this.gap - 5.5 * dt) : lerp(this.gap, 1.05 + 0.05 * sin(this.t * 4), min(1, dt * 7)); if (this.gap <= h) { this.q.plip(); hap(2, 0.7, 0); this.wv = 3; } } else if (this.gap > 0) { if (this.hold) { this.gap = max(0, this.gap - dt * h * (0.55 + 1.5 * this.gap / h)); if ((this.tk -= dt) < 0) { this.tk = 0.055; const k = 1 - this.gap / h; this.q.squish(k); hap(3, 0.3 + 0.5 * k, 0); this.kick(0.05); } } } if (this.gap <= 0) this.ph = 4;
      const c = chip(this); put(c.M, 0, Y0 - 0.34 + this.gap + (this.gap < h ? 0.004 : 0), 0); c.al += ((this.gap < 1 && this.hold ? 0.36 : 0.94) - c.al) * min(1, dt * 12); this.sh2.a0 = 0.7 * min(1, this.gap * 3); this.sh2.at(CX, CZ, this.gap, Y0 + 0.004);
    } this.pose(); this.blob.on = this.V > 0.004; if (this.blob.on) this.shape();
  }
  async lift() {
    this.q.pluck(); hap(4, 0.4); this.tw(0.13, k => (this.peak = 0.1 + 0.3 * k)).then(() => { this.q.plip(); this.wv = 5; this.tw(0.12, k => (this.peak = 0.4 * (1 - k) + 0.05)); }); await this.tw(0.4, k => { this.a = ease.in3(k); this.ring.al *= 0.9; }); this.b.drop(this.sy, this.pl, this.sh, this.ring); this.ph = 2; const c = chip(this); c.on = true; c.glass = true; c.al = 0.94; this.q.fwip(); this.hold = false; this.B.fresh();
    await this.tw(0.34, k => { this.gap = lerp(4.6, 1.05, ease.back(k)); put(c.M, 0, Y0 - 0.34 + this.gap, 0); this.sh2.a0 = 0.7; this.sh2.at(CX, CZ, this.gap, Y0 + 0.004); }); this.ph = 3; this.B.hintNow();
  }
  hint() { return this.ph < 2 ? { touch: 'Hold to squeeze. Let go at the ring', mouse: 'Hold to squeeze. Let go at the ring', key: 'Hold Space to squeeze. Let go at the ring' } : { touch: 'Hold to press the chip down', mouse: 'Hold to press the chip down', key: 'Hold Space to press the chip down' }; }
  ghost(t) { const p = this.b.see(CX, Y0, CZ); return [p[0] + 26, p[1] + 44, t % 1.8 > 0.4 && t % 1.8 < 1.5]; }
  async play() {
    await this.until(() => this.ph === 4); this.hold = false; const V = this.V, ok = V > 0.8 && V < 1.3, few = V <= 0.8, c = chip(this), { q } = this; this.kick(0.7); q.snug(2); hapPattern([[0, 1, 0.4], [0.05, 0.6, 0.2, 0.12]]);
    if (ok) [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([a, z], i) => this.wait(0.05 + i * 0.07).then(() => { this.q.ping(4 + i * 2); hap(4, 0.6, 0); this.spray(CX + a * 0.6, Y0, CZ + z * 0.6, 8, SPARK, 170, 10, 2, 0.6); })); else if (!few) this.tw(0.9, k => { this.ooze = ease.out3(k) * min(0.42, (V - 1.2) * 0.42); this.shape(); if (R() < 0.12) q.blub(R()); }); else q.dry();
    await this.wait(ok ? 0.3 : 0.24); this.B.result(ok ? 1 : V > 0.5 && V < 1.7 ? 0.75 : 0.55, ok ? ['JUST RIGHT!', 'EVERY CORNER!', 'PERFECT PEA!'] : few ? ['ONE DRY CORNER', 'A BIT THIN'] : ['LASAGNA', 'EXTRA SAUCE', 'IT OOZES']); if (few && !ok) this.word('dry', CX + 0.55, Y0, CZ + 0.55, 26, 0xffe27a, 1.2);
    await this.wait(0.42); await this.tw(0.3, k => (c.al = lerp(0.36, 1, k))); c.glass = false; c.al = 1; this.tw(0.6, k => (c.hot = sin(k * PI))).then(() => (c.hot = 0));
  }
  leave() { this.b.drop(this.sh2); }
}

// ---------- screws: as tight as it feels good, not tighter
const HOLE = [[4, 126, 2], [96, 126, 3], [96, 78, 5], [4, 72, 4], [96, 4, 1], [4, 4, 0]], ZONE = [0.92, 1.09], FULL = 1.26;
export const screwModel = b => b.model('screw', m => { const [c, d] = { gold: ['#e0a52e', '#ffd257'], time: ['#9a6a2c', '#d39a4a'] }[b.def.id] || ['#aab0ba', '#e3e7ee']; m.set(c, 0, 1, 0.9).lathe([[0, -0.6], [0.05, -0.5], [0.1, -0.42], ...Array.from({ length: 12 }, (_, i) => [i % 2 ? 0.085 : 0.125, -0.4 + i * 0.034]), [0.09, 0]], 12); m.set(d, 0, 1, 1).lathe([[0.09, 0], [0.09, 0], [0.225, 0], [0.225, 0], [0.235, 0.03], [0.21, 0.09], [0.13, 0.13], [0, 0.14]], 24); m.set('#1a1c22', 0, 0, 0.2).box(0, 0.128, 0, 0.27, 0.016, 0.05, { b: 0 }); m.box(0, 0.128, 0, 0.05, 0.0165, 0.27, { b: 0 }); });
class Screws extends Step {
  constructor(B) { super(B); this.n = [2, 2, 3, 4][this.tier]; this.i = 0; this.rest = HOLE.slice(this.n).map(h => h[2]); }
  spotOf(i) { const [x, y] = HOLE[i]; return [WX(x), WZ(y)]; }
  rig(i = this.i, far = 0) { const [x, z] = this.spotOf(i), s = x < 0 ? 1 : -1; return this.b.rig(x + s * (far ? 1.9 : 0.35), far ? 0.75 : 1.2, z - (far ? 0.9 : 0.25), s * -0.22, far ? 0.98 : 0.76, far ? 6 : 3.5, far ? 5.6 : this.w.L ? 5.5 : 4.7); }
  enter() {
    const { b } = this; Object.assign(this, { T: 0, t: 0, a: 0, rot: 0, ph: 0, last: null, still: 0, auto: 0, tk: 0, cr: 0, sum: 0, tight: 0, lift: 1, w0: 0, mv: 0 }); for (const i of this.rest) { const q = b.add(screwModel(b)), h = HOLE.find(o => o[2] === i); put(q.M, WX(h[0]), 0.05, WZ(h[1]), i); }
    this.scr = Array.from({ length: this.n }, (_, i) => { const q = b.add(screwModel(b), { on: i === 0 }); q.i = i; return q; }); const col = { drag: '#ff5a1f', gamer: '#8a5cff', white: '#ff6a4a', mom: '#ff7fae', gold: '#ffd23f', subm: '#3fb58a', cold: '#3fc3d8' }[this.def.id] || '#ff8f1f', Hd = [col, 0, 0, 1], K = ['#22242c', 0, 0, 0.7];
    this.dr = b.add(b.model('driver', m => { m.set('#d5dae2', 0, 1, 1).lathe([[0, 0], [0.05, 0.02], [0.09, 0.13], [0.075, 0.2], [0.075, 1.2], [0.075, 1.2], [0.14, 1.22], [0.15, 1.4], [0.15, 1.4]], 14); m.set(...K).lathe([[0.15, 1.4], [0.2, 1.42], [0.23, 1.55], [0.23, 1.55]], 24); m.set(...Hd).lathe([[0.23, 1.55], [0.3, 1.68], [0.34, 1.95], [0.3, 2.3], [0.34, 2.7], [0.33, 2.95], [0.24, 3.1], [0.24, 3.1]], 48, (a, y) => (y > 1.6 && y < 3.05 ? 1 - 0.13 * pow(0.5 + 0.5 * cos(6 * a), 3) : 1)); m.set(...K).lathe([[0.24, 3.1], [0.22, 3.16], [0, 3.18]], 24); m.set('#ffffff', 0, 0, 0.6).box(0.33, 2.0, 0, 0.04, 0.6, 0.09, { b: 0.01 }); }), { on: false });
    const R0 = b.model('gauge', m => m.set('#ffffff', 0, 2, 0).ring(0.56, 0.78)), at = (f, t) => ({ glass: true, al: 0, from: floor(f / FULL * 72) * 6, n: (floor(t / FULL * 72) - floor(f / FULL * 72)) * 6 }); this.g0 = b.add(R0, { glass: true, al: 0, tc: [0.05, 0.055, 0.07] }); this.gg = b.add(R0, { ...at(ZONE[0], ZONE[1]), tc: [0.12, 0.62, 0.24] }); this.gr = b.add(R0, { ...at(ZONE[1], FULL), tc: [0.62, 0.12, 0.09] }); this.gf = b.add(R0, { glass: true, al: 0, from: 0, n: 0, tc: [1, 0.82, 0.25] }); this.gs = [this.g0, this.gg, this.gr, this.gf]; this.sh = b.shadow(0.8, 0.8, 0.6); this.pose();
  }
  pose() {
    const [x, z] = this.spotOf(min(this.i, this.n - 1)), T = this.T, y = 0.05 + 0.52 * (1 - min(1, T / 0.95)) - 0.012 * max(0, T - 0.95) * 4 + this.lift * 1.7, a = this.rot, wx = this.w0 * sin(this.t * 31) * 0.05, wz = this.w0 * cos(this.t * 27) * 0.05, q = this.scr[min(this.i, this.n - 1)]; if (this.ph < 5) put(q.M, x, y, z, -a); put(this.dr.M, x + this.lift * 0.5, y + 0.12 + this.lift * 0.4, z, -a, wx, wz - 0.12 * this.lift); this.sh.at(x, z, y, 0.056); for (const g of this.gs) put(g.M, x, 0.07, z);
    this.gf.n = floor(clamp(T / FULL, 0, 1) * 72) * 6; const c = this.gf.tc, ok = T > ZONE[0] && T < ZONE[1], hi = T >= ZONE[1]; c[0] = ok ? 0.35 : 1; c[1] = ok ? 1 : hi ? 0.3 : 0.82; c[2] = ok ? 0.45 : 0.22;
  }
  // A quarter turn of the finger is a quarter turn of the driver, whatever the finger circles around
  ang(X, Y) { const [x, z] = this.spotOf(this.i), p = this.b.see(x, 0.4, z), d = hypot(X - p[0], Y - p[1]); return d < 16 ? null : atan2(Y - p[1], X - p[0]); }
  down(X, Y) { if (this.ph === 6) { this.grab(X, Y); return; } this.hold = true; this.last = this.ang(X, Y); this.still = 0; this.mv = 0; this.P = [X, Y]; if (this.ph === 1) { hap(4, 0.5); this.q.ratch(0.1); } }
  move(X, Y) { if (!this.hold || this.ph !== 1) return; const a = this.ang(X, Y), d = hypot(X - this.P[0], Y - this.P[1]); this.P = [X, Y]; this.mv += d; if (d > 1.2) this.still = 0; if (a !== null && this.last !== null) { let k = a - this.last; if (k > PI) k -= TAU; if (k < -PI) k += TAU; if (abs(k) < 1.4) this.turn(k); } this.last = a; }
  key(k, on) { if (this.ph === 6) { if (on) this.grab(); return; } this.hold = on; this.still = on ? 9 : 0; this.mv = 0; if (on && this.ph === 1) this.q.ratch(0.1); }
  turn(k, by) { if (k < 0) { this.back = (this.back || 0) - k; this.rot += k * 0.4; if (this.back > 0.5) { this.back = 0; this.q.ratch(0, 1); hap(0, 0.25, 0); } return; } const T = this.T, tough = 1 - 0.55 * smooth(0.84, 1.02, T); if (!by) k = min(k, 0.6); this.rot += k * tough; this.T = min(FULL, T + k * tough / (TAU * (this.i ? 1.35 : 1.75))); this.a += k * tough; }
  tick(dt) {
    this.t += dt; if (this.ph === 1) {
      const T0 = this.T; if (this.hold) { this.still += dt; if (this.still > 0.16 && this.mv < 40) this.auto = min(1, this.auto + dt * 5); else this.auto *= exp(-dt * 12); if (this.still > 0.16) this.mv *= exp(-dt * 3); if (this.auto > 0.02) this.turn(this.auto * 8.4 * dt, 1); } else this.auto = 0;
      while (this.a > 0.42) { this.a -= 0.42; const k = min(1, this.T); this.q.ratch(k); hap(k > 0.8 ? 1 : 4, 0.25 + 0.55 * k * k, 0); if (k > 0.5) this.kick(0.05 * k, (R() - 0.5) * 0.1 * k); } const T = this.T; if (T > 0.94 && T0 <= 0.94) { this.q.seat(); hap(2, 0.7, 0); this.spray(...this.top(), 7, SPARK, 170, 8, 1, 0.3, 300); }
      if (T > ZONE[1]) { if ((this.tk -= dt) < 0) { this.tk = 0.07; const k = (T - ZONE[1]) / (FULL - ZONE[1]); this.q.creak(k); hap(4, 0.5 + 0.5 * k, 0); this.shake(0.12 + 0.2 * k); } if (T >= FULL) this.over(); } else if (T > ZONE[0] && !this.hold && (this.calm = (this.calm || 0) + dt) > 0.16) this.fit(); if (this.hold) this.calm = 0; this.w0 = T > ZONE[1] ? 1 : 0; if (T > ZONE[1] && !this.hold && this.ph === 1) this.over(1);
    } else if (this.ph === 6) this.roll(dt); const al = this.ph === 1 ? 1 : 0; for (const g of this.gs) g.al += ((al ? (g === this.g0 ? 0.62 : g === this.gf ? 1 : 0.9) : 0) - g.al) * min(1, dt * 10); if (this.ph !== 5) this.pose();
  }
  top() { const [x, z] = this.spotOf(this.i); return [x, 0.16, z]; }
  fit() { if (this.ph !== 1) return; this.ph = 2; this.res = 1; this.q.snug(this.i); hapPattern([[0, 1, 0.7], [0.06, 0.5, 0.9]]); this.kick(0.5); this.spray(...this.top(), 16, SPARK, 260, 10, 2, 0.6); this.ringUp(0x7dff9a); this.word(pick(['SNUG', 'TIGHT', 'THERE', 'NICE']), ...this.top(), 34, 0x9dffb0); }
  over(soft) { if (this.ph !== 1) return; this.ph = 2; this.res = soft ? 0.7 : 0.45; this.hold = false; if (!soft) { this.q.crack(); hapPattern([[0, 1, 1], [0.05, 0.9, 0.4], [0.1, 0.6, 0.2, 0.2]]); this.shake(0.7); this.kick(1); this.spray(...this.top(), 12, [0xffffff, 0xb0b4bc], 300, 9, 4, 0.6, 700); } else this.q.creak(0.6); this.word(soft ? 'BIT MUCH' : 'CREAK', ...this.top(), 38, 0xff7a5e); this.B.say(soft ? pick(['ok thats not coming out again', 'strong. very strong']) : pick(['it said ow', 'thats load bearing now', 'ok hulk'])); }
  ringUp(c) { const p = this.b.see(...this.top()), r = this.b.px() * 0.7; this.w.ringAt(p[0], p[1], r, r * 2.2, c, 0.45); }
  // The last one always rolls away
  roll(dt) {
    const r = this.r; r.t += dt; const slow = exp(-dt * (this.moon ? 0.25 : 0.62)); r.v *= slow; r.d += r.c * dt; r.x += cos(r.d) * r.v * dt; r.z += sin(r.d) * r.v * dt; r.s += r.v * dt * 5; const [x0, z0] = this.spotOf(this.i), s = x0 < 0 ? 1 : -1, X = x0 + s * 1.9; if (abs(r.x - X) > 2.1) { r.x = clamp(r.x, X - 2.1, X + 2.1); r.d = PI - r.d; this.q.tink(1.1); hap(4, 0.4); } if (abs(r.z - z0 + 1.4) > 1.7) { r.z = clamp(r.z, z0 - 3.1, z0 + 0.3); r.d = -r.d; this.q.tink(1.2); hap(4, 0.4); }
    r.h += r.vh * dt; r.vh -= (this.moon ? 1.6 : 15) * dt; if (r.h < 0) { r.h = 0; if (r.vh < -1.1) { r.vh *= -0.5; this.q.tink(0.8 + R() * 0.4); hap(4, 0.45); } else r.vh = 0; } if (r.h === 0 && r.v > 0.3 && (this.tk -= dt) < 0) { this.tk = 0.09 / max(0.4, r.v); this.q.roll(); hap(0, 0.2, 0); }
    const q = this.scr[this.i]; put(q.M, r.x, 0.24 + r.h, r.z, -r.d, 0, 1.45, 1); spin(q.M, r.s); this.sh.at(r.x, r.z, r.h); const p = this.b.see(r.x, 0.2 + r.h, r.z); if ((r.tk -= dt) < 0 && r.v < 1.5) { r.tk = 0.75; this.w.ringAt(p[0], p[1], 62, 20, 0xffe27a, 0.6); } r.p = p;
  }
  grab(X, Y) { const r = this.r, p = r && r.p; if (!p || r.got || r.t < 0.25) return; const far = X === undefined ? (r.v > 1.25 || r.h > 0.5 ? 99 : 0) : hypot(X - p[0], Y - p[1]) / max(58, this.b.px() * 0.62); if (far > 1) { r.miss++; if (far < 2.4 || X === undefined) { r.v = 1.9; r.vh = 2.4; r.d += 1.4; this.q.boing(); hap(4, 0.6); this.word(pick(['MISSED', 'NOPE', 'TOO SLOW']), r.x, 0.6, r.z, 26, 0xffe27a, 0.7); } return; } r.got = true; }
  hint() { return this.ph === 6 ? { touch: 'Catch it', mouse: 'Catch it', key: 'Space when it slows down' } : { touch: 'Turn it, or just hold. Stop in the green', mouse: 'Hold to turn it. Stop in the green', key: 'Hold Space to turn it. Stop in the green' }; }
  ghost(t) { if (this.ph === 6) { const p = this.r.p || [0, 0]; return [p[0], p[1], t % 1 > 0.5]; } const [x, z] = this.spotOf(this.i), p = this.b.see(x, 0.1, z), r = this.b.px() * 0.85, a = t * 3.4; return [p[0] + cos(a) * r, p[1] + sin(a) * r * 0.62 - r * 0.2, true]; }
  async play() {
    const { b } = this; this.moon = this.def.id === 'moon'; for (this.i = 0; this.i < this.n; this.i++) {
      const last = this.i === this.n - 1, q = this.scr[this.i]; this.T = 0; this.a = 0; this.auto = 0; this.calm = 0; this.hold = false; this.on = false; this.lift = 1.4; this.ph = 0; this.dr.on = !last; if (this.i) { b.fly(this.rig(this.i, last), 0.42, 0.1); this.q.fwip(); await this.wait(0.3); }
      if (last) await this.chase(q); this.dr.on = true; q.on = true; this.ph = 0; if (last) { b.fly(this.rig(), 0.36, 0.05); } this.q.fwip(); await this.tw(0.26, k => (this.lift = 1.4 * (1 - ease.in3(k)))); this.lift = 0; this.q.bite(); hap(1, 0.6); this.kick(0.25); this.ph = 1; this.on = true; this.B.fresh(this.i > 0); await this.until(() => this.ph === 2); this.sum += this.res; this.on = false;
      this.tw(0.42, k => { this.rot -= 0.3 * k; }); if (this.i === this.n - 1) { const w = this.sum / this.n; this.B.result(w, w > 0.97 ? ['SNUG AS A BUG!', 'NOT ONE CREAK!', 'ALL TIGHT!'] : ['TIGHT. VERY TIGHT', 'IT HOLDS']); } this.scr[this.i] = b.add(screwModel(b), { on: false }); /* this one stays where it is, only the driver goes up */ put(q.M, this.spotOf(this.i)[0], 0.05, this.spotOf(this.i)[1], -this.rot); await this.tw(this.i === this.n - 1 ? 0.5 : 0.24, k => { this.lift = 1.5 * ease.in3(k); });
    }
  }
  async chase(q) {
    const [x, z] = this.spotOf(this.i), s = x < 0 ? 1 : -1; q.on = true; this.ph = 6; this.r = { x, z, h: 1.5, vh: 1, v: this.moon ? 1.4 : 3.6, d: s > 0 ? -0.55 : PI + 0.55, c: s * 0.85, s: 0, t: 0, tk: 0.6, miss: 0 }; this.on = true; this.B.fresh(); this.B.say(this.moon ? 'low gravity. go get it' : pick(['the last one always runs', 'aaand there it goes', 'get it get it get it', 'dont let it go under the desk'])); let paw = 0;
    await this.until(() => { const r = this.r; if (this.s.p.cat.got && !paw && r.v < 0.5 && r.t > 2.6) { paw = 1; r.v = 2.6; r.d += PI * 0.7; r.vh = 2; this.q.boing(); this.word('BAP', r.x, 0.5, r.z, 34, 0xffb86b); this.B.say('the cat thinks thats for him'); hap(3, 0.7); } return r.got; }); this.on = false; const r = this.r, a = [r.x, 0.24 + r.h, r.z]; this.q.magnet(); hapPattern([[0, 0.8, 0.9], [0.07, 0.5, 1]]); this.spray(...a, 12, SPARK, 240, 10, 2, 0.5); this.word('GOTCHA', ...a, 34, 0xffe27a); this.ph = 5; this.dr.on = true; this.lift = 1.4; this.T = 0;
    await this.tw(0.3, k => { const e = ease.io(k); put(q.M, lerp(a[0], x, e), lerp(a[1], 2.5, e), lerp(a[2], z, e), 0, 0, 1.45 * (1 - e)); put(this.dr.M, x + 0.7, 2.62 + 0.56 + 0.6 * (1 - e), z, 0, 0, -0.17); this.sh.at(lerp(a[0], x, e), lerp(a[2], z, e), lerp(a[1], 2.5, e)); });
  }
  leave() { this.b.drop(this.dr, this.sh, ...this.gs); }
}

// ---------- memory: left end, right end, until both clips snap
class Ram extends Step {
  constructor(B) { super(B); this.n = B.b.P.ram ? B.b.P.ram.length : 1; this.i = 0; }
  x(i = this.i) { return WX(79.6 + i * 4.6); }
  rig() { return this.b.rig(this.x((this.n - 1) / 2) - 0.75, 0.82, -3, PI / 2, 0.62, this.w.L ? 7.1 : 6.6, 3.7); }
  enter() {
    const { b, st } = this, [u0, v0, u1, v1] = uvOf('ram'), [t0, w0, t1, w1] = uvOf('teeth'), dark = '#17181d'; Object.assign(this, { e: [0, 0], p: [0, 0], push: -1, str: 0, bent: 0, t: 0, ph: 0, y: 0, vy: 0, tk: 0, bend: 0, sum: 0, lit: [] });
    const stick = b.model('stick', m => {
      m.set(st.ram, 0, 0, 0.7).box(0, 0.12, 0, 0.1, 1.0, 4.4, { b: 0.03 }); m.set('#c79a2e', 0, 1, 0.9).box(0, 0.0, -1.05, 0.085, 0.16, 2.2, { b: 0 }); m.box(0, 0.0, 1.17, 0.085, 0.16, 1.95, { b: 0 }); m.set('#ffffff', 0, 0, 0.8); for (const s of [1, -1]) { const a = 0.046 * s; m.quad([a, 0.15, 2.14 * s], [a, 0.15, -2.14 * s], [a, 0.0, -2.14 * s], [a, 0.0, 2.14 * s], [s, 0, 0], [t0, w0, t1, w1]); }
      for (const s of [1, -1]) for (let i = 0; i < 8; i++) { if (s > 0 && (i === 3 || i === 4)) continue; m.set(dark, 0, 0, 0.9).rbox(s * 0.08, 0.6, -1.86 + i * 0.531, 0.07, 0.56, 0.4, 0.02); m.set('#6d7280', 0, 0, 0.4).box(s * 0.117, 0.68, -1.98 + i * 0.531, 0.004, 0.05, 0.12, { b: 0 }); } m.set('#ffffff', 0, 0, 0.6).quad([0.09, 0.9, 0.52], [0.09, 0.9, -0.52], [0.09, 0.36, -0.52], [0.09, 0.36, 0.52], [1, 0, 0], [u0, v0, u1, v1]); m.set('#d8b04a', 0, 1, 0.8); for (const z of [-2.0, 2.0]) for (const y of [0.32, 0.86]) m.box(0.052, y, z, 0.01, 0.07, 0.07, { b: 0 });
    });
    const strip = b.model('strip', m => m.set('#ffffff', 0, 0, 0.8).box(0, 1.1, 0, 0.14, 0.09, 4.3, { b: 0.03 })), clip = b.model('clip', m => { m.set('#efe9da', 0, 0, 0.7).box(0, 0, 0.11, 0.3, 0.95, 0.2, { b: 0.06 }); m.box(0, 0.62, -0.02, 0.22, 0.16, 0.24, { b: 0.04 }); m.set('#d9d1bd', 0, 0, 0.6).box(0, 0.9, 0.16, 0.36, 0.1, 0.28, { b: 0.04 }); }), arrow = b.model('arrow', m => { m.set('#ffffff', 0, 2, 0).box(0, 0.42, 0, 0.14, 0.42, 0.26, { b: 0.02 }); const P = [[0, 0.44, 0.38], [0, 0.44, -0.38], [0, 0, 0]]; for (const s of [1, -1]) for (const q of P) m.p([s * 0.07, q[1], q[2]], [s, 0, 0]); });
    this.L = Array.from({ length: this.n }, (_, i) => { const x = this.x(i), o = { x, st: b.add(stick, { on: false }), li: b.add(strip, { on: false, tc: [0.16, 0.16, 0.18] }), c: [1, -1].map(s => b.add(clip)), a: [0.5, 0.5], d: 0 }; this.clips(o); return o; }); this.sh = b.shadow(0.5, 4.8, 0); this.ar = [1, -1].map(() => b.add(arrow, { glass: true, al: 0, tc: [1, 0.82, 0.25] }));
  }
  clips(o) { o.c.forEach((q, i) => { const s = i ? -1 : 1; put(q.M, o.x, 0.12, -3 + s * 2.3, i ? PI : 0, o.a[i], 0); }); }
  pose() {
    const o = this.L[this.i]; if (!o) return; const f = e => 0.78 * (1 - e), yl = f(this.e[0]), yr = f(this.e[1]), m = (yl + yr) / 2 + this.y + 0.02, a = -atan2(yl - yr, 4.4), j = this.str > 0.05 ? sin(this.t * 60) * 0.012 : 0; for (const q of [o.st, o.li]) put(q.M, o.x + j, m, -3, 0, a, j); this.clips(o); this.sh.at(o.x, -3, m, 0.02); this.sh.a0 = this.ph < 3 ? 0.75 : 0;
    const T = this.turn(); this.ar.forEach((q, i) => { const s = i ? -1 : 1, on = this.ph === 1 && T === i, y = 1.45 + (i ? yr : yl) + 0.14 * abs(sin(this.t * 7)); q.al += ((on ? 1 : 0) - q.al) * 0.25; put(q.M, o.x + 0.05, y, -3 + s * 1.72); });
  }
  turn() { const [a, b] = this.e; return a >= 1 ? 1 : b >= 1 ? 0 : a > b + 0.05 ? 1 : b > a + 0.05 ? 0 : this.first || 0; }
  side(X) { const p = this.b.see(this.x(), 0.6, -3); return X < p[0] ? 0 : 1; }
  down(X) { this.hit(this.side(X)); } move(X) { if (this.push >= 0) { const s = this.side(X), p = this.b.see(this.x(), 0.6, -3); if (s !== this.push && abs(X - p[0]) > 24) this.hit(s); } } up() { this.rel = true; }
  key(k, on) { if (!on) { this.rel = true; return; } this.hit(k === 'l' ? 0 : k === 'r' ? 1 : this.turn()); }
  hit(s) { if (this.ph !== 1) return; this.push = s; this.jab = 0.16; this.rel = false; if (this.e[s] === 0 && !this.e[1 - s]) this.first = s; hap(4, 0.4); }
  tick(dt) {
    this.t += dt; this.y += this.vy * dt; if (this.ph === 1) {
      const s = this.push; if (s >= 0) { const e = this.e, o = 1 - s, lim = e[o] >= 1 ? 1 : min(1, e[o] + 0.42), was = e[s]; if (e[s] < 1) { const v = (this.jab > 0 ? 5 : 2.5) * (0.55 + 0.6 * abs(sin(e[s] * 9.4))); this.jab -= dt; e[s] = min(lim, e[s] + v * dt); for (const n of [0.3, 0.62]) if (was < n && e[s] >= n) { this.q.bite(); hap(1, 0.55 + 0.3 * n, 0); this.kick(0.12, s ? 0.12 : -0.12); this.spray(this.x(), 0.2, -3 + (s ? -2 : 2), 4, SPARK, 110, 6, 1, 0.25, 200); } if (e[s] > 0.93) this.snap(s); }
        if (e[s] >= lim - 1e-3 && lim < 1) { this.str += dt; if ((this.tk -= dt) < 0) { this.tk = 0.12; this.q.creak(min(1, this.str)); hap(4, 0.4, 0); } if (this.str > 0.55 && !this.bent) { this.bent = 1; this.B.say(pick(['other side. OTHER SIDE', 'its bending. try the other end'])); } } if (this.rel && this.jab <= 0) this.push = -1; } else this.str = max(0, this.str - dt * 3);
    } this.bend += ((this.str > 0 ? min(1, this.str * 1.6) : 0) - this.bend) * min(1, dt * 12); for (const o of this.L) if (o.d > 0) { o.d = max(0, o.d - dt * 0.9); const c = this.col(o), k = 0.16 + 0.95 * o.d; for (let i = 0; i < 3; i++) o.li.tc[i] = c[i] * k; o.li.em = o.d * 1.1; } this.pose();
  }
  col() { return this.st.rgb ? [0.5 + 0.5 * cos(this.t * 5), 0.5 + 0.5 * cos(this.t * 5 - 2.1), 0.5 + 0.5 * cos(this.t * 5 - 4.2)] : hex(this.def.glow); }
  snap(s) {
    const o = this.L[this.i], both = this.e[1 - s] >= 1, z = -3 + (s ? -2.3 : 2.3); this.e[s] = 1; this.push = -1; this.str = 0; this.q.klack(this.i, both); hapPattern(both ? [[0, 1, 1], [0.012, 1, 0.5], [0.03, 0.6, 1], [0.05, 0.5, 0.2, 0.08]] : [[0, 0.95, 1], [0.014, 0.8, 0.5], [0.03, 0.5, 1]]); this.tw(0.09, k => { o.a[s] = 0.5 * (1 - ease.in3(k)) - 0.05 * sin(k * PI); }); this.kick(both ? 1 : 0.55, s ? 0.25 : -0.25); this.shake(both ? 0.35 : 0.18); this.spray(o.x, 0.95, z, both ? 18 : 12, SPARK, 320, 11, 1, 0.4, 420); { const p = this.b.see(o.x, 0.9, z); this.w.ringAt(p[0], p[1], 8, both ? 90 : 60, 0xffffff, 0.3); } this.word(both ? 'KLACK!' : 'KLACK', o.x, 1.5, z, both ? 48 : 36, both ? 0xffe27a : 0xffffff);
    if (both) { this.ph = 2; o.d = 1; this.sum += this.bent ? 0.7 : 1; }
  }
  hint() { return { touch: 'Push down the end with the arrow', mouse: 'Push down the end with the arrow', key: '← and → push the ends. Or just Space' }; }
  ghost(t) { const s = this.turn() ? -1 : 1, p = this.b.see(this.x(), 1.1, -3 + s * 1.9); return [p[0], p[1] + (t % 0.9 > 0.4 ? 10 : 0), t % 0.9 > 0.4]; }
  async play() {
    for (this.i = 0; this.i < this.n; this.i++) {
      const o = this.L[this.i]; this.e = [0, 0]; this.str = 0; this.bent = 0; this.first = 0; o.st.on = o.li.on = true; this.ph = 0; this.q.fwip(); await this.tw(this.i ? 0.26 : 0.34, k => (this.y = 2.6 * (1 - ease.back(k)))); this.y = 0; this.q.bite(); hap(0, 0.5); this.ph = 1; this.on = true; this.B.fresh(this.i > 0); await this.until(() => this.ph === 2); await this.wait(this.i < this.n - 1 ? 0.12 : 0.1);
    }
    const w = this.sum / this.n; this.B.result(w, w > 0.99 ? ['KLACK!', 'BOTH ENDS!', 'CLICKS ALL THE WAY!'] : ['IT IS IN', 'A LITTLE BENT. FINE']); for (let i = 0; i < this.n; i++) this.wait(0.12 + i * 0.09).then(() => { this.L[i].d = 1; }); await this.wait(0.55);
  }
  leave() { this.b.drop(this.sh, ...this.ar); for (const o of this.L) o.li.tc = this.col(o).map(v => v * 0.4); }
}

// ---------- the big plug on its cable: over the socket, clip on the clip side
const SOCK = [WX(96), WZ(62)], WIRE = ['#e8413a', '#f5c83a', '#2d2b33', '#f5c83a', '#2d2b33', '#3f8fe0', '#ea7a2c'];
class Cable extends Step {
  rig() { return this.b.rig(2.75, 0.5, -0.35, 0.05, 1.02, 6.7, 6.6); }
  enter() {
    const { b } = this, cream = '#f1e9d3'; Object.assign(this, { x: 1.4, y: 1.9, z: 1.7, vx: 0, vz: 0, tx: 1.4, tz: 1.7, a: 0, ta: 0, va: 0, t: 0, ph: 0, wrong: 0, kx: 0, kz: 0, near: 0, tk: 0, fall: 0, first: true }); this.ta = this.a = PI / 2 * pick([1, 2, 2, 3]);
    this.so = b.add(b.model('sock', m => { m.set('#d8cfb8', 0, 0, 0.5).box(0, 0, 0, 0.66, 0.34, 2.56, { b: 0.04 }); m.set('#1c1b20', 0, 0, 0.3).box(0, 0.33, 0, 0.5, 0.02, 2.4, { b: 0 }); m.set('#e8c25a', 0, 1, 0.9); for (let i = 0; i < 12; i++) for (const s of [-1, 1]) m.box(s * 0.125, 0.33, -1.1 + i * 0.2, 0.07, 0.06, 0.07, { b: 0.02 }); m.set('#ff8a1e', 0, 0, 0.7).box(0.4, 0, 0, 0.16, 0.4, 0.56, { b: 0.03 }); })); put(this.so.M, SOCK[0], 0, SOCK[1]);
    this.pg = b.add(b.model('plug', m => { m.set(cream, 0, 0, 0.7).rbox(0, 0.32, 0, 0.54, 0.62, 2.44, 0.05); m.set('#cfc5ab', 0, 0, 0.5).rbox(0, 0.62, 0, 0.6, 0.1, 2.5, 0.03); m.set('#ff8a1e', 0, 0, 0.9).rbox(0.35, 0.42, 0, 0.09, 0.62, 0.46, 0.03); m.rbox(0.31, 0.62, 0, 0.12, 0.14, 0.46, 0.03); m.set('#1c1b20', 0, 0, 0.2).box(0, 0.0, 0, 0.46, 0.02, 2.3, { b: 0 }); m.set('#b9af95', 0, 0, 0.4); for (let i = 0; i < 11; i++) m.box(0, 0.665, -1.0 + i * 0.2, 0.5, 0.012, 0.03, { b: 0 }); }));
    const d = (this.wi = b.grid(7, 26, 7)); WIRE.forEach((c, i) => d.skin(hex(c), [0, 0, 0.8], i * d.N, (i + 1) * d.N)); this.wq = b.add(d); this.rope = new Rope(14, 10.6, [4.1, 1.2, -6.6], [this.x, this.y + 0.7, this.z]); this.sh = b.shadow(0.8, 2.6, 0.6); this.gl = b.add(b.model('halo', m => m.set('#ffffff', 0, 2, 0).ring(0.86, 1)), { glass: true, al: 0, tc: [1, 0.82, 0.25] }); for (let i = 0; i < 30; i++) this.wires(1 / 60); this.pose();
  }
  wires(dt) { const { rope: r, wi: d, b } = this, c = cos(this.a), s = sin(this.a), E = this.E || (this.E = [0, 0, 0]), A = this.A0 || (this.A0 = [4.1, 1.2, -6.6]); E[0] = this.x; E[1] = this.y + 0.66; E[2] = this.z; r.l += (min(10.6, hypot(E[0] - A[0], E[1] - A[1], E[2] - A[2]) * 1.08 + 1) / 13 - r.l) * min(1, dt * 5); /* what is too long goes back behind the case */ r.step(dt, A, E, 0.16); for (let i = 0; i < 7; i++) { const o = i - 3, h = i % 2 ? 0.09 : -0.09, m = r.line((k, j) => { const p = k * k * k, q = pow(1 - k, 3), w = 1 - p - q; return j === 1 ? w * h + p * 0.02 * abs(o) : j === 0 ? p * s * o * 0.32 + q * o * 0.2 + w * o * 0.065 : p * c * o * 0.32 + w * h; }); b.strand(d, i, r.P, m, 0.075, i); } }
  pose() { const l = this.tilt || (this.tilt = [0, 0]); put(this.pg.M, this.x, this.y, this.z, 0, l[1], -l[0]); const M = this.pg.M, c = cos(this.a), s = sin(this.a); for (let i = 0; i < 3; i++) { const p = M[i], q = M[8 + i]; M[i] = p * c - q * s; M[8 + i] = p * s + q * c; } this.sh.a0 = this.ph < 3 ? 0.6 : 0; this.sh.at(this.x, this.z, this.y * 0.5, 0.02, this.a); const k = 1.45 + 0.08 * sin(this.t * 7); stretch(put(this.gl.M, SOCK[0], 0.4, SOCK[1]), k * 0.62, 1, k * 1.12); }
  over() { return hypot((this.x - SOCK[0]) * 1.1, this.z - SOCK[1]) < 0.75; }
  down(X, Y) { if (this.ph !== 1) return; const f = this.b.at(X, Y, this.y); this.hold = true; this.o = [this.x - f[0], this.z - f[2]]; this.P = [X, Y]; this.mv = 0; this.dt = 0; hap(4, 0.3); }
  move(X, Y) { if (!this.hold || this.ph !== 1) return; this.mv += hypot(X - this.P[0], Y - this.P[1]); this.P = [X, Y]; const f = this.b.at(X, Y, this.y); this.tx = clamp(f[0] + this.o[0], -0.6, 5.6); this.tz = clamp(f[2] + this.o[1], -3.6, 3.2); }
  up() { if (!this.hold) return; this.hold = false; if (this.ph !== 1) return; if (this.mv < 14 && this.dt < 0.35) this.flip(); else if (this.over()) this.plug(); }
  key(k, on) { const v = on ? 1 : 0; if (k === 'l') this.kx = -v; else if (k === 'r') this.kx = v; else if (k === 'u') this.kz = -v; else if (k === 'd') this.kz = v; else if (on && this.ph === 1) { if (this.over()) this.plug(); else this.flip(); } }
  flip() { this.ta += PI / 2; this.q.fwip(); hap(4, 0.55); this.y += 0.12; }
  right() { const k = ((this.ta / (PI / 2)) % 4 + 4) % 4; return Math.round(k) % 4 === 0; }
  plug() { if (this.ph === 1) { this.ph = 2; this.kx = this.kz = 0; this.go(this.right()); } }
  tick(dt) {
    this.t += dt; if (this.hold) this.dt += dt; if (this.ph === 1) { if (this.kx || this.kz) { this.tx = clamp(this.tx + this.kx * 5.2 * dt, -0.6, 5.6); this.tz = clamp(this.tz + this.kz * 5.2 * dt, -3.6, 3.2); } const ov = this.over(); if (ov) { this.tx += (SOCK[0] - this.tx) * min(1, dt * 7); this.tz += (SOCK[1] - this.tz) * min(1, dt * 7); } if (ov && !this.near) { this.q.ping(this.right() ? 6 : 1); hap(1, 0.5, 0); } this.near = ov ? 1 : 0; }
    if (this.ph < 2) { const k = 120, c = 13, ax = (this.tx - this.x) * k - this.vx * c, az = (this.tz - this.z) * k - this.vz * c; this.vx += ax * dt; this.vz += az * dt; this.x += this.vx * dt; this.z += this.vz * dt; const l = this.tilt || (this.tilt = [0, 0]), e = min(1, dt * 9); l[0] += (clamp(this.vx * 0.06, -0.5, 0.5) + 0.05 * sin(this.t * 2.1) - l[0]) * e; l[1] += (clamp(this.vz * 0.06, -0.5, 0.5) + 0.05 * cos(this.t * 1.7) - l[1]) * e; this.y += ((this.near ? 1.25 : 1.6) + 0.05 * sin(this.t * 3) - this.y) * min(1, dt * 8); }
    this.va += ((this.ta - this.a) * 260 - this.va * 19) * dt; this.a += this.va * dt; const T = this.gl.tc, ok = this.near && this.right(); T[0] = ok ? 0.35 : 1; T[1] = ok ? 1 : 0.82; T[2] = ok ? 0.45 : 0.25; this.gl.al += ((this.ph === 1 ? 0.75 : 0) - this.gl.al) * min(1, dt * 9); this.wires(dt); this.pose();
  }
  async go(ok) {
    const x = SOCK[0], z = SOCK[1], l = this.tilt, x0 = this.x, z0 = this.z, y0 = this.y; this.on = false; await this.tw(0.1, k => { const e = ease.in3(k); this.x = lerp(x0, x, k); this.z = lerp(z0, z, k); this.y = lerp(y0, 0.52, e); l[0] *= 0.7; l[1] *= 0.7; }); this.x = x; this.z = z; this.vx = this.vz = 0;
    if (!ok) { this.wrong++; this.q.donk(); hapPattern([[0, 0.9, 0.3], [0.06, 0.5, 0.2]]); this.kick(0.6); this.shake(0.3); this.word(pick(['DONK', 'NOPE', 'WRONG WAY']), x, 1.4, z, 40, 0xff7a5e); this.B.say(pick(['orange goes with orange', `turn it. ${this.g.by === 'mouse' ? 'click' : 'tap'} it and it turns`, 'clip side. CLIP side'].slice(0, this.g.by === 'key' ? 1 : 3))); this.tx = x - 1.5; this.tz = z + 0.9; await this.tw(0.22, k => { this.y = 0.52 + 1.1 * sin(k * PI / 2); this.x = lerp(x, x - 0.9, ease.out3(k)); this.z = lerp(z, z + 0.5, ease.out3(k)); l[0] = -0.3 * (1 - k); }); this.ph = 1; this.on = true; this.B.fresh(true); return; }
    this.q.thunk(); hapPattern([[0, 0.5, 0.9], [0.03, 0.55, 0.9], [0.06, 1, 0.5], [0.12, 0.8, 1]]); await this.tw(0.12, k => { this.y = lerp(0.52, 0.27, k); }); this.kick(1); this.shake(0.35); this.spray(x, 0.6, z, 26, SPARK, 330, 11, 1, 0.45, 400); { const p = this.b.see(x, 0.6, z); this.w.ringAt(p[0], p[1], 12, 110, 0xffffff, 0.35); } this.ph = 3;
  }
  hint() { return { touch: 'Tap turns the plug. Drag it to the ring', mouse: 'Click turns the plug. Drag it to the ring', key: 'Space turns the plug. Arrows move it' }; }
  ghost(t) { const a = this.b.see(this.x, this.y, this.z), z = this.b.see(SOCK[0], 0.4, SOCK[1]), r = this.right(), k = ease.io(clamp((t % 2 - 0.3) / 1.1, 0, 1)); return r ? [lerp(a[0], z[0], k), lerp(a[1], z[1], k), t % 2 > 0.2 && t % 2 < 1.5] : [a[0], a[1], t % 0.9 > 0.55]; }
  async play() { this.ph = 1; await this.until(() => this.ph === 3); const n = this.wrong; this.B.result(n ? max(0.55, 1 - 0.25 * n) : 1, n ? ['IT IS IN', 'ALL IN'] : ['FIRST TRY!', 'STRAIGHT IN!', 'PLUGGED!']); await this.wait(0.62); }
  leave() { this.b.drop(this.gl, this.sh); }
}

// ---------- the front of the case: a USB port, a sticker, and the big button
export const PANEL = { x: 0, y: 0.35, z: 8.6, a: 0.62 }; // where its middle is and how far it leans back
export function panel(t) {
  const { b } = t; if (b.panel) return b.panel; const c = { white: '#f2f0ea', gamer: '#26262e', server: '#39434d', gold: '#d9b25f', time: '#8a5a2c', mom: '#f3d9e2', moon: '#d4d7de', proto: '#24407a', toast: '#c9ced6', casino: '#8a1a2c', subm: '#8f7a45', karaoke: '#c9508f', cold: '#bfe0e6', drag: '#d8662a' }[b.def.id] || '#cfc3a4', [o0, o1, o2, o3] = uvOf('on');
  const m = b.add(b.model('panel', m => { m.set(c, 0, 0, 0.5).rbox(0, -0.3, 0, 9.6, 0.6, 5.2, 0.12); const k = hex(c).map(v => v * 0.72); m.set(k, 0, 0, 0.4); for (let i = 0; i < 9; i++) m.rbox(-4.0 + i * 0.22, 0.0, 1.5, 0.09, 0.05, 1.5, 0.02); m.set(c, 0, 0, 0.3).quad([-0.92, 0.012, 1.3], [1.6, 0.012, 1.22], [1.62, 0.012, 1.88], [-0.9, 0.012, 1.96], [0, 1, 0], [o0, o1, o2, o3]); m.set('#25232a', 0, 0, 0.6).rbox(-2.9, 0.0, -0.9, 1.9, 0.08, 1.15, 0.05); m.set('#0c0c10', 0, 0, 0.2).box(-2.9, 0.035, -0.9, 1.34, 0.012, 0.62, { b: 0 }); m.set('#2f6fd8', 0, 0, 0.8).box(-2.9, 0.035, -1.06, 1.16, 0.03, 0.2, { b: 0 }); m.set('#d8b04a', 0, 1, 0.9); for (let i = 0; i < 4; i++) m.box(-3.32 + i * 0.28, 0.06, -1.06, 0.12, 0.012, 0.16, { b: 0 }); }));
  const lean = (q, x, y, z, ry = 0, rx = 0, rz = 0, s = 1) => { put(q.M, x, y, z, ry, rx, rz, s); const M = q.M, ca = cos(PANEL.a), sa = sin(PANEL.a); for (let i = 0; i < 4; i++) { const p = M[i * 4 + 1], r = M[i * 4 + 2]; M[i * 4 + 1] = p * ca - r * sa; M[i * 4 + 2] = p * sa + r * ca; } M[12] += PANEL.x; M[13] += PANEL.y + (b.sink || 0); M[14] += PANEL.z; return q; }; lean(m, 0, 0, 0);
  // from the panel's own space to the world
  const to = (x, y, z) => { const ca = cos(PANEL.a), sa = sin(PANEL.a); return [PANEL.x + x, PANEL.y + y * ca - z * sa + (b.sink || 0), PANEL.z + y * sa + z * ca]; }; b.panel = { m, lean, to, all: [m] };
  const [u0, v0, u1, v1] = uvOf('pow'), red = { white: '#ff5a36', proto: '#1fae84', gamer: '#8f35d8', subm: '#3aa56a', mom: '#f0588c', cold: '#2b9cc4' }[b.def.id] || '#cf2015', B = b.panel, sh = b.shadow(3.6, 3.6, 0.5);
  const bz = b.add(b.model('bezel', m => { m.set('#8f95a1', 0, 1, 0.9).lathe([[1.5, 0], [1.5, 0.1], [1.42, 0.2], [1.24, 0.22], [1.2, 0.18], [1.2, 0.18], [1.17, 0.02]], 44); m.set('#101116', 0, 0, 0.3).lathe([[1.18, 0.012], [0, 0.013]], 30); })), bt = b.add(b.model('button', m => m.set(red, 0, 0, 0.8).lathe([[1.12, -0.35], [1.12, 0.42], [1.08, 0.52], [0.98, 0.58], [0.98, 0.58], [0.7, 0.6], [0, 0.61]], 44))), sg = b.add(b.model('sign', m => m.set('#ffffff', 0, 5, 0).quad([-0.62, 0.622, -0.62], [0.62, 0.622, -0.62], [0.62, 0.622, 0.62], [-0.62, 0.622, 0.62], [0, 1, 0], [u0, v0, u1, v1])), { glass: true, em: 0, tc: [0.62, 0.6, 0.58] });
  lean(sh, 0.5, 0.006, -0.4); stretch(sh.M, 5, 1, 5); sh.al = 0.55; lean(bz, 0.35, 0, -0.55); B.all.push(sh, bz, bt, sg); B.sg = sg; B.bt = bt; B.press = d => { lean(bt, 0.35, -d * 0.42, -0.55); lean(sg, 0.35, -d * 0.42, -0.55); }; B.press(0); return B;
}
const DK = [-1.35, -1.75]; // where the duck sits
class Usb extends Step {
  rig() { const p = panel(this).to(-2.15, 0.3, -0.35); return this.b.rig(p[0], p[1], p[2], 0, 1.02, 4.5, 5.9); }
  enter() {
    const { b } = this, P = panel(this), [u0, v0, u1, v1] = uvOf('usb'); Object.assign(this, { x: 0.3, tx: 0.3, z: 1.7, side: 0, sa: 0, vs: 0, ph: 0, n: 0, miss: 0, t: 0, h: 0.46, k: 0 });
    this.pg = b.add(b.model('usbp', m => { m.set('#8a919c', 0, 1, 0.22).rbox(0, 0, -0.42, 1.12, 0.36, 0.95, 0.03); m.set('#17181d', 0, 0, 0.2); for (const x of [-0.27, 0.27]) for (const s of [-1, 1]) m.box(x, s * 0.181 - 0.004, -0.5, 0.18, 0.008, 0.2, { b: 0 }); m.set('#2c2f38', 0, 0, 0.8).rbox(0, 0, 0.66, 1.3, 0.56, 1.26, 0.12); m.set('#2c2f38', 0, 0, 0.5).quad([-0.42, 0.285, 0.44], [0.42, 0.285, 0.44], [0.42, 0.285, 0.94], [-0.42, 0.285, 0.94], [0, 1, 0], [u0, v0, u1, v1]); m.set('#2c2f38', 0, 0, 0.6); for (let i = 0; i < 4; i++) m.rbox(0, 0, 1.36 + i * 0.13, 0.44 - i * 0.05, 0.3 - i * 0.03, 0.07, 0.03); }));
    // The other end of the cable: a duck. It is asleep
    this.dk = b.add(b.model('duck', m => { m.set('#ffcf2e', 0, 0, 0.9).ball(0, 0.36, 0, 0.62, 0.38, 0.46, 18); m.ball(0.34, 0.92, 0, 0.32, 0.31, 0.31, 16); m.ball(-0.56, 0.52, 0, 0.22, 0.2, 0.24, 10); for (const s of [-1, 1]) m.ball(-0.06, 0.42, s * 0.42, 0.34, 0.2, 0.1, 10); m.set('#ff7a1e', 0, 0, 0.8).ball(0.68, 0.86, 0, 0.17, 0.07, 0.17, 10); })); this.ey = b.add(b.model('eyes', m => { for (const s of [-1, 1]) { m.set('#17191f', 0, 0, 1).ball(0.55, 1.0, s * 0.17, 0.06, 0.075, 0.05, 8); m.set('#ffffff', 0, 2, 0).ball(0.6, 1.03, s * 0.18, 0.018, 0.02, 0.018, 6); } }));
    const d = (this.wi = b.grid(8, 28)); d.skin(hex('#2c2f38'), [0, 0, 0.8]); this.wq = b.add(d); this.rope = new Rope(15, 6.5, P.to(-1.6, 0.4, -1.8), P.to(-2.6, 0.5, 2.6)); this.sh = b.shadow(1.2, 1.2, 0); this.s2 = b.shadow(1.2, 2.4, 0); this.pl = [cos(PANEL.a), sin(PANEL.a), PANEL.y * cos(PANEL.a) + PANEL.z * sin(PANEL.a)]; for (let i = 0; i < 40; i++) this.pose(1 / 60);
  }
  pose(dt) {
    const l = panel(this).lean, r = this.rope, P = panel(this); l(this.pg, -2.9 + this.x, this.h, -0.9 + this.z, 0, 0, this.sa); l(this.s2, -2.75 + this.x, 0.01, -0.3 + this.z); stretch(this.s2.M, 1.5 + this.h, 1, 2.9); this.s2.al = this.z > 0.3 ? 0.42 : 0.42 * this.z / 0.3;
    this.sit(); r.step(dt, P.to(DK[0], 0.3 + this.hop * 0.2, DK[1] + 0.12 - this.hop * 0.35), P.to(-2.9 + this.x, this.h, -0.9 + this.z + 1.85), 0.1, 20, this.pl); this.b.strand(this.wi, 0, r.P, r.line(), 0.1);
  }
  // The duck, asleep or not
  sit() { const l = panel(this).lean, w = this.duck, j = (this.hop = w ? abs(sin(this.t * 9)) * w : 0), a = w ? 0.35 * sin(this.t * 9) * w : 0, z = w ? 0 : 0.012 * sin(this.t * 2); for (const q of [this.dk, this.ey]) { l(q, DK[0], 0.42 + j * 0.2, DK[1] - j * 0.35, 0, -0.95, a * 0.4, 0.92); spin(q.M, -2.05 + a); stretch(q.M, 1 - z, 1 + z * 2, 1 - z); } l(this.sh, DK[0] + 0.12, 0.008, DK[1] + 0.06); stretch(this.sh.M, 1.7, 1, 1.5); this.sh.al = 0.5 - 0.25 * j; }
  aim(X) { const p = panel(this).to(-2.9, 0.4, 0.8), q = this.b.see(...p), s = this.b.see(p[0] + 1, p[1], p[2]); return clamp((X - q[0]) / (s[0] - q[0]), -1.3, 1.9); }
  down(X, Y) { if (this.ph === 1) { this.tx = this.aim(X); this.x = lerp(this.x, this.tx, 0.8); this.shove(); } else if (this.ph === 2) this.flip(); } move() {} hover(X, Y) { if (this.ph === 1) this.tx = this.aim(X); }
  key(k, on) { if (!on) return; if (this.ph === 2) this.flip(); else if (this.ph === 1) { if (k === 'l' || k === 'r') this.tx = clamp(this.tx + (k === 'l' ? -0.35 : 0.35), -1.3, 1.9); else this.shove(); } }
  tick(dt) { this.t += dt; if (this.ph === 1) { if (this.g.by === 'touch') this.tx = 0.12 * sin(this.t * 2.3); this.x += (this.tx + 0.05 * sin(this.t * 3.1) - this.x) * min(1, dt * 14); this.z += (1.5 + 0.1 * sin(this.t * 4.2) - this.z) * min(1, dt * 9); this.h = 0.46 + 0.05 * sin(this.t * 3.4); } this.vs += ((this.side * PI - this.sa) * 230 - this.vs * 20) * dt; this.sa += this.vs * dt; this.pose(dt); }
  flip() { if (this.ph !== 2) return; this.side++; this.q.fwip(); hap(4, 0.6); this.ph = 3; this.tw(0.24, k => { this.h = 0.46 + 0.5 * sin(k * PI); }).then(() => { this.ph = 1; this.B.hintNow(); }); }
  async shove() {
    if (this.ph !== 1) return; this.ph = 3; const x0 = this.x, z0 = this.z, hit = abs(x0) < 0.42, fits = hit && this.n >= 2; await this.tw(0.13, k => { this.z = lerp(z0, hit ? 0.62 : 0.5, ease.in3(k)); this.x = hit ? lerp(x0, 0, k) : x0; this.h = lerp(this.h, hit ? 0.2 : 0.24, k); });
    if (!hit) { this.miss++; this.q.scratch(); hapPattern([[0, 0.7, 0.9], [0.04, 0.5, 1], [0.09, 0.4, 1]]); this.word('SCRATCH', ...panel(this).to(-2.9 + x0, 0.4, 0), 32, 0xff7a5e); this.B.say(pick(['thats the case. try the hole', 'that was new'])); await this.tw(0.2, k => { this.z = lerp(0.5, 1.5, k); this.h = 0.24 + 0.22 * k; }); this.tx = 0; this.ph = 1; return; }
    if (!fits) { this.n++; this.q.donk(); hapPattern([[0, 0.9, 0.25], [0.07, 0.4, 0.2]]); this.kick(0.5); this.shake(0.2); this.word(this.n === 1 ? 'NOPE' : 'ALSO NOPE', ...panel(this).to(-2.9, 0.5, -0.2), 38, 0xffb547); this.B.say(this.n === 1 ? pick(['of course. turn it', 'wrong way. obviously. turn it']) : pick(['WHAT. ok turn it back', 'also wrong. turn it back'])); await this.tw(0.24, k => { this.z = lerp(0.62, 1.6, ease.out3(k)); this.h = 0.2 + 0.26 * k; }); this.ph = 2; this.B.hintNow(); return; }
    this.q.thunk(); hapPattern([[0, 0.6, 0.9], [0.04, 1, 0.5], [0.09, 0.8, 1]]); await this.tw(0.1, k => { this.z = lerp(0.62, 0.02, k); this.h = 0.2 - 0.04 * k; }); this.kick(0.8); this.shake(0.25); this.spray(...panel(this).to(-2.9, 0.3, -0.6), 20, SPARK, 280, 10, 1, 0.45, 300); this.ph = 4;
  }
  hint() { return this.ph === 2 ? { touch: 'Tap to turn it', mouse: 'Click to turn it', key: 'Space turns it' } : { touch: 'Tap the blue port to plug it in', mouse: 'Click the blue port to plug it in', key: 'Space plugs it in' }; }
  ghost(t) { const p = this.b.see(...(this.ph === 2 ? panel(this).to(-2.9 + this.x, 0.5, -0.9 + this.z + 0.6) : panel(this).to(-2.9, 0.1, -0.9))); return [p[0], p[1], t % 0.9 > 0.5]; }
  async play() {
    this.ph = 1; await this.until(() => this.ph === 4); this.on = false; const ok = !this.miss; await this.wait(0.12); this.q.found(); this.duck = 1; this.wait(0.2).then(() => { this.q.quack(); hap(3, 0.6); this.spray(...panel(this).to(DK[0], 1.3, DK[1]), 14, [0xffd23f, 0xffffff], 200, 14, 5, 0.9); }); this.wait(0.62).then(() => this.q.quack()); this.B.result(ok ? 1 : max(0.6, 1 - 0.2 * this.miss), ok ? ['THIRD TRY!', 'AS ALWAYS!'] : ['IN. AFTER A WHILE', 'SCRATCHED, BUT IN']); this.B.say(pick(['found new hardware: duck', 'its a duck. it debugs', 'every pc needs a duck'])); await this.wait(0.95);
  }
  leave() { const b = this.b; this.s2.al = 0; b.panel.all.push(this.pg, this.wq, this.dk, this.ey, this.sh, this.s2); b.duck = dt => { this.t += dt; if (this.duck > 0) this.duck = max(0, this.duck - dt * 1.6); this.sit(); }; b.quack = () => { this.duck = 1.4; this.t = 0; this.q.quack(); }; }
}

// ---------- dust: a can of air, a board that sat in a van, and somebody who lives there
class Dust extends Step {
  rig() { return this.b.rig(0, 0.2, 2.2, 0, 1.0, 9.4, 7.6); }
  enter() {
    const { b } = this, moon = (this.moon = this.def.id === 'moon'), A = [uvOf('fluff', 6), uvOf('fluf2', 6)]; Object.assign(this, { t: 0, X: 1.6, Z: 4.4, px: 1.6, pz: 4.4, f: 0, kx: 0, kz: 0, gas: 1, tk: 0, k: 0 }); this.air = b.hissing('bandpass', 0.5); const q = A.map((u, i) => b.model('tuft' + i, m => m.set('#ffffff', 0, 5, 0).quad([-0.5, 0, -0.5], [0.5, 0, -0.5], [0.5, 0, 0.5], [-0.5, 0, 0.5], [0, 1, 0], u)));
    this.L = []; const col = moon ? [1.25, 1.27, 1.35] : [1.05, 0.98, 0.86]; for (let i = 0; i < 26; i++) { const x = -4.3 + ((i * 0.7549 + 0.1) % 1) * 8.6, z = -0.7 + ((i * 0.5698 + 0.4) % 1) * 6.5; this.L.push({ q: b.add(q[i % 2], { glass: true, al: 0, tc: col }), x, z, y: 0.62 + R() * 0.2, s: 1.1 + R() * 1.0, a: R() * 6, a0: 1, hp: 1, vx: 0, vy: 0, vz: 0, va: 0, off: 0, rx: 0 }); }
    // The veil: a sheet over the board, and the air wipes holes into it
    const [h0, i0, h1, i1] = uvOf('haze'), D = (this.veil = b.grid(22, 18)); D.skin([1, 1, 1], [0, 5, 0]); for (let j = 0, o = 0; j <= D.nv; j++) for (let k = 0; k <= D.nu; k++, o += 14) { const u = k / D.nu, v = j / D.nv, A = D.A; A[o] = lerp(-5.05, 5.05, u); A[o + 1] = 0.5; A[o + 2] = lerp(-2.6, 6.55, v); A[o + 4] = 1; A[o + 12] = lerp(h0, h1, u); A[o + 13] = lerp(i0, i1, v); A[o + 9] = clamp(0.25 * R() + 1.2 - 5 * min(u, 1 - u) + max(0, 1 - v * 4) + max(0, 1.2 - 12 * (1 - v)), 0, 1); } this.vq = b.add(D, { glass: true, al: 0, tc: moon ? [1.1, 1.13, 1.25] : [1, 0.97, 0.9] });
    this.all = this.L.length; const c = uvOf('can'); this.can = b.add(b.model('can', m => { m.set('#d8dde6', 0, 1, 0.9).lathe([[0, 0], [0.5, 0], [0.54, 0.05], [0.54, 0.12], [0.5, 0.16], [0.5, 0.16]], 28); m.set('#ffffff', 0, 0, 0.8).lathe([[0.5, 0.16], [0.5, 2.1]], 28, null, [c[2], c[1], c[0], c[3], 0, TAU * 0.999]); m.set('#d8dde6', 0, 1, 0.9).lathe([[0.5, 2.1], [0.52, 2.13], [0.5, 2.18], [0.36, 2.36], [0.2, 2.42], [0.2, 2.42]], 28); m.set('#d9d4c8', 0, 0, 0.5).lathe([[0.2, 2.42], [0.2, 2.72], [0.17, 2.78], [0, 2.8]], 18); m.set('#ef3b30', 0, 0, 0.7).tube([[0, 2.64, 0], [-0.5, 2.62, 0], [-1.25, 2.52, 0]], 0.05, 8); }));
    this.sh = b.shadow(1.6, 1.6, 0.5); if (!moon) { this.bn = { x: -2.2, z: 1.2, a: 0, h: 0, vh: 0, on: true, fear: 0, d: 0, n: 0 }; this.bq = b.add(b.model('bunny', m => { m.set('#d6cdbd', 0, 0, 0).ball(0, 0.34, 0, 0.42, 0.34, 0.36, 12); m.ball(0.28, 0.66, 0, 0.25, 0.25, 0.25, 12); m.ball(-0.42, 0.4, 0, 0.14, 0.14, 0.14, 8); for (const s of [-1, 1]) m.ball(0.22, 1.02, s * 0.12, 0.07, 0.26, 0.08, 8); m.set('#17191f', 0, 0, 1); for (const s of [-1, 1]) m.ball(0.48, 0.72, s * 0.13, 0.05, 0.07, 0.05, 8); m.set('#ffffff', 0, 2, 0); for (const s of [-1, 1]) m.ball(0.515, 0.75, s * 0.14, 0.018, 0.022, 0.018, 6); m.set('#e88a8a', 0, 0, 0.4).ball(0.54, 0.62, 0, 0.03, 0.025, 0.035, 6); })); this.bs = b.shadow(0.8, 0.8, 0.6); } this.tick(0);
  }
  down(X, Y) { this.hold = true; this.move(X, Y); this.q.valve(); hap(4, 0.5); } move(X, Y) { const f = this.b.at(X, Y, 0.3); this.px = clamp(f[0], -4.8, 4.8); this.pz = clamp(f[2], -1.4, 6.4); this.auto = false; } hover(X, Y) { this.move(X, Y); }
  key(k, on) { const v = on ? 1 : 0; if (k === 'l') this.kx = -v; else if (k === 'r') this.kx = v; else if (k === 'u') this.kz = -v; else if (k === 'd') this.kz = v; else { this.hold = on; if (on) { this.q.valve(); hap(4, 0.5); } } this.auto = !this.kx && !this.kz; }
  tick(dt) {
    this.t += dt; const { b, L } = this; if (this.kx || this.kz) { this.px = clamp(this.px + this.kx * 6 * dt, -4.8, 4.8); this.pz = clamp(this.pz + this.kz * 6 * dt, -1.4, 6.4); } else if (this.auto && this.hold) { let m = null, d = 1e9; for (const o of L) { if (o.off) continue; const e = hypot(o.x - this.X, o.z - this.Z); if (e < d) { d = e; m = o; } } if (m) { const k = min(1, dt * 5.4 / max(0.3, d)); this.px += (m.x - this.px) * k; this.pz += (m.z - this.pz) * k; } }
    const e = min(1, dt * 16), ox = this.X, oz = this.Z; this.X += (this.px - this.X) * e; this.Z += (this.pz - this.Z) * e; const go = this.hold && this.on && this.gas > 0; this.f += ((go ? 0.35 + 0.65 * min(1, this.gas * 2.2) : 0) - this.f) * min(1, dt * 14); if (go) this.gas = max(0, this.gas - dt / 7.5); const f = this.f; this.air.set(0.24 * f, 2300 + 1500 * f + 500 * sin(this.t * 9)); if (f > 0.1 && (this.tk -= dt) < 0) { this.tk = 0.045; hap(3, 0.22 + 0.25 * f, 0); }
    const a = 0.62 + clamp((this.X - ox) / max(dt, 1e-3) * -0.02, -0.25, 0.25), cx = this.X + 1.55, cz = this.Z + 0.75, cy = 0.35 + 0.1 * sin(this.t * 3) + f * 0.03 * (R() - 0.5) * 3; put(this.can.M, cx, cy, cz, 0.35, -0.12, a - 0.3); this.sh.at(cx + 0.1, cz, 0.9);
    this.vq.al = min(1, this.t * 3) * 0.92; let off = 0; if (f > 0.1) { const V = this.veil, A = V.A; for (let o = 0; o < A.length; o += 14) { if (A[o + 9] >= 1) continue; const dx = (A[o] - this.X) / 1.75, dz = (A[o + 2] - this.Z) / 1.6, d = dx * dx + dz * dz; if (d < 1) { const k = min(1 - A[o + 9], (1 - d) * f * dt * 9); A[o + 9] += k; off += k; V.up = true; } } }
    if (f > 0.15) { const p = b.see(this.X + 0.3, 0.62, this.Z + 0.1), t = b.see(this.X - 0.5, 0.3, this.Z - 0.1), w = this.w; if (R() < 0.7) w.part(1, p[0], p[1], (t[0] - p[0]) * 9 + (R() - 0.5) * 260, (t[1] - p[1]) * 9 + (R() - 0.5) * 260, 0.12 + R() * 0.1, 5 + R() * 6, 0xeaf6ff, 0, 1.5); this.pu = (this.pu || 0) + off * 1.3 + dt * 9; while (this.pu > 1) { this.pu--; const a = R() * TAU, v = 90 + R() * 190; w.part(3, t[0] + cos(a) * 14, t[1] + sin(a) * 10, cos(a) * v, sin(a) * v * 0.8 - 40, 0.5 + R() * 0.5, 20 + R() * 34, this.moon ? 0xc4c9d8 : 0xa79d8a, -40, 1.6); } }
    let left = 0; for (const o of L) {
      const dx = o.x - this.X, dz = o.z - this.Z, d = hypot(dx, dz), R0 = 1.7; if (!o.off) { left++; if (f > 0.1 && d < R0) { const k = f * (1 - d / R0); o.hp -= dt * k * 7; o.rx = 0.4 * k * (0.5 + 0.5 * sin(this.t * 40 + o.a)); if (o.hp <= 0) { left--; o.off = 0.001; const v = 5 + R() * 5, q = 1 / max(0.2, d); o.vx = dx * q * v + (R() - 0.5) * 3 - 1.5; o.vz = dz * q * v * 0.8 + (R() - 0.5) * 3; o.vy = 4 + R() * 5; o.va = (R() - 0.5) * 14; this.k = min(14, this.k + 1); this.q.puff(this.k); hap(0, 0.4, 0); const p = b.see(o.x, 0.6, o.z); this.w.burst(p[0], p[1], 5, this.moon ? [0xe9ebf2, 0xbfc4d2] : [0xc8bda6, 0x9f9582], 120, 26, 3, 0.6); } } else o.rx *= 0.9; } else { o.off += dt; o.x += o.vx * dt; o.y += o.vy * dt; o.z += o.vz * dt; o.vy -= (this.moon ? 0.6 : 5) * dt; o.vx *= exp(-dt * 0.8); o.a += o.va * dt; o.rx += dt * 4; }
      const al = (o.q.al = o.a0 * min(1, this.t * 3) * (o.off ? max(0, 1 - o.off * 1.3) : 1)); if (al > 0.003) put(o.q.M, o.x, o.y, o.z, o.a, o.rx, 0, o.s * (1 + o.off * 0.3));
    } this.left = left; const n0 = this.bn; if (n0 && n0.on) { const q = n0, dx = q.x - this.X, dz = q.z - this.Z, d = hypot(dx, dz); if (f > 0.1 && d < 1.9 && q.h <= 0) { q.vh = 4.2; q.d = atan2(dz, dx) + (R() - 0.5) * 0.9; q.fear = 1; q.n++; this.q.squeak(); hap(0, 0.5); } q.vh -= 16 * dt; q.h = max(0, q.h + q.vh * dt); if (q.h > 0) { q.x += cos(q.d) * 4.4 * dt; q.z += sin(q.d) * 4.4 * dt; } else if (q.fear <= 0 && R() < dt * 0.9) { q.vh = 2.4; q.d = R() * TAU; } q.fear = max(0, q.fear - dt); if (q.n < 4) { q.x = clamp(q.x, -4.4, 4.4); q.z = clamp(q.z, -0.8, 6); } else if (abs(q.x) > 6.2 || q.z > 8 || q.z < -3) { q.on = this.bq.on = this.bs.on = false; } const k = clamp(q.vh * 0.02, -0.12, 0.12); stretch(put(this.bq.M, q.x, 0.42 + q.h, q.z, -q.d, 0, 0, 1.4), 1 - k, 1 + 2 * k, 1 - k); this.bs.at(q.x, q.z, q.h); }
  }
  hint() { return { touch: 'Hold and sweep it clean', mouse: 'Hold the button and sweep it clean', key: 'Hold Space to blow. Arrows aim' }; }
  ghost(t) { const p = this.b.see(-2.6 + 5.2 * (0.5 + 0.5 * sin(t * 2.6)), 0.3, 3.4 - 0.5 * cos(t * 1.3)); return [p[0], p[1], true]; }
  async play() {
    await this.until(() => this.left <= this.all * 0.06 || this.gas <= 0 || (this.gas < 1 && this.left < this.all * 0.2 && !this.hold && (this.q0 = (this.q0 || 0) + 1 / 60) > 1.6)); const done = 1 - this.left / this.all, ok = done > 0.9; if (this.gas <= 0 && !ok) { this.q.pfft(); this.B.say('cans empty. good enough'); } this.on = this.hold = false; { const A = this.veil.A; this.tw(0.45, k => { for (let o = 9; o < A.length; o += 14) A[o] = max(A[o], k); this.veil.up = true; }); } if (ok) for (const o of this.L) { o.hp = min(o.hp, 0); if (!o.off) { o.off = 0.01; o.vy = 5; o.vx = (R() - 0.5) * 6; o.vz = 0; o.va = 5; } } const n = this.bn; if (n && n.on) { n.n = 9; n.vh = 5; n.h = 0.01; n.d = n.x > 0 ? 0.2 : PI - 0.2; this.q.squeak(); }
    this.B.result(ok ? 1 : clamp(done, 0.5, 0.85), ok ? ['SPOTLESS!', 'LIKE NEW!', 'NOT A SPECK!'] : ['MOSTLY CLEAN', 'CLEANER']); if (n) this.B.say(pick(['the bunny is moving in with me', 'bye little guy', 'he lived there. its fine'])); else this.B.say('dont sell it. DONT'); this.q.shine(); await this.tw(0.7, k => { this.can.on = k < 0.95; const M = this.can.M; M[12] += k * 0.4; M[13] += k * 0.5; });
  }
  leave() { this.b.drop(this.can, this.sh, this.vq, this.L.map(o => o.q)); if (this.bq) this.b.drop(this.bq, this.bs); }
}

// ---------- the last step of every build: the button
export class Button extends Step {
  rig() { const p = panel(this).to(0.35, 0.2, -0.55); return this.b.rig(p[0], p[1] + 0.35, p[2], 0, 0.86, 5.4, 5.2); }
  enter() { Object.assign(this, { t: 0, d: 0, ph: 0, tk: 0 }); this.P = panel(this); this.duck = this.b.duck; }
  down() { if (this.ph === 1) { this.hold = true; hap(4, 0.4); } } up() { if (this.hold) { this.hold = false; if (this.ph === 1) this.ph = 2; } } key(k, on) { on ? this.down() : this.up(); }
  tick(dt) { this.t += dt; if (this.ph === 1) { this.d += ((this.hold ? 0.62 : 0) - this.d) * min(1, dt * 18); if (this.hold && this.d > 0.55) this.ph = 2; const p = pow(0.5 + 0.5 * sin(this.t * 4.62), 2); this.P.bt.em = 0.2 * p; this.P.sg.em = 0.3 + 1.6 * p; if ((this.tk -= dt) < 0) { this.tk = 1.36; this.q.heart(); hapPattern([[0, 0.5, 0.2], [0.16, 0.35, 0.15]]); } } this.P.press(this.d); if (this.duck) this.duck(dt); }
  hint() { return { touch: 'Press it', mouse: 'Press it', key: 'Space presses it' }; }
  ghost(t) { const p = this.b.see(...panel(this).to(0.35, 0.6, -0.55)); return [p[0], p[1], t % 1 > 0.55]; }
  async play() {
    this.ph = 1; await this.until(() => this.ph === 2); this.on = false; const d0 = this.d; await this.tw(0.05, k => (this.d = lerp(d0, 1, k))); this.d = 1; this.q.press(); hapPattern([[0, 1, 0.6], [0.02, 1, 0.2, 0.2], [0.05, 0.8, 1]]); this.kick(1.6); this.shake(0.8); const p = this.spray(...panel(this).to(0.35, 0.6, -0.55), 26, SPARK, 420, 13, 1, 0.5, 200); this.g.view.ring(p[0], p[1], 26, 620); this.w.ringAt(p[0], p[1], 40, 260, 0xffffff, 0.4); const { bt, sg } = this.P; sg.em = 2.4; bt.em = 0.55; this.g.stop(0.09); await this.tw(0.2, k => { bt.em = 0.55 - 0.3 * k; sg.em = 2.4 - k; this.d = 1 - 0.45 * ease.out3(k); });
  }
  leave() {}
}

export const STEPS = { dust: Dust, screws: Screws, foil: Foil, paste: Paste, ram: Ram, cable: Cable, usb: Usb }, TAKE = { foil: ['die'], paste: ['die'], ram: ['ram'], cable: ['plug'], screws: ['screw'] }, ORDER = Object.keys(STEPS);
