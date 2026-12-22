// The Borrowed Safe has a dial. Turn it, stop where it clunks, three times. Or kick it.
import { h, tap } from '../shared/ui.js';
import { hap, hapTick, hapNote, hapPattern } from '../shared/native.js';
import { TAU } from '../shared/util.js';
import { clamp, lerp } from '../shared/num.js';
const N = 60, W = 316, H = 372, CX = W / 2, CY = 178, INK = '#17191f';
export const near = (a, b) => { const d = (((a - b) % N) + N) % N; return Math.min(d, N - d); };

export function crack(g, done) {
  const k = Math.min(3, window.devicePixelRatio || 2), c = h('canvas', { class: 'safe' }), x = c.getContext('2d'), R = Math.random; c.width = W * k; c.height = H * k; c.style.width = W + 'px'; c.style.height = H + 'px';
  const goal = []; while (goal.length < 3) { const n = Math.floor(R() * N); if (near(n, 0) > 7 && goal.every(q => near(q, n) > 9)) goal.push(n); }
  const tip = h('p', { class: 'tip' }, g.by === 'key' ? 'The arrow keys turn the dial. Stop where it clunks.' : 'Turn the dial. Stop where it clunks.'), s = { a: 0, v: 0, got: 0, hold: 0, on: null, last: 0, spin: 0, glow: [0, 0, 0], shake: 0, end: 0, t: 0, felt: -1 }; let live = true, raf = 0;
  const kick = tap(h('button', { class: 'btn small' }, 'Kick it open'), () => { if (s.end) return; live = false; cancelAnimationFrame(raf); g.sfx.boom ? g.sfx.boom() : 0; hap(2, 1); m.close(); done(0); });
  const m = g.layer.modal({ cls: 'clear', shut: false, body: h('div', { class: 'unbox crk' }, c, tip, kick) }); g.sfx.boxIn(); hap(2, 0.8);
  const val = () => (((-s.a / TAU * N) % N) + N) % N, ang = e => { const b = c.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - CY * b.height / H, e.clientX - b.left - CX * b.width / W); };
  c.addEventListener('pointerdown', e => { e.preventDefault(); if (s.end || e.button > 0) return; s.on = ang(e); s.v = 0; try { c.setPointerCapture(e.pointerId); } catch {} hap(4, 0.4); });
  c.addEventListener('pointermove', e => { if (s.on === null || s.end) return; const a = ang(e); let d = a - s.on; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; s.on = a; s.a += d; s.v = lerp(s.v, d * 60, 0.35); });
  const up = () => { s.on = null; }; c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up); c.addEventListener('wheel', e => { e.preventDefault(); if (!s.end) s.v = clamp(s.v + (e.deltaY + e.deltaX) * 0.004, -3, 3); }, { passive: false }); s.key = 0;
  const tick = dt => {
    s.t += dt; if (s.key && !s.end) { s.on = null; s.v = lerp(s.v, s.key * 1.2, Math.min(1, dt * 7)); } if (s.on !== null) s.v *= Math.pow(0.0002, dt); // a finger that rests sends no moves
    if (s.on === null && !s.end) { if (!s.key) s.v *= Math.pow(0.02, dt); if (Math.abs(s.v) > 0.02) s.a += s.v * dt; else s.v = 0; } const v = val(), n = Math.round(v) % N; if (n !== s.last) {
      let d = (((n - s.last) % N) + N) % N; if (d > N / 2) d -= N; const dir = Math.sign(d), k = Math.min(12, Math.abs(d)); let hit = 0, best = 9; for (let i = 0; i < k; i++) { const q = (((n - dir * i) % N) + N) % N, e = s.got < 3 && !s.end ? near(q, goal[s.got]) : 9; best = Math.min(best, e); if (e === 0) hit = 1; } s.last = n; // a quick flick can jump over numbers, but not over the clunk
      if (hit) { g.sfx.clunk(); hap(2, 1, 0); s.shake = 1; } else { g.sfx.dial(best); best < 4 ? hap(1, 0.75 - best * 0.12, 0) : hapTick(); } }
    if (!s.end && s.got < 3 && near(v, goal[s.got]) < 1.1 && Math.abs(s.v) < 1) { let d = v - goal[s.got]; if (d > N / 2) d -= N; if (d < -N / 2) d += N; s.a += d / N * TAU * Math.min(1, dt * 9); }
    if (!s.end && s.got < 3) { s.hold = near(v, goal[s.got]) < 0.75 && Math.abs(s.v) < 0.5 ? s.hold + dt : 0; if (s.hold > 0.42) { s.glow[s.got] = 1; s.got++; s.hold = 0; g.sfx.lock(s.got); hapNote(0); tip.textContent = ['', 'One down. Find the next one.', 'One more.', 'Click.'][s.got]; if (s.got === 3) { s.end = 0.001; s.on = null; kick.style.visibility = 'hidden'; hapPattern([[0, 1, 0.5], [0.12, 0.8, 0.8], [0.24, 1, 0.9]], [[0, 0.7], [0.8, 0.1]]); } } }
    if (s.end) { s.end += dt; s.spin += dt * 9 * Math.min(1, s.end * 2); if (s.end > 0.95) { live = false; m.close(); g.sfx.level(); done(1); } } s.shake = Math.max(0, s.shake - dt * 6);
  };
  const ring = (r, f, w, st) => { x.beginPath(); x.arc(0, 0, r, 0, TAU); if (f) { x.fillStyle = f; x.fill(); } if (w) { x.lineWidth = w; x.strokeStyle = st || INK; x.stroke(); } };
  const draw = () => {
    x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, W, H); x.save(); x.translate((R() - 0.5) * 5 * s.shake, (R() - 0.5) * 5 * s.shake); x.lineJoin = x.lineCap = 'round'; x.fillStyle = 'rgba(0,0,0,.45)'; x.beginPath(); x.roundRect(14, 20, W - 24, H - 26, 24); x.fill(); let G = x.createLinearGradient(0, 8, 0, H); G.addColorStop(0, '#8b99aa'); G.addColorStop(0.5, '#647282'); G.addColorStop(1, '#465262'); x.fillStyle = G; x.beginPath(); x.roundRect(8, 8, W - 16, H - 26, 24); x.fill(); x.lineWidth = 7; x.strokeStyle = INK; x.stroke(); x.lineWidth = 3; x.strokeStyle = 'rgba(255,255,255,.22)'; x.beginPath(); x.roundRect(20, 20, W - 40, H - 50, 16); x.stroke();
    for (const y of [70, 262]) { x.fillStyle = '#3a4350'; x.beginPath(); x.roundRect(-2, y, 20, 44, 6); x.fill(); x.lineWidth = 5; x.strokeStyle = INK; x.stroke(); } for (const [a, b] of [[34, 34], [W - 34, 34], [34, H - 44], [W - 34, H - 44]]) { x.save(); x.translate(a, b); ring(6, '#a9b5c3', 3); x.restore(); }
    for (let i = 0; i < 3; i++) { x.save(); x.translate(CX + (i - 1) * 34, 42); const on = i < s.got; s.glow[i] = Math.max(0, s.glow[i] - 0.02); if (on) { x.globalAlpha = 0.35 + s.glow[i] * 0.5; ring(15 + s.glow[i] * 14, '#4dff88'); x.globalAlpha = 1; } ring(9, on ? '#4dff88' : '#2a313b', 4); x.restore(); }
    // the dial
    x.save(); x.translate(CX, CY); ring(114, '#20252d', 7); ring(102, '#c9a24a', 0); x.save(); x.rotate(s.a); G = x.createRadialGradient(-20, -30, 10, 0, 0, 98); G.addColorStop(0, '#3a424e'); G.addColorStop(1, '#15191f'); ring(96, G, 0); for (let i = 0; i < N; i++) { x.save(); x.rotate(i / N * TAU); const big = i % 10 === 0, mid = i % 5 === 0; x.strokeStyle = big ? '#fff3d6' : '#b9ad90'; x.lineWidth = big ? 4 : mid ? 3 : 2; x.beginPath(); x.moveTo(0, -93); x.lineTo(0, big ? -76 : mid ? -80 : -85); x.stroke(); if (big) { x.fillStyle = '#fff3d6'; x.font = '700 19px "Saira Condensed","Saira Extra Condensed",sans-serif'; x.textAlign = 'center'; x.fillText(String(i), 0, -57); } x.restore(); }
    ring(46, '#c9a24a', 5); ring(37, '#8a6a22', 0); for (let i = 0; i < 24; i++) { x.save(); x.rotate(i / 24 * TAU); x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = 3; x.beginPath(); x.moveTo(0, -45); x.lineTo(0, -39); x.stroke(); x.restore(); } x.fillStyle = '#ffd98a'; x.beginPath(); x.ellipse(-11, -14, 13, 8, -0.7, 0, TAU); x.globalAlpha = 0.6; x.fill(); x.globalAlpha = 1; x.restore(); const hot = s.hold > 0 ? clamp(s.hold / 0.42, 0, 1) : 0; if (hot) { x.strokeStyle = '#4dff88'; x.lineWidth = 7; x.beginPath(); x.arc(0, 0, 108, -Math.PI / 2, -Math.PI / 2 + TAU * hot); x.stroke(); } x.fillStyle = '#ff4d3a'; x.strokeStyle = INK; x.lineWidth = 4; x.beginPath(); x.moveTo(0, -97); x.lineTo(-11, -119); x.lineTo(11, -119); x.closePath(); x.stroke(); x.fill(); x.restore();
    // the handle
    x.save(); x.translate(CX, 318); x.rotate(s.spin); for (let i = 0; i < 3; i++) { x.save(); x.rotate(i / 3 * TAU); x.strokeStyle = INK; x.lineWidth = 15; x.beginPath(); x.moveTo(0, 0); x.lineTo(0, -21); x.stroke(); x.strokeStyle = '#dfe6ee'; x.lineWidth = 8; x.stroke(); x.translate(0, -23); ring(7, '#ff6b5a', 3); x.restore(); } ring(11, '#b9c4d0', 4); x.restore(); x.restore();
  };
  let p = performance.now(); const loop = t => { if (!live) return; if (!c.isConnected && s.t > 0.5) { live = false; return; } const dt = Math.min(0.05, Math.max(0, (t - p) / 1000)); p = t; tick(dt); if (live) { draw(); raf = requestAnimationFrame(loop); } }; draw(); raf = requestAnimationFrame(loop); m.safe = { s, goal, tick, draw, val }; return m;
}
