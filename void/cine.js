import { ease, h } from '../shared/ui.js';
import { hap, hapPattern, hapNote } from '../shared/native.js';
import { fmt, lerp, clamp, smooth } from '../shared/num.js';
import { TAU } from '../shared/util.js';
const R = Math.random;
const mid = (g, k) => { const w = g.world, x = w.h; x.x = lerp(x.x, w.W / 2, k); x.y = lerp(x.y, w.H * 0.46, k); x.tx = x.x; x.ty = x.y; };

export async function bang(g) {
  const { view: v, world: w, core: c, s, sfx } = g, U = v.u, first = !s.bb.n; let gain;
  await g.cine.run(async k => {
    g.skip(!first); w.frozen = true; g.synth.play(null); g.synth.song = null; sfx.implode(); hapPattern([[0, 1, 0.3, 1.9]], [[0, 0.1], [1, 0.45], [1.7, 1], [1.88, 1], [1.9, 0]]); g.film('', '');
    await k.tween(1.8, t => { mid(g, t * 0.14); U.collapse = t; w.holeK = 1 + 1.7 * ease.in3(t); w.shake = 0.3 * t; U.cab = 0.03 * t * t; w.h.mouth = Math.max(w.h.mouth, t); w.h.heat = t; });
    U.hideObj = true; await k.tween(0.32, t => { w.holeK = lerp(2.7, 0.03, ease.in3(t)); U.fade = 1 - t; U.collapse = 1; }); U.holeA = 0; U.fade = 0; w.h.r = 1; gain = c.bang(); g.resync(true); U.hideObj = true;
    await k.wait(0.5); sfx.beat(); hapPattern([[0, 0.7, 0.1], [0.2, 0.5, 0.1]]); await k.wait(1); sfx.beat(); hapPattern([[0, 0.8, 0.1], [0.2, 0.6, 0.1]]); await k.wait(0.8);
    U.collapse = 0; U.fade = 1; mid(g, 1); v.flash(1, 1, 1, 1, 0.75); sfx.bang(); hapPattern([[0, 1, 1], [0, 1, 0.35, 2.4], [0.12, 1, 0.6], [0.3, 0.8, 0.4]], [[0, 1], [0.35, 0.9], [1.1, 0.5], [2.4, 0]]); w.shake = 1.2; w.ring(w.h.x, w.h.y, 46, 760); const cols = [0xffffff, 0xffe9a3, 0xffb02e, 0xff5f7e, 0xb06bff, 0x6fd3ff];
    for (let i = 0; i < 420; i++) { const a = R() * TAU, sp = 90 + Math.pow(R(), 2) * 900; w.part(i % 4 ? 0 : i % 8 ? 2 : 1, w.h.x, w.h.y, Math.cos(a) * sp, Math.sin(a) * sp, 1.2 + R() * 2.6, 6 + R() * 20, cols[Math.floor(R() * 6)], 0, 1.1); }
    U.bang = 0; U.dim = 0; g.film('Universe ' + fmt(s.bb.n + 1), '+' + fmt(gain) + ' Stardust'); w.holeK = 0.02; await k.tween(3.7, t => { U.bang = t * 3.9; U.dim = smooth(0.5, 0.85, t); U.cab = 0.03 * (1 - t); U.holeA = smooth(0.6, 0.9, t); w.holeK = 0.05 + 0.95 * ease.back(clamp((t - 0.6) / 0.35, 0, 1)); }); U.bang = -1; U.cab = 0; U.holeA = 1; w.holeK = 1; U.hideObj = false; g.film(); w.frozen = false; w.fill(16); w.h.joy = 1;
  });
  g.song(); return gain;
}

export async function heatDeath(g) {
  const { view: v, world: w, core: c, s, sfx } = g, U = v.u, first = !s.hd.n; let gain;
  await g.cine.run(async k => {
    g.skip(!first); w.frozen = true; g.synth.play(g.coldSong); g.synth.song = g.coldSong; g.synth.step = 0; U.sad = true;
    const N = 150, st = (U.stars = Array.from({ length: N }, (_, i) => ({ x: R() * w.W, y: R() * w.H, s: 10 + R() * 26, k: 0, off: i ? Math.pow(R(), 0.62) * 0.97 : 9, c: [0xffe0b0, 0xbcd8ff, 0xffffff, 0xffb8a0][i % 4], p: R() * 9 }))); st[0].x = w.W * 0.68; st[0].y = w.H * 0.24; st[0].s = 40;
    await k.tween(2, t => { mid(g, t * 0.08); U.dim = 1 - t; U.sat = 1 - 0.75 * t; U.objA = 1 - t; for (const q of st) q.k = t; }); U.hideObj = true;
    let gone = 0; await k.tween(4.6, t => { const e = Math.pow(t, 1.5); let n = 0; for (const q of st) { if (q.off < e) { if (!q.dead) { q.dead = 1; n++; } q.k = Math.max(0, q.k - 0.09); } } if (n && gone++ % 2 === 0) { sfx.out(); hap(0, 0.35); } w.h.lx = Math.sin(t * 9); w.h.ly = -0.6; g.film(fmt(Math.pow(10, 22 * (1 - Math.pow(t, 0.8)))), 'stars left', true); });
    g.film('1', 'star left', true); await k.tween(1.7, t => { w.h.lx = 0.5; w.h.ly = -0.8; st[0].k = 0.75 + 0.25 * Math.sin(t * 40) * t; }); await k.tween(0.35, t => (st[0].k = 1 - t)); sfx.out(); hap(3, 0.5); g.film('0', 'stars left', true); await k.wait(1); U.stars = null; U.sat = 1;
    sfx.freeze(); hapPattern([[0, 0.35, 0.9, 2.6]], [[0, 0], [1.4, 0.6], [2.6, 0.9]]); g.film('0 kelvin', '', true); await k.tween(2.7, t => { U.frost = t; U.holeA = 1 - 0.75 * t; }); gain = c.heatDeath(); await k.wait(0.6);
    sfx.shatter(); hapPattern([[0, 1, 1], [0.05, 0.9, 0.9], [0.12, 0.8, 1], [0.25, 0.6, 0.8], [0, 0.8, 0.4, 0.7]]); v.flash(0.75, 0.92, 1, 0.9, 1.6); w.shake = 1; U.frost = 0; for (let i = 0; i < 170; i++) { const a = R() * TAU, q = R() * w.H * 0.5; w.part(3, w.W / 2 + Math.cos(a) * q * 0.6, w.H / 2 + Math.sin(a) * q, Math.cos(a) * (140 + R() * 420), Math.sin(a) * (140 + R() * 420) + 80, 0.9 + R() * 1.3, 14 + R() * 38, [0xd8f4ff, 0x9fd8ff, 0xffffff, 0x7a5cff][i % 4], 0, 0.8); }
    g.film('Heat Death', '+' + fmt(gain) + ' Dark Matter'); g.resync(true); U.sad = false; U.objA = 1; await k.wait(1.5); U.hideObj = false; w.fill(16); await k.tween(1.5, t => { U.dim = t; U.holeA = 0.25 + 0.75 * t; }); g.film(); w.frozen = false;
  });
  U.dim = U.sat = U.holeA = 1; U.frost = 0; g.song(); return gain;
}

export async function eatSelf(g) {
  const { view: v, world: w, core: c, s, sfx } = g, U = v.u, first = !s.ob.n; let gain;
  await g.cine.run(async k => {
    g.skip(!first); w.frozen = true; g.synth.play(null); g.synth.song = null; g.film('Is that...', '', true); await k.tween(1.5, t => { mid(g, t * 0.1); w.h.lx = Math.cos(t * 7); w.h.ly = Math.sin(t * 7); }); g.film('...my tail?', '', true); await k.tween(1.1, t => { w.h.lx = Math.cos(7 + t * 11); w.h.ly = Math.sin(7 + t * 11); w.h.mouth = t; }); g.film('', '');
    sfx.spiral(); hapPattern([[0, 0.9, 0.2, 4.7]], [[0, 0.05], [1.5, 0.35], [3.6, 0.8], [4.7, 1]]); let y = 0; await k.tween(4.8, (t, dt) => { y += dt * (0.12 + 1.5 * t * t); U.dro = [smooth(0, 0.22, t), y, smooth(0.05, 0.6, t)]; w.holeK = 1 + t * 0.5; U.cab = 0.035 * t; w.shake = 0.4 * t; w.h.heat = 1; w.h.mouth = 1; w.h.lx = Math.cos(t * 40); w.h.ly = Math.sin(t * 40); }); hap(2, 1);
    v.flash(0.9, 0.55, 1, 1, 0.9); sfx.bang(); hapPattern([[0, 1, 0.8], [0, 1, 0.2, 1.4], [0.3, 0.7, 0.5], [0.6, 0.5, 0.5]], [[0, 1], [1.4, 0]]); gain = c.eatSelf(); g.resync(true); g.film('You ate yourself', '+' + fmt(gain) + (gain.eq(1) ? ' String' : ' Strings')); w.ring(w.h.x, w.h.y, 50, 700); w.burst(w.h.x, w.h.y, 220, [0xffffff, 0xff9ec4, 0xb06bff, 0x7de8ff], 760, 16, 0, 2);
    await k.tween(2.4, (t, dt) => { y -= dt * 1.1 * (1 - t); U.dro = [1 - smooth(0, 0.75, t), y, 1 - t]; w.holeK = 1.5 - 0.5 * t; U.cab = 0.035 * (1 - t); }); U.dro = [0, 0, 0]; U.cab = 0; w.holeK = 1; w.fill(16); await k.wait(0.6); g.film(); w.frozen = false; w.h.joy = 1.4;
  });
  g.song(); return gain;
}

export async function finale(g) {
  const { view: v, world: w, core: c, s, sfx } = g, U = v.u; const say = async (k, t, d = 1.7) => { g.film('', t, true); await k.wait(d); };
  await g.cine.run(async k => {
    document.body.classList.add('eaten'); const form = s.form; s.form = 'single'; w.h2 = null; c.fren = 0; c.combo = 0; c.meter = 0; g.ui.combo.style.opacity = 0; w.lings.length = 0; v.stage(11); w.frozen = false; w.quiet = true; await k.wait(1.6); w.frozen = true; await say(k, 'crunchy.', 1.6); g.film('', ''); await k.wait(0.6);
    const els = [...g.ui.nav.children].filter(e => e.style.display !== 'none').concat(g.ui.fr, ...[...g.ui.buffs.children], g.ui.cmp, g.ui.rate, $1('#gear'), g.ui.pn, g.ui.pb, g.ui.bar, g.ui.mass).filter(e => e && e.getBoundingClientRect().width); let gap = 0.62;
    for (const e of els) { const r = e.getBoundingClientRect(), dx = w.h.x - r.left - r.width / 2, dy = w.h.y - r.top - r.height / 2, d = Math.hypot(dx, dy) || 1; w.h.lx = -dx / d; w.h.ly = -dy / d; e.animate([{ transform: 'none' }, { transform: `translate(${dx * -0.08}px,${dy * -0.08}px) scale(1.12)`, offset: 0.25 }, { transform: `translate(${dx}px,${dy}px) rotate(560deg) scale(0)` }], { duration: 560, easing: 'cubic-bezier(.5,0,.9,.5)', fill: 'forwards' }); await k.wait(0.5); w.h.mouth = 1; w.h.sq = 1; sfx.munch({ k: 4, gold: false, combo: 40 }); hap(2, 0.9, 0); w.burst(w.h.x, w.h.y, 9, [0xffffff, 0xffc22e, 0xff4f55], 260, 12); gap *= 0.82; await k.wait(gap * 0.4); }
    g.ui.nav.style.opacity = 0; await say(k, 'the buttons were good.', 2); await say(k, 'is there... more?', 2); g.film('', ''); sfx.implode(); hapPattern([[0, 1, 0.2, 1.8]], [[0, 0.1], [1.8, 1]]); g.synth.play(null); g.synth.song = null; await k.tween(1.9, t => { mid(g, t * 0.1); U.collapse = t; w.h.mouth = 1; U.cab = 0.03 * t; w.shake = 0.4 * t; }); U.hideObj = true; U.dim = 0; U.collapse = 0; U.cab = 0; hap(2, 1); await k.wait(1.6);
    U.sad = true; for (const [t, d] of [['...', 1.6], ['hello?', 1.9], ['it is very quiet with nothing left.', 2.8]]) { w.h.lx = R() * 2 - 1; w.h.ly = -0.3; await say(k, t, d); } U.sad = false; w.h.lx = 0; w.h.ly = 0; for (const [t, d] of [['you know what?', 1.8], ['i think i am full.', 2.4]]) await say(k, t, d); w.h.joy = 2; hapNote(0); sfx.ach(); await k.wait(0.7); await say(k, 'want to see a trick?', 2.1); g.film('', ''); await k.wait(0.5);
    sfx.bang(); v.flash(1, 1, 1, 1, 0.45); U.bang = 0; w.shake = 1; hapPattern([[0, 1, 1], [0, 1, 0.3, 2.6]], [[0, 1], [2.6, 0]]); const cols = [0xffffff, 0xffe9a3, 0xffb02e, 0xff5f7e, 0xb06bff, 0x6fd3ff, 0x8dff8a]; for (let i = 0; i < 700; i++) { const a = R() * TAU, sp = 60 + Math.pow(R(), 1.6) * 900; w.part(i % 3 ? 0 : 2, w.h.x, w.h.y, Math.cos(a) * sp, Math.sin(a) * sp, 2 + R() * 4, 6 + R() * 22, cols[i % 7], 0, 0.9); } await k.tween(3.4, t => { U.bang = t * 3.9; }); U.bang = -1; g.view.stage(0); U.dim = 1; U.hideObj = false; g.synth.play(g.songs[0]);
    g.film('Voidmunch', 'You ate all of it.'); await k.wait(3); g.film(); s.form = form;
  });
  document.body.classList.remove('eaten'); g.ui.nav.style.opacity = ''; for (const e of document.querySelectorAll('#hud *,nav *,#acts *')) e.getAnimations && e.getAnimations().forEach(a => a.cancel()); w.quiet = false; w.frozen = false;
}
const $1 = q => document.querySelector(q);
