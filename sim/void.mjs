import { Core, fresh, TUNE, NODE, LING } from '../void/core.js';
import { ORBS, GROWTH, TREE, DMUP, LINGS, LOOM, FORMS, CURSES, STAGES } from '../void/data.js';
import { lg, p10, fmt, time } from '../shared/num.js';
// A player who never sleeps, buys the instant they can afford something, and resets close to the best moment.
export function run({ hours = 400, active = 1, log = true, seed = 1 } = {}) {
  let sd = seed; Math.random = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  const c = new Core(fresh()), s = c.s, marks = {}, mk = k => { if (!(k in marks)) { marks[k] = s.t; if (log) console.log((s.t / 3600).toFixed(2).padStart(8) + 'h  ' + k.padEnd(30) + ` uni e${lg(s.uni).toFixed(0)} dust e${lg(s.bb.tot).toFixed(1)} dm e${lg(s.hd.tot).toFixed(1)} str e${lg(s.ob.tot).toFixed(1)} bb${s.bb.n} hd${s.hd.n} ob${s.ob.n} exp${c.exp.toFixed(3)} x${c.tempo.toFixed(1)}`); } };
  c.on((k, d) => { if (k === 'stage') mk('Reach ' + STAGES[d.to].name); if (k === 'finale') mk('FINALE'); if (k === 'broke') mk(`curse ${d.id} ${d.tier}`); });
  c.on((k, d) => { if (k === 'uncurse') tried[d.id] = lg(s.ever); });
  let br = 0, hr = 0, or = 0, tried = {}, curseStart = 0, lastTry = 0;
  const mode = () => (active >= 1 || Math.random() < active ? 'active' : 'auto');
  let steps = 0; const tl = [0.1,0.25,0.5,0.75,1,1.5,2,3,4,6,8,12,16,24,32,48,64,96,128,160,200,256,320,400,500,640]; let ti = 0; const T = [];
  while (s.t < hours * 3600 && !s.done) {
    steps++; if (ti < tl.length && s.t >= tl[ti] * 3600) { T.push([tl[ti] + 'h', 'e' + lg(s.ever).toFixed(0), 'dust e' + lg(s.bb.tot).toFixed(1), 'dm e' + lg(s.hd.tot).toFixed(1), 'str e' + lg(s.ob.tot).toFixed(1), `bb${s.bb.n} hd${s.hd.n} ob${s.ob.n}`, 'exp' + c.exp.toFixed(3) + ' x' + c.tempo.toFixed(1), 'cur' + c.cursed].map(x => String(x).replace('e-Infinity', '-').padEnd(12)).join('') + (process.env.G ? '\n     ' + groups(c) : '')); ti++; }
    const dt = Math.max(0.5, Math.min(30, s.bb.t * 0.02, s.t * 0.002));
    c.tick(dt, mode()); c.buyAllOrbs(); c.buyAllGrowth(); c.buyAllNodes();
    if (s.deal.length) c.takeLaw(c.bestLaw(c.mastered < 24 && Math.random() < 0.5 ? 'new' : 'best'));
    if (s.hd.n) { c.buyAllDM(); const o = Object.keys(s.ling).sort((a, b) => score(b) - score(a)); s.eq = o.slice(0, c.slots); }
    if (s.ob.n) { for (const t of [...LOOM].reverse()) { const r = c.buyThread(t.id, Infinity, true); if (r.n) c.buyThread(t.id, Math.max(1, Math.floor(r.n * 0.6))); } for (const f of FORMS) if (!s.forms[f.id] && s.ob.str.gte(f.cost * 1.5)) c.setForm(f.id); for (const f of FORMS) if (s.forms[f.id]) s.form = f.id; }
    if (globalThis.DBG && steps % 2000 === 0) console.log('dbg', (s.t/3600).toFixed(1), 'uni', lg(s.uni).toFixed(1), 'eon', lg(s.eon).toFixed(1), 'stage', s.stage, s.boss.toFixed(2), 'curse', s.curse, 'bbt', s.bb.t.toFixed(0), 'hdt', s.hd.t.toFixed(0), 'gain', lg(c.bangGain()).toFixed(2), lg(s.bb.tot).toFixed(2), 'hdg', lg(c.hdGain()).toFixed(2), lg(s.hd.tot).toFixed(2), JSON.stringify(tried));
    if (s.curse) { if (s.curseT > 900 + s.t * 0.004) { c.leaveCurse(); } continue; }
    // curses: try one when the best run is well past its goal
    if (s.hd.n >= 1 && s.bb.t < 40 && s.t - lastTry > 120) { const g = CURSES.map(x => [x.id, c.curseGoal(x.id)]).filter(x => x[1] * 1.35 < lg(s.ever) && !(tried[x[0]] > lg(s.ever) * 0.93)).sort((a, b) => a[1] - b[1])[0]; if (g) { lastTry = s.t; c.enterCurse(g[0]); continue; } }
    if (c.canOB()) { const g = c.obGain(), r = g.toNumber() / Math.max(60, s.ob.t); if (r > or) or = r; else if (r < or * 0.92 && s.ob.t > 3600 && g.gte(s.ob.tot.mul(0.08)) ) { c.eatSelf(); mk('Eat yourself #' + s.ob.n); or = hr = br = 0; continue; } }
    if (c.canHD()) { const g = c.hdGain(), r = lg(g) - Math.log10(Math.max(60, s.hd.t)); if (r > hr || !hr) hr = r; else if (r < hr - 0.02 && s.hd.t > 300 && g.gte(s.hd.tot.mul(0.03)) && s.hd.n < 400) { c.heatDeath(); mk('Heat Death #' + s.hd.n); hr = br = 0; continue; } }
    if (c.canBang()) { const g = c.bangGain(), r = lg(g) - Math.log10(Math.max(20, s.bb.t)); if (r > br || !br) br = r; else if (r < br - 0.03 && g.gte(s.bb.tot.mul(0.25))) { c.bang(); mk('Big Bang #' + s.bb.n); br = 0; } }
  }
  if (log) { console.log('--- timeline'); T.forEach(x => console.log(x)); }
  if (log) console.log('end', time(s.t), 'steps', steps, 'uni e' + lg(s.ever).toFixed(0), 'dust e' + lg(s.bb.best).toFixed(1), 'dm e' + lg(s.hd.tot).toFixed(1), 'str e' + lg(s.ob.tot).toFixed(1), `bb${s.bb.n} hd${s.hd.n} ob${s.ob.n}`, 'ach', Object.keys(s.ach).length, 'curses', c.cursed, 'laws', c.mastered, 'stars', c.stars);
  return { c, s, marks };
}
function groups(c) { // where the mass multiplier comes from, in powers of ten
  const s = c.s, W = (list, l) => { let r = { m: 0, d: 0, q: 0 }; for (const [k, op, v] of list) { const x = op === 'x' ? Math.log10(v) * l : op === '+' ? Math.log10(1 + v * l) : 0; if (k === 'mass') r.m += x; if (k === 'orb') r.m += x; if (k === 'dust') r.d += x; if (k === 'dm') r.q += x; } return r; };
  const g = { pool: { m: c.poolMass.dust, d: 0, q: 0 }, poolDM: { m: c.poolMass.dm, d: 0.4 * c.poolMass.dm, q: 0 }, poolS: { m: c.poolMass.str, d: 0, q: 0 } };
  const add = (n, r) => { const o = (g[n] = g[n] || { m: 0, d: 0, q: 0 }); o.m += r.m; o.d += r.d; o.q += r.q; };
  for (const n of TREE) add('tree', W(n.fx, s.tree[n.id] || 0)); for (const n of DMUP) add('dmup', W(n.fx, s.dmu[n.id] || 0)); for (const id of s.eq) add('ling', W(LING[id].fx, s.ling[id] || 0)); for (const n of CURSES) add('curse', W(n.fx, s.curses[n.id] || 0)); for (const n of LOOM) add('loom', W(n.fx, s.loom[n.id] || 0));
  return Object.entries(g).map(([k, r]) => `${k}:${r.m.toFixed(1)}/${r.d.toFixed(1)}/${r.q.toFixed(1)}`).join('  ');
}
const score = id => ({ old: 9, zero: 8, hush: 7, moth: 6.5, orbo: 3, nib: 6, ash: 5, twin: 4, gulp: 2, zip: 2.5, sizzle: 1, goldie: 1.5 }[id]);
if (process.argv[1].includes('void')) { if (process.env.DBG) globalThis.DBG = 1; if (process.env.OV) { const o = JSON.parse(process.env.OV); Object.assign(TUNE, o.T || {}); (o.need || []).forEach((n, i) => (STAGES[i].need = n)); if (o.orb) ORBS.forEach((x, i) => { x.cost *= o.orb[i] ?? 1; }); if (o.bg) GROWTH[0].g = o.bg; } const a = Object.fromEntries(process.argv.slice(2).map(x => x.split('='))); run({ hours: +(a.h || 50), active: +(a.a || 1), seed: +(a.s || 1) }); }
