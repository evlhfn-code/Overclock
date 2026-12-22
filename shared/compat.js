// iOS 15 has no roundRect. Everything else the games use has been there since 15.0.
for (const C of [window.CanvasRenderingContext2D, window.Path2D]) if (C && !C.prototype.roundRect) C.prototype.roundRect = function (x, y, w, h, r) {
  let q = Array.isArray(r) ? r[0] : r; q = Math.max(0, Math.min(q || 0, Math.abs(w) / 2, Math.abs(h) / 2)); this.moveTo(x + q, y); this.arcTo(x + w, y, x + w, y + h, q); this.arcTo(x + w, y + h, x, y + h, q); this.arcTo(x, y + h, x, y, q); this.arcTo(x, y, x + w, y, q); this.closePath();
};
// The page itself never scrolls. A keyboard or a focused field can still push it up, and then nothing brings it back
const home = () => { const a = document.activeElement, b = document.body; if (a && /^(TEXTAREA|INPUT)$/.test(a.tagName)) return; if (b && (b.scrollTop || b.scrollLeft)) b.scrollTop = b.scrollLeft = 0; if (window.scrollY || window.scrollX) window.scrollTo(0, 0); };
document.addEventListener('scroll', e => { if (e.target === document || e.target === document.body) home(); }, true);
document.addEventListener('focusout', () => setTimeout(home, 80));
