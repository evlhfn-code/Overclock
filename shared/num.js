import Decimal from 'break_infinity.js';
export const D = x => (x instanceof Decimal ? x : new Decimal(x));
export { Decimal };
export const ZERO = new Decimal(0), ONE = new Decimal(1);
export const p10 = x => (x < 300 && x > -300 ? new Decimal(Math.pow(10, x)) : Decimal.pow10(x));
export const lg = d => (d.mantissa <= 0 ? -Infinity : d.log10());
export const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

const SUF = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'].map(x => (x.length > 1 ? '\u00a0' + x : x)); // a hard space keeps "6.33 Sx" readable
export const cfg = { notation: 'short' };
const fl = (v, n) => { const k = 10 ** n; return (Math.floor(v * k + 1e-7) / k).toFixed(n); };
const sig = (v, p) => (v >= 100 ? fl(v, 0) : v >= 10 ? fl(v, Math.min(1, p)) : fl(v, Math.min(2, p)));
export function fmt(d, small) {
  if (typeof d === 'number') { if (!isFinite(d)) return '∞'; if (Math.abs(d) < 1e15) return fmtN(d, small); d = new Decimal(d); }
  if (d.exponent < 15) return fmtN(d.toNumber(), small);
  const e = d.exponent;
  if (cfg.notation === 'short' && e < 36) { const k = Math.floor(e / 3); return sig(d.mantissa * Math.pow(10, e - k * 3), 2) + SUF[k]; }
  if (cfg.notation === 'eng') { const k = Math.floor(e / 3) * 3; return sig(d.mantissa * Math.pow(10, e - k), 2) + 'e' + k; }
  return (e >= 1e5 ? '' : (Math.floor(d.mantissa * 100) / 100).toFixed(2)) + 'e' + (e >= 1e4 ? fmtInt(e) : e);
}
const fmtInt = n => String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function fmtN(n, small) {
  if (n < 0) return '-' + fmtN(-n, small);
  if (n < 1000) { if (small || (n < 10 && n % 1 > 0.004)) return trim(n.toFixed(n < 10 ? 2 : 1)); return fmtInt(n + 1e-6); }
  if (cfg.notation === 'short') { if (n < 1e5) return fmtInt(n); let k = Math.floor(Math.log10(n) / 3 + 1e-9); if (n < Math.pow(1000, k)) k--; return sig(n / Math.pow(1000, k), 2) + SUF[k]; }
  if (n < 1e6) return fmtInt(n);
  const e = Math.floor(Math.log10(n) + 1e-9);
  if (cfg.notation === 'eng') { const k = Math.floor(e / 3) * 3; return sig(n / Math.pow(10, k), 2) + 'e' + k; }
  return (Math.floor(n / Math.pow(10, e) * 100 + 1e-6) / 100).toFixed(2) + 'e' + e;
}
export const trim = s => (s.includes('.') ? s.replace(/\.?0+$/, '') : s);
export const pct = (x, p = 0) => trim((x * 100).toFixed(p)) + '%';
export function time(s) {
  s = Math.max(0, s);
  if (s < 60) return (s < 10 ? trim(s.toFixed(1)) : Math.floor(s)) + 's';
  if (s < 3600) return Math.floor(s / 60) + 'm ' + Math.floor(s % 60) + 's';
  if (s < 86400) return Math.floor(s / 3600) + 'h ' + Math.floor((s % 3600) / 60) + 'm';
  return Math.floor(s / 86400) + 'd ' + Math.floor((s % 86400) / 3600) + 'h';
}
// Geometric price list, worked in log10 so it holds at any size. Returns how many can be bought and what they cost.
export function bulk(have, base, g, owned, max, want = Infinity) {
  const lb = Math.log10(base), lr = Math.log10(g), room = Math.min(want, max - owned);
  if (room <= 0) return { n: 0, cost: ZERO };
  have = have.mul(1.000000001); // forgive rounding on an exact price
  const first = p10(lb + lr * owned);
  let n;
  if (want === Infinity || room > 1) {
    if (have.lt(first)) n = 0;
    else {
      const ratio = lg(have) - (lb + lr * owned); // sum = first*(g^n-1)/(g-1)
      const y = ratio + Math.log10(g - 1);
      n = Math.floor((y > 15 ? y : Math.log10(1 + Math.pow(10, y))) / lr + 1e-9);
      n = Math.max(1, Math.min(n, room));
    }
  } else n = have.gte(first) ? 1 : 0;
  const k = want === Infinity ? Math.max(1, n) : room;
  const cost = first.mul(p10(lr * k).sub(1)).div(g - 1);
  return { n: want === Infinity ? n : (have.gte(cost) ? k : 0), show: k, cost };
}
// The same for a price list that gets steeper after n0 levels: the step from one price to the next grows by its own size every n1 levels.
// Up to n0 it is exactly bulk(), so nothing changes for small numbers.
export function bulkQ(have, base, g, owned, max, want = Infinity, n0 = 400, n1 = 400) {
  const lb = Math.log10(base), lr = Math.log10(g), top = Math.min(max, want === Infinity ? 1e15 : owned + want); if (top <= owned) return { n: 0, cost: ZERO };
  const price = n => { const x = Math.max(0, n - n0); return lb + lr * n + (lr * x * x) / (2 * n1); };
  if (want === Infinity) { if (lg(have) <= price(n0) || owned + 1 > n0 * 1e9) { const r = bulk(have, base, g, owned, Math.min(max, n0)); if (owned < n0) return r; } } else if (owned + want <= n0) return bulk(have, base, g, owned, max, want);
  // log10 of everything from level a up to and without level b, seen from the last price
  const sum = (a, b) => { const z = price(b - 1); let t = 0; for (let i = b - 1; i >= a; i--) { const q = Math.pow(10, price(i) - z); t += q; if (q < 1e-9 * t) break; } return z + Math.log10(t); };
  const H = lg(have) + 1e-9;
  if (want !== Infinity) { const c = sum(owned, top); return { n: H >= c ? top - owned : 0, show: top - owned, cost: p10(c) }; }
  if (H < price(owned)) return { n: 0, show: 1, cost: p10(price(owned)) };
  let lo = owned + 1, hi = Math.min(top, Math.max(owned + 1, Math.ceil(n0 + n1 * (Math.sqrt(1 + (2 * Math.max(0, (H - lb) / lr - n0)) / n1) - 1)) + 2)); while (lo < hi) { const m = Math.ceil((lo + hi) / 2); if (sum(owned, m) <= H) lo = m; else hi = m - 1; }
  const k = lo - owned, c = sum(owned, lo); return { n: k, show: k, cost: p10(c) };
}
