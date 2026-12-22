import { p10, fmt, trim } from './num.js';
// Every bonus in a game is data: [key, op, value]. Ops: 'x' multiplies per level, '+' adds a percentage per level
// (and multiplies with other sources), 'a' adds flat, '^' adds to an exponent.
export class Fx {
  constructor(keys) { this.keys = keys; this.v = {}; this.reset(); }
  reset() { for (const k in this.keys) this.v[k] = this.keys[k].base ?? 0; }
  add(list, lvl, scale = 1) {
    if (!lvl) return;
    for (const [k, op, val] of list) {
      if (op === 'x') this.v[k] += Math.log10(val) * lvl * scale;
      else if (op === '+') this.v[k] += Math.log10(1 + val * lvl * scale);
      else this.v[k] += val * lvl * scale;
    }
  }
  addLog(k, x) { this.v[k] += x; }
  // Multiplier keys come back as Decimal, everything else as a number.
  mul(k) { return p10(this.v[k]); }
  num(k) { return this.keys[k].mult ? Math.pow(10, Math.min(300, this.v[k])) : this.v[k]; }
}
const unit = (key, x) => { const u = key.unit || ''; return u === '%' ? trim((x * 100).toFixed(1)) + '%' : trim(x.toFixed(3)) + u; };
export function fxText(keys, list, lvl, scale = 1) {
  return list.map(([k, op, val]) => {
    const K = keys[k];
    if (op === 'x') { const l = Math.log10(val) * lvl * scale; return `${K.name} ×${fmt(p10(l), l < 2)}`; }
    if (op === '+') { const v = val * lvl * scale; return `${K.name} ${v < 0 ? '−' : '+'}${fmt(Math.abs(v) * 100, Math.abs(v) < 1)}%`; }
    if (op === '^') return `${K.name} ^${trim((1 + val * lvl * scale).toFixed(4))}`;
    const v = val * lvl * scale; return `${K.name} ${v < 0 ? '−' : '+'}${unit(K, Math.abs(v))}`;
  }).join(', ');
}
