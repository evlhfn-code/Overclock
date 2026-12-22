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
