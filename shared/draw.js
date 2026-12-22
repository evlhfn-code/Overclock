// Shared vector helpers. Everything is drawn in a -50..50 box and lit from the top left.
export const INK = '#23122e';
const T = Math.PI * 2;
export const P = d => new Path2D(d);
export const C = (x, y, r) => { const p = new Path2D(); p.arc(x, y, r, 0, T); return p; };
export const E = (x, y, a, b, r = 0) => { const p = new Path2D(); p.ellipse(x, y, a, b, r, 0, T); return p; };
export const R = (x, y, w, h, r = 0) => { const p = new Path2D(); r = Math.min(r, w / 2, h / 2); p.moveTo(x + r, y); p.arcTo(x + w, y, x + w, y + h, r); p.arcTo(x + w, y + h, x, y + h, r); p.arcTo(x, y + h, x, y, r); p.arcTo(x, y, x + w, y, r); p.closePath(); return p; };
export const G = (...a) => { const p = new Path2D(); for (let i = 0; i < a.length; i += 2) i ? p.lineTo(a[i], a[i + 1]) : p.moveTo(a[0], a[1]); p.closePath(); return p; };
export function S(c, p, fill, o = {}) {
  c.save(); c.fillStyle = fill; c.fill(p);
  if (o.shade !== 0) { c.clip(p); const k = o.shade ?? 1, g = c.createLinearGradient(-34, -40, 34, 42); g.addColorStop(0, `rgba(255,255,255,${0.42 * k})`); g.addColorStop(0.42, 'rgba(255,255,255,0)'); g.addColorStop(0.58, 'rgba(30,0,60,0)'); g.addColorStop(1, `rgba(30,0,60,${0.42 * k})`); c.fillStyle = g; c.fillRect(-60, -60, 120, 120); if (o.in) o.in(c); }
  c.restore(); if (o.line !== 0) { c.lineJoin = c.lineCap = 'round'; c.lineWidth = o.line || 3.6; c.strokeStyle = o.ink || INK; c.stroke(p); }
}
export const F = (c, p, fill) => { c.fillStyle = fill; c.fill(p); };
export const L = (c, d, col, w = 3.6) => { c.lineJoin = c.lineCap = 'round'; c.strokeStyle = col; c.lineWidth = w; c.stroke(typeof d === 'string' ? P(d) : d); };
export const glow = (c, x, y, r, stops) => { const g = c.createRadialGradient(x, y, 0, x, y, r); stops.forEach(([t, k]) => g.addColorStop(t, k)); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
export const at = (c, x, y, rot, sc, f) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sc, sc); f(c); c.restore(); };
export const starPath = (n, a, b, rot = -Math.PI / 2) => { const p = new Path2D(); for (let i = 0; i < n * 2; i++) { const r = i % 2 ? b : a, t = rot + (i * Math.PI) / n; i ? p.lineTo(Math.cos(t) * r, Math.sin(t) * r) : p.moveTo(Math.cos(t) * r, Math.sin(t) * r); } p.closePath(); return p; };
