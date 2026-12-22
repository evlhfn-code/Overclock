// Thousands of damaged saves: random junk in random places of what Build Day, the Room, Beat Tape and the forum remember. Loading and playing on must never break
import { fresh, known, Core } from '../clock/core.js';
import { Play } from '../clock/play.js';
import { Forum } from '../clock/forum.js';
import { merge } from '../shared/util.js';
let seed = 7; const R = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff), pick = a => a[Math.floor(R() * a.length)];
const junk = () => pick([null, undefined, -1, 1e99, NaN, 'x', '', true, false, [], {}, [1, 2], { a: 1 }, 0.5, 'constructor', '__proto__', [null], [[1]], { t: null }, -1e15, '12']);
const paths = (o, p = []) => { const L = []; for (const k in o) { L.push([...p, k]); if (o[k] && typeof o[k] === 'object') L.push(...paths(o[k], [...p, k])); } return L; };
const bad = new Map(), note = (w, e) => { const k = w + ': ' + String(e && e.stack || e).split('\n').slice(0, 3).join(' | '); bad.set(k, (bad.get(k) || 0) + 1); };
const now = 1.77e9;
const game = s => { const core = new Core(s), play = new Play(core), g = { s, core, play, save() {}, mute: false }; g.forum = new Forum(g); return g; };
for (let i = 0; i < 6000; i++) {
  const s = fresh(); if (i % 3) { try { const g = game(s), F = g.forum; F.now = () => now; F.open(now); for (let k = 0; k < 40; k++) F.beat(now + k * 60, 60); for (const k of ['build', 'tape', 'room']) F.tell(k, { w: 1, clean: true, first: true, id: 't_beige', side: 0, pct: 97, n: 3 }); } catch (e) { note('setup', e); } }
  const raw = JSON.parse(JSON.stringify(s)); for (const k of ['bld', 'room', 'tape', 'forum']) { const P = paths(raw.p[k]); for (let j = 0; j < 1 + R() * 3; j++) { const q = R() < 0.05 ? [] : pick(P); let o = raw.p, L = [k, ...q]; for (let n = 0; n < L.length - 1 && o && typeof o === 'object'; n++) o = o[L[n]]; if (o && typeof o === 'object') { try { o[L[L.length - 1]] = junk(); } catch {} } } }
  if (R() < 0.3) raw.board.w = junk(); let t, h; const txt = JSON.stringify(raw);
  try { t = known(merge(fresh(), JSON.parse(txt))); } catch (e) { note('load', e); continue; }
  try { h = game(t); const r = h.core.rateNow(); if (!isFinite(r.mantissa) || !isFinite(r.exponent)) throw new Error('the rate is ' + r); } catch (e) { note('core', e); continue; }
  try { const f = h.forum; f.now = () => now + 4000; for (let k = 0; k < 30; k++) f.beat(now + 2400 + k * 60, 60); if (t.p.forum.on) for (const q of f.list(now + 4000)) { f.title(q); f.size(q, now + 4000); f.key(q); f.read(q); } } catch (e) { note('forum', e); }
}
console.log(bad.size ? [...bad].sort((a, b) => b[1] - a[1]).slice(0, 14).map(([k, n]) => n + ' × ' + k).join('\n') : 'nothing breaks'); process.exit(bad.size ? 1 : 0);
