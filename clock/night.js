// Night Shift, the rules: a repair counter that is open from ten to six. Nothing in here draws or makes a sound.
// It borrows the Run engine from the main game, so every card, pair and quirk works the same way in here.
import { Core } from './core.js';
import { CARDS, RAR, FAM } from './data.js';
import { RUN, AWAKE, secText as S, mulText as X } from './more.js';
import { clamp } from '../shared/num.js';

const CARD = Object.fromEntries(CARDS.map(c => [c.id, c])), Q = Math.sqrt, KNOWN = new Proxy({}, { get: () => 1 });
export const LAST = 24, SLOTS = [1, 2, 5, 6, 0, 4, 9, 10, 3, 7, 8, 11], SLOTP = [5, 7, 9, 12, 15, 19, 24, 30];
export const MODES = [{ id: 'safe', name: 'Safe', m: 1, r: -18, t: 8 }, { id: 'hot', name: 'Hot', m: 1.5, r: 8, t: 17 }, { id: 'red', name: 'Red', m: 2.5, r: 28, t: 28 }];
export const LV = l => Math.pow(l, 1.12), SHINE = [1, 1.4, 2, 3, 4.5, 8], SHP = [0, 2, 3, 5, 7, 11];
// How strong a card is in here next to the others
const W = { water: 0.8, tv: 0.7, ether: 1.3, ghost: 0.3, pizza: 0.7, bees: 0.8, coin: 1 };

export const TOOLS = {
  coffee: { name: 'Coffee', cost: 3, say: 'One more try with the next customer.' },
  soda: { name: 'Warm Soda', cost: 4, say: 'The next Run is a Super Run. Every card fires twice.' },
  tape: { name: 'Duct Tape', cost: 3, say: 'Holds one crash together. Used by itself.' },
  treat: { name: 'Cat Treat', cost: 2, say: 'The cat stays for three customers. People tip a dollar more.' },
  driver: { name: 'Screwdriver', cost: 5, say: 'Drop it on a card for one more star.', on: 1 },
  ice: { name: 'Bag of Ice', cost: 2, say: 'The next chip starts 30 degrees colder.' },
  coupon: { name: 'Coupon', cost: 2, say: 'The next four new shelves are free.' },
  crate: { name: 'Unmarked Box', cost: 4, say: 'One random card. A better finish is likely. Needs a free slot.', slot: 1 },
  polish: { name: 'Shoe Polish', cost: 5, say: 'Drop it on a card for a better finish.', on: 1 },
};

// What you bring to work. need: customers served in one shift before it unlocks
const K = (id, name, say, cards, o = {}) => ({ id, name, say, cards, cash: 6, need: 0, ...o });
export const KITS = [
  K('dale', 'Dale\'s Toolbox', 'A little of everything. He wants it back.', { 1: ['punch'], 2: ['fan'], 5: ['sound'] }),
  K('ice', 'Cooler Box', 'The chip stays 14 degrees colder. Hot and Red crash far less.', { 1: ['water'], 2: ['fan'], 5: ['volt'] }, { need: 4, cold: 14 }),
  K('bet', 'Lucky Wallet', 'Anything with a chance hits twice as often. $4 extra.', { 1: ['tv'], 2: ['modem'], 5: ['lotto'] }, { need: 7, cash: 10, luck: 10.1 }),
  K('dark', 'Haunted Drawer', 'Two more slots. One try less.', { 1: ['ghost'], 2: ['chipz'], 5: ['sound'] }, { need: 10, slots: 2, tries: -1 }),
  K('net', 'Bag of Cables', 'Six packets on the board, and one more with every customer.', { 1: ['ether'], 2: ['serial'], 5: ['sound'] }, { need: 13, pk: 6, more: 1 }),
  K('gold', 'The Good Toolbox', 'Everything in it shines. Everybody wants more, and more, and more.', { 1: ['phys', 1, 3], 2: ['gfx', 1, 4], 5: ['sound', 2, 3] }, { need: 24, hard: 3, grow: 1.18 }),
];
const KIT = Object.fromEntries(KITS.map(k => [k.id, k]));

// Every third customer brings one of these
export const NIGHTMARES = {
  loose: { name: 'Loose Slots', say: 'Two of your cards do nothing.', need: 0.8 },
  back: { name: 'Built Backwards', say: 'Cards fire from last to first.', q: 'left' },
  hurry: { name: 'Taxi Is Waiting', say: 'One try less.', tries: -1 },
  oven: { name: 'Built Into an Oven', say: 'Crash risk is 15% higher.', risk: 15 },
  haunt: { name: 'Haunted', say: 'Every card fires twice. It wants a lot more.', q: 'haunted', need: 2.4 },
  alone: { name: 'Do Not Touch', say: 'Pairs do not work.', nopair: 1 },
  tiny: { name: 'Tiny Case', say: 'Only the first five cards fire.', max: 5 },
  brave: { name: 'No Safe Mode', say: 'Hot or Red. Nothing else.', nosafe: 1, need: 0.9 },
  cold: { name: 'Left in the Snow', say: 'Flow and streak start from zero.', cold: 1 },
  allergy: { name: 'Allergies', say: 'One family of cards does nothing.', fam: 1, need: 0.75 },
  shot: { name: 'One Shot', say: 'A single try. It wants a lot less.', tries: -3, need: 0.42 },
  fog: { name: 'Fogged Up', say: 'You cannot see how risky it is.', fog: 1, risk: 6 },
  twice: { name: 'Two for One', say: 'Wants twice as much. Pays twice as much.', need: 2, pay: 2 },
  cheap: { name: 'The Cheapskate', say: 'Pays nothing. Every Run costs you $1.', cheap: 1, need: 0.8 },
};

export const WHO = [
  ['Gary', 'It smells like toast. I was making toast.'], ['Brenda', 'I downloaded a horse.'], ['Big Steve', 'It is stuck on Tuesday.'], ['Nana Jo', 'The cursor left. It did not say why.'], ['Todd', 'I cleaned it. With soup.'],
  ['A Child', 'It was like that when I got here.'], ['Professor Lund', 'It disagrees with me.'], ['The Twins', 'We both know the password. They are different.'], ['Marge', 'The internet fell out.'], ['Phil', 'My sandwich is in there.'],
  ['Deb from HR', 'It has seen something it should not have.'], ['Captain Rick', 'She took on water.'], ['Lou', 'I pressed every key, to be safe.'], ['Mrs. Park', 'It prints by itself. We have no printer.'], ['DJ Crouton', 'It plays one song. It is not a song.'],
  ['Wendell', 'I sat on it. Twice.'], ['Somebody\'s Dad', 'I can fix it myself. I did fix it myself.'], ['Jen', 'It keeps calling me Kevin.'], ['The Mayor', 'You never saw me.'], ['Ollie', 'There is a bee in it. Be nice to the bee.'],
  ['Pam', 'It works. I just like it here.'], ['Magnus', 'I gave it a name. Now I cannot turn it off.'], ['Night Nurse', 'It has to be alive by six.'], ['Zed', 'I have 4,000 tabs open. I need them all.'], ['Uncle Ferd', 'I won it in a card game.'],
  ['Rhonda', 'It makes the noise. You know the noise.'], ['Tiny', 'I hugged it.'], ['Gus', 'It has been updating since March.'], ['Vlad', 'It does not like the sun. Same.'], ['Coach', 'Make it run faster. That is all I ask of anyone.'],
  ['Lunch Lady', 'There is gravy. Do not ask how much.'], ['Kevin', 'It keeps calling me Jen.'], ['Agent Bob', 'I am a regular man with a regular PC.'], ['Trudy', 'I turned it off and on again. It stayed off.'], ['Dr. Fang', 'Open wide. No, the PC.'], ['Hal', 'It will not open the door.'],
];
export const BYE = ['It is alive!', 'It stopped screaming.', 'You are a wizard.', 'It even smells better.', 'I will tell everyone. Both of them.', 'Can you do toasters?', 'Keep the change. There is none.', 'I owe you a sandwich.', 'What did it have? Never mind.', 'My horse is still in there. Good.'];

export const RANK = [[0, 'Intern'], [3, 'Trainee'], [6, 'Night Owl'], [9, 'Solder Artist'], [12, 'Shift Lead'], [15, 'Card Shark'], [18, 'Local Legend'], [21, 'Almost Morning'], [24, 'Sunrise Club'], [30, 'Never Went Home'], [36, 'Owns the Place']];
export const rankOf = n => RANK.filter(r => n >= r[0]).pop()[1];
const pickW = (L, w, r) => { let t = L.reduce((a, q) => a + w(q), 0) * r(); for (const q of L) if ((t -= w(q)) <= 0) return q; return L[L.length - 1]; };
export const TUNE = { a: 80, g: 1.56, late: 0.012, bad: 1.15, pay: 4 };
export const need = n => { const k = Math.min(n, 60); return TUNE.a * Math.pow(TUNE.g, k + TUNE.late * k * k * 0.5) * Math.pow(2, Math.max(0, n - 60)) * (n % 3 === 2 ? TUNE.bad + Math.min(0.4, n * 0.03) : 1) * (n < 4 ? 0.76 + n * 0.06 : 1); };

export class Night {
  constructor(sv, rnd = Math.random, kit = 'dale') {
    this.rnd = rnd; Object.assign(this, { n: 0, cash: 6, bank: 0, open: SLOTS.slice(0, 4), cards: {}, runs: 0, flow: 10, streak: 0, ai: 0, plant: 6, slice: 8, pk: 0, fill: 0, tf: 0, sup: 0, tape: 0, coffee: 0, cat: 0, bag: [], seen: [], ph: 'shop', shelf: [], rr: 1, free4: 0, chill: 0, job: null, top: 0, crashes: 0, sun: 0, kit }, sv || {});
    if (!sv) { const k = this.k; this.cash = k.cash; this.pk = k.pk || 0; this.open = SLOTS.slice(0, 4 + (k.slots || 0)); this.cards = {}; for (const i in k.cards) { const [id, lv = 1, f = 0] = k.cards[i]; this.cards[i] = { id, lv, f }; } this.stock(); return; }
    // From a newer version: cards, tools and nightmares this one has never heard of
    const J = this.job; for (const i in this.cards) if (!this.cards[i] || !CARD[this.cards[i].id]) delete this.cards[i]; this.shelf = this.shelf.map(o => (o && (o.k === 'card' ? CARD[o.id] : o.k === 'tool' && TOOLS[o.id]) ? o : null)); this.bag = this.bag.filter(k => NIGHTMARES[k]); if (J && !NIGHTMARES[J.rule]) J.rule = null; if (J && !WHO[J.who]) J.who = 0;
  }
  get k() { return KIT[this.kit] || KITS[0]; }
  get base() { return 36 - (this.k.cold || 0); }
  save() { const o = { ...this }; delete o.rnd; return JSON.parse(JSON.stringify(o)); }

  // --- the shelf
  price(o) { return o.k === 'tool' ? TOOLS[o.id].cost : [3, 5, 6, 8, 10][RAR[o.id]] + SHP[o.f]; }
  stock() {
    const own = new Set(Object.values(this.cards).map(c => c.id)), had = new Set(), r = this.rnd, n = this.n, L = []; for (let i = 0; i < 3; i++) { const q = pickW(CARDS.filter(c => !had.has(c.id)), c => [100, 58, 30, 14, 5][RAR[c.id]] * (own.has(c.id) ? 2.1 : 1) * (RAR[c.id] > 1 ? 0.6 + Math.min(1, n * 0.05) : 1), r); had.add(q.id); const x = r(), k = Math.min(2.2, 1 + n * 0.05); L.push({ k: 'card', id: q.id, f: x < 0.0015 * k ? 5 : x < 0.008 * k ? 4 : x < 0.028 * k ? 3 : x < 0.075 * k ? 2 : x < 0.19 * k ? 1 : 0 }); }
    const T = Object.keys(TOOLS).filter(t => t !== 'treat' || this.cat < 1); for (let i = 0; i < 2; i++) L.push({ k: 'tool', id: T.splice(Math.floor(r() * T.length), 1)[0] }); this.shelf = L;
  }
  get shelfCost() { return this.free4 > 0 ? 0 : this.rr; }
  reroll() { if (this.free4 > 0) this.free4--; else { if (this.cash < this.rr) return false; this.cash -= this.rr++; } this.stock(); return true; }
  get slotCost() { return this.open.length >= 12 ? Infinity : SLOTP[Math.max(0, this.open.length - 4 - (this.k.slots || 0))]; }
  addSlot() { if (this.cash < this.slotCost) return false; this.cash -= this.slotCost; const i = SLOTS[this.open.length]; this.open.push(i); return i; }
  has(id) { for (const i in this.cards) if (this.cards[i].id === id) return +i; return -1; }
  free() { return this.open.filter(i => !this.cards[i]).sort((a, b) => a - b); }
  // What would happen if shelf item i went to slot j: 'new', 'star', 'use' or a reason why not
  can(i, j) { const o = this.shelf[i]; if (!o) return 'gone'; if (this.cash < this.price(o)) return 'poor'; if (o.k === 'tool' && TOOLS[o.id].slot) return this.free().length ? 'use' : 'full'; if (o.k === 'tool') return TOOLS[o.id].on ? (j >= 0 && this.cards[j] ? (o.id === 'polish' && this.cards[j].f > 4 ? 'max' : 'use') : 'aim') : 'use'; if (this.has(o.id) >= 0) return 'star'; if (j === undefined || j < 0) return this.free().length ? 'new' : 'full'; return !this.open.includes(j) ? 'shut' : this.cards[j] ? (this.free().length ? 'new' : 'full') : 'new'; }
  buy(i, j = -1) {
    const w = this.can(i, j), o = this.shelf[i]; if (!['new', 'star', 'use'].includes(w)) return { no: w }; this.cash -= this.price(o); this.shelf[i] = null;
    if (o.k === 'tool') { const c = this.cards[j]; if (o.id === 'driver') c.lv++; else if (o.id === 'polish') c.f++; else if (o.id === 'coffee') this.coffee++; else if (o.id === 'soda') this.sup++; else if (o.id === 'tape') this.tape++; else if (o.id === 'treat') this.cat += 3; else if (o.id === 'ice') this.chill = 30; else if (o.id === 'coupon') this.free4 += 4; else if (o.id === 'crate') { const own = new Set(Object.values(this.cards).map(q => q.id)), q = pickW(CARDS.filter(k => !own.has(k.id)), k => [60, 50, 40, 26, 12][RAR[k.id]], this.rnd), x = this.rnd(), at = this.open.includes(j) && !this.cards[j] ? j : this.free()[0]; this.cards[at] = { id: q.id, lv: 1, f: x < 0.02 ? 5 : x < 0.08 ? 4 : x < 0.2 ? 3 : x < 0.42 ? 2 : x < 0.72 ? 1 : 0 }; return { ok: 'crate', at }; } return { ok: w, at: TOOLS[o.id].on ? j : -1 }; }
    if (w === 'star') { const at = this.has(o.id), c = this.cards[at]; c.lv++; c.f = Math.max(c.f, o.f); return { ok: w, at }; }
    const at = j >= 0 && this.open.includes(j) && !this.cards[j] ? j : this.free()[0]; this.cards[at] = { id: o.id, lv: 1, f: o.f }; return { ok: w, at };
  }
  worth(j) { const c = this.cards[j]; return c ? Math.max(1, Math.floor(([3, 5, 6, 8, 10][RAR[c.id]] * (1 + 0.6 * (c.lv - 1)) + SHP[c.f]) / 2)) : 0; }
  sell(j) { const w = this.worth(j); if (!w || Object.keys(this.cards).length < 2) return 0; this.cash += w; delete this.cards[j]; return w; }
  move(a, b) { if (a === b || !this.cards[a] || !this.open.includes(b)) return false; const x = this.cards[a], y = this.cards[b]; this.cards[b] = x; if (y) this.cards[a] = y; else delete this.cards[a]; const J = this.job, sw = L => L.map(i => (i === a ? b : i === b ? a : i)); if (J) { J.burnt = sw(J.burnt); J.dead = sw(J.dead); } return true; }

  // --- a customer
  next() {
    const r = this.rnd, n = this.n, bad = n % 3 === 2; let who = null; if (this.seen.length > WHO.length - 6) this.seen = []; do who = Math.floor(r() * WHO.length); while (this.seen.includes(who)); this.seen.push(who); let rule = null;
    if (bad) { this.fill3(); rule = this.bag.pop(); } const N = rule ? NIGHTMARES[rule] : {};
    if (this.cat < 1 && r() < 0.3) this.cat = 1; this.job = { who, rule, need: Math.round(need(n) * (N.need || 1) * (this.k.hard || 1) * Math.pow(this.k.grow || 1, n)), got: 0, tries: 4 + (N.tries || 0) + (this.k.tries || 0) + this.coffee, extra: 0, T: this.base - this.chill, burnt: [], dead: [], best: 0, bye: Math.floor(r() * BYE.length) }; this.coffee = 0; this.chill = 0; if (N.fam) { const F = {}; for (const i in this.cards) { const f = CARD[this.cards[i].id].fam; F[f] = (F[f] || 0) + 1; } const all = Object.keys(this.cards).length, L = Object.keys(F).filter(f => F[f] < all && F[f] <= Math.max(1, Math.round(all * 0.4))); if (L.length) { this.job.fam = L[Math.floor(r() * L.length)]; for (const i in this.cards) if (CARD[this.cards[i].id].fam === this.job.fam) this.job.dead.push(+i); } } this.flow = N.cold ? 0 : Math.max(10, this.flow - 14); if (N.cold) this.streak = 0;
    if (rule === 'loose') { const L = Object.keys(this.cards).map(Number); while (this.job.dead.length < 2 && L.length > 1) this.job.dead.push(L.splice(Math.floor(r() * L.length), 1)[0]); } if (n % 3 === 0) this.slice = 8; if (this.k.more) this.pk = Math.min(16, this.pk + this.k.more); this.ph = 'job'; return this.job;
  }
  // The next nightmare is known in advance, so there is time to get ready for it
  fill3() { if (this.bag.length) return; const r = this.rnd; this.bag = Object.keys(NIGHTMARES); for (let i = this.bag.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [this.bag[i], this.bag[j]] = [this.bag[j], this.bag[i]]; } }
  get dread() { this.fill3(); return this.bag[this.bag.length - 1]; }
  get rule() { return (this.job && this.job.rule && NIGHTMARES[this.job.rule]) || {}; }
  p(c) { return LV(c.lv) * SHINE[c.f] * (W[c.id] || 1); }
  off(i) { const J = this.job; return this.ph !== 'shop' && J && (J.burnt.includes(i) || J.dead.includes(i) || (this.rule.max && this.order().indexOf(i) >= this.rule.max)); }
  order() { const L = Object.keys(this.cards).map(Number).sort((a, b) => a - b), J = this.job; return this.ph !== 'shop' && J ? L.filter(i => !J.burnt.includes(i) && !J.dead.includes(i)) : L; }
  risk(m) { const J = this.job, M = MODES[m]; if (this.tape) return 0; return clamp(M.r + (J.T - 36) * 0.85 + (this.rule.risk || 0), 0, 95) / 100; }
  plan(m, rnd = this.rnd) {
    const J = this.job, M = MODES[m], N = this.rule, ids = Array(12).fill(null), pw = Array(12).fill(0), live = this.order().slice(0, N.max || 12); for (const i in this.cards) { ids[i] = this.cards[i].id; if (live.includes(+i)) pw[i] = Math.pow(this.p(this.cards[i]), 1 / 0.42); }
    const lv = {}; for (const i in this.cards) lv[this.cards[i].id] = this.cards[i].lv; const T = J ? J.T + M.t : 50; const o = { s: { board: { cards: ids, q: N.q }, p: { runs: this.runs, ai: this.ai, slice: this.slice, caught: this.cash * 5, squash: this.runs, plant: this.plant, duo: KNOWN } }, grid: Array(12).fill(1), power: pw, runS: 5 + 3 * this.pk, T, crit: 98, flow: this.flow, luck: this.k.luck || 1, runL: 0, woke: id => lv[id] >= 4, duos: N.nopair ? () => [] : Core.prototype.duos };
    const P = Core.prototype.runPlan.call(o, { rnd, cat: this.cat > 0, packets: this.pk, sync: this.streak * 5, sup: this.sup > 0 || this.tf >= 1, day: this.n >= 16, all: 1 }); P.sup = this.sup > 0 || this.tf >= 1; P.sum = P.sec * P.mul; P.total = P.sum * M.m; return P;
  }
  // What the Run did to everything
  resolve(m, P) {
    const J = this.job, M = MODES[m], N = this.rule, r = this.rnd, chance = this.risk(m), roll = r(), crash = roll < chance, out = { crash, chance, roll, total: 0, extra: 0 }; J.tries--; this.runs++; if (N.cheap) this.cash = Math.max(0, this.cash - 1); if (this.tape && MODES[m].r + (J.T - 36) * 0.85 + (N.risk || 0) > 0 && r() < clamp(MODES[m].r + (J.T - 36) * 0.85 + (N.risk || 0), 0, 95) / 100) { this.tape--; out.saved = 1; }
    if (P.sup) { if (this.sup > 0) this.sup--; else this.tf -= 1; }
    if (crash) { this.crashes++; this.streak = 0; J.T = this.base; const L = this.order(); if (L.length > 1) { out.burnt = L[Math.floor(r() * L.length)]; J.burnt.push(out.burnt); } }
    else { out.total = P.total; J.got += P.total; J.best = Math.max(J.best, P.total); this.top = Math.max(this.top, P.total); this.streak++; J.T = clamp(J.T + M.t - P.cooling, 18, 140); this.flow = clamp(this.flow + 9 + P.warm, 0, 100); this.fill = Math.min(1, this.fill + P.fill); if (this.fill >= 1 && J.extra < 3) { J.extra++; this.fill -= 1; J.tries++; out.extra = 1; } this.tf += P.tfill * 0.5; this.bank += P.si * 50; while (this.bank >= 1) { this.bank--; this.cash++; out.coin = (out.coin || 0) + 1; } if (P.taught) this.ai += 15; if (P.grew) this.plant = Math.min(80, this.plant + 2); if (P.ate && this.slice > 0) this.slice--; if (P.drag) this.pk = 0; this.pk = Math.min(16, this.pk + P.calls); }
    if (J.got >= J.need) out.done = this.pay(); else if (J.tries <= 0) out.fail = 1; return out;
  }
  pay() {
    const J = this.job, N = this.rule, over = J.got / J.need, L = []; const add = (t, v) => { if (v > 0) { L.push([t, v]); this.cash += v; } }; const had = this.cash;
    if (!N.cheap) add(J.rule ? 'Nightmare fixed' : 'Repair', (TUNE.pay + Math.min(5, Math.floor(this.n / 4)) + (J.rule ? 4 : 0)) * (N.pay || 1)); add(J.tries === 1 ? '1 try left' : J.tries + ' tries left', J.tries); add('Interest', Math.min(5, Math.floor(had / 5))); if (over >= 3) add(over >= 20 ? 'Ridiculous' : 'Overkill', over >= 20 ? 3 : over >= 6 ? 2 : 1); if (this.cat > 0) add('Cat', 1);
    this.cat = Math.max(0, this.cat - 1); this.n++; this.ph = 'pay'; return { L, over };
  }
  shop() { this.ph = 'shop'; this.job = null; this.rr = 1; this.stock(); }

  // --- words
  name(c) { return c.lv >= 4 ? AWAKE[c.id] : CARD[c.id].name; }
  // The few letters that fit on a card
  short(c) { const p = this.p({ lv: 1, f: 0, ...c }) * (c.lv >= 4 ? 1.5 : 1), q = Q(p), o = { dice: () => X(1 + 0.06 * q) + '/DOT', mic: () => X(1 + 0.11 * q) + '/MEDIA', solar: () => X(1 + (this.n >= 16 ? 0.45 : 0.12) * q), modem: () => X(1.8 + 0.7 * q) + '?', lotto: () => X(10 + 5 * q) + '?', tv: () => S(45 * p) + '?', fuse: () => X(1.8 + 0.6 * q) + '!', capt: () => 'COPY LAST', mirror: () => 'COPY NEXT', raid: () => 'UP + DOWN', neon: () => 'NEXT ×2', usb: () => 'NEXT TWICE', tape: () => 'REWIND', chipz: () => '???', router: () => 'RANDOM', ghost: () => S(10 * p) + '/GAP', bees: () => S(4 * p) + '/RUN', ether: () => S(6 * p) + '/NET', ram2: () => S(5 * p) + '/CARD', coin: () => S(p) + '/$', magnet: () => S(12 * p) + '/PKT', lava: () => S(0.4 * p) + '/FLOW', heat: () => S(0.25 * p) + '/°', rgb: () => X(1 + 0.08 * q) + '/KIND', punch: () => S(9 * p) + ' ×3?', sub: () => X(1 + 0.45 * q) + ' LAST', laser: () => X(1 + 0.35 * q) + ' CAT', phys: () => S(14 * p) + ' ×5?', volt: () => X(1 + 0.45 * q) + ' HOT' }[c.id]; if (o) return o(); const m = this.text({ lv: 1, f: 0, ...c }).match(/^(\+[\d.,]+[A-Za-z]* s|×\d+(\.\d+)?)/); return m ? m[0] : ''; }
  text(c) {
    const p = this.p(c) * (c.lv >= 4 ? 1.5 : 1), T = {
      fan: () => `${S(8 * p)}. Cools the chip by 4 degrees.`, water: () => `${S(18 * p)}. Cools the chip by 11 degrees.`, serial: () => `${S(10 * p)}, and half a dollar.`, sat: () => `${S(7 * p)}, and two packets land on the board. Each adds 3 s to every Run.`, turbo: () => `${X(1 + 0.16 * Q(p))}. Every sixth time, the next Run is a Super Run.`,
      clock2: () => `${X(1 + 0.1 * Q(p))}. Every fourth time you get one more try.`, ai: () => `${X(1 + 0.06 * Q(p) + 0.002 * Math.min(500, this.ai))}. Grows by 0.03 every Run, all night.`, magnet: () => `Takes every packet off the board. ${S(12 * p)} each. There ${this.pk === 1 ? 'is 1' : 'are ' + this.pk} now.`, pizza: () => `${S(60 * p)}. One slice less every Run. Fresh one every third customer.`,
      laser: () => `${X(1 + 0.35 * Q(p))} while the cat is around.`, modem: () => `${this.k.luck ? 'Two times' : 'One time'} in three, ${X(1.8 + 0.7 * Q(p))}. Otherwise only noise.`, lotto: () => `${this.k.luck ? 'Two times' : 'One time'} in fifteen, ${X(10 + 5 * Q(p))}.`,
      plant: () => `${S(p * (2 + this.plant))}. Grows by ${S(2 * p).slice(1)} with every Run.`, solar: () => `${X(1 + 0.45 * Q(p))} once the sky gets light, after three. ${X(1 + 0.12 * Q(p))} before that.`,
      coin: () => `${S(p)} for every dollar in your pocket.`, bees: () => `${S(4 * p)} for every Run tonight, up to 25.`, sound: () => `${X(1 + 0.2 * Q(p))}. Up to three times stronger while nothing crashes.`, ghost: () => `${S(10 * p)} for every empty slot, open or not.`,
    }; return T[c.id] ? T[c.id]() : RUN[c.id].d(p, { p: { ai: this.ai, slice: this.slice } });
  }
}
