// The game as a page in a browser. The app on the phone needs none of this: it saves by itself and there is only one of it.
// Here two tabs could write over each other, a page may not be allowed to save at all, and a save travels as a file.
import { h, tap } from '../shared/ui.js';
import { isNative, packSave, hapNote, readSave, writeSave, dropSave, readOld, writeOld, hardReload, going } from '../shared/native.js';
import { time } from '../shared/num.js';
import { gpic } from './art.js';
const TAG = 'CLOCK1.', KEY = 'overclock', TAB = 'overclock.tab', ME = Math.random().toString(36).slice(2) + Date.now().toString(36);
const get = k => { try { return localStorage.getItem(k); } catch { return null; } }, put = (k, v) => { try { localStorage.setItem(k, v); return get(k) === v; } catch { return false; } };
const who = () => get(TAB), claim = () => put(TAB, ME); let stuck = false; // the game did not start, so nothing it does may touch the save

// Everything up to the bracket that closes the first one: in a mail there is more text behind it
const whole = s => { let d = 0, q = false; for (let i = 0; i < s.length; i++) { const c = s[i]; if (q) { if (c === '\\') i++; else if (c === '"') q = false; } else if (c === '"') q = true; else if (c === '{') d++; else if (c === '}' && !--d) return s.slice(0, i + 1); } return s; };
// A save as text: the code from the backup window, also in the middle of a mail, or the plain file the app keeps on the phone
export const parse = t => {
  t = String(t || ''); const i = t.indexOf(TAG); let o = null;
  try { if (i >= 0) { let b = t.slice(i + TAG.length).replace(/[^A-Za-z0-9+/=]/g, '').split('=')[0]; if (b.length % 4 === 1) b = b.slice(0, -1); o = JSON.parse(decodeURIComponent(escape(whole(atob(b))))); } else o = JSON.parse(whole(t.slice(t.indexOf('{')))); } catch {}
  return o && o.st && o.board && o.hw ? o : null;
};
// The PC that gets replaced stays around once more, in case it was the wrong save
export const keepOld = s => { if (!isNative && s) writeOld(KEY, s); }, dropOld = () => { if (!isNative) writeOld(KEY); };
const fileName = () => { const d = new Date(), z = n => String(n).padStart(2, '0'); return `Overclock save ${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}.txt`; };
const send = json => { const u = URL.createObjectURL(new Blob([packSave(TAG, json)], { type: 'text/plain' })), a = h('a', { href: u, download: fileName() }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); };
const read = (f, cb) => { if (f.size > 4e6) return cb(null); const r = new FileReader(); r.onload = () => cb(parse(r.result)); r.onerror = () => cb(null); r.readAsText(f); };
const ask = cb => { const f = h('input', { type: 'file', accept: '.txt,.json,text/plain', style: 'display:none' }); f.addEventListener('cancel', () => f.remove()); f.addEventListener('change', () => { if (f.files[0]) read(f.files[0], cb); f.remove(); }); document.body.append(f); f.click(); };

export class Web {
  constructor(g) {
    this.g = g; this.ok = true; if (isNative) return; this.ok = claim(); this.was = this.ok ? ME : who(); this.tick = Date.now();
    window.addEventListener('storage', e => e.key === TAB && this.lost()); window.addEventListener('pagehide', () => g.save()); window.addEventListener('blur', () => g.save()); window.addEventListener('pageshow', e => e.persisted && this.lost()); this.timer = setInterval(() => this.watch(), 2000);
    window.addEventListener('dragstart', e => e.preventDefault()); // marked text would come along with the mouse, and dropping it would ask whether to load that save
    // A file dropped on the page would replace the page
    for (const k of ['dragenter', 'dragover']) window.addEventListener(k, e => e.preventDefault()); window.addEventListener('drop', e => { e.preventDefault(); const d = e.dataTransfer, f = d && d.files[0], t = d && !f && d.getData('text'); if (f) this.read(f); else if (t) this.offer(parse(t)); });
    document.addEventListener('contextmenu', e => /^(TEXTAREA|INPUT)$/.test(e.target.tagName) || e.preventDefault()); window.addEventListener('wheel', e => e.ctrlKey && e.preventDefault(), { passive: false }); // pinching would blow up the page around the game
    window.addEventListener('beforeunload', e => { if (!this.ok && !g.dead && !going.on && g.s.t > 60) { e.preventDefault(); e.returnValue = ''; } }); if (!this.ok) this.warn();
    window.__stuck = () => document.body.append(h('div', { class: 'veil', style: 'z-index:70' }, h('div', { class: 'modal' }, h('h2', {}, 'Press Ctrl and R'), h('p', {}, 'The game has to start again, and this page is not allowed to do that by itself.'), h('p', {}, 'Is this a preview? Download the file and open it from the Files app.'))));
  }
  // Every two seconds: is this still the tab that plays, and did the computer sleep? A lid that closes does not tell the page
  watch() {
    const g = this.g, n = Date.now(), d = n - this.tick; this.tick = n; if (this.lost() || g.dead) return; if (!g.away && d > 45e3) { g.away = n - d; g.resume(); }
    if (!this.ok) g.save(); // without storage the save rides in the name of the window, and only what is in there before a reload survives it
  }
  // Only one tab plays. The newest one wins, the others stop and say so
  lost() {
    const g = this.g; if (stuck) return true; if (isNative || g.dead) return false; const k = who(); if (k === ME || (!this.ok && k === this.was)) return false; if (!k) { claim(); return false; }
    g.dead = true; clearInterval(this.timer); if (g.synth.ctx) g.synth.ctx.suspend().catch(() => {}); document.body.append(this.stop = h('div', { class: 'veil', style: 'z-index:60' }, h('div', { class: 'modal' }, h('h2', {}, 'Open in another tab'), h('p', {}, 'Overclock is running somewhere else in this browser. Two at once would write over each other\'s save, so this one stopped.'), h('div', { class: 'btns' }, tap(h('button', { class: 'btn go' }, 'Play here instead'), () => hardReload()))))); return true;
  }
  // Called after every save: did writing it work?
  wrote(ok) {
    if (ok === this.ok || isNative) return; if (ok) { if (!claim()) return; this.ok = true; this.g.layer.toast(gpic('floppy', 28), 'It saves again', 'The browser has room for your PC.'); return; }
    this.ok = false; this.was = ME; if (this.told) this.g.layer.toast(gpic('virus', 28), 'It cannot save right now', 'The browser is full.', 'bad'); else this.warn(true); this.told = true;
  }
  warn(full) {
    const g = this.g, no = ['Play on', null, 'go']; setTimeout(() => g.layer.modal(full ? { body: [h('h2', {}, 'The browser is full'), h('p', {}, 'Pages that are opened as files share a little room, and it is used up. Your PC is kept as it was at the last save, but nothing newer.'), h('p', {}, 'Take a save file with you before you close the tab.')], buttons: [['Download a save file', () => { this.download(); }], no] }
      : { body: [h('h2', {}, 'This page cannot save'), h('p', {}, 'The browser keeps nothing for it, so your PC is gone when you close the tab.'), h('p', {}, 'Did you open it from a preview or from another device? Put the file into Downloads and open it there. A private window can cause this, too.'), h('p', {}, 'You can still play, and take a save file with you: More, Settings, Save files.')], buttons: [['Load a save file', () => { this.pick(); }], no] }), 400);
  }
  download() { send(this.g.json()); this.g.layer.toast(gpic('floppy', 28), 'Your save file', 'Look in Downloads for ' + fileName() + (this.ok && window === window.top ? '' : '. Nothing there? Use Copy or paste as text.')); }
  pick() { ask(o => this.offer(o)); }
  read(f) { read(f, o => this.offer(o)); }
  // Says what is in a save before it replaces the one that is running
  offer(o) {
    const g = this.g; if (g.dead) return; if (!o) { hapNote(2); g.sfx.no(); g.layer.toast(gpic('virus', 28), 'That is not an Overclock save', 'Check that you picked the right file and all of its text.', 'bad'); return; }
    const p = o.p || {}, n = k => (o[k] && +o[k].n) || 0, w = [+p.lv > 0 && `Level ${+p.lv}`, `${time(+o.t || 0)} played`, n('si') && `${n('si')} swap${n('si') > 1 ? 's' : ''}`, n('ker') && `${n('ker')} format${n('ker') > 1 ? 's' : ''}`, n('qb') && `${n('qb')} leap${n('qb') > 1 ? 's' : ''}`].filter(Boolean).join(', ');
    g.sfx.key(); g.layer.modal({ body: [h('h2', {}, 'Load this save?'), h('p', {}, h('b', {}, w + '.')), h('p', {}, 'It replaces the PC you are playing right now. That one stays under Save files, as the PC before.')], buttons: [['Keep mine', null], ['Load it', () => { g.restore(o); }, 'go']] });
  }
  files() {
    const g = this.g, old = parse(readOld(KEY)), b = (t, f, c = '') => tap(h('button', { class: 'btn ' + c }, t), f); g.sfx.key(); const m = g.layer.modal({ body: [h('h2', {}, 'Save files'), h('p', {}, this.ok ? 'The browser remembers your PC, but only here, and only until somebody clears its data. A private window or a guest account forgets it right away. A file is yours.' : 'This page keeps nothing. A file is the only way to take your PC with you.'), h('div', { class: 'fbs' }, b('Download a save file', () => { this.download(); }, 'go'), b('Load a save file', () => this.pick()), b('Copy or paste as text', () => { m.close(); g.ui.io(); }), old && b('Back to the PC before', () => this.offer(old))), h('p', {}, 'Coming from the phone? Tap Back up or restore there, then Copy, send it to yourself and paste it here.')], buttons: [['Close', null]] });
  }
  // What the game shows when it cannot start, or when it breaks again and again. In a browser there are ways out of it
  static sorry(e, late) {
    const gl = e && e.message === 'webgl2', p = t => h('p', { style: 'margin:0 0 14px' }, t), raw = readSave(KEY), old = readOld(KEY), msg = h('p', { style: 'margin:0;color:#ffb98a' }); let sure = false; stuck = true;
    const b = (t, f) => { const x = h('button', { class: 'btn', style: 'margin:0 10px 12px 0;width:auto' }, t); x.addEventListener('click', () => f(x)); return x; }, use = o => { if (!o) { msg.textContent = 'That is not an Overclock save.'; return; } if (raw) keepOld(raw); o.seen = Date.now(); writeSave(KEY, JSON.stringify(o)); hardReload(); };
    const ways = isNative ? null : h('div', { style: 'margin:0 0 6px' }, !gl && b('Reload', () => hardReload()), raw && b('Download my save', () => { try { send(raw); } catch {} }), !gl && b('Load a save file', () => ask(use)), !gl && old && b('Back to the PC before', () => use(parse(old))), !gl && raw && b('Start over', x => { if (!sure) { sure = true; x.textContent = 'Really? Press again'; return; } keepOld(raw); dropSave(KEY); hardReload(); }), msg);
    document.body.append(h('div', { style: 'position:fixed;inset:0;overflow:auto;background:#1b1512;color:#ffe9c4;padding:12vh 24px 40px;font:600 18px/1.45 "Saira Condensed",sans-serif;z-index:99;-webkit-user-select:text;user-select:text' }, h('div', { style: 'max-width:560px;margin:0 auto' }, h('h1', { style: 'font:800 44px/1 "Saira Extra Condensed",sans-serif;color:#ffb547;margin:0 0 14px' }, gl ? 'No graphics' : late ? 'Something broke' : 'It did not start'),
      gl ? [p('First press the reload key, or Ctrl and R. Often that is all it takes.' + (raw ? ' Your PC is saved.' : '')), p('Overclock draws with WebGL 2, and this browser does not offer it right now. If reloading does not help, restart the Chromebook and look for updates in Settings under About ChromeOS.'), p('On other computers: use a current Chrome, Edge, Firefox or Safari, and switch on graphics acceleration in its settings.'), ways] : [p(`${late ? 'Your progress is saved.' : 'Your save is untouched.'} ${isNative ? 'Close the app and open it again.' : 'Reload the page.'} If this comes back, the text below says why.`), ways, h('pre', { style: 'white-space:pre-wrap;font:13px/1.4 monospace;color:#ffb98a' }, String((e && e.stack) || e).slice(0, 900))])));
  }
}
