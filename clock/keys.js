// A computer has a keyboard. A key does what a finger would do on the button it stands for, so nothing here knows the rules.
import { h } from '../shared/ui.js';
const TAB = { Digit1: 'parts', Digit2: 'apps', Digit3: 'board', Digit4: 'kern', Digit5: 'quan', Digit6: 'more', Digit7: 'lan', Digit8: 'mind', Digit9: 'cld', Digit0: 'sky' };
export const LIST = [
  ['Tap the chip, hold it to keep tapping', 'Space'], ['Start a Run', 'R'], ['Turbo', 'T'], ['Coolant', 'C'], ['Move the lever', '←', '→'], ['Auto or Manual', 'A'],
  ['Open and close the drawers. Hold 1 or 2 to buy everything', '1', '...', '6'], ['Scroll the drawer', '↑', '↓'], ['Walk over the buttons, then Enter', 'Tab'], ['LAN, Mind, Cloud and Sky', '7', '8', '9', '0'], ['Time and Plug', 'Y', 'U'], ['What to do next', 'G'], ['Overvolt, flash, recompile, entangle', 'E'], ['Zoom the map', '+', '-'], ['Phone', 'P'], ['Packages and drinks', 'O'], ['Pick a sticker', 'L'], ['Observe, once it is a wave', 'Q'], ['Step back into the Room', 'H'],
  ['Yes, next, got it', 'Enter'], ['Close, quit, skip', 'Esc'], ['Sound on or off', 'M'], ['Full screen', 'F'], ['This list', 'K'],
];
const fire = (e, k, id) => { const r = e.getBoundingClientRect(); e.dispatchEvent(new PointerEvent(k, { pointerId: id, bubbles: true, cancelable: true, clientX: r.left + r.width / 2, clientY: r.top + r.height / 2, pointerType: 'key', isPrimary: true })); };
// A letter is what is printed on the key, whatever the layout. Without a to z on the keyboard its place counts
const letter = e => (/^Key\w$/.test(e.code) && !/^[ -~]$/.test(e.key) ? e.code.slice(3) : e.key || '').toLowerCase();
// The number block counts as the row of numbers
const code = e => (/^[a-z]$/.test(letter(e)) ? 'Key' + letter(e).toUpperCase() : /^Numpad\d$/.test(e.code) && /^\d$/.test(e.key) ? 'Digit' + e.key : e.code === 'NumpadEnter' ? 'Enter' : e.code);
// Reload, full screen, volume and all the other special keys belong to the browser, also while a window is open
const OURS = /^(Space|Enter|Escape|Tab|Backspace|Delete|Arrow\w+|Page\w+|Digit\d|Key\w|Numpad\w+)$/;
const seen = e => !!e && !e.disabled && e.offsetWidth > 0 && getComputedStyle(e).pointerEvents !== 'none'; // a key may do what a finger could do, no more
export const poke = e => { if (!seen(e)) return false; fire(e, 'pointerdown', 99); fire(e, 'pointerup', 99); return true; };

export class Keys {
  constructor(g) {
    this.g = g; this.held = {}; window.addEventListener('pointerdown', e => { if (e.pointerType !== 'key') { g.by = e.pointerType === 'mouse' ? 'mouse' : 'touch'; this.walk = false; } }, true); window.addEventListener('keydown', e => this.key(e)); window.addEventListener('keyup', e => this.up(code(e))); window.addEventListener('blur', () => this.clear()); document.addEventListener('visibilitychange', () => document.hidden && this.clear());
    const { ui } = g; ui.tb.dataset.key = 'T'; ui.fb.dataset.key = 'C'; ui.gov.dataset.key = 'A'; ui.phone.btn.dataset.key = 'P'; ui.box.btn.dataset.key = 'O'; ui.box.lv.dataset.key = 'L'; ui.scope.dataset.key = 'Q'; for (const k in TAB) ui.nb[TAB[k]].dataset.key = k.slice(-1); ui.nb.tim.dataset.key = 'Y'; ui.nb.plg.dataset.key = 'U'; ui.goalE.dataset.key = 'G'; ui.tr.dataset.key = 'E'; if (window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches) { document.body.classList.add('keys'); g.by = 'mouse'; }
  }
  // A held key holds its button down until it comes back up
  press(c, e) { if (this.held[c] || !seen(e)) return; this.n = (this.n || 100) + 1; this.held[c] = [e, this.n]; fire(e, 'pointerdown', this.n); }
  up(c) { const q = this.held[c]; if (c === 'Space') this.g.release('key'); if (q) { delete this.held[c]; fire(q[0], 'pointerup', q[1]); } if (this.g.top) { this.g.top.key && this.g.top.key(c, false); } else if (this.g.arcade.on) this.g.arcade.key(c, false); const v = this.veil(); if (v && v.safe && v.safe.s.key === { ArrowLeft: -1, ArrowRight: 1 }[c]) v.safe.s.key = 0; }
  clear() { for (const c in this.held) { const [e, n] = this.held[c]; delete this.held[c]; fire(e, 'pointercancel', n); } this.g.release(); if (this.g.top && this.g.top.key) this.g.top.key('', false); if (this.g.arcade.on) this.g.arcade.key('', false); const v = this.veil(); if (v && v.safe) v.safe.s.key = 0; }
  veil() { return [...this.g.layer.root.querySelectorAll('.veil:not(.bye)')].pop(); }
  key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || !(OURS.test(e.code) || (e.key && e.key.length === 1))) return; const g = this.g, t = e.target, c = code(e), k = letter(e); if (g.dead) { if (c === 'Enter' && g.web.stop) poke(g.web.stop.querySelector('.btn')); return; } if (t && /^(TEXTAREA|INPUT)$/.test(t.tagName)) { if (c === 'Escape') t.blur(); return; }
    document.body.classList.add('keys'); g.by = 'key'; this.shift = e.shiftKey; if (c !== 'Escape') g.synth.start(); g.idleT = 0; const v = this.veil(), r = e.repeat; if (c === 'Space' && !r) { const n = performance.now(); this.calm = n - (this.sp || 0) > 900; this.sp = n; }
    // A monitor program may want every key for itself, letters and Esc too
    if (!v && g.arcade.on && g.arcade.raw && g.arcade.raw(c, r)) { e.preventDefault(); return; }
    // The browser moves the focus with Tab. Enter presses what it is on
    if (c === 'Tab') { this.walk = true; if (v && !v.contains(document.activeElement)) { const B = [...v.querySelectorAll('button')].filter(seen), b = B[e.shiftKey ? B.length - 1 : 0]; if (b) { b.focus(); e.preventDefault(); } } return; } const a = document.activeElement; if (c === 'Enter' && !r && this.walk && a !== document.body && (v ? v.contains(a) : !g.top) && !g.arcade.on && !g.cine.on && poke(a)) { e.preventDefault(); return; }
    if (k === 'f' && !r) g.full(); else if (k === 'm' && !r) g.hushAll(); else if (v) this.win(v, c, r); else if (g.top && g.top.key) { if (g.top.key(c, true, r) === false) return; } else if (g.arcade.on && k === 'k' && !r) g.arcade.howto(); else if (g.arcade.on) { if (c === 'Escape') { if (!r) g.arcade.leave(); } else if (g.arcade.key(c, true, r) === false) return; } else if (g.cine.on) { if (!r && /^(Space|Enter|Escape)$/.test(c)) poke(g.skipB); } else if (this.main(c, k, r) === false) return; e.preventDefault();
  }
  main(c, k, r) {
    const g = this.g, { ui, s, play: p } = g, bd = ui.sheet.querySelector('.bd'), roll = y => { if (ui.tree) { ui.tree.y -= y * 0.6; ui.tree.place(); } else if (bd) bd.scrollBy({ top: y, behavior: 'smooth' }); };
    if (c === 'Space') { if (!r) { const A = g.at(); g.press(A[0], A[1], 'key'); } } else if (c === 'Enter') { if (!r && g.coach.cur) poke(g.coach.go); } else if (TAB[c]) this.press(c, ui.nb[TAB[c]]);
    else if (c === 'ArrowLeft' || c === 'ArrowRight') ui.nudge(c === 'ArrowLeft' ? -1 : 1); else if (c === 'ArrowDown') roll(130); else if (c === 'ArrowUp') roll(-130); else if ((k === '+' || k === '=' || k === '-') && ui.tree) ui.tree.zoom(k === '-' ? 0.85 : 1.18); else if (c === 'PageDown') roll(420); else if (c === 'PageUp') roll(-420);
    else if (c === 'Escape') { if (!r) g.stage.rs ? g.stage.stopRush() : g.running ? (g.running.sp = 3.2) : ui.close(); } else if (k === 't') this.press(c, ui.tb); else if (k === 'c') this.press(c, ui.fb); else if (r) return !/^[a-z?]$/.test(k);
    else if (k === 'r') { if (g.running) g.running.sp = 3.2; else if (p.chg >= 1) g.run(false, false, g.beat.judge()); else g.sfx.no(); } else if (k === 'a') poke(ui.gov); else if (k === 'p') poke(ui.phone.btn); else if (k === 'o') poke(ui.box.btn); else if (k === 'l') poke(ui.box.lv); else if (k === 'q') { if (s.qb.n > 0) poke(ui.scope); } else if (k === 'h') { if (!poke(g.room.btn)) return false; } else if (k === 'y' || k === 'u') { if (!poke(ui.nb[k === 'y' ? 'tim' : 'plg'])) return false; } else if (k === 'g') { if (!poke(ui.goalE)) return false; } else if (k === 'e') { if (!poke(ui.tr)) return false; } else if (k === 'k' || k === '?') this.help(); else return false;
  }
  // Something is open on top: Enter says yes, Esc closes it, numbers pick one of the choices
  win(v, c, r) {
    const all = q => [...v.querySelectorAll(q)].filter(seen), B = all('.btns .btn'), n = /^Digit[1-9]$/.test(c) ? +c.slice(-1) - 1 : -1;
    if (v.safe) { if (/^Arrow(Left|Right)$/.test(c)) v.safe.s.key = c === 'ArrowLeft' ? -1 : 1; else if (c === 'Enter' && !r) poke(all('.btn')[0]); return; }
    if (/^(Arrow|Page)(Up|Down)$/.test(c)) { const e = all('.lcd,.news.man,.news.duos,.dex,.loots.many').pop() || v; e.scrollBy({ top: (/Down/.test(c) ? 110 : -110) * (c[0] === 'P' ? 3 : 1), behavior: 'smooth' }); return; } if (r) return;
    if (v.querySelector('.modal.end')) return; // waking it up and selling it take a real click, or Tab and Enter
    if (n >= 0) { const L = [all('.offer'), all('.sk'), all('.ans .pk'), all('.pks .pk'), all('.bxr,.cn:not(.none)'), B].find(x => x.length), b = L && L[n]; if (b && !b.classList.contains('red')) poke(b); return; }
    const own = { KeyK: '.keyl', KeyP: '.phone:not(.call)', KeyO: '.cup' }[c]; if (own && v.shut && v.querySelector(own)) { v.close(); return; }
    if (c === 'Escape') { if (v.shut) v.close(); else if (B.length) poke(B[0]); else if (all('.pk.end').length) poke(all('.pk.end').pop()); else if (v.querySelector('.unbox')) v.close(); return; } // what is still taped up stays in the drawer
    if (c === 'Space' && !this.calm && !v.querySelector('.unbox')) return; // still tapping the chip: a window nobody has read stays
    if (c === 'Enter' || c === 'Space') { const u = v.querySelector('.unbox.flat'); if (u && !u.done) { fire(u, 'pointerdown', 98); return; } const go = all('.job.ok:not(.paid) .lk')[0] || B.find(b => b.classList.contains('go')) || all('#openall')[0] || all('.bxr')[0] || (B.length === 1 && B[0]) || all('.pk.end').pop(); if (go && !(c === 'Space' && v.querySelector('.phone'))) poke(go); else if (v.querySelector('.unbox')) fire(v, 'pointerdown', 98); }
  }
  help(L = LIST) { const g = this.g; g.sfx.key(); g.layer.modal({ cls: 'keym', body: [h('h2', {}, 'Keys'), h('p', {}, 'The mouse does everything, too.'), h('div', { class: 'keyl' }, L.filter(q => q[1] !== 'H' || L !== LIST || g.s.st.best >= 2).map(([t, ...q]) => h('div', {}, h('span', {}, q.map(x => (x === '...' ? ' to ' : h('kbd', {}, x)))), t)))], buttons: [['Got it', null, 'go']] }); }
}
