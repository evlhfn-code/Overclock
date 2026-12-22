// A computer player that never sleeps and never plays the arcade: how long until each benchmark, swap, format and leap?
// node tools/run.mjs sim/clock.mjs h=300 a=1 s=1     hours, share of the time spent playing actively, seed
import { Core, fresh, TUNE } from '../clock/core.js';
import { PROGS, HARD, GATES, ARCH, VIRUS, BENCH } from '../clock/data.js';
import { lg, p10, time, fmt } from '../shared/num.js';
import { Play } from '../clock/play.js';
export function run({ hours = 400, active = 1, log = true, seed = 1 } = {}) {
  let sd = seed; Math.random = () => { sd = (sd * 16807) % 2147483647; return sd / 2147483647; };
  const c = new Core(fresh()), s = c.s, pl = new Play(c), marks = {}, mk = k => { if (!(k in marks)) { marks[k] = s.t; if (log) console.log((s.t / 3600).toFixed(2).padStart(8) + 'h  ' + k.padEnd(30) + ` run e${lg(s.run).toFixed(0)} si e${lg(s.si.tot).toFixed(1)} ker e${lg(s.ker.tot).toFixed(1)} qb e${lg(s.qb.tot).toFixed(1)} sw${s.si.n} f${s.ker.n} q${s.qb.n} exp${c.exp.toFixed(3)} x${c.tempo.toFixed(1)}`); } };
  const tried = {}; c.on((k, d) => { if (k === 'stage') mk('Pass ' + BENCH[d.from].name); if (k === 'finale') mk('FINALE'); if (k === 'unvirus') tried[d.id] = lg(s.ever); });
  let br = 0, hr = 0, or = 0, lastTry = 0, steps = 0; const tl = [0.1, 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160, 200, 256, 320, 400, 500]; let ti = 0; const T = [];
  const mode = () => (active >= 1 || Math.random() < active ? 'active' : 'auto'); s.target = 85;
  while (s.t < hours * 3600 && !s.done) {
    steps++; if (ti < tl.length && s.t >= tl[ti] * 3600) { T.push([tl[ti] + 'h', 'e' + lg(s.ever).toFixed(0), 'si e' + lg(s.si.tot).toFixed(1), 'ker e' + lg(s.ker.tot).toFixed(1), 'qb e' + lg(s.qb.tot).toFixed(1), `sw${s.si.n} f${s.ker.n} q${s.qb.n}`, 'exp' + c.exp.toFixed(3) + ' x' + c.tempo.toFixed(1), 'vir' + c.cleaned + ' F' + c.lF.toFixed(1) + '/' + c.lC.toFixed(1) + ' cards' + c.kinds + ' cm' + fmt(c.power.reduce((a, b) => a + b, 0)) + ' lv' + s.p.lv + ' clk' + c.clkL.toFixed(1) + ' run' + (c.runL + Math.log10(c.avgV || 1)).toFixed(1) + ' fl' + c.flowB.toFixed(0)].map(x => String(x).replace('e-Infinity', '-').padEnd(12)).join('')); ti++; }
    const dt = Math.max(0.5, Math.min(30, s.si.t * 0.02, s.t * 0.002));
    const md = mode(); c.tick(dt, md); pl.sim(dt, md === 'active'); c.buyAllProgs(); c.buyAllHW(); c.buyAllNodes();
    if (s.offers.length) { c.takeBoard(c.bestOffer(c.mastered < 14 && Math.random() < 0.5 ? 'new' : 'best')); s.board.w = 0.6; c.recalc(); /* built by hand, half carefully */ }
    if (s.ker.n) c.buyAllKern();
    if (s.qb.n) { for (const t of [...GATES].reverse()) { const r = c.buyGate(t.id, Infinity, true); if (r.n) c.buyGate(t.id, Math.max(1, Math.floor(r.n * 0.6))); } for (const f of ARCH) if (!s.archs[f.id] && s.qb.cur.gte(f.cost * 1.5)) c.setArch(f.id); for (const f of ARCH) if (s.archs[f.id]) s.arch = f.id; }
    if (s.virus) { if (s.virusT > 900 + s.t * 0.004) c.leaveVirus(); continue; }
    if (s.ker.n >= 1 && s.si.t < 40 && s.t - lastTry > 120) { const g = VIRUS.map(x => [x.id, c.virusGoal(x.id)]).filter(x => x[1] * 1.35 < lg(s.ever) && !(tried[x[0]] > lg(s.ever) * 0.93)).sort((a, b) => a[1] - b[1])[0]; if (g) { lastTry = s.t; c.enterVirus(g[0]); continue; } }
    if (c.canLeap()) { const g = c.qbGain(), r = g.toNumber() / Math.max(60, s.qb.t); if (r > or) or = r; else if (r < or * 0.92 && s.qb.t > 3600 && g.gte(s.qb.tot.mul(0.1))) { c.leap(); mk('Quantum leap #' + s.qb.n); or = hr = br = 0; continue; } }
    if (c.canFormat()) { const g = c.kerGain(), r = lg(g) - Math.log10(Math.max(60, s.ker.t)); if (r > hr || !hr) hr = r; else if (r < hr - 0.02 && s.ker.t > 300 && g.gte(s.ker.tot.mul(0.03)) && s.ker.n < 400) { c.format(); mk('Format #' + s.ker.n); hr = br = 0; continue; } }
    if (c.canSwap()) { const g = c.siGain(), r = lg(g) - Math.log10(Math.max(20, s.si.t)); if (r > br || !br) br = r; else if ((r < br - 0.03 && g.gte(s.si.tot.mul(0.25))) || (s.si.t > 720 && s.ker.n < 60 && g.gte(s.si.tot.mul(0.01)))) { c.swap(); mk('Swap #' + s.si.n); br = 0; } }
  }
  if (log) { console.log('--- timeline'); T.forEach(x => console.log(x)); console.log('end', time(s.t), 'steps', steps, 'ever e' + lg(s.ever).toFixed(0), 'si e' + lg(s.si.best).toFixed(1), 'ker e' + lg(s.ker.tot).toFixed(1), 'qb e' + lg(s.qb.tot).toFixed(1), `sw${s.si.n} f${s.ker.n} q${s.qb.n}`, 'ach', Object.keys(s.ach).length, 'virus', c.cleaned, 'boards', c.mastered, 'cards', c.kinds); }
  return { c, s, marks };
}
if (process.argv[1].includes('clock')) { if (process.env.OV) { const o = JSON.parse(process.env.OV); Object.assign(TUNE, o.T || {}); (o.need || []).forEach((n, i) => (BENCH[i].need = n)); if (o.prog) PROGS.forEach((x, i) => { x.cost *= o.prog; }); } const a = Object.fromEntries(process.argv.slice(2).map(x => x.split('='))); run({ hours: +(a.h || 50), active: +(a.a || 1), seed: +(a.s || 1) }); }
