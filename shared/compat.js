// iOS 15 has no roundRect: one radius, or a list for the corners from the top left on. Everything else the games use has been there since 15.0.
for (const C of [window.CanvasRenderingContext2D, window.Path2D]) if (C && !C.prototype.roundRect) C.prototype.roundRect = function (x, y, w, h, r) {
  const q = Array.isArray(r) ? r : [r], n = q.length, m = Math.min(Math.abs(w), Math.abs(h)) / 2, [a, b, c, d] = [0, n > 1 ? 1 : 0, n > 2 ? 2 : 0, n > 3 ? 3 : n > 1 ? 1 : 0].map(i => Math.max(0, Math.min(q[i] || 0, m)));
  this.moveTo(x + a, y); this.arcTo(x + w, y, x + w, y + h, b); this.arcTo(x + w, y + h, x, y + h, c); this.arcTo(x, y + h, x, y, d); this.arcTo(x, y, x + w, y, a); this.closePath();
};
// The page itself never scrolls. A keyboard or a focused field can still push it up, and then nothing brings it back
const home = () => { const a = document.activeElement, b = document.body; if (a && /^(TEXTAREA|INPUT)$/.test(a.tagName)) return; if (b && (b.scrollTop || b.scrollLeft)) b.scrollTop = b.scrollLeft = 0; if (window.scrollY || window.scrollX) window.scrollTo(0, 0); };
document.addEventListener('scroll', e => { if (e.target === document || e.target === document.body) home(); }, true);
document.addEventListener('focusout', () => setTimeout(home, 80));
