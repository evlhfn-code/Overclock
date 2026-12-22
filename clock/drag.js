// Drag Race: two computers on wheels, one straight road. You only change gear, and the right moment is always the first beat of the bar.
import { hap, hapNote, hapPattern } from '../shared/native.js';
import { clamp, lerp } from '../shared/num.js';
import { TAU } from '../shared/util.js';
import { glyph } from './art.js';
import { SKINS } from './more.js';
import { catHead } from './toys.js';
const R = Math.random, W = 440, K = 1.3, GO = 4, SHIFTS = 7, LEN = 1240;
// name, what is drawn on the back, colors, width, height, what it says before and after losing
const V = (name, g, c, d, w, h, hi, bye) => ({ name, g, c, d, w, h, hi, bye });
export const RIVALS = [
  V('Kev\'s Laptop', 'gfx', '#5aa9ff', '#2a5f9e', 1.12, 0.6, 'its fast i swear', 'it was updating'),
  V('Ruth\'s Recipe PC', 'pizza', '#f3b6cc', '#b4708a', 1, 0.95, 'I only use it for soup, dear.', 'Oh, well done, dear.'),
  V('Dale\'s Van', 'parts', '#efe9d6', '#a59a7b', 1.42, 1.05, 'theres a computer in it. somewhere', 'i stopped for gas'),
  V('The Printer', 'floppy', '#c9ccd4', '#7a7f8c', 1.3, 0.68, 'Out of cyan. Still faster than you.', 'Paper jam.'),
  V('Karen\'s Office PC', 'lock', '#98a1ae', '#555d69', 1, 1.05, 'Racing is against policy. Go.', 'I will be filing this.'),
  V('Microwave', 'heat', '#4b5160', '#262a33', 1.28, 0.74, 'Thirty seconds. On high.', 'Ding.'),
  V('Vending Machine', 'can', '#d6453d', '#86211c', 1, 1.34, 'Exact change only.', 'B4 is stuck.'),
  V('Robot Vacuum', 'fan', '#3c404b', '#1c1f26', 1.24, 0.42, 'I have eaten worse than you.', 'Returning to dock.'),
  V('Dial-Up Dragon', 'modem', '#4caf6a', '#22653a', 1.1, 1, 'SKREEEEEEEEE', 'skree.'),
  V('Computer 9', 'cup', '#ffb547', '#a3650f', 1, 1.08, 'It has not lost since 2009.', 'It is smiling. I think.'),
  V('Smart Fridge', 'cool', '#e8eef2', '#93a3ae', 1.04, 1.46, 'Your milk runs out before this race does.', 'The milk won.'),
  V('Self-Checkout', 'coin', '#5c7fd6', '#2b4486', 1, 1.2, 'Unexpected item in my lane.', 'Please wait for assistance.'),
  V('Night Bus', 'router', '#8a4cc0', '#4a2270', 1.5, 1.14, 'Next stop: second place.', 'This bus terminates here.'),
  V('Kev, but Serious', 'turbo', '#ff5a48', '#9c2115', 1.02, 1, 'i took my brothers pc', 'dont tell my brother'),
  V('Weather Station', 'sat', '#9fd4e6', '#4c8296', 1, 1.1, 'Ninety percent chance of me.', 'Cloudy.'),
  V('Cat in a Box', 'paw', '#c89a5a', '#80592a', 1.14, 0.72, 'mrrp', 'mrrp.'),
  V('Arcade Cabinet', 'joy', '#3aa0ff', '#17508a', 1, 1.44, 'Insert coin to lose.', 'CONTINUE? 9... 8...'),
  V('Dale\'s Good Van', 'volt', '#ff8a3c', '#a4460e', 1.42, 1.05, 'this ones fast. its also not mine', 'ok i have to give it back now'),
  V('Fallen Satellite', 'sat', '#d9dde6', '#7e8696', 1.2, 0.9, 'I was faster on the way down.', 'Losing signal.'),
  V('The Elevator', 'mirror', '#b9a36a', '#6b5a2c', 1.06, 1.5, 'Going up.', 'Going down.'),
  V('Data Center', 'raid', '#33424f', '#151d25', 1.5, 1.3, 'There are four thousand of us.', 'Somebody unplugged shard 12.'),
  V('Moon Rover', 'board', '#c9ccd4', '#74798a', 1.34, 0.82, 'Everything is lighter up there.', 'It is so heavy down here.'),
  V('Small Universe', 'quan', '#4b34a8', '#1d1150', 1.1, 1.1, 'what is a finish line', 'oh. that.'),
  V('You, From Tomorrow', 'cpu', null, null, 1, 1.02, 'i already know how this ends', 'see. told you'),
];
// The screen shader lights everything up a lot, so solid colors go in darker than they should look
const dim = (h, k = 0.7) => '#' + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const wrap = (s, n) => { const L = ['']; for (const w of s.split(' ')) { const l = L[L.length - 1]; if (l && (l + ' ' + w).length > n) L.push(w); else L[L.length - 1] = l ? l + ' ' + w : w; } return L; };
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect ? c.roundRect(x, y, w, h, r) : c.rect(x, y, w, h); };
const SIGNS = ['SLOW', 'NO BREAD', 'CAT CROSSING', 'VAN PARKING', 'FAN AHEAD', 'EXIT: YES', 'DO NOT SIGN', 'KM 1024', 'WET CABLES', 'BEIGE ZONE'];

// How good a tap was, from how far off it was in seconds
export const judge = e => { const a = Math.abs(e); return a < 0.062 ? 3 : a < 0.125 ? 2 : a < 0.24 ? 1 : 0; };
const PLUS = [-0.06, -0.02, 0.022, 0.05];
export const roll = (o, dt) => { const v = (70 + 46 * o.g) * o.m * (1 + 0.3 * o.mash) * (1 + (o.pull || 0)); o.v += (v - o.v) * Math.min(1, dt * (o.v < v ? 1.35 : 2.2)); o.x += (o.v / 3.6) * dt; o.mash = Math.max(0, o.mash - dt * 1.3); };
// Each rival changes gear a bit better than the one before
export const skill = n => clamp(n / (RIVALS.length - 1), 0, 1);
export const theirs = (n, r = R) => lerp(-0.022, 0.05, Math.pow(skill(n), 0.85)) + (r() - 0.5) * 0.02;
export const theirMash = n => lerp(0.2, 0.94, skill(n));

export const Drag = {
  i_drag() {
    const A = this.p, won = Math.min(RIVALS.length, A.hi.drag || 0), n = Math.min(won, RIVALS.length - 1), my = SKINS.find(k => k.id === this.g.s.p.look.case) || SKINS.find(k => k.id === 'putty'), car = () => ({ x: 0, v: 0, m: 1, g: 0, mash: 0, on: 0, fire: 0, end: 0 }), me = { c: my.v[0], d: my.v[2], g: 'cpu', w: 1, h: 1.02 }, o = RIVALS[n];
    this.score = won; this.over = null; this.won = false; this.r = { n, o: o.c ? o : { ...o, c: my.v[0], d: my.v[2] }, sk: me, me: car(), it: car(), ph: 'hi', pos: -9, per: 0.4, last: null, wait: 0, k: 1, from: 0, combo: 0, fs: 0, lamp: -1, res: [], q: 0, qt: 0, fin: 0 }; this.g.synth.rate = 1;
  },
  // Beats since the lights came on. The song keeps the time, so that the needle and the music never drift apart
  clockwork(dt) {
    const r = this.r, B = this.g.beat, [n, b, per] = B.now(), d = r.last === null ? 0 : n - r.last; r.last = n; r.per = per; r.wait += dt;
    if (r.ph === 'hi') { const S = this.g.synth, live = S.ctx && S.ctx.state === 'running' && S.song === this.song && S.beats && S.beats.length; if (r.wait > 2.1) { const k = live ? 4 - (S.beats[S.beats.length - 1][2] || 0) % 4 : 1; r.pos = (n - b) / per - k; while (r.pos > -0.4) r.pos -= 4; if (r.pos < -4) r.pos += 4; r.ph = 'race'; } return; }
    r.pos += (d < -0.05 || d > 0.4 ? dt : d) / per;
  },
  t_drag(dt) {
    const r = this.r, { me, it } = r, g = this.g, sf = g.sfx; this.clockwork(dt); r.qt = Math.max(0, r.qt - dt); me.fire = Math.max(0, me.fire - dt * 1.5); it.fire = Math.max(0, it.fire - dt * 1.5); if (r.ph === 'hi') { sf.engine(0.12, 0.05); return; }
    const p = r.pos, L = Math.floor(p); if (L > r.lamp && L >= 0 && L <= GO) { r.lamp = L; sf.lamp(L === GO); L === GO ? hapPattern([[0, 1, 0.7], [0.06, 0.8, 0.4]]) : hap(1, 0.8, 0); }
    if (p >= GO && !it.on) { it.on = 1; it.m += theirs(r.n); it.fire = 0.8; }
    if (!me.on && p > GO + 0.24 / r.per + 0.1) this.launch(0, 1); for (; r.ik === undefined ? (r.ik = 1) : r.ik <= SHIFTS && p >= GO + r.ik * 4; r.ik++) { it.g++; it.m += theirs(r.n); it.fire = 0.7; }
    if (me.on && r.k <= SHIFTS && p > GO + r.k * 4 + 1) this.shift(0, 1); if (r.ik > SHIFTS && it.on) it.mash = Math.max(it.mash, theirMash(r.n) * (0.94 + 0.06 * Math.sin(this.tt * 9)));
    it.pull = clamp((me.x - it.x) / 1000, -0.09, 0.2); for (const q of [me, it]) if (q.on) { roll(q, dt); if (!q.end && q.x >= LEN) { q.end = this.tt; if (q === me) { sf.cheer ? sf.cheer() : sf.coin(); this.shk = 1; this.spark(W / 2, this.H * 0.6, 60, ['#ffd23f', '#ff4fa3', '#7df9ff', '#fff'], 460, 9); hapNote(0); } if (r.fin === 0) r.fin = this.tt; } }
    const rp = this.rpm(); sf.engine(clamp(rp + (me.mash > 0 ? me.mash * 0.1 : 0), 0, 1.15), me.end ? 0.04 : 0.09); if (rp > 0.97 && me.on) this.shk = Math.max(this.shk, 0.18);
    if (r.fin && ((me.end && it.end) || this.tt - r.fin > 1.5)) this.finish();
  },
  rpm() { const r = this.r, p = r.pos; if (r.ph === 'hi') return 0.16 + 0.03 * Math.sin(this.tt * 20); if (!r.me.on) return p < 0 ? 0.18 : lerp(0.22, 0.88, Math.pow(clamp(p / GO, 0, 1), 0.85)) + Math.max(0, p - GO) * 0.12; if (r.k > SHIFTS) return 0.86 + 0.1 * r.me.mash + 0.02 * Math.sin(this.tt * 50); const T = GO + r.k * 4, u = (p - r.from) / Math.max(0.5, T - r.from); return lerp(0.24, 0.88, Math.pow(clamp(u, 0, 1), 0.85)) + Math.max(0, p - T) * 0.12; },
  d_drag() {
    const r = this.r, me = r.me, p = r.pos; if (r.ph !== 'race' || me.end) return;
    if (!me.on) { const e = (p - GO) * r.per; if (p < GO - 1.6) { this.g.sfx.blip(0); return; } if (e < -0.24) { if (r.fs) return; r.fs = 1; me.m -= 0.05; this.g.sfx.wrong(); hapNote(2); this.text('FALSE START', W / 2, this.H * 0.5, 54, '#ff6b5a'); this.shk = 0.6; return; } this.launch(judge(e), e); return; }
    if (r.k <= SHIFTS) { const T = GO + r.k * 4; if (p < T - 2.2) { this.g.sfx.blip(0); return; } const e = (p - T) * r.per; this.shift(judge(e), e); return; }
    me.mash = Math.min(1, me.mash + 0.155); me.fire = Math.max(me.fire, 0.45); this.shk = Math.max(this.shk, 0.22); this.g.sfx.blip(4 + (r.taps = (r.taps || 0) + 1) % 10); hap(4, 0.8, 0); this.spark(W * 0.29, this.H * 0.74, 5, ['#ffb52e', '#ff5a2e', '#fff3c0'], 260, 7);
  },
  k_drag(c, on, rep) { if (c === 'Space' && on && !rep) this.d_drag(); },
  launch(q, e) { const r = this.r; r.me.on = 1; r.from = r.pos; this.rate(q, e, q === 3 ? 'PERFECT START' : q === 2 ? 'GOOD START' : e > 0 ? 'SLEEPY' : 'JUMPY'); },
  shift(q, e) { const r = this.r; r.me.g++; r.k++; r.from = r.pos; this.rate(q, e, q === 3 ? 'PERFECT' : q === 2 ? 'GOOD' : e > 0 ? (q ? 'LATE' : 'REDLINED') : 'EARLY'); if (r.k > SHIFTS) this.text('MASH IT!', W / 2, this.H * 0.36, 78, '#ffd23f'); },
  rate(q, e, word) {
    const r = this.r, me = r.me, sf = this.g.sfx; r.combo = q === 3 ? r.combo + 1 : 0; me.m += PLUS[q] + (q === 3 ? 0.01 * Math.min(3, r.combo - 1) : 0); r.res.push(q); r.q = q; r.qt = 0.5; me.fire = [0, 0.3, 0.8, 1.25][q]; sf.shift(q); this.text(word + (r.combo > 1 ? ' ×' + r.combo : ''), W / 2, this.H * 0.5, [40, 40, 50, 62][q], ['#ff6b5a', '#8d8aa8', '#5fdc8c', '#ffd23f'][q]);
    if (q === 3) { this.shk = Math.max(this.shk, 0.55); hapPattern([[0, 1, 0.8], [0.05, 0.7, 1]]); this.spark(W * 0.29, this.H * 0.74, 34, ['#ffd23f', '#ff8a2e', '#fff3c0'], 420, 9); } else hap(q === 2 ? 2 : 3, 0.9, 0);
  },
  finish() {
    const r = this.r, { me, it, o, n } = r, win = me.end && (!it.end || me.end <= it.end), base = r.fin, tm = q => { if (q.end) return (q.end - r.go || 0); return null; }; void tm; void base; this.won = !!win; this.g.sfx.engine(0, 0);
    const gap = Math.abs(me.x - it.x), last = n >= RIVALS.length - 1, perf = r.res.filter(x => x === 3).length; if (win) this.score = Math.min(RIVALS.length, Math.max(this.score, n + 1));
    this.over = { win, t: win ? 'YOU WIN' : gap < 60 ? 'SO CLOSE' : gap < 300 ? 'BEATEN' : 'STILL LOADING', big: `${perf} OF ${r.res.length} PERFECT`, sub: `${o.name}: "${win ? o.bye : 'lol. again?'}"`.replace('lol. again?', n % 2 ? 'Again?' : 'lol. again?'), by: `${win ? 'BY' : 'MISSED BY'} ${gap < 1 ? 'A CABLE' : Math.round(gap) + ' METERS'}`, next: win && !last ? 'NEXT: ' + RIVALS[n + 1].name.toUpperCase() : '' }; this.end();
  },

  // --- what it looks like
  skyline() {
    const H = this.H, hy = Math.round(H * 0.4), cv = document.createElement('canvas'); cv.width = W * K; cv.height = hy * K; const c = cv.getContext('2d'); c.scale(K, K); const G = c.createLinearGradient(0, 0, 0, hy); [[0, '#0b0524'], [0.42, '#2c0e50'], [0.74, '#7d1f60'], [0.92, '#b04a48'], [1, '#c98a4a']].forEach(([k, v]) => G.addColorStop(k, v)); c.fillStyle = G; c.fillRect(0, 0, W, hy);
    let a = 7; const rnd = () => ((a = (a * 16807) % 2147483647) / 2147483647); c.fillStyle = '#fff'; for (let i = 0; i < 70; i++) { c.globalAlpha = 0.2 + rnd() * 0.7; const z = rnd() < 0.15 ? 3 : 1.6; c.fillRect(rnd() * W, rnd() * hy * 0.55, z, z); } c.globalAlpha = 1;
    const sy = hy - 52, sr = 104, S = c.createLinearGradient(0, sy - sr, 0, sy + sr); S.addColorStop(0, '#c98a3a'); S.addColorStop(0.4, '#c9583c'); S.addColorStop(1, '#a01f62'); c.save(); c.beginPath(); c.arc(W / 2, sy, sr, 0, TAU); c.clip(); c.fillStyle = S; for (let y = sy - sr, k = 0; y < hy; k++) { const on = k < 1 ? sr * 0.62 : 13 - k * 0.7, gap = k < 1 ? 4 : 4 + k * 1.2; c.fillRect(0, y, W, Math.max(4, on)); y += Math.max(4, on) + gap; } c.restore();
    this.win2 = []; for (const [col, n, lo, hi] of [['#4a1b66', 15, 34, 92], ['#1b0c38', 12, 20, 74]]) { let x = -14; for (let i = 0; i < n + 6 && x < W + 10; i++) { const w = 24 + rnd() * 26, h = lo + rnd() * (hi - lo) * (0.45 + Math.abs(x + w / 2 - W / 2) / W * 1.3); c.fillStyle = col; c.fillRect(x, hy - h, w, h); if (col === '#1b0c38') for (let q = hy - h + 7; q < hy - 7; q += 8) for (let u = x + 5; u < x + w - 6; u += 8) if (rnd() < 0.42) this.win2.push([u, q, rnd() < 0.5 ? '#ffd27a' : rnd() < 0.5 ? '#7df9ff' : '#ff8ad0', rnd() * 9]); x += w + rnd() * 7 - 1; } } this.sky = cv; this.skyH = H; this.hy = hy;
  },
  // A computer on wheels, seen from behind. y is where the wheels touch the road
  rig(c, x, y, s, q, t, v, o = {}) {
    const w = 100 * s * q.w, h = 104 * s * q.h, j = Math.sin(t * 47 + x) * 1.4 * s * Math.min(1, v / 120), b = o.fire || 0; if (s < 0.03) return; c.fillStyle = 'rgba(4,2,12,.5)'; c.beginPath(); c.ellipse(x, y, w * 0.68, 13 * s, 0, 0, TAU); c.fill();
    if (b > 0.02) for (const sd of [-0.27, 0.27]) for (const [l, z, col] of [[74, 15, '#ff4a1e'], [52, 10, '#ffa92e'], [28, 6, '#fff3c0']]) { const e = l * s * Math.min(1.25, b + 0.15) * (0.75 + R() * 0.4); c.fillStyle = col; c.beginPath(); c.moveTo(x + sd * w - z * s, y - 12 * s); c.quadraticCurveTo(x + sd * w - z * s * 0.7, y + e * 0.55, x + sd * w, y + e); c.quadraticCurveTo(x + sd * w + z * s * 0.7, y + e * 0.55, x + sd * w + z * s, y - 12 * s); c.fill(); }
    for (const sd of [-1, 1]) { const X = x + sd * (w / 2 - 2 * s) - 11 * s; c.fillStyle = '#0d0b14'; rr(c, X, y - 34 * s, 22 * s, 36 * s, 7 * s); c.fill(); c.fillStyle = '#4b4860'; const k = (t * v * 0.07) % 1; for (let i = 0; i < 4; i++) c.fillRect(X + 4 * s, y - 34 * s + ((i + k) % 4) * 9 * s, 14 * s, 2.4 * s); }
    const Y = y - h - 12 * s + j; c.fillStyle = dim(q.d); rr(c, x - w / 2, Y, w, h, 9 * s); c.fill(); c.fillStyle = dim(q.c); rr(c, x - w / 2, Y, w * 0.93, h * 0.95, 9 * s); c.fill(); c.fillStyle = 'rgba(255,255,255,.2)'; rr(c, x - w / 2 + 5 * s, Y + 4 * s, w * 0.8, 4 * s, 2 * s); c.fill();
    const z = Math.min(w * 0.62, h * 0.62); c.fillStyle = 'rgba(0,0,0,.4)'; rr(c, x - w * 0.37, Y + h * 0.13, w * 0.7, h * 0.52, 6 * s); c.fill(); c.save(); c.translate(x - w * 0.02, Y + h * 0.39); c.scale(z / 112, z / 112); glyph(c, q.g, '#d9cfb8', '#0d0a14', 9); c.restore();
    for (const sd of [-1, 1]) { const X = x + sd * w * 0.36 - 9 * s - w * 0.02, B = Y + h * 0.76; c.fillStyle = b > 0.3 ? '#ffd23f' : '#ff2f3f'; c.globalAlpha = 0.35; c.beginPath(); c.arc(X + 9 * s, B + 5 * s, 17 * s, 0, TAU); c.fill(); c.globalAlpha = 1; rr(c, X, B, 18 * s, 10 * s, 3 * s); c.fill(); }
    if (s > 0.35) { c.strokeStyle = '#1a1626'; c.lineWidth = 4 * s; c.lineCap = 'round'; const a = Math.sin(t * 11 + x) * 9 * s; c.beginPath(); c.moveTo(x + w * 0.1, Y + h * 0.86); c.bezierCurveTo(x + w * 0.16, y, x + w * 0.06 + a, y + 8 * s, x + w * 0.16 + a * 1.6, y + (16 + v * 0.05) * s); c.stroke(); c.fillStyle = '#ffd23f'; c.fillRect(x + w * 0.16 + a * 1.6 - 5 * s, y + (13 + v * 0.05) * s, 10 * s, 9 * s); }
    if (o.cat) { const k = 0.34 * s; c.save(); c.translate(x - 85 * k + Math.sin(t * 5) * 2 * s, Y - 128 * k); c.scale(k, k); catHead(c, 170, 170, o.cat === 2 ? 2 : 1); c.restore(); }
  },
  p_drag(c, t) {
    const r = this.r, { me, it, o } = r, H = this.H; if (!this.sky || Math.abs(this.skyH - H) > 1) this.skyline(); const hy = this.hy, D = H - hy, bob = Math.sin(t * 31) * Math.min(1.6, me.v / 220), y0 = hy + bob; c.drawImage(this.sky, 0, bob, W, hy + 1); for (const q of this.win2) if ((t * 0.7 + q[3]) % 5 < 4.2) { c.fillStyle = q[2]; c.fillRect(q[0], q[1] + bob, 3.4, 3.4); }
    const hw = y => 6 + 236 * (y - y0) / D, wp = y => (D / Math.max(1.5, y - y0)) * 9 - 9 + me.x, N = 58; let py = y0; for (let i = 1; i <= N; i++) { const y = y0 + (H - y0 + 2) * Math.pow(i / N, 1.75), m = (py + y) / 2, w = hw(m), q = Math.floor(wp(m) / 8), e = ((q % 2) + 2) % 2, dh = y - py + 1; c.fillStyle = e ? '#23103f' : '#2c1550'; c.fillRect(0, py, W, dh); c.fillStyle = e ? '#ff4fa3' : '#fff0fa'; c.fillRect(W / 2 - w * 1.07, py, w * 2.14, dh); c.fillStyle = e ? '#191528' : '#1e1a30'; c.fillRect(W / 2 - w, py, w * 2, dh); if (e) { c.fillStyle = '#ffe27a'; c.fillRect(W / 2 - w * 0.014 - 0.5, py, w * 0.028 + 1, dh); } const L = wp(m); for (const [at, z] of [[4, 3], [LEN + 4, 9]]) if (Math.abs(L - at) < z) for (let k = 0; k < 12; k++) { c.fillStyle = (k + Math.floor((L - at + 90) / 3)) % 2 ? '#fff' : '#0c0a14'; c.fillRect(W / 2 - w + k * w / 6, py, w / 6 + 1, dh); } py = y; }
    // roadside, rival and player, far to near
    const Z = x => 1 + (x - me.x + 9 - 9) / 9, at = z => y0 + D / z, L = [], zm = D / (H * 0.73 - y0), sp = 26, k0 = Math.floor(me.x / sp); for (let i = k0; i < k0 + 9; i++) { const z = Z(i * sp + 14); if (z > 0.9 && z < 26) L.push([z, () => { const y = at(z), s = 1 / z, w = hw(y); for (const sd of [-1, 1]) { const x = W / 2 + sd * (w * 1.07 + 34 * s); if (i % 4 === 1 && sd === (i % 8 === 1 ? 1 : -1)) { c.fillStyle = '#0d0918'; c.fillRect(x - 3 * s, y - 112 * s, 6 * s, 112 * s); c.fillStyle = '#b98d1c'; rr(c, x - 116 * s, y - 206 * s, 232 * s, 100 * s, 9 * s); c.fill(); c.strokeStyle = '#1b1022'; c.lineWidth = 5 * s; rr(c, x - 107 * s, y - 197 * s, 214 * s, 82 * s, 6 * s); c.stroke(); c.fillStyle = '#1b1022'; c.textAlign = 'center'; const T = SIGNS[((i >> 2) % SIGNS.length + SIGNS.length) % SIGNS.length]; if (s > 0.12) { const z = Math.min(78, 460 / T.length); c.font = z * s + 'px VT323'; c.fillText(T, x, y - (156 - z * 0.3) * s); } } else { c.fillStyle = '#120b22'; c.fillRect(x - 3 * s, y - 210 * s, 6 * s, 210 * s); c.fillRect(x - (sd > 0 ? 46 : 0) * s, y - 210 * s, 46 * s, 6 * s); const X = x - sd * 44 * s; c.globalAlpha = 0.3; c.fillStyle = i % 2 ? '#7df9ff' : '#ff9ce0'; c.beginPath(); c.arc(X, y - 200 * s, 30 * s, 0, TAU); c.fill(); c.globalAlpha = 1; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(X, y - 200 * s, 9 * s, 0, TAU); c.fill(); } } }]); }
    const zi = zm + (it.x - me.x) / (it.x > me.x ? 42 : 60); if (zi > 0.5) L.push([zi, () => { const y = at(zi); if (y < H + 200) this.rig(c, W / 2 + hw(y) * 0.5, y, 1.05 * zm / zi, o, t + 1, it.v, { fire: it.fire + it.mash * 0.5, cat: o.g === 'paw' ? 1 : 0 }); }]); L.push([zm - 0.001, () => this.rig(c, W / 2 - hw(at(zm)) * 0.5 + (r.k > SHIFTS ? (R() - 0.5) * 4 * me.mash : 0), at(zm), 1.05, r.sk, t, me.v, { fire: me.fire + me.mash * 0.4, cat: this.g.s.p.cat.got ? (me.mash > 0.3 || r.q === 3 && r.qt > 0 ? 2 : 1) : 0 })]); L.sort((a, b) => b[0] - a[0]).forEach(q => q[1]());
    if (me.v > 90) { c.strokeStyle = '#ffffff'; const a = clamp((me.v - 90) / 420, 0, 0.5) + me.mash * 0.2; for (let i = 0; i < 16; i++) { const g = R() * TAU, r0 = 150 + R() * 120, l = 40 + 120 * R() * (me.v / 300); c.globalAlpha = a * R(); c.lineWidth = 1 + R() * 2; c.beginPath(); c.moveTo(W / 2 + Math.cos(g) * r0, y0 + Math.sin(g) * r0 * 1.3); c.lineTo(W / 2 + Math.cos(g) * (r0 + l), y0 + Math.sin(g) * (r0 + l) * 1.3); c.stroke(); } c.globalAlpha = 1; }
    const T = (s, x, y, z, k, al = 'center') => { c.textAlign = al; c.font = z + 'px VT323'; c.fillStyle = 'rgba(6,3,16,.75)'; c.fillText(s, x + z * 0.05, y + z * 0.06); c.fillStyle = k; c.fillText(s, x, y); };
    if (this.st !== 'play') { c.textAlign = 'left'; return; }
    // where everybody is
    const y1 = this.top + 34, x0 = 34, x1 = W - 34, mk = (q, col, dy) => { const X = lerp(x0, x1, clamp(q.x / LEN, 0, 1)); c.fillStyle = '#0c0818'; c.beginPath(); c.arc(X, y1 + dy, 11, 0, TAU); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(X, y1 + dy, 8, 0, TAU); c.fill(); }; c.fillStyle = 'rgba(8,4,20,.7)'; rr(c, x0 - 10, y1 - 5, x1 - x0 + 20, 10, 5); c.fill(); for (let k = 0; k < 8; k++) { c.fillStyle = k % 2 ? '#fff' : '#111'; c.fillRect(x1 + (k >> 2) * 4, y1 - 8 + (k % 4) * 4, 4, 4); } mk(it, o.c, -7); mk(me, '#ffd23f', 7);
    // gauge
    const rp = clamp(this.rpm(), 0, 1.06), cx = W / 2, cy = H - 96, Q = 104, A0 = Math.PI * 0.82, A1 = Math.PI * 2.18, an = k => lerp(A0, A1, k), T0 = me.on ? GO + r.k * 4 : GO, from = me.on ? r.from : 0, f = e => { const u = (T0 + e / r.per - from) / Math.max(0.5, T0 - from); return u <= 1 ? lerp(me.on ? 0.24 : 0.22, 0.88, Math.pow(clamp(u, 0, 1), 0.85)) : 0.88 + (e / r.per) * 0.12; }, mash = r.k > SHIFTS, e = (r.pos - T0) * r.per, hot = !mash && r.ph === 'race' ? judge(e) : 0;
    c.fillStyle = 'rgba(9,5,22,.86)'; c.beginPath(); c.arc(cx, cy, Q + 17, 0, TAU); c.fill(); c.lineCap = 'butt'; c.lineWidth = 15; c.strokeStyle = '#2e2650'; c.beginPath(); c.arc(cx, cy, Q, A0, A1); c.stroke(); c.strokeStyle = '#ff3d4e'; c.beginPath(); c.arc(cx, cy, Q, an(0.95), A1); c.stroke(); if (!mash) { c.strokeStyle = '#2fae62'; c.beginPath(); c.arc(cx, cy, Q, an(f(-0.125)), an(Math.max(f(0.125), f(-0.125) + 0.03))); c.stroke(); c.strokeStyle = hot === 3 ? '#ffffff' : '#ffd23f'; c.beginPath(); c.arc(cx, cy, Q, an(f(-0.062)), an(Math.max(f(0.062), f(-0.062) + 0.016))); c.stroke(); } if (hot > 1) { c.globalAlpha = 0.5; c.lineWidth = 6; c.strokeStyle = hot === 3 ? '#ffd23f' : '#5fdc8c'; c.beginPath(); c.arc(cx, cy, Q + 16, 0, TAU); c.stroke(); c.globalAlpha = 1; }
    c.fillStyle = '#8d86b8'; for (let i = 0; i <= 8; i++) { const a = an(i / 8); c.fillRect(cx + Math.cos(a) * (Q - 18) - 1.5, cy + Math.sin(a) * (Q - 18) - 1.5, 3, 3); } const na = an(rp) + (rp > 0.96 ? (R() - 0.5) * 0.05 : 0); c.strokeStyle = '#ff6b5a'; c.lineWidth = 6; c.lineCap = 'round'; c.beginPath(); c.moveTo(cx + Math.cos(na) * 34, cy + Math.sin(na) * 34); c.lineTo(cx + Math.cos(na) * (Q + 3), cy + Math.sin(na) * (Q + 3)); c.stroke(); T(mash ? '!!' : me.on ? String(me.g + 1) : 'N', cx, cy + 16, 64, r.qt > 0 && r.q > 1 ? '#ffd23f' : '#fff3d6'); T(Math.round(me.v) + ' KM/H', cx, cy + 62, 30, '#b9b2e0');
    if (it.on && it.x < me.x - 9 && !me.end) { rr(c, W - 142, H * 0.64, 130, 46, 8); c.fillStyle = 'rgba(8,4,20,.7)'; c.fill(); T(Math.round(me.x - it.x) + ' M BEHIND', W - 77, H * 0.64 + 30, 24, dim(o.c, 1)); }
    if (r.ph === 'hi') { const k = clamp(this.tt * 3, 0, 1), y = this.top + 100; c.fillStyle = 'rgba(8,4,20,.66)'; c.fillRect(0, y - 40, W, 176 * k); T(`RIVAL ${r.n + 1} OF ${RIVALS.length}`, W / 2, y, 32, '#ffd23f'); T(o.name.toUpperCase(), W / 2, y + 48, Math.min(60, 760 / Math.max(10, o.name.length)) * k, '#ffffff'); wrap(`"${o.hi}"`, 30).forEach((q, i) => T(q, W / 2, y + 88 + i * 30, 32, '#ffc9ea')); }
    else if (r.pos < GO + 1.6) { const y = this.top + 104; rr(c, W / 2 - 112, y - 30, 224, 60, 14); c.fillStyle = 'rgba(8,5,20,.88)'; c.fill(); for (let i = 0; i < 4; i++) { const go = r.pos >= GO, on = go || r.pos >= i; c.fillStyle = go ? '#4dff88' : on ? '#ff3d2e' : '#33294f'; c.beginPath(); c.arc(W / 2 + (i - 1.5) * 52, y, 19, 0, TAU); c.fill(); if (on) { c.globalAlpha = 0.3; c.beginPath(); c.arc(W / 2 + (i - 1.5) * 52, y, 29, 0, TAU); c.fill(); c.globalAlpha = 1; } } if (r.pos >= GO) { c.fillStyle = 'rgba(8,4,20,.66)'; rr(c, W / 2 - 84, y + 36, 168, 72, 10); c.fill(); T('GO!', W / 2, y + 92, 80, '#4dff88'); } else { c.fillStyle = 'rgba(8,4,20,.66)'; rr(c, 34, y + 38, W - 68, 42, 8); c.fill(); T(this.hand('TAP WHEN THEY TURN GREEN'), W / 2, y + 68, 32, '#fff3d6'); } }
    else if (!mash && r.n < 2 && r.k < 4 && r.pos > GO + r.k * 4 - 2.2) T(hot > 1 ? 'NOW' : this.hand('TAP ON GREEN'), W / 2, cy - Q - 34, 38, hot > 1 ? '#ffd23f' : '#fff3d6'); else if (mash && !me.end) T('MASH IT!', W / 2, cy - Q - 34, 46 + 5 * Math.sin(t * 24), '#ffd23f'); c.textAlign = 'left'; c.lineCap = 'butt';
  },
};
