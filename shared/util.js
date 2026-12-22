import { Decimal } from './num.js';
// Fills a save with anything newer versions added, and turns stored strings back into big numbers.
export function merge(def, sv) {
  if (def instanceof Decimal) { try { const d = new Decimal(sv ?? def); return isNaN(d.mantissa) ? def : d; } catch { return def; } }
  if (Array.isArray(def)) { if (!Array.isArray(sv)) return def.slice(); return def.length ? Array.from({ length: Math.max(def.length, sv.length) }, (_, i) => (i < def.length ? merge(def[i], sv[i]) : sv[i])) : sv.slice(); }
  if (def && typeof def === 'object') {
    const o = {}; sv = sv && typeof sv === 'object' ? sv : {};
    for (const k in def) o[k] = merge(def[k], sv[k]);
    for (const k in sv) if (!(k in def)) o[k] = sv[k];
    return o;
  }
  if (typeof def === 'number') return typeof sv === 'number' && isFinite(sv) ? sv : def;
  if (sv === undefined) return def;
  return def === null || typeof sv === typeof def ? sv : def;
}
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const pick = (a, r = Math.random) => a[Math.floor(r() * a.length)];
export function shuffle(a, r = Math.random) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
export const TAU = Math.PI * 2;
