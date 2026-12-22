// A computer has a keyboard. A key does what a finger would do on the button it stands for, so nothing here knows the rules.
import { h } from '../shared/ui.js';
const TAB = { Digit1: 'parts', Digit2: 'apps', Digit3: 'board', Digit4: 'kern', Digit5: 'quan', Digit6: 'more' };
export const LIST = [
  ['Tap the chip, hold it to keep tapping', 'Space'], ['Start a Run', 'R'], ['Turbo', 'T'], ['Coolant', 'C'], ['Move the lever', '←', '→'], ['Auto or Manual', 'A'],
  ['Open and close the drawers. Hold 1 or 2 to buy everything', '1', '...', '6'], ['Scroll the drawer', '↑', '↓'], ['Zoom the map', '+', '-'], ['Phone', 'P'], ['Packages and drinks', 'O'], ['Pick a sticker', 'L'], ['Observe, once it is a wave', 'Q'],
  ['Yes, next, got it', 'Enter'], ['Close, quit, skip', 'Esc'], ['Sound on or off', 'M'], ['Full screen', 'F'], ['This list', 'K'],
];
const fire = (e, k, id) => { const r = e.getBoundingClientRect(); e.dispatchEvent(new PointerEvent(k, { pointerId: id, bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerType: 'key', isPrimary: true })); };
const seen = e => !!e && !e.disabled && e.offsetWidth > 0;
export const poke = e => { if (!seen(e)) return false; fire(e, 'pointerdown', 99); fire(e, 'pointerup', 99); return true; };

export class Keys {
  constructor(g) {
    this.g = g; this.held = {}; window.addEventListener('pointerdown', e => { if (e.pointerType !== 'key') g.by = e.pointerType; }, true); window.addEventListener('keydown', e => this.key(e)); window.addEventListener('keyup', e => this.up(e.code)); window.addEventListener('blur', () => this.clear()); document.addEventListener('visibilitychange', () => document.hidden && this.clear());
    const { ui } = g; ui.tb.dataset.key = 'T'; ui.fb.dataset.key = 'C'; ui.gov.dataset.key = 'A'; ui.phone.btn.dataset.key = 'P'; ui.box.btn.dataset.key = 'O'; ui.box.lv.dataset.key = 'L'; ui.scope.dataset.key = 'Q'; for (const k in TAB) ui.nb[TAB[k]].dataset.key = k.slice(-1); if (window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches) { document.body.classList.add('keys'); g.by = 'mouse'; }
  }
  // A held key holds its button down until it comes back up
  press(c, e) { if (this.held[c] || !seen(e)) return; this.n = (this.n || 100) + 1; this.held[c] = [e, this.n]; fire(e, 'pointerdown', this.n); }
  up(c) { const q = this.held[c]; if (c === 'Space') this.g.release('key'); if (q) { delete this.held[c]; fire(q[0], 'pointerup', q[1]); } if (this.g.arcade.on) this.g.arcade.key(c, false); const v = this.veil(); if (v && v.safe && /^Arrow/.test(c)) v.safe.s.key = 0; }
  clear() { for (const c in this.held) { const [e, n] = this.held[c]; delete this.held[c]; fire(e, 'pointercancel', n); } this.g.release(); if (this.g.arcade.on) this.g.arcade.key('', false); }
  veil() { return [...this.g.layer.root.querySelectorAll('.veil:not(.bye)')].pop(); }
  key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return; const g = this.g, t = e.target, c = e.code, k = (e.key || '').toLowerCase(); if (t && /^(TEXTAREA|INPUT)$/.test(t.tagName)) { if (c === 'Escape') t.blur(); return; }
    document.body.classList.add('keys'); g.by = 'key'; if (c !== 'Escape') g.synth.start(); g.idleT = 0; const v = this.veil(), r = e.repeat;
    if (k === 'f' && !r) g.full(); else if (k === 'm' && !r) g.hushAll(); else if (v) this.win(v, c, r); else if (g.arcade.on) { if (c === 'Escape') { if (!r) g.arcade.quit(); } else if (g.arcade.key(c, true, r) === false) return; } else if (g.cine.on) { if (!r && /^(Space|Enter|Escape)$/.test(c)) poke(g.skipB); } else if (this.main(c, k, r) === false) return; e.preventDefault();
  }
  main(c, k, r) {
    const g = this.g, { ui, s, play: p } = g, bd = ui.sheet.querySelector('.bd'), roll = y => { if (ui.tree) { ui.tree.y -= y * 0.6; ui.tree.place(); } else if (bd) bd.scrollBy({ top: y, behavior: 'smooth' }); };
    if (c === 'Space') { if (!r) { const A = g.at(); g.press(A[0], A[1], 'key'); } } else if (c === 'Enter') { if (!r && g.coach.cur) poke(g.coach.go); } else if (TAB[c]) this.press(c, ui.nb[TAB[c]]);
    else if (c === 'ArrowLeft' || c === 'ArrowRight') ui.nudge(c === 'ArrowLeft' ? -1 : 1); else if (c === 'ArrowDown') roll(130); else if (c === 'ArrowUp') roll(-130); else if ((k === '+' || k === '=' || k === '-') && ui.tree) ui.tree.zoom(k === '-' ? 0.85 : 1.18); else if (c === 'PageDown') roll(420); else if (c === 'PageUp') roll(-420);
    else if (c === 'Escape') { if (!r) g.running ? (g.running.sp = 3.2) : ui.close(); } else if (k === 't') this.press(c, ui.tb); else if (k === 'c') this.press(c, ui.fb); else if (r) return !/^[a-z?]$/.test(k);
    else if (k === 'r') { if (g.running) g.running.sp = 3.2; else if (p.chg >= 1) g.run(false, false, g.beat.judge()); else g.sfx.no(); } else if (k === 'a') poke(ui.gov); else if (k === 'p') poke(ui.phone.btn); else if (k === 'o') poke(ui.box.btn); else if (k === 'l') poke(ui.box.lv); else if (k === 'q') { if (s.qb.n > 0) poke(ui.scope); } else if (k === 'k' || k === '?') this.help(); else return false;
  }
  // Something is open on top: Enter says yes, Esc closes it, numbers pick one of the choices
  win(v, c, r) {
    const all = q => [...v.querySelectorAll(q)].filter(seen), B = all('.btns .btn'), n = /^Digit[1-9]$/.test(c) ? +c.slice(-1) - 1 : -1;
    if (v.safe) { if (/^Arrow(Left|Right)$/.test(c)) v.safe.s.key = c === 'ArrowLeft' ? -1 : 1; else if (c === 'Escape' && !r) poke(all('.btn')[0]); return; }
    if (c === 'ArrowDown' || c === 'ArrowUp') { const e = all('.lcd,.news.man,.news.duos,.dex,.loots.many').pop() || v; e.scrollBy({ top: c === 'ArrowDown' ? 110 : -110, behavior: 'smooth' }); return; } if (r) return;
    if (n >= 0) { const L = [all('.offer'), all('.sk'), all('.ans .pk'), all('.pks .pk'), all('.bxr'), B].find(x => x.length); poke(L && L[n]); return; }
    if (c === 'Escape') { if (v.shut) v.close(); else if (B.length) poke(B[0]); return; }
    if (c === 'Enter' || c === 'Space') { const go = B.find(b => b.classList.contains('go')) || (B.length === 1 && B[0]) || all('.pk.end').pop() || all('.job.ok .lk')[0]; if (go && !(c === 'Space' && v.querySelector('.phone'))) poke(go); else if (v.querySelector('.unbox')) fire(v, 'pointerdown', 98); }
  }
  help() { const g = this.g; g.sfx.key(); g.layer.modal({ cls: 'keym', body: [h('h2', {}, 'Keys'), h('p', {}, 'The mouse does everything, too.'), h('div', { class: 'keyl' }, LIST.map(([t, ...q]) => h('div', {}, h('span', {}, q.map(x => (x === '...' ? ' to ' : h('kbd', {}, x)))), t)))], buttons: [['Got it', null, 'go']] }); }
}
