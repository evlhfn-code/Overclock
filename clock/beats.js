// Beat Tape, the rules. Every tape is a level: its song plays once to somebody who writes everything down (Ear), and the notes for the four lanes come out of that. Runs in Node without a screen.
import { Synth } from '../shared/audio.js';
import { rng } from '../shared/util.js';
import { clamp } from '../shared/num.js';
import { SONGS } from './sound.js';
import { SKINS } from './more.js';

// from: the first bar of the song that gets played. n: how many bars. sing: which voice is the melody. a, b: notes a second on each side
// up: how much louder the melody is here than in the game, because the player is the one who plays it
export const LEVELS = [
  { id: 't_beige', from: 4, n: 28, a: 1.35, b: 2.7, up: 1.9, sing: o => o.c === 2600 && o.d === 0.2 },
  { id: 't_wave', from: 4, n: 28, a: 1.5, b: 2.9, up: 2.3, sing: o => o.w === 'sine' && !!o.fm && o.d === 0.7 },
  { id: 't_rave', from: 8, n: 32, a: 2.35, b: 4.2, up: 1.7, sing: o => o.w === 'sawtooth' && o.d === 0.17 && o.q >= 5 },
  { id: 't_mind', from: 8, n: 24, a: 1.35, b: 2.8, up: 2.4, sing: o => o.w === 'square' && o.c === 1800 },
  { id: 't_noir', from: 8, n: 32, a: 1.6, b: 3, up: 0.95, sing: o => !!o.fm && o.fm[0] === 4.02 },
  { id: 't_drive', from: 4, n: 28, a: 1.45, b: 3, up: 1.3, sing: o => o.c === 3000 && o.d === 0.62 },
  { id: 't_lofi', from: 4, n: 20, a: 1.45, b: 2.7, up: 1.35, sing: o => o.w === 'triangle' && !!o.vib },
  { id: 't_chip', from: 8, n: 40, a: 2, b: 4.3, up: 1.45, sing: o => o.w === 'square' && o.c === 6500 },
  { id: 't_hold', from: 0, n: 32, a: 1.6, b: 3.1, up: 0.8, sing: o => !!o.vib && o.vib[1] === 15 },
  { id: 't_polka', from: 0, n: 32, a: 1.9, b: 3.7, up: 0.95, sing: o => o.w2 === 'square' && o.det === 11 },
  { id: 't_funk', from: 4, n: 28, a: 1.7, b: 3.6, up: 1.4, sing: o => o.w === 'sawtooth' && o.c === 500 && o.ce === 3200 },
  { id: 't_dub', from: 4, n: 20, a: 1.5, b: 2.9, up: 1.4, sing: o => !!o.vib && o.vib[1] === 22 },
  { id: 't_jungle', from: 8, n: 24, a: 1.6, b: 3.6, up: 2.2, sing: o => !!o.fm && o.d === 1.1 },
  { id: 't_trance', from: 8, n: 40, a: 1.9, b: 4.1, up: 1, sing: o => o.det === 17 },
  { id: 't_meow', from: 4, n: 28, a: 1.5, b: 3, up: 0.9, sing: o => (o.c === 600 && o.ce === 2800) || (!!o.vib && o.vib[1] === 24) },
  { id: 'arcade', from: 0, n: 36, a: 2, b: 4.4, up: 1.15, sing: o => o.w === 'square' && o.c === 5200 && o.d === 0.1 },
  { id: 'race', from: 0, n: 40, a: 2.1, b: 4.5, up: 0.9, sing: o => o.det === 12 && o.c === 4600 },
  { id: 'boss', from: 8, n: 40, a: 2.1, b: 4.6, up: 1.3, sing: o => o.w === 'square' && o.c === 4200 && o.d === 0.13 },
  { id: 'boss2', from: 4, n: 44, a: 2.3, b: 4.9, up: 1.2, sing: o => o.det === 12 && o.c === 3400 },
];
export const LEVEL = Object.fromEntries(LEVELS.map(l => [l.id, l]));
// Four songs that are on no tape of the case. They turn up in the rack once somebody has this many medals
export const BONUS = [
  { id: 'arcade', name: 'Insert Coin', v: ['#232a86', '#ffd23f', 138], need: 3 }, { id: 'race', name: 'Wrong Gear', v: ['#8a1f3d', '#ffb35a', 154], need: 12 },
  { id: 'boss', name: 'Do Not Panic', v: ['#3a1020', '#ff5a48', 146], need: 24 }, { id: 'boss2', name: 'Blue Screen', v: ['#0f2fb0', '#ffffff', 164], need: 40 },
];
// Everything in the rack, friendly songs first
export const RACK = LEVELS.map(l => { const d = SKINS.find(q => q.id === l.id) || BONUS.find(q => q.id === l.id); return { id: l.id, name: d.name, v: d.v, need: d.need || 0, from: d.from || 0, free: !!d.free, how: d.how || '', r: d.r || 0, bpm: SONGS[l.id].bpm, sec: Math.round((l.n * 240) / SONGS[l.id].bpm) }; });
// How far off a hit may be, in milliseconds: PERFECT, GREAT, OK. Side B wants it a little tighter
export const WIN = [[45, 90, 140], [38, 76, 120]], WORTH = [0, 60, 90, 100], CUPS = [70, 85, 95];
export const judge = (ms, side) => { const a = Math.abs(ms), k = WIN[side]; return a <= k[0] ? 3 : a <= k[1] ? 2 : a <= k[2] ? 1 : 0; };
export const cup = p => CUPS.filter(x => p >= x).length;
export const cups = hi => { let n = 0; for (const k in hi) if (LEVEL[k]) n += cup(hi[k][0]) + cup(hi[k][1]); return n; };
// Side B opens with silver on side A
export const flips = hi => !!hi && cup(hi[0]) > 1;
// Only what this version knows, and only numbers
export function knownTape(T) { for (const f of ['hi', 'fc']) { if (!T[f] || typeof T[f] !== 'object' || Array.isArray(T[f])) T[f] = {}; for (const k in T[f]) { const v = T[f][k]; if (!Object.prototype.hasOwnProperty.call(LEVEL, k) || (f === 'hi' ? !Array.isArray(v) : typeof v !== 'number')) delete T[f][k]; else if (f === 'hi') T.hi[k] = [0, 1].map(i => clamp(Math.floor(+v[i]) || 0, 0, 100)); } } for (const k of ['off', 'tap', 'n', 'pace']) if (typeof T[k] !== 'number' || !isFinite(T[k])) T[k] = k === 'pace' ? 1 : 0; T.off = clamp(T.off, -60, 260); T.tap = clamp(T.tap, -90, 90); T.pace = clamp(Math.round(T.pace), 0, 2); if (typeof T.last !== 'string') T.last = ''; T.side = T.side ? 1 : 0; }

// Sits where the synth sits and writes down what the song asks for
class Ear extends Synth {
  constructor() { super(); this.heatT = 0; this.flowT = 0; this.L = []; }
  put(k, o) { this.L.push({ k, t: o.t, v: o.v ?? 0.2, o }); }
  v(o) { this.put('v', o); }
  n(o) { this.put('n', o); }
  kick(t, v = 0.5) { this.put('kick', { t, v }); }
  snare(t, v = 0.2) { this.put('snare', { t, v }); }
  clap(t, v = 0.2) { this.put('snare', { t, v }); }
  hat(t, v = 0.07) { this.put('hat', { t, v }); }
  tick(t, v = 0.1) { this.put('tick', { t, v }); }
}
const mid = f => 69 + 12 * Math.log2(f / 440);
// One entry for every sixteenth of the level: who plays there, when exactly, and how high. eq: what the lights beside the tape get to see
export function listen(id) {
  const D = LEVEL[id], s = SONGS[id], q = 15 / s.bpm, S = new Ear(), out = []; S.song = s; S.scale = s.scale; S.root = s.root;
  for (let b = 0; b < D.n; b++) for (let i = 0; i < 16; i++) {
    const bar = D.from + b, ch = s.prog[bar % s.prog.length], k = b * 16 + i; S.chord = ch[1]; S.bass = ch[0]; S.L.length = 0; s.play(S, (k + (i % 2 ? s.swing || 0 : 0)) * q, i, bar, ch, q);
    const e = { k, i, kick: 0, snare: 0, hat: 0, lead: null, bass: null, stab: null, arp: null, x: 9e9, eq: new Float32Array(8) }, by = {};
    for (const c of S.L) {
      const x = c.t / q, o = c.o; if (c.k !== 'n') e.x = Math.min(e.x, x); if (c.k === 'n') { e.eq[o.f > 5000 ? 7 : o.f > 1800 ? 6 : 5] += c.v * 2; if (o.f < 3000 && c.v > 0.11 && o.d > 0.03 && o.d < 0.3) e.snare = Math.max(e.snare, c.v); continue; } if (c.k !== 'v') { if (c.k !== 'tick') e[c.k] = Math.max(e[c.k], c.v); e.eq[c.k === 'kick' ? 0 : c.k === 'snare' ? 5 : 7] += c.v * (c.k === 'kick' ? 1.8 : 3); continue; }
      const m = 69 + 12 * Math.log2(o.f / 440), n = { x, m, v: c.v, d: o.d || 0.2 }; e.eq[clamp(Math.round((m - 30) / 8), 0, 7)] += c.v * 3; if (D.sing(o)) { if (!e.lead) e.lead = n; else if (n.v > e.lead.v) e.lead = { ...n, x: e.lead.x }; } else if (x > k + 0.99 || n.d > 1.3 || (o.w === 'square' && o.c === 900)) continue; else if (m < 51 || (o.w === 'triangle' && c.v >= 0.2)) { if (!e.bass || n.v > e.bass.v) e.bass = n; } else (by[o.w + o.c + o.d] ||= []).push(n);
    }
    for (const L of Object.values(by)) { const n = L.reduce((a, n) => (n.v > a.v ? n : a)); if (new Set(L.map(n => n.m)).size > 2) e.stab = { x: L[0].x, m: Math.max(...L.map(n => n.m)), v: n.v * L.length, d: n.d }; else if (!e.arp || n.v > e.arp.v) e.arp = n; } for (let z = 0; z < 8; z++) e.eq[z] = Math.min(1, e.eq[z]); out.push(e);
  }
  return out;
}

// Which sixteenths become notes: the best way through the song. A note is worth more the more it matters, and a gap costs when it is too short for a thumb or long enough to yawn
// Every eight bars it starts calm and ends busy, so that a loop does not feel like one
const WAX = [1.12, 1.08, 1.04, 1, 1, 0.96, 0.92, 0.82], POS = [1.35, 0.3, 0.85, 0.3, 1.1, 0.3, 0.85, 0.3, 1.25, 0.3, 0.85, 0.3, 1.1, 0.3, 0.85, 0.3];
function pickNotes(E, side, q, want) {
  const N = E.length, w = new Float32Array(N), X = E.map(e => e.k), src = Array(N).fill(null); let last = null, next = N; const after = E.map(() => 0); for (let k = N - 1; k >= 0; k--) { after[k] = (next - k) * q; if (E[k].lead) next = k; }
  for (const e of E) {
    const i = e.i, on = i % 4 === 0, ring = last ? (e.k - last.k) * q < Math.min(0.9, last.lead.d) : false; let v = 0, s = null; if (e.lead) { s = 'lead'; v = side ? 2.6 + 0.4 * POS[i] : 2.3 * Math.max(POS[i], e.stab ? 0.8 : 0) + (after[e.k] > 0.6 ? 0.4 : 0); last = e; }
    else if (side) { for (const [n, a] of [['stab', 1.5], ['snare', 1], ['kick', 0.85], ['bass', 0.75], ['arp', i % 2 ? 0.35 : 0.7]]) if (e[n]) { if (a > v) { v = a; s = n; } else v += 0.12; } if (ring) v -= 0.35; }
    else if (on || (i % 2 === 0 && (e.stab || e.bass)) || (e.stab && e.stab.v > 0.12)) { for (const [n, a] of [['stab', 0.78], ['snare', 0.72], ['kick', 0.72], ['arp', 0.5], ['bass', 0.5]]) if (e[n]) { if (a > v) { v = a; s = n; } else v += 0.08; } if (s) v += on ? 0.25 : -0.15; if (ring) v -= 0.5; }
    w[e.k] = Math.max(0, v); src[e.k] = s; if (s) X[e.k] = s === 'kick' || s === 'snare' ? e.x : e[s].x;
  }
  // r: how many quick notes came right before. A run of four is the most two thumbs get. B: the best way to end on this sixteenth, P: where it came from
  const far = Math.ceil(3.4 / q), B = new Float64Array(N * 4), P = new Int32Array(N * 4), most = side ? 4 : 1;
  const go = c => {
    B.fill(-1e9); let top = -1e9, at = 0;
    for (let k = 0; k < N; k++) {
      if (!src[k]) continue; const bar = k >> 4, K = k * 4, v = w[k] - c * WAX[bar % 8] * (bar < 2 ? 1.35 : bar < 4 ? 1.15 : bar >= (N >> 4) - 4 ? 0.85 : 1); if (k * q < 2.6) { B[K] = v - k * q * 0.8; P[K] = -1; }
      for (let j = Math.max(0, k - far); j < k; j++) {
        if (!src[j]) continue; const d = (X[k] - X[j]) * q, J = j * 4; if (d < (side ? 0.098 : 0.26)) continue; const fast = side && d < 0.17, g = side ? (d > 0.8 ? (0.8 - d) * 2 : 0) : d < 0.42 ? (d - 0.42) * 5 : d > 1.25 ? (1.25 - d) * 1.5 : 0;
        for (let r = 0; r < (fast ? 3 : most); r++) { if (B[J + r] < -1e8) continue; const t = B[J + r] + (fast ? -0.35 - 0.55 * r - (0.17 - d) * 4 : g) + v, to = fast ? K + r + 1 : K; if (t > B[to]) { B[to] = t; P[to] = J + r; } }
      }
      const rest = Math.max(0, (N - k) * q - 1.2); for (let r = 0; r < most; r++) if (B[K + r] - rest > top) { top = B[K + r] - rest; at = K + r; }
    }
    const L = []; while (at >= 0) { L.push(at >> 2); at = P[at]; } return L.reverse();
  };
  let lo = -1, hi = 4, L = []; for (let n = 0; n < 14; n++) { const c = (lo + hi) / 2; L = go(c); if (L.length / (N * q) > want) lo = c; else hi = c; } return L.map(k => { const e = E[k], s = src[k], o = e.lead || e.stab || e.arp || e.bass; return { k, x: X[k], s, m: o ? o.m : 60, d: e.lead ? e.lead.d : 0, e, rest: after[k] }; });
}

// Lanes: up in the tune goes right, down goes left, the same note stays where it is. Of all the ways to do that, the one that is kindest to two thumbs
// Where the drums go when nothing else is playing: another place in every bar
const BEAT = [[0, 3], [1, 2], [0, 2], [1, 3]], WAYS = [[0], [1], [2], [3], [0, 2], [0, 3], [1, 2], [1, 3]], HAND = l => (l < 2 ? 1 : 2), MID = WAYS.map(a => (a[0] + a[a.length - 1]) / 2), HANDS = WAYS.map(a => a.reduce((x, l) => x | HAND(l), 0)), SHARE = WAYS.map(a => WAYS.map(b => a.filter(x => b.includes(x)).length));
// A state is what matters for the next note: where this one went (w), how often a lane came again (r, up to 3) and which hand is holding a long one (h)
function lanes(L, q, seed) {
  const R = rng(seed), n = L.length, from = new Int16Array(n * 96); let A = new Float64Array(96).fill(1e9), Z = new Float64Array(96), until = -1; const aim = L.map((o, i) => { const D = BEAT[(o.k >> 4) % 4]; if (o.s === 'kick') return D[0]; if (o.s === 'snare') return D[1]; let lo = 99, hi = 0; for (let j = Math.max(0, i - 9); j < Math.min(n, i + 10); j++) if (L[j].s === o.s) { lo = Math.min(lo, L[j].m); hi = Math.max(hi, L[j].m); } return hi - lo < 2.5 ? 1.5 : ((o.m - lo) / (hi - lo)) * 3; });
  for (let i = 0; i < n; i++) {
    const o = L[i], pr = L[i - 1], dt = pr ? (o.x - pr.x) * q : 9, busy = o.x < until, jit = [R(), R(), R(), R()], same = pr && pr.s === o.s && dt < 1.4, dm = same ? o.m - pr.m : 0, am = Math.abs(dm); Z.fill(1e9);
    for (let w = o.two ? 4 : 0; w < (o.two ? 8 : 4); w++) {
      const l = WAYS[w], own = 0.24 * (MID[w] - aim[i]) ** 2 + l.reduce((a, x) => a + jit[x] * 0.06, 0); for (let S = 0; S < (i ? 96 : 1); S++) {
        let c = (i ? A[S] : 0) + own, r = 0; if (c > 1e8) continue; const sw = (S / 12) | 0, sr = ((S / 3) | 0) % 4, sh = S % 3; if (i) {
          if (busy && sh & HANDS[w]) continue; const both = SHARE[w][sw], dl = MID[w] - MID[sw]; if (both) { if (dt < 0.17) continue; r = Math.min(3, sr + 1); c += (r > 2 ? 2.5 : r > 1 ? 0.9 : 0) + Math.max(0, 0.34 - dt) * 5; } else if (HANDS[w] & HANDS[sw]) c += Math.max(0, 0.3 - dt) * 9;
          if (same) { if (am < 0.5) c += dl ? 0.75 : 0; else c += (!dl ? 0.85 : dl > 0 === dm > 0 ? 0 : 1.7) + 0.16 * Math.abs(Math.abs(dl) - (am < 3.5 ? 1 : am < 7.5 ? 2 : 3)); } else if (both && dt < 0.6) c += 0.35;
        }
        const to = w * 12 + r * 3 + (o.n ? HAND(l[0]) : busy ? sh : 0); if (c < Z[to]) { Z[to] = c; from[i * 96 + to] = S; }
      }
    }
    const t = A; A = Z; Z = t; if (o.n) until = o.x + o.n + 0.1 / q;
  }
  let e = 0; for (let S = 1; S < 96; S++) if (A[S] < A[e]) e = S; for (let i = n - 1; i >= 0; i--) { L[i].w = WAYS[(e / 12) | 0]; e = from[i * 96 + e]; } return L;
}
const DONE = {};
// Listened to once and kept
export const ear = id => (DONE[id] ||= listen(id));
// The notes of one side of a tape. x: when, in sixteenths from the first beat. l: lane. n: how long to hold, 0 for a tap. m: pitch
export function chart(id, side) {
  const key = id + side; if (DONE[key]) return DONE[key]; const D = LEVEL[id], s = SONGS[id], q = 15 / s.bpm, E = ear(id), L = pickNotes(E, side, q, side ? D.b * 0.87 : D.a), end = D.n * 16;
  // Long notes: the melody rests, so the thumb may stay. Songs that never rest get one at the end of every fourth bar, and what is under it falls away
  const least = side ? 0.42 : 0.5, short = Math.max(1.6, 0.27 / q); let was = -99, i = 0; for (; i < L.length; i++) {
    const o = L[i], nx = L[i + 1], G = (nx ? nx.k : end) - o.k, len = Math.floor(Math.min(16, Math.min(side ? o.rest / q : G, G * (side ? 2.6 : 1)) - short)); o.n = 0; if (o.s !== 'lead' || o.k < 32 || o.k - was < (side ? 12 : 16)) continue;
    let busy = len * q < least; for (let j = i + 1; j < L.length && L[j].k < o.k + len + 1; j++) if ((L[j].k - L[j - 1].k) * q < 0.27 || L[j].s === 'lead') busy = true; if (!busy) { o.n = len; was = o.k; continue; }
    const p = o.k % 64; if (o.k - was < 52 || p < 54 || p > 58) continue; const to = o.k - p + 64, j = L.findIndex(z => z.k >= to); o.n = Math.floor(to - o.k - short); if (o.n * q < least - 0.06) { o.n = 0; continue; } L.splice(i + 1, (j < 0 ? L.length : j) - i - 1); was = o.k;
  }
  // Chords become two notes at once, one for each hand
  if (side) { let hold = -1; const score = o => (o.e.stab ? 2 : 0) + (o.k % 16 === 0 ? 1.4 : o.k % 8 === 0 ? 0.6 : 0) + (o.e.snare ? 0.7 : 0) + (o.e.kick > 0.3 ? 0.3 : 0), quota = Math.round(L.length * 0.16), C = []; L.forEach((o, i) => { if (o.k < hold) return; if (o.n) { hold = o.k + o.n + 1; return; } const a = i ? (o.k - L[i - 1].k) * q : 9, b = L[i + 1] ? (L[i + 1].k - o.k) * q : 9; if (Math.min(a, b) > (o.k % 16 ? 0.235 : 0.19) && score(o) > 1.3) C.push(o); }); const S = C.slice().sort((a, b) => score(b) - score(a) || a.k - b.k); let n = 0; for (const o of S) { if (n >= quota) break; if (C.some(p => p.two && Math.abs(p.k - o.k) * q < 0.44) || L.reduce((a, p) => a + (Math.abs(p.k - o.k) * q < 1 ? 1 + (p.two || 0) : 0), 0) > 10) continue; o.two = 1; n++; } }
  lanes(L, q, side + 7); const notes = []; for (const o of L) for (const l of o.w) notes.push({ x: o.x, l, n: o.n, m: o.m, s: o.s, two: o.w.length > 1 ? 1 : 0 });
  const long = {}; for (const n of notes) if (n.n) long[Math.floor(n.x + 0.01)] = n.n; return (DONE[key] = { id, side, q, bpm: s.bpm, end, notes, E, long });
}
