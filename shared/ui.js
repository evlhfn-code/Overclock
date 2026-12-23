import { hap, hapTick } from './native.js';
export const $ = (s, r = document) => r.querySelector(s);
export function h(tag, p, ...kids) {
  const e = document.createElement(tag);
  for (const k in p) { const v = p[k]; if (v === null || v === undefined || v === false) continue; if (k === 'class') e.className = v; else if (k === 'html') e.innerHTML = v; else if (k === 'style' && typeof v === 'object') for (const s in v) e.style.setProperty(s, v[s]); else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); }
  for (const c of kids.flat(3)) if (c !== null && c !== undefined && c !== false) e.append(c.nodeType ? c : document.createTextNode(c)); return e;
}
export const setT = (e, s) => { if (e && e._t !== s) { e._t = s; e.textContent = s; } };
export const setC = (e, c, on) => { const k = '_c' + c; if (e && e[k] !== !!on) { e[k] = !!on; e.classList.toggle(c, !!on); } };
// Tap that survives scrolling lists, with optional hold-to-repeat.
// How fast the mouse is clicking: somebody who hammers the chip does not mean the window that has just opened over it
let last = -1e9, gap = 1e9; window.addEventListener('pointerdown', e => { const n = performance.now(); gap = e.pointerType === 'mouse' ? n - last : 1e9; last = n; }, true);
export function tap(el, fn, o = {}) {
  let id = null, x, y, tm, rep = 0, box = null; const end = ok => { if (id === null) return; id = null; clearTimeout(tm); el.classList.remove('down'); if (ok && !rep) fn(1); rep = 0; };
  el.addEventListener('pointerdown', e => { if (id !== null || el.disabled || e.button > 0) return; id = e.pointerId; x = e.clientX; y = e.clientY; rep = 0; box = null; if (e.pointerType === 'mouse') { box = el.getBoundingClientRect(); try { el.setPointerCapture(id); } catch {} } el.classList.add('down'); if (o.quiet !== true) hap(3, 0.45); if (o.hold) { const go = () => { if (id === null) return; if (!el.isConnected) return end(false); if (fn(1, true) === false) { end(false); rep = 1; return; } rep++; tm = setTimeout(go, Math.max(38, 130 - rep * 9)); }; tm = setTimeout(go, 400); } });
  el.addEventListener('pointermove', e => { if (e.pointerId === id && (box ? e.clientX < box.left - 4 || e.clientX > box.right + 4 || e.clientY < box.top - 4 || e.clientY > box.bottom + 4 : Math.hypot(e.clientX - x, e.clientY - y) > 11)) end(false); }); // a mouse holds on to the button and only cancels by leaving it
  el.addEventListener('pointerup', e => { if (e.pointerId === id) end(true); }); el.addEventListener('pointercancel', () => end(false));
  el.addEventListener('contextmenu', e => e.preventDefault()); if (el.tagName !== 'BUTTON') { el.tabIndex = 0; el.setAttribute('role', 'button'); } return el;
}
export function slider(val, fn, o = {}) { const f = h('i'), k = h('b'), e = h('div', { class: 'slider' }, f, k); const set = v => { f.style.width = v * 100 + '%'; k.style.left = v * 100 + '%'; }; let on = false, last = -1; const mv = ev => { const r = e.getBoundingClientRect(); let v = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)); if (o.step) v = Math.round(v / o.step) * o.step; set(v); fn(v); const q = Math.round(v * 20); if (q !== last) { last = q; hapTick(); } }; e.addEventListener('pointerdown', ev => { if (ev.button > 0) return; on = true; e.setPointerCapture(ev.pointerId); mv(ev); }); e.addEventListener('pointermove', ev => on && mv(ev)); e.addEventListener('pointerup', () => { on = false; o.done && o.done(); }); e.addEventListener('pointercancel', () => (on = false)); set(val); e.set = set; return e; }
export function seg(opts, val, fn) { const e = h('div', { class: 'seg' }); const bs = opts.map(([v, t]) => tap(h('button', {}, t), () => { sel(v); fn(v); })); const sel = v => bs.forEach((b, i) => b.classList.toggle('on', opts[i][0] === v)); bs.forEach(b => e.append(b)); sel(val); e.sel = sel; return e; }

// Promise-friendly tweens driven by the game loop, so film scenes stay in step with everything else.
export class Cine {
  constructor() { this.a = []; this.on = false; this.fast = 1; }
  tick(dt) { dt *= this.fast; for (let i = this.a.length - 1; i >= 0; i--) { const w = this.a[i]; w.t += dt; const k = Math.min(1, w.t / w.d); w.f && w.f(k, dt); if (k >= 1) { this.a.splice(i, 1); w.r(); } } }
  tween(d, f) { return new Promise(r => this.a.push({ d, f, r, t: 0 })); }
  wait(d) { return this.tween(d); }
  async run(f) { if (this.on) return; this.on = true; this.fast = 1; document.body.classList.add('cine'); try { await f(this); } finally { this.on = false; this.fast = 1; document.body.classList.remove('cine'); } }
}
export const ease = { io: k => k * k * (3 - 2 * k), in3: k => k * k * k, out3: k => 1 - Math.pow(1 - k, 3), back: k => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2) };

export class Layer {
  constructor(root) { this.root = root; this.toasts = h('div', { id: 'toasts' }); root.append(this.toasts); this.q = []; this.busy = 0; }
  toast(icon, title, sub, cls = '', ms = 2200) { if (document.body.classList.contains('cine')) { setTimeout(() => this.toast(icon, title, sub, cls, ms), 1500); return; } if (this.busy >= (this.max || 1)) { if (this.q.length < 6) this.q.push([icon, title, sub, cls, ms]); return; } this.busy++; const e = h('div', { class: 'toast ' + cls }, icon && h('div', { class: 'ti' }, icon), h('div', {}, h('b', {}, title), sub && h('span', {}, sub))); this.toasts.append(e); const bye = () => { if (e._b || !e.isConnected) return; e._b = 1; e.classList.add('bye'); setTimeout(() => { if (!e.isConnected) return; e.remove(); this.busy--; const n = this.q.shift(); if (n) this.toast(...n); }, 320); }; tap(e, bye, { quiet: true }); setTimeout(bye, ms); }
  hush() { this.q.length = 0; for (const e of [...this.toasts.children]) e.remove(); this.busy = 0; }
  modal({ cls = '', body, buttons = [], shut = true, onshut }) { const box = h('div', { class: 'modal ' + cls }, body), wrap = h('div', { class: 'veil' }, box); const close = v => { if (wrap._x) return; wrap._x = 1; wrap.classList.add('bye'); setTimeout(() => wrap.remove(), 260); onshut && onshut(v); }; if (buttons.length) box.append(h('div', { class: 'btns' }, buttons.map(([t, f, c]) => tap(h('button', { class: 'btn ' + (c || '') }, t), () => { if (gap < 320 && performance.now() - born < 1500) return; if (f && f() === false) return; close(); })))); const born = performance.now(); let own = false; wrap.addEventListener('pointerdown', e => (own = e.target === wrap), true); /* marking text may end beside the window */ if (shut) wrap.addEventListener('click', e => own && e.target === wrap && performance.now() - born > 350 && gap > 700 && close()); this.root.append(wrap); wrap.close = close; wrap.shut = shut; return wrap; }
}

// One hint at a time: a speech bubble, an optional ring around a target, and a condition that moves things along.
export class Coach {
  constructor(root, o = {}) { this.o = o; this.b = h('div', { class: 'coach' }, (this.tx = h('p')), (this.go = h('button', { class: 'btn small' }))); this.r = h('div', { class: 'spot' }); this.f = h('div', { class: 'finger' }); root.append(this.r, this.f, this.b); this.cur = null; this.b.style.display = this.r.style.display = this.f.style.display = 'none'; tap(this.go, () => { const c = this.cur; if (c && c.btn) { c.done = true; c.act && c.act(); } }); }
  show(s) { this.cur = s; s.t = 0; this.tx.textContent = ''; this.full = s.text; this.n = 0; this.b.style.display = ''; this.b.className = 'coach in ' + (s.cls || ''); this.go.style.display = s.btn ? '' : 'none'; this.go.textContent = s.btn || ''; this.f.style.display = s.drag ? '' : 'none'; this.r.style.display = 'none'; }
  hide() { this.cur = null; this.b.style.display = this.r.style.display = this.f.style.display = 'none'; }
  tick(dt) {
    const s = this.cur; if (!s) return; s.t += dt; if (this.n < this.full.length) { this.n = Math.min(this.full.length, this.n + dt * 42); const k = Math.floor(this.n); if (this.tx._k !== k) { this.tx._k = k; this.tx.textContent = this.full.slice(0, k); if (k % 3 === 1 && this.o.talk) this.o.talk(); } }
    const W = innerWidth, H = innerHeight, tg = typeof s.at === 'function' ? s.at() : s.at ? $(s.at) : null; let r = null; if (tg) { r = tg.getBoundingClientRect ? tg.getBoundingClientRect() : tg; if (tg.getBoundingClientRect && (!r.width || r.bottom < 0 || r.top > H)) r = null; } this.b.style.visibility = !this.hid && (tg || typeof s.at !== 'function') ? '' : 'hidden'; // what it points at is covered by a drawer
    if (r && !s.noring) { this.r.style.display = ''; const p = 7; this.r.style.transform = `translate(${r.left - p}px,${r.top - p}px)`; this.r.style.width = r.width + p * 2 + 'px'; this.r.style.height = r.height + p * 2 + 'px'; } else this.r.style.display = 'none';
    const bw = this.b.offsetWidth, bh = this.b.offsetHeight; let x = (W - bw) / 2, y = H * 0.3, up = false; if (r) { x = Math.max(12, Math.min(W - bw - 12, r.left + r.width / 2 - bw / 2)); up = r.top - bh - 20 > (s.top || 70); y = up ? r.top - bh - 20 : Math.min(H - bh - 12, r.bottom + 20); this.b.style.setProperty('--tx', Math.max(20, Math.min(bw - 20, r.left + r.width / 2 - x)) + 'px'); } this.b.classList.toggle('up', !!r && up); this.b.classList.toggle('dn', !!r && !up); this.b.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
    if (s.drag) { const k = (s.t * 0.55) % 1, e = k < 0.7 ? k / 0.7 : 1, m = e * e * (3 - 2 * e); this.f.style.opacity = k < 0.08 ? k / 0.08 : k > 0.8 ? (1 - k) / 0.2 : 1; this.f.style.transform = `translate(${W * (0.3 + 0.4 * m) - 22}px,${H * 0.68 - Math.sin(m * 3.14) * 46}px)`; }
    if (s.t > 0.5 && (s.done || (s.when && s.when()))) { const f = s.then; this.hide(); this.o.done && this.o.done(s); f && f(); }
  }
}

// One bad frame closes the open panel. A long run of them reloads once. If that does not help, it says what broke.
export class Guard {
  constructor(o) { this.o = o; this.n = 0; }
  run(f) { try { f(); this.n = 0; } catch (e) { console.error(e); this.n++; if (this.n === 1) { try { this.o.close(); } catch {} } if (this.n === 120) this.fail(e); } }
  fail(e) {
    let again = true; try { const k = sessionStorage.getItem('broke'); sessionStorage.setItem('broke', '1'); again = k === '1'; } catch {} try { this.o.save(); } catch {} if (!again) return this.o.reload(); if (this.o.sorry) return this.o.sorry(e);
    const msg = String((e && e.stack) || e).slice(0, 700); document.body.append(h('div', { style: 'position:fixed;inset:0;z-index:99;background:rgba(20,14,10,.94);color:#ffe9c4;padding:70px 22px;font:600 15px/1.45 -apple-system,sans-serif;overflow:auto;-webkit-user-select:text;user-select:text' }, h('h2', { style: 'font-size:24px;margin:0 0 10px' }, 'Something broke'), h('p', {}, 'Your progress is saved. Close the game and open it again. If this comes back, copy the text below.'), h('pre', { style: 'white-space:pre-wrap;font:12px/1.4 monospace;color:#ffb98a' }, msg), tap(h('button', { style: 'font:700 17px sans-serif;padding:14px 22px;border-radius:12px;border:0;background:#ffd25e;color:#2a1a08' }, 'Copy error and save'), () => this.o.copy(msg))));
  }
}

// Skill map with drag, pinch and glide.
export class Tree {
  constructor(nodes, o) {
    this.nodes = nodes; this.o = o; const S = o.unit || 74; this.S = S; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const n of nodes) { x0 = Math.min(x0, n.at[0]); x1 = Math.max(x1, n.at[0]); y0 = Math.min(y0, n.at[1]); y1 = Math.max(y1, n.at[1]); } const P = 1.6; this.ox = (-x0 + P) * S; this.oy = (-y0 + P) * S; const W = (x1 - x0 + P * 2) * S, H = (y1 - y0 + P * 2) * S; this.w = W; this.h = H;
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg'); svg.setAttribute('width', W); svg.setAttribute('height', H); this.lines = []; const at = Object.fromEntries(nodes.map(n => [n.id, n])); for (const n of nodes) for (const r of n.req) { const a = at[r], l = document.createElementNS(ns, 'path'); const ax = a.at[0] * S + this.ox, ay = a.at[1] * S + this.oy, bx = n.at[0] * S + this.ox, by = n.at[1] * S + this.oy; l.setAttribute('d', o.route ? o.route(ax, ay, bx, by) : `M${ax} ${ay}L${bx} ${by}`); svg.append(l); this.lines.push([l, a.id, n.id]); }
    this.map = h('div', { class: 'tmap' }, svg); this.map.style.width = W + 'px'; this.map.style.height = H + 'px'; this.el = h('div', { class: 'tview' }, this.map); this.nel = {}; for (const n of nodes) { const e = o.node(n); e.classList.add('tn'); e.tabIndex = 0; e.style.left = n.at[0] * S + this.ox + 'px'; e.style.top = n.at[1] * S + this.oy + 'px'; this.map.append(e); this.nel[n.id] = e; }
    this.z = o.zoom || 0.8; this.x = 0; this.y = 0; this.vx = this.vy = 0; this.ptr = new Map(); const E = this.el;
    E.addEventListener('pointerdown', e => { if (e.button > 0) return; this.ptr.set(e.pointerId, [e.clientX, e.clientY]); if (e.pointerType === 'mouse') try { E.setPointerCapture(e.pointerId); } catch {} this.drag = 0; this.vx = this.vy = 0; this.hit = e.target.closest('.tn'); }); E.addEventListener('pointermove', e => { const p = this.ptr.get(e.pointerId); if (!p) return; if (this.ptr.size === 1) { const dx = e.clientX - p[0], dy = e.clientY - p[1]; this.drag += Math.hypot(dx, dy); if (this.drag > 8) { this.x += dx; this.y += dy; this.vx = dx; this.vy = dy; } } else { const a = [...this.ptr.values()], d0 = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]); const o2 = a.find(q => q !== p); const d1 = Math.hypot(e.clientX - o2[0], e.clientY - o2[1]); this.drag = 99; const r = E.getBoundingClientRect(), mx = (e.clientX + o2[0]) / 2 - r.left - r.width / 2, my = (e.clientY + o2[1]) / 2 - r.top - r.height / 2, mz = d1 / (d0 || 1); this.zoom(mz, mx, my, 1); } p[0] = e.clientX; p[1] = e.clientY; this.place(); });
    const up = e => { this.ptr.delete(e.pointerId); this.tapAt = performance.now(); if (e.type === 'pointerup' && this.drag < 9 && this.hit) o.pick(this.hit._n); this.hit = null; }; E.addEventListener('pointerup', up); E.addEventListener('pointercancel', up); for (const n of nodes) this.nel[n.id]._n = n;
    E.addEventListener('focusin', e => { const n = e.target.closest('.tn'); if (n && !this.ptr.size && performance.now() - (this.tapAt || -1e9) > 700) this.center(n._n.id); /* only for the Tab key. A finger sets the focus a moment after it has let go */ }); E.addEventListener('scroll', () => { E.scrollTop = E.scrollLeft = 0; }); // the browser wants to bring a focused chip into view, but place() does that
    E.addEventListener('wheel', e => { e.preventDefault(); this.vx = this.vy = 0; if (e.ctrlKey) { const r = E.getBoundingClientRect(); this.zoom(Math.exp(-Math.max(-60, Math.min(60, e.deltaY)) * 0.011), e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2); return; } this.x -= e.deltaX; this.y -= e.deltaY; this.place(); }, { passive: false }); // a trackpad: two fingers move the map, a pinch arrives as ctrl and wheel
  }
  zoom(f, mx = 0, my = 0, wait) { const z = Math.max(0.32, Math.min(1.5, this.z * f)), k = z / this.z; this.x = mx - (mx - this.x) * k; this.y = my - (my - this.y) * k; this.z = z; if (!wait) this.place(); }
  center(id) { const n = this.nodes.find(k => k.id === id) || this.nodes[0]; this.x = -(n.at[0] * this.S + this.ox - this.w / 2) * this.z; this.y = -(n.at[1] * this.S + this.oy - this.h / 2) * this.z; this.place(); }
  place() { const r = this.el.getBoundingClientRect(), lx = Math.max(0, (this.w * this.z) / 2 - 30), ly = Math.max(0, (this.h * this.z) / 2 - 30); this.x = Math.max(-lx, Math.min(lx, this.x)); this.y = Math.max(-ly, Math.min(ly, this.y)); this.map.style.transform = `translate(${r.width / 2 + this.x - this.w / 2}px,${r.height / 2 + this.y - this.h / 2}px) scale(${this.z})`; }
  tick() { if (!this.ptr.size && (Math.abs(this.vx) > 0.2 || Math.abs(this.vy) > 0.2)) { this.x += this.vx; this.y += this.vy; this.vx *= 0.93; this.vy *= 0.93; this.place(); } }
}
