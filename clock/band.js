// The band: every instrument the songs share, and the two layers that heat and Flow add on top.
import { mtof, phrase, hits } from '../shared/audio.js';
export const min = [0, 3, 5, 7, 10], dor = [0, 2, 3, 5, 7, 9, 10], maj = [0, 2, 4, 7, 9];
export const sq = (S, t, m, v, d = 0.14, p = 0, c = 3200) => S.v({ t, f: mtof(m), w: 'square', d, v: v * 0.5, c, ce: c * 0.4, m: 1, rv: 0.16, dl: 0.22, p });
export const tri = (S, t, m, v, d = 0.2) => { S.v({ t, f: mtof(m), w: 'triangle', d, v, m: 1 }); S.v({ t, f: mtof(m) * 2, w: 'square', d: d * 0.5, v: v * 0.1, c: 900, m: 1 }); };
export const acid = (S, t, m, v, h, slide) => S.v({ t, f: mtof(m), fe: slide ? mtof(m + 12) : undefined, ft2: 0.1, w: 'sawtooth', d: 0.17, v: v * 0.6, c: 300 + 2600 * h, ce: 160 + 300 * h, q: 5 + 9 * h, m: 1, dl: 0.12 });
export const fm = (S, t, m, v, d = 0.9, p = 0) => S.v({ t, f: mtof(m), w: 'sine', fm: [2.01, 1.6, 0.3], d, v: v * 0.55, m: 1, rv: 0.5, dl: 0.25, p });
export const pad = (S, t, ch, v, d, c) => ch.forEach((m, i) => S.v({ t, f: mtof(m), w: 'sawtooth', det: 11, a: d * 0.2, d: d * 0.92, s: 0.9, r: d * 0.4, v: v * 0.15, c, ce: c * 1.4, m: 1, rv: 0.45, p: i * 0.5 - 0.75 }));
const mel = {}; export const tune = (k, bar, dens, len = 16) => { const s = Math.floor(bar / 8), f = bar % 4 === 3 ? 'b' : bar % 4 === 1 ? 'c' : 'a', K = k + s + f; return (mel[K] ||= phrase((k.length * 6133 + s * 7927 + (f === 'a' ? 3 : f === 'b' ? 5003 : 9001)) % 2147483646 + 1, len, dens)); };
// The hotter the chip, the busier every song gets: S.heatT runs 0 to 1.
export const hotLayer = (S, t, i, ch) => { const h = S.heatT || 0; if (h > 0.62 && i % 2 === 1) S.hat(t, 0.03 + 0.05 * (h - 0.6) * 2.5); if (h > 0.8) { if (i % 4 === 2) S.hat(t, 0.06, true); acid(S, t, ch[(i * 3) % ch.length] - 24, 0.13 * (h - 0.74) * 4, h, i % 8 === 7); } if (S.turboOn) { if (i % 4 === 0) S.kick(t, 0.46); sq(S, t, ch[[0, 2, 1, 3][i % 4]] + 12 + (i % 8 > 3 ? 12 : 0), 0.1, 0.07, i % 2 ? 0.6 : -0.6, 5200); } };
// Flow adds players to the band: a shaker, then an arpeggio, then stabs, then everything at once.
export const flowLayer = (S, t, i, bar, ch) => {
  const f = S.flowT || 0; if (f > 0.14 && i % 2 === 0) S.n({ t, d: 0.03, v: 0.018 + 0.03 * f, f: 6800, m: 1, p: i % 4 ? 0.5 : -0.5 }); if (f > 0.3) { const n = ch[[0, 1, 2, 3, 2, 1, 2, 3, 0, 2, 1, 3, 2, 3, 1, 2][i]] + 12 + (bar % 2 && i > 7 ? 12 : 0); sq(S, t, n, 0.035 + 0.075 * (f - 0.3), 0.07, i % 2 ? 0.75 : -0.75, 2200 + 4200 * f); }
  if (f > 0.5 && (i === 2 || i === 6 || i === 11 || i === 14)) ch.forEach((m, k) => S.v({ t, f: mtof(m), w: 'sawtooth', det: 14, c: 900 + 2600 * f, ce: 500, d: 0.13, v: 0.035 * f, m: 1, rv: 0.25, p: k * 0.5 - 0.75 })); if (f > 0.68 && i % 4 === 0) S.kick(t, 0.2 + 0.16 * f); if (f > 0.84 && i % 4 === 2) S.clap(t, 0.05);
  if (S.fever) { if (i % 2 === 0) S.hat(t, 0.07, i % 4 === 2); if (i % 4 === 0) S.kick(t, 0.5); if (i === 4 || i === 12) S.clap(t, 0.16); if (i === 0) ch.forEach((m, k) => S.v({ t, f: mtof(m + 12), w: 'sawtooth', det: 18, c: 5200, ce: 2200, a: 0.02, d: 1.5, s: 0.7, r: 0.4, v: 0.05, m: 1, rv: 0.6, p: k * 0.6 - 0.9 })); sq(S, t, ch[(i * 5 + bar) % ch.length] + 24, 0.07, 0.06, Math.sin(i) * 0.8, 7000); }
};
void hits;
