// The whole game with a player who is there for a part of the time: small resets, downloads, all nine big resets, dreams, universes.
// node tools/run.mjs sim/long.mjs h=700 a=.3 s=1        hours, share of the time spent playing actively, seed
// node tools/run.mjs sim/long.mjs h=700 tune=1          finds the numbers of zeros (T) that put every layer at the hours in GOAL
import { Core, fresh, TUNE } from '../clock/core.js';
import { ARCH, VIRUS, BENCH, KERN } from '../clock/data.js';
import { DT, LAYERS, LAY, FILES_, SIGNS, UNIS, PCS } from '../clock/deep.js';
import { lg, time, fmt } from '../shared/num.js';
import { Play } from '../clock/play.js';
export const GOAL = { lan: 15, mind: 45, cld: 100, sky: 180, tim: 290, plg: 430, end: 650 }, GATE = { lan: 10, mind: 11, cld: 13, sky: 15, tim: 17, plg: 19 };
export function run({ hours = 700, active = 0.3, log = true, brief = false, seed = 1, tune = false, sess = 0, stop = null } = {}) {
  let sd = seed; Math.random = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  const c = new Core(fresh()), s = c.s, dp = c.deep, d = s.deep, pl = new Play(c), marks = {}, h = () => s.t / 3600, line = k => { if (log && !brief) console.log(h().toFixed(2).padStart(8) + 'h  ' + k.padEnd(34) + ` ever e${lg(s.ever).toFixed(0).padEnd(7)} si ${lg(s.si.tot).toFixed(0)} ker ${lg(s.ker.tot).toFixed(0)} qb ${lg(s.qb.tot).toFixed(1)} ` + LAYERS.filter(l => d.L[l.id].n).map(l => `${l.id}${d.L[l.id].n}:${lg(d.L[l.id].tot).toFixed(1)}^${dp.bends[l.id].toFixed(2)}`).join(' ') + ` bend ${dp.bend.toFixed(2)} exp ${c.exp.toFixed(2)} p ${c.dragP.toFixed(2)}`); }, mk = k => { if (!(k in marks)) { marks[k] = h(); line(k); } };
  if (tune) for (const l of LAYERS) DT[l.id].T = Infinity; const need0 = BENCH.map(b => b.need); if (tune) for (let i = 10; i < 24; i++) BENCH[i].need = Infinity;
  const tried = {}; c.on((k, q) => { if (k === 'stage') mk('Pass ' + BENCH[q.from].name); if (k === 'finale') mk('THE END'); if (k === 'unvirus') tried[q.id] = lg(s.ever); if (k === 'rung' && q.best && (q.n < 4 || q.n % 5 === 0)) mk(q.id + ' ' + q.n); if (k === 'unideep' && q.won) mk('universe ' + q.id + ' ' + q.tier); });
  const news = [], NEW = { rung: q => q.best, tier: () => 1, lit: () => 1, cloud: () => 1, unideep: q => q.won, fuse: () => 1, stage: q => q.from >= s.st.best - 1, unvirus: () => 1 }; c.on((k, q) => { if (NEW[k] && NEW[k](q || {})) news.push([h(), k]); });
  // arranging cards properly is the slowest part, so most boards get a rough fit
  const fit = c.autofit.bind(c); let nf = 0; c.autofit = by => { if (h() < 6 || ++nf % 12 === 0) return fit(by); const L = Object.keys(s.cards).sort((x, y) => c.lv(y) - c.lv(x)), b = s.board.cards; for (let i = 0; i < 12; i++) b[i] = c.grid[i] ? L.shift() || null : null; c.recalc(); };
  let br = 0, hr = 0, or = 0, lastTry = 0, steps = 0, buyT = 0, slowT = 0, dreamL = 0, dream = null; const R = {}, uT = {}; const near = []; for (let i = 1; i < 2000; i += i < 10 ? 1 : i < 50 ? 5 : i < 200 ? 10 : 20) near.push(i); let ni = 0; s.target = 85;
  const active_ = () => { if (active >= 1) return true; if (sess) { const x = h() % 24; return x < sess * 1; } return Math.random() < active; };
  const peak = (id, g, t, least) => { const r = g - Math.log10(Math.max(60, t)); if (R[id] === undefined || r > R[id]) { R[id] = r; return false; } return r < R[id] - 0.02 && least; };
  while (h() < hours && !s.done) {
    steps++; const H = h(), max = H < 30 ? 20 : H < 150 ? 40 : 60, dt = Math.max(H < 5 ? 0.5 : H < 30 ? 2 : H < 100 ? 6 : 12, Math.min(max, s.si.t * 0.03 + 0.3, s.t * 0.002)), md = active_() ? 'active' : 'auto';
    c.tick(dt, md); pl.sim(dt, md === 'active');
    if (tune) for (const k in GOAL) if (!marks['T_' + k] && h() >= GOAL[k]) { const L = k === 'end' ? lg(s.ever) : lg(d.L[k].top), z = Math.pow(10, Math.floor(Math.log10(L)) - 1), T = Math.floor(L / z) * z; marks['T_' + k] = T; if (k === 'end') { BENCH[23].need = T; DT.end = T; } else { DT[k].T = T; BENCH[GATE[k]].need = T; s.st.best = Math.max(s.st.best, LAY[k].bench); if (s.stage < GATE[k]) s.stage = GATE[k]; } if (log && !brief) console.log(`--- ${k}: T = ${T} at ${GOAL[k]}h`); }
    if (ni < near.length && h() >= near[ni]) { ni++; line('· ' + near[ni - 1] + 'h'); }
    if ((buyT += dt) < (H > 100 ? 30 : H > 30 ? 12 : 1)) continue; buyT = 0;
    if (dp.rungOk('volt')) dp.rung('volt'); c.buyAllProgs(); c.buyAllHW(); if (s.offers.length) { c.takeBoard(c.bestOffer(c.mastered < 14 && Math.random() < 0.5 ? 'new' : 'best')); s.board.w = 0.6; c.recalc(); }
    if (dp.rungOk('ent')) { dp.rung('ent'); or = hr = br = 0; continue; } if (dp.rungOk('comp')) { dp.rung('comp'); hr = br = 0; continue; } if (dp.rungOk('flash')) { dp.rung('flash'); br = 0; continue; }
    c.buyAllNodes(); if (s.ker.n) c.buyAllKern(); if (s.qb.n) { c.buyAllGates(); for (const f of ARCH) if (s.archs[f.id]) s.arch = f.id; }
    if (d.dl.on) while (d.dl.a.length < dp.slots) { const L = dp.dlFiles().filter(f => !d.dl.a.some(x => x[0] === f.id)).sort((a, b) => dp.dlTime(a.id) - dp.dlTime(b.id)); if (!L.length) break; dp.fetch(L[0].id); }
    if ((slowT += 1) % 3 === 0) for (const l of LAYERS) if (d.L[l.id].n) dp.spendOn(l.id);
    if (s.virus) { if (s.virusT > 900 + s.t * 0.004) c.leaveVirus(); continue; } if (d.sky.in) { if (d.sky.t > 1800) { uT[d.sky.in] = lg(s.ever); dp.leaveUni(false); } continue; }
    if (d.dream.on) { const L = lg(s.run); if (L > dream.L * 1.003) { dream.L = L; dream.t = s.t; } if (s.t - dream.t > 300 || s.t - dream.t0 > 5400) { dp.wake(); } continue; }
    if (d.L.mind.n && s.si.t < 60 && lg(s.top) > 0 && (lg(d.L.lan.top) > dreamL * 1.07 || !d.dream.best)) { dreamL = lg(d.L.lan.top); if (lg(s.si.tot) > 1 && dp.sleep()) { dream = { L: 0.001, t: s.t, t0: s.t }; continue; } }
    if (d.L.sky.n && s.si.t < 60 && s.t - (uT.t || 0) > 900) { const q = UNIS.map(u => [u.id, dp.uniGoal(u.id)]).filter(x => x[1] * 1.25 < lg(d.L.cld.top) && !(uT[x[0]] > lg(s.ever) * 0.9)).sort((a, b) => a[1] - b[1])[0]; if (q) { uT.t = s.t; dp.enterUni(q[0]); continue; } }
    if (s.ker.n >= 1 && s.si.t < 40 && s.t - lastTry > 120) { const g = VIRUS.map(x => [x.id, c.virusGoal(x.id)]).filter(x => x[1] * 1.35 < lg(s.ever) && !(tried[x[0]] > lg(s.ever) * 0.93)).sort((a, b) => a[1] - b[1])[0]; if (g) { lastTry = s.t; c.enterVirus(g[0]); continue; } }
    let done = false; for (let i = LAYERS.length - 1; i >= 0 && !done; i--) { const id = LAYERS[i].id, o = d.L[id]; if (!dp.can(id)) continue; const g = dp.gain(id); if (!o.n ? g.gte(5) || o.t > DT[id].age : peak(id, lg(g), o.t, g.gte(o.tot.mul(0.25)))) { dp.reset(id); mk(`${LAY[id].count} ${o.n}`); for (const k of ['ker', 'qb']) delete R[k]; for (let j = 0; j <= i; j++) delete R[LAYERS[j].id]; or = hr = br = 0; done = true; } } if (done) continue;
    if (c.canLeap()) { const g = c.qbGain(), r = g.toNumber() / Math.max(60, s.qb.t); if (r > or) or = r; else if (r < or * 0.92 && s.qb.t > (s.qb.n > 10 ? 900 : 3600) && g.gte(s.qb.tot.mul(0.1))) { c.leap(); mk('Quantum leap ' + s.qb.n); or = hr = br = 0; continue; } }
    if (c.canFormat()) { const g = c.kerGain(), r = lg(g) - Math.log10(Math.max(60, s.ker.t)); if (r > hr || !hr) hr = r; else if (r < hr - 0.02 && s.ker.t > 300 && g.gte(s.ker.tot.mul(0.03))) { c.format(); if (s.ker.n < 6 || s.ker.n % 20 === 0) mk('Format ' + s.ker.n); hr = br = 0; continue; } }
    if (c.canSwap()) { const g = c.siGain(), r = lg(g) - Math.log10(Math.max(20, s.si.t)); if (r > br || !br) br = r; else if ((r < br - 0.03 && g.gte(s.si.tot.mul(0.25))) || (s.si.t > 720 && s.ker.n < 60 && g.gte(s.si.tot.mul(0.01)))) { c.swap(); if (s.si.n < 4) mk('Swap ' + s.si.n); br = 0; } }
  }
  if (log && !brief) console.log('end', time(s.t), 'steps', steps, 'volt', d.rb.volt, 'flash', d.rb.flash, 'comp', d.rb.comp, 'ent', d.rb.ent, 'files', d.dl.n, JSON.stringify(d.dl.lv), 'net', d.net.own.join(' '), 'bw', lg(d.net.y).toFixed(0), 'dust', lg(d.dream.y).toFixed(0), 'rain', lg(d.clouds.y).toFixed(0), 'top cloud', d.clouds.top, 'stars', dp.litN, 'light', lg(d.sky.y).toFixed(0), 'uni', JSON.stringify(d.sky.uni), 'wheels', d.clock.lv.join(' '), 'turns', dp.turnsL().toFixed(1), 'fuse', JSON.stringify(d.fuse.lv), 'cpu', s.hw.cpu, 'virus', c.cleaned, 'cards', c.kinds);
  BENCH.forEach((b, i) => (b.need = tune ? b.need : need0[i])); void TUNE; void KERN; void FILES_; void SIGNS; void PCS; void fmt; void stop; return { c, s, marks, news };
}
// One screen that says how the whole game feels: when every layer opened, how the resets got faster, and how long nothing new happened
function table({ marks: m, news, s }) {
  const f = x => (x === undefined ? '-' : x.toFixed(x < 10 ? 2 : x < 100 ? 1 : 0)); const row = (n, p) => console.log(n.padEnd(8), [1, 2, 3, 4, 6, 10, 20, 40].map(k => (k + ': ' + f(m[p + k])).padEnd(10)).join(' ')); row('format', 'Format '); row('leap', 'Quantum leap ');
  for (const l of LAYERS) row(l.id, l.count + ' '); const all = [0, ...news.map(x => x[0])], gaps = []; for (let i = 1; i < all.length; i++) gaps.push([all[i] - all[i - 1], all[i - 1]]); gaps.sort((a, b) => b[0] - a[0]);
  const by = [0, 15, 45, 100, 180, 290, 430, 650], n = by.slice(1).map((b, i) => (news.filter(x => x[0] >= by[i] && x[0] < b).length / (b - by[i])).toFixed(1)); console.log('new things an hour, by layer:', n.join('  '), '| longest wait:', gaps.slice(0, 5).map(g => g[0].toFixed(1) + 'h at ' + g[1].toFixed(0)).join(', '), '| ever e' + lg(s.ever).toFixed(0), s.done ? 'DONE at ' + (s.t / 3600).toFixed(0) + 'h' : '');
}
if (process.argv[1].includes('long')) { const a = Object.fromEntries(process.argv.slice(2).map(x => x.split('='))); if (process.env.DT) { const o = JSON.parse(process.env.DT); for (const k in o) typeof o[k] === 'object' ? Object.assign(DT[k], o[k]) : (DT[k] = o[k]); } const t0 = Date.now(), r = run({ hours: +(a.h || 700), active: +(a.a || 0.3), seed: +(a.s || 1), tune: !!a.tune, sess: +(a.sess || 0), brief: !!a.brief }); if (a.brief) table(r); console.log('sim took', ((Date.now() - t0) / 1000).toFixed(0) + 's', a.tune ? JSON.stringify(Object.fromEntries(Object.entries(r.marks).filter(([k]) => k.startsWith('T_')))) : ''); }
