// The front of the PC case, which only a wide screen has room for: two drives and the stickers from your levels.
import { h, tap } from '../shared/ui.js';
import { hap } from '../shared/native.js';
import { pick } from '../shared/util.js';
import { sticker } from './box.js';
const DISCS = [['NOW THAT\'S WHAT I CALL DATA', '#ff9ec4'], ['BACKUP OF THE BACKUP', '#7df9ff'], ['DALE\'S MIX. DO NOT ERASE', '#ffd23f'], ['500 FREE HOURS', '#8dffb8'], ['DRIVERS (WRONG ONES)', '#c79bff'], ['PIZZA MENU 1999', '#ff8a5a']];
export class Front {
  constructor(g, el) {
    this.g = g; this.el = el; this.cd = tap(h('button', { class: 'cdr', 'aria-label': 'CD drive' }, h('b', {}, '52×'), h('i'), h('u')), () => this.tray()); this.tr = h('div', { class: 'tray' }, (this.disc = h('div', { class: 'disc' }, h('span')))); this.fd = tap(h('button', { class: 'fdr', 'aria-label': 'Floppy drive' }, h('i'), h('u')), () => { g.sfx.crunch(); hap(3, 0.7); this.fd.classList.remove('rd'); void this.fd.offsetWidth; this.fd.classList.add('rd'); });
    this.pl = h('div', { class: 'stk' }); el.append(h('div', { class: 'cfr' }, this.cd, this.tr, this.fd, this.pl)); this.t = 0;
  }
  // The cup holder. There is always some disc in it
  tray() { const g = this.g, on = !this.tr.classList.contains('out'); if (on) { const [t, c] = pick(DISCS); this.disc.firstChild.textContent = t; this.disc.style.setProperty('--c', c); } this.tr.classList.toggle('out', on); this.cd.classList.toggle('out', on); g.sfx.drawer(on ? 1 : 0); hap(2, 0.7); }
  tick(dt) {
    if (!this.g.world.L || (this.t -= dt) > 0) return; this.t = 1; const L = this.g.s.p.lid, C = this.pl.parentNode; if (this.cd.offsetHeight) this.ch = this.cd.offsetHeight + 20; C.classList.toggle('bare', L.length > 0 && C.clientHeight - (this.fh = this.fd.offsetHeight || this.fh || 0) < 68); C.classList.toggle('low', L.length > 0 && C.clientHeight - this.fd.offsetHeight - (this.ch || 0) < 58); const w = this.pl.clientWidth, // a low window has room for the CD drive or the stickers
      H = this.pl.clientHeight, k = w + 'x' + H + L.map(q => q.join()).join(); if (k === this._k) return; this._k = k; this.pl.innerHTML = ''; if (H < 58) return;
    const z = Math.min(86, Math.max(50, H * 0.42)); for (const [id, x, y, a] of L.slice(-46)) { const e = sticker(id, z); e.style.transform = `translate(${(x * (w - z * 0.86) - z * 0.07).toFixed(1)}px,${(y * (H - z * 0.86) - z * 0.07).toFixed(1)}px) rotate(${a}rad)`; this.pl.append(e); }
  }
}
