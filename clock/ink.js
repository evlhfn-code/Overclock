// Pen and ink for the Room: flat colors, dark outlines, a bit of hatching. All numbers are room units, about one point on a phone.
import { TAU } from '../shared/util.js';
export const INK = '#17191f';
const kept = new Map();
// SVG path data, parsed once. Only for shapes that never change
export const path = d => { if (typeof d !== 'string') return d; let p = kept.get(d); if (!p) kept.set(d, (p = new Path2D(d))); return p; };
const go = (c, k, l, ik) => { if (k) { c.fillStyle = k; c.fill(); } if (l) { c.lineWidth = l; c.strokeStyle = ik; c.stroke(); } };
export const S = (c, d, k, l = 3, ik = INK) => { const p = path(d); if (k) { c.fillStyle = k; c.fill(p); } if (l) { c.lineWidth = l; c.strokeStyle = ik; c.stroke(p); } };
export const box = (c, x, y, w, h, r, k, l = 3, ik = INK) => { c.beginPath(); c.roundRect(x, y, w, h, r); go(c, k, l, ik); };
export const oval = (c, x, y, a, b, k, l = 3, rot = 0, ik = INK) => { c.beginPath(); c.ellipse(x, y, Math.max(0, a), Math.max(0, b), rot, 0, TAU); go(c, k, l, ik); };
export const poly = (c, p, k, l = 3, ik = INK) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); go(c, k, l, ik); };
export const line = (c, p, k = INK, l = 2) => { c.beginPath(); for (let i = 0; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]); c.lineWidth = l; c.strokeStyle = k; c.stroke(); };
export const arc = (c, x, y, r, a, b, k = INK, l = 2) => { c.beginPath(); c.arc(x, y, r, a, b); c.lineWidth = l; c.strokeStyle = k; c.stroke(); };
export const within = (c, d, f) => { c.save(); c.clip(path(d)); f(); c.restore(); };
export const inBox = (c, x, y, w, h, r, f) => { c.save(); c.beginPath(); c.roundRect(x, y, w, h, r); c.clip(); f(); c.restore(); };
export const at = (c, x, y, rot, s, f) => { c.save(); c.translate(x, y); if (rot) c.rotate(rot); if (s !== 1) c.scale(s, s); f(); c.restore(); };
export const text = (c, s, x, y, z, k = INK, f = 'Permanent Marker', al = 'center', w = 400) => { c.font = `${w} ${z}px "${f}"`; c.textAlign = al; c.fillStyle = k; c.fillText(s, x, y); };
// The dark side of things
export const hatch = (c, x, y, w, h, gap = 7, k = 'rgba(23,25,31,.2)', l = 1.7) => { c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.beginPath(); for (let i = -h; i < w; i += gap) { c.moveTo(x + i, y + h); c.lineTo(x + i + h, y); } c.lineWidth = l; c.strokeStyle = k; c.stroke(); c.restore(); };
const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
export const mix = (a, b, t) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
export const dk = (k, t = 0.28) => mix(k, '#1b1433', t), lt = (k, t = 0.3) => mix(k, '#fff7e2', t);
const noise = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
export const wood = (c, x, y, w, h, k, r = 3, l = 3, up = false) => {
  box(c, x, y, w, h, r, k, 0); inBox(c, x, y, w, h, r, () => { c.strokeStyle = dk(k, 0.3); c.globalAlpha = 0.5; c.lineWidth = 1.5; const n = Math.max(2, Math.round((up ? w : h) / 9)); for (let i = 0; i < n; i++) { const o = (i + 0.3 + noise(x + i * 3.1 + y) * 0.5) * ((up ? w : h) / n), a = noise(i + x * 0.7) * 0.5, b = a + 0.2 + noise(i * 7 + y) * 0.5, q = 2.4 * Math.sin(i * 2.7 + x); c.beginPath(); if (up) { c.moveTo(x + o, y + h * a); c.quadraticCurveTo(x + o + q, y + h * (a + b) / 2, x + o, y + h * Math.min(1, b)); } else { c.moveTo(x + w * a, y + o); c.quadraticCurveTo(x + w * (a + b) / 2, y + o + q, x + w * Math.min(1, b), y + o); } c.stroke(); } c.globalAlpha = 1; });
  if (l) box(c, x, y, w, h, r, null, l);
};
export const shine = (c, d, k = 'rgba(255,255,255,.55)', l = 3) => { c.strokeStyle = k; c.lineWidth = l; c.stroke(path(d)); };
export const star = (c, x, y, r, k, l = 2, n = 5, q = 0.45) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, m = i % 2 ? r * q : r; c.lineTo(x + Math.cos(a) * m, y + Math.sin(a) * m); } c.closePath(); go(c, k, l, INK); };
export const heart = (c, x, y, z, k, l = 2) => { c.beginPath(); c.moveTo(x, y + z * 0.8); c.bezierCurveTo(x - z * 1.4, y - z * 0.2, x - z * 0.8, y - z, x, y - z * 0.4); c.bezierCurveTo(x + z * 0.8, y - z, x + z * 1.4, y - z * 0.2, x, y + z * 0.8); go(c, k, l, INK); };
export const pen = c => { c.lineJoin = c.lineCap = 'round'; };
