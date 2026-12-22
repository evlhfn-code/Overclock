// The game as a page in a browser. The app on the phone needs none of this: it saves by itself and there is only one of it.
// Here two tabs could write over each other, a page may not be allowed to save at all, and a save travels as a file.
import { h, tap } from '../shared/ui.js';
import { isNative, packSave, unpackSave, hapNote } from '../shared/native.js';
import { time } from '../shared/num.js';
import { gpic } from './art.js';
const TAG = 'CLOCK1.', TAB = 'overclock.tab', ME = Math.random().toString(36).slice(2) + Date.now().toString(36);
const who = () => { try { return localStorage.getItem(TAB); } catch { return null; } }, claim = () => { try { localStorage.setItem(TAB, ME); return who() === ME; } catch { return false; } };

// A save as text: the code from the backup window, or the plain file the app keeps on the phone
export const parse = t => { t = String(t || '').trim(); let o = unpackSave(TAG, t); if (!o && t[0] === '{') try { o = JSON.parse(t); } catch {} return o && o.st && o.board && o.hw ? o : null; };

export class Web {
  constructor(g) {
    this.g = g; this.ok = true; if (isNative) return; this.ok = claim();
    window.addEventListener('storage', e => e.key === TAB && this.lost()); window.addEventListener('pagehide', () => g.save()); window.addEventListener('pageshow', e => e.persisted && this.lost()); this.timer = setInterval(() => this.lost(), 2000);
    // A file dropped on the page would replace the page
    for (const k of ['dragenter', 'dragover']) window.addEventListener(k, e => e.preventDefault()); window.addEventListener('drop', e => { e.preventDefault(); const f = e.dataTransfer && e.dataTransfer.files[0]; if (f) this.read(f); });
    window.addEventListener('wheel', e => e.ctrlKey && e.preventDefault(), { passive: false }); // pinching would blow up the page around the game
    window.addEventListener('beforeunload', e => { if (!this.ok && !g.dead && g.s.t > 60) { e.preventDefault(); e.returnValue = ''; } }); if (!this.ok) this.warn();
  }
  // Only one tab plays. The newest one wins, the others stop and say so
  lost() {
    const g = this.g; if (isNative || g.dead || !this.ok) return false; const k = who(); if (k === ME) return false; if (!k) { claim(); return false; }
    g.dead = true; clearInterval(this.timer); if (g.synth.ctx) g.synth.ctx.suspend().catch(() => {}); document.body.append(h('div', { class: 'veil', style: 'z-index:60' }, h('div', { class: 'modal' }, h('h2', {}, 'Open in another tab'), h('p', {}, 'Overclock is running somewhere else in this browser. Two at once would write over each other\'s save, so this one stopped.'), h('div', { class: 'btns' }, tap(h('button', { class: 'btn go' }, 'Play here instead'), () => location.reload()))))); return true;
  }
  // Called when writing the save did not work
  broken() { if (!this.ok) return; this.ok = false; this.warn(); }
  warn() {
    const g = this.g; setTimeout(() => g.layer.modal({ body: [h('h2', {}, 'This page cannot save'), h('p', {}, 'The browser keeps nothing for it, so your PC is gone when you close the tab.'), h('p', {}, 'If you opened it from Google Drive or a preview: download the file and open it from the Files app. A private window can cause this, too.'), h('p', {}, 'You can still play, and take a save file with you: More, Settings, Save files.')], buttons: [['Load a save file', () => { this.pick(); }], ['Play anyway', null, 'go']] }), 400);
  }
  name() { const d = new Date(), z = n => String(n).padStart(2, '0'); return `Overclock save ${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}.txt`; }
  download() { const g = this.g, u = URL.createObjectURL(new Blob([packSave(TAG, g.json())], { type: 'text/plain' })), a = h('a', { href: u, download: this.name() }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 6e4); g.layer.toast(gpic('floppy', 28), 'Save file downloaded', this.name()); }
  pick() { const f = h('input', { type: 'file', accept: '.txt,.json,text/plain', style: 'display:none' }); f.addEventListener('change', () => { if (f.files[0]) this.read(f.files[0]); f.remove(); }); document.body.append(f); f.click(); }
  read(f) { if (f.size > 4e6) return this.offer(null); const r = new FileReader(); r.onload = () => this.offer(parse(r.result)); r.onerror = () => this.offer(null); r.readAsText(f); }
  // Says what is in a save before it replaces the one that is running
  offer(o) {
    const g = this.g; if (g.dead) return; if (!o) { hapNote(2); g.sfx.no(); g.layer.toast(gpic('virus', 28), 'That is not an Overclock save', 'Check that you picked the right file.', 'bad'); return; }
    const p = o.p || {}, w = [p.lv && `Level ${p.lv}`, `${time(o.t || 0)} played`, o.si && o.si.n && `${o.si.n} swap${o.si.n > 1 ? 's' : ''}`, o.ker && o.ker.n && `${o.ker.n} format${o.ker.n > 1 ? 's' : ''}`].filter(Boolean).join(', ');
    g.sfx.key(); g.layer.modal({ body: [h('h2', {}, 'Load this save?'), h('p', {}, h('b', {}, w + '.')), h('p', {}, 'It replaces the PC you are playing right now.')], buttons: [['Keep mine', null], ['Load it', () => { g.restore(o); }, 'go']] });
  }
  files() {
    const g = this.g; g.sfx.key(); const m = g.layer.modal({ body: [h('h2', {}, 'Save files'), h('p', {}, 'The browser remembers your PC, but only here, and only until somebody clears its data. A file is yours.'), h('div', { class: 'fbs' }, tap(h('button', { class: 'btn go' }, 'Download a save file'), () => { this.download(); }), tap(h('button', { class: 'btn' }, 'Load a save file'), () => this.pick()), tap(h('button', { class: 'btn' }, 'Copy or paste as text'), () => { m.close(); g.ui.io(); })), h('p', {}, 'Coming from the phone? Tap Back up or restore there, then Copy, send it to yourself and paste it here.')], buttons: [['Close', null]] });
  }
  // What the game shows when it cannot start
  static sorry(e) {
    const gl = e && e.message === 'webgl2', p = t => h('p', { style: 'margin:0 0 14px' }, t); document.body.append(h('div', { style: 'position:fixed;inset:0;overflow:auto;background:#1b1512;color:#ffe9c4;padding:12vh 24px 40px;font:600 18px/1.45 "Saira Condensed",sans-serif;z-index:99;-webkit-user-select:text;user-select:text' }, h('div', { style: 'max-width:560px;margin:0 auto' }, h('h1', { style: 'font:800 44px/1 "Saira Extra Condensed",sans-serif;color:#ffb547;margin:0 0 14px' }, gl ? 'No graphics' : 'It did not start'),
      gl ? [p('Overclock draws with WebGL 2, and this browser does not offer it right now.'), p('On a Chromebook: restart it, then look for updates in Settings under About ChromeOS. Open the file again after that.'), p('On other computers: use a current Chrome, Edge, Firefox or Safari, and switch on graphics acceleration in its settings.')] : [p('Your save is untouched. Reload the page. If this comes back, the text below says why.'), h('pre', { style: 'white-space:pre-wrap;font:13px/1.4 monospace;color:#ffb98a' }, String((e && e.stack) || e).slice(0, 900))])));
  }
}
