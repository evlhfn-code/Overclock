// Everything version 2 added to the world: finishes, card runs, quirks, stickers, people, jobs, texts, files, events, drinks, skins.
import { trim, fmt } from '../shared/num.js';

export const FIN = [
  { name: 'Plain', m: 1, col: '#cfc4a5' }, { name: 'Foil', m: 1.5, col: '#9fe3ff', p: 0.11, cost: 12 }, { name: 'Holo', m: 2.5, col: '#ff9ff3', p: 0.034, cost: 50 },
  { name: 'Gold', m: 4, col: '#ffd84a', p: 0.0095, cost: 200 }, { name: 'Prism', m: 7, col: '#c0a2ff', p: 0.0022, cost: 800 }, { name: 'Glitched', m: 12, col: '#6bffb8', p: 0.0004, cost: 3000 },
];

// --- What every card does when a Run reaches it. R is the run in progress, p the card's power, i its slot.
const S = x => '+' + (x < 100 ? trim(x.toFixed(x < 10 ? 1 : 0)) : fmt(x)) + ' s', X = x => '×' + (x < 100 ? trim(x.toFixed(2)) : fmt(x)), Q = Math.sqrt;
export const secText = S, mulText = X;
export const RUN = {
  fan: { d: p => `${S(8 * p)}. Cools the chip.`, f: (R, p) => { R.add(8 * p); R.cool(4); } },
  heat: { d: p => `${S(0.25 * p)} for every degree on the chip.`, f: (R, p) => R.add(0.25 * p * R.T) },
  water: { d: p => `${S(18 * p)}. Cools the chip a lot.`, f: (R, p) => { R.add(18 * p); R.cool(11); } },
  sound: { d: p => `${X(1 + 0.2 * Q(p))}. A Sync streak makes it up to three times stronger.`, f: (R, p) => R.x(1 + 0.2 * Q(p) * (1 + Math.min(R.sync, 40) / 20)) },
  tv: { d: p => `Anywhere from nothing to ${S(45 * p)}.`, f: (R, p) => R.add(45 * p * R.rnd()) },
  gfx: { d: p => `${X(1 + 0.32 * Q(p))} away from the edge, a third of that on it.`, f: (R, p, i) => R.x(1 + (R.inner(i) ? 0.32 : 0.1) * Q(p)) },
  capt: { d: () => 'Copies the card that fired before it.', f: (R, p) => R.copy(R.last, p) },
  modem: { d: p => `One time in three, ${X(1.8 + 0.7 * Q(p))}. Otherwise only noise.`, f: (R, p) => (R.rnd() < R.odds(1 / 3) ? R.x(1.8 + 0.7 * Q(p)) : R.miss('KRRRSH')) },
  ether: { d: p => `${S(6 * p)} for each Network card on the board.`, f: (R, p) => R.add(6 * p * R.fam('net')) },
  serial: { d: p => `${S(10 * p)}, and it skims a little Silicon.`, f: (R, p) => { R.add(10 * p); R.skim(0.01); } },
  sat: { d: p => `${S(7 * p)}, and calls down two packets.`, f: (R, p) => { R.add(7 * p); R.packets(2); } },
  ram2: { d: p => `${S(5 * p)} for every card that fired before it.`, f: (R, p) => R.add(5 * p * R.n) },
  usb: { d: p => `${S(3 * p)}, and the next card fires twice.`, f: (R, p) => { R.add(3 * p); R.twice = true; } },
  raid: { d: () => 'Fires the cards above and below it again.', f: (R, p, i) => { let k = 0; for (const j of [i - 4, i + 4]) if (R.again(j)) k++; if (!k) R.miss('NO DISK'); } },
  phys: { d: p => `${S(14 * p)}. Every third Run, five times that.`, f: (R, p) => R.add(14 * p * (R.runs % 3 === 2 ? 5 : 1)) },
  volt: { d: p => `Up to ${X(1 + 0.45 * Q(p))}. Hotter chip, harder hit.`, f: (R, p) => R.x(1 + 0.45 * Q(p) * R.hot) },
  turbo: { d: p => `${X(1 + 0.16 * Q(p))}, and fills a third of Turbo.`, f: (R, p) => { R.x(1 + 0.16 * Q(p)); R.turbo(0.34); } },
  rgb: { d: p => `${X(1 + 0.08 * Q(p))}, stronger for every different family on the board.`, f: (R, p) => R.x(1 + 0.08 * Q(p) * R.fams()) },
  neon: { d: () => 'The next card hits twice as hard.', f: R => { R.boost = 2; R.note('NEXT ×2'); } },
  chipz: { d: () => 'Acts like a random card. Nobody knows which.', f: (R, p) => R.random(p) },
  tape: { d: () => 'Rewinds. The first two cards fire again.', f: R => { R.note('REWIND'); R.again(R.order[0]); R.again(R.order[1]); } },
  ghost: { d: p => `${S(10 * p)} for every slot without a card.`, f: (R, p) => R.add(10 * p * R.empty) },
  clock2: { d: p => `${X(1 + 0.1 * Q(p))}, and the next Run starts a quarter charged.`, f: (R, p) => { R.x(1 + 0.1 * Q(p)); R.charge(0.25); } },
  ai: { d: (p, s) => `${X(1 + 0.06 * Q(p) + 0.002 * Math.min(500, (s && s.p.ai) || 0))}. Learns something from every Run and keeps it forever.`, f: (R, p) => { R.x(1 + 0.06 * Q(p) + 0.002 * Math.min(500, R.s.p.ai)); R.learn(); } },
  plant: { d: (p, s) => `${S(p * (2 + ((s && s.p.plant) || 0)))}. Grows a little with every Run, for good.`, f: (R, p) => { R.add(p * (2 + (R.s.p.plant || 0))); R.grow(); } },
  dice: { d: p => `Rolls two dice. ${X(1 + 0.06 * Q(p))} for every dot. Doubles count half again.`, f: (R, p) => { const a = 1 + Math.floor(R.rnd() * 6), b = 1 + Math.floor(R.rnd() * 6); R.note(a === b ? `DOUBLE ${a}` : `${a} + ${b}`); R.x(1 + 0.06 * Q(p) * (a + b) * (a === b ? 1.5 : 1)); } },
  solar: { d: p => `${X(1 + 0.45 * Q(p))} by day. ${X(1 + 0.12 * Q(p))} by night.`, f: (R, p) => { if (!R.day) R.note('ZZZ'); R.x(1 + (R.day ? 0.45 : 0.12) * Q(p)); } },
  mic: { d: p => `${X(1 + 0.11 * Q(p))}, stronger for every Media card on the board.`, f: (R, p) => R.x(1 + 0.11 * Q(p) * R.fam('media')) },
  punch: { d: p => `${S(9 * p)}. Triple if it fires first.`, f: (R, p) => R.add(9 * p * (R.n === 0 ? 3 : 1)) },
  magnet: { d: p => `Pulls in every packet on the board. ${S(12 * p)} each.`, f: (R, p) => { const k = R.pull(); k ? R.add(12 * p * k) : R.miss('NOTHING'); } },
  pizza: { d: (p, s) => `${S(60 * p)} when fresh. One slice less every Run. ${s ? s.p.slice + ' of 8 slices left.' : ''}`, f: (R, p) => { R.s.p.slice > 0 ? R.add(60 * p * (R.s.p.slice / 8)) : R.miss('EMPTY BOX'); R.eat(); } },
  mirror: { d: () => 'Copies the card to its right.', f: (R, p, i) => (i % 4 < 3 && R.copy(i + 1, p)) || R.miss('NO SIGNAL') },
  coin: { d: p => `${S(p)} for every 5 packets and pop-ups caught on this board.`, f: (R, p) => R.add(p * Math.floor(R.s.p.caught / 5) + p) },
  fuse: { d: p => `${X(1.8 + 0.6 * Q(p))}. One time in five it ends the Run.`, f: (R, p) => { if (R.rnd() < 0.2) { R.miss('POP'); R.stop = true; } else R.x(1.8 + 0.6 * Q(p)); } },
  bees: { d: p => `${S(4 * p)} for every bug squashed on this board, up to 25.`, f: (R, p) => R.add(4 * p * Math.min(25, R.s.p.squash) + p) },
  sub: { d: p => `${X(1 + 0.45 * Q(p))} if it fires last.`, f: (R, p, i) => (i === R.order[R.order.length - 1] ? R.x(1 + 0.45 * Q(p)) : R.miss('WUB')) },
  router: { d: p => `${S(4 * p)}, and one random card fires again.`, f: (R, p, i) => { R.add(4 * p); const o = R.order.filter(k => k !== i); if (o.length) R.again(o[Math.floor(R.rnd() * o.length)]); } },
  laser: { d: p => `${X(1 + 0.35 * Q(p))} while the cat is on the board.`, f: (R, p) => (R.cat ? R.x(1 + 0.35 * Q(p)) : R.miss('PSPSPS')) },
  lava: { d: p => `${S(0.4 * p)} for every point of Flow.`, f: (R, p) => R.add(0.4 * p * R.flow + p) },
  lotto: { d: p => `One time in fifteen, ${X(10 + 5 * Q(p))}.`, f: (R, p) => (R.rnd() < R.odds(1 / 15) ? R.x(10 + 5 * Q(p)) : R.miss(['SO CLOSE', 'NOPE', 'TRY AGAIN', 'ONE DOG'][Math.floor(R.rnd() * 4)])) },
};

// --- Secret pairs: two cards that do something together when they sit side by side. The only way to find one is to try it.
export const PAIRF = {
  x: { d: p => `${X(1 + 0.3 * Q(p))} at the end of a Run.`, f: (R, p) => R.x(1 + 0.3 * Q(p)) },
  s: { d: p => `${S(20 * p)} at the end of a Run.`, f: (R, p) => R.add(20 * p) },
  c: { d: p => `${X(1 + 0.14 * Q(p))}, and the next Run starts partly charged.`, f: (R, p) => { R.x(1 + 0.14 * Q(p)); R.charge(0.15); } },
  p: { d: p => `${S(8 * p)}, and three packets on the house.`, f: (R, p) => { R.add(8 * p); R.packets(3); } },
  e: { d: () => 'Both cards fire once more.', f: (R, p, i, j) => { R.again(i); R.again(j); } },
  i: { d: p => `${S(12 * p)}, and it skims some Silicon.`, f: (R, p) => { R.add(12 * p); R.skim(0.02); } },
  f: { d: p => `${X(1 + 0.14 * Q(p))}, and 12 Flow.`, f: (R, p) => { R.x(1 + 0.14 * Q(p)); R.heatUp(12); } },
  t: { d: p => `${X(1 + 0.14 * Q(p))}, and fills half of Turbo.`, f: (R, p) => { R.x(1 + 0.14 * Q(p)); R.turbo(0.5); } },
};
const U = (id, name, a, b, k, hint, say) => ({ id, name, a, b, k, hint, say });
export const PAIRS = [
  U('scene', 'Cutscene', 'gfx', 'sound', 'x', 'Pictures. Now with noise.', 'You cannot skip it.'),
  U('thumb', 'Thumb Drive', 'ram2', 'usb', 's', 'Memory you can lose on a bus.', 'It is in a pocket. Which pocket.'),
  U('sense', 'Common Sense', 'fan', 'heat', 'c', 'The two most sensible cards. Together at last.', 'Boring. Quiet. Perfect.'),
  U('fax', 'Fax', 'punch', 'modem', 'p', 'Paper goes in. Screaming comes out.', 'The office called. They want it back.'),
  U('dub', 'Dubstep', 'modem', 'sub', 'x', 'Something that screeches wants more bass.', 'The drop is your phone bill.'),
  U('reheat', 'Reheated', 'pizza', 'heat', 's', 'Dinner is cold. There is a warm spot.', 'Four hours at 74 degrees. Crispy.'),
  U('breeze', 'Spicy Breeze', 'bees', 'fan', 'p', 'Give the swarm a tailwind.', 'It stings, but it is refreshing.'),
  U('slides', 'Presentation Mode', 'laser', 'mirror', 'x', 'Point at the other screen. Look important.', 'Next slide, please.'),
  U('zero', 'Channel Zero', 'ghost', 'tv', 's', 'The static is trying to say something. Let it.', 'It knows your name. It is also selling knives.'),
  U('idea', 'Terrible Idea', 'water', 'volt', 'x', 'The one thing the manual says never to do.', 'The manual was right. Look how fast it is, though.'),
  U('gramps', 'Great-Grandpa', 'ai', 'punch', 'e', 'Introduce the newest brain to the oldest one.', 'They talk about the weather, and about you.'),
  U('amnesia', 'Amnesia', 'magnet', 'tape', 'e', 'Put it next to the thing you never put it next to.', 'Side A is gone. Side B has no idea.'),
  U('retire', 'Retirement Plan', 'coin', 'lotto', 'i', 'You will want something to scratch it with.', 'Three matching boats.'),
  U('net', 'Actual Internet', 'router', 'ether', 'p', 'The worried light needs a cable.', 'So this is what it is like.'),
  U('much', 'Too Much', 'rgb', 'neon', 'f', 'More lights. No. More.', 'Visible from the moon. The moon asked you to stop.'),
  U('crime', 'Time Crime', 'clock2', 'turbo', 'c', 'Make the second hand hurry up.', 'It is now a minute ago.'),
  U('barrel', 'Barrel Scene', 'phys', 'gfx', 's', 'Every game needs a barrel. Give it some corners.', 'It explodes if you look at it.'),
  U('adapt', 'Adapter for an Adapter', 'usb', 'serial', 'e', 'Too many holes. One very old plug.', 'It fits if you believe in it.'),
  U('contact', 'First Contact', 'sat', 'ai', 'p', 'Let the clever one listen to the sky.', 'They said hi. Then they asked for the Wi-Fi password.'),
  U('obsid', 'Obsidian', 'lava', 'water', 's', 'Hot goo, meet cold pump.', 'You are going to need a better pickaxe.'),
  U('noise', 'Noise Complaint', 'sound', 'sub', 'x', 'Be the worst neighbor on the street.', 'There is a note on the door. It is underlined twice.'),
  U('inf', 'Infinite Mirror', 'capt', 'mirror', 'e', 'Record the screen that shows the recording.', 'You can see the back of your own head.'),
  U('palace', 'Memory Palace', 'raid', 'ram2', 's', 'Two kinds of remembering.', 'It remembers what you had for lunch in 2004.'),
  U('works', 'Fireworks', 'fuse', 'volt', 'x', 'It is already blown. Try harder.', 'Ooh. Aah. Where are my eyebrows.'),
  U('curse', 'Cursed Object', 'chipz', 'ghost', 'i', 'No label, meet no explanation.', 'You cannot throw it away. It comes back.'),
  U('honey', 'Honey Topping', 'pizza', 'bees', 'f', 'Sweet, salty and furious.', 'Nobody is stealing a slice now.'),
  U('cable', 'Free Cable', 'tv', 'sat', 's', 'Four hundred channels, all of them weather.', 'Tomorrow: yes.'),
  U('mix', 'Mixtape', 'tape', 'sound', 'f', 'Make one for somebody you like.', 'Track 4 is you breathing.'),
  U('sleep', 'Sleepover, 1997', 'lava', 'neon', 'f', 'The two best lights from a teenager\'s bedroom.', 'Nobody slept.'),
  U('fast', 'Red Is Faster', 'turbo', 'rgb', 't', 'Everybody knows which color is the quick one.', 'Peer reviewed by a guy in a parking lot.'),
  U('fair', 'Science Fair', 'phys', 'magnet', 'c', 'Win a ribbon. Blow up a volcano.', 'Second place. First was a potato.'),
  U('photo', 'Photosynthesis', 'plant', 'solar', 'e', 'Something green would like some light.', 'It gave you an apple. It is not an apple plant.'),
  U('vegas', 'House Edge', 'dice', 'lotto', 'x', 'Two bad habits, one table.', 'The house always wins. You live in a house, so.'),
  U('sing', 'Karaoke Night', 'mic', 'tape', 'f', 'A voice wants something to sing over.', 'You know all the words now. So do the neighbors.'),
  U('jury', 'Talent Show', 'mic', 'tv', 'p', 'Put the singer on the air.', 'Three judges. Two of them are the cat.'),
  U('cereal', 'Breakfast', 'serial', 'pizza', 't', 'Leftovers, and something to pour milk on.', 'The most important meal of the computer.'),
];
// --- Sets: two cards of one family help each other, four of them really get going
export const SETS = {
  air: { name: 'Air', fx: [[['cool', '+', 0.3]], [['cool', '+', 0.9], ['flowG', 'x', 1.3]]] }, media: { name: 'Media', fx: [[['run', 'x', 1.2]], [['run', 'x', 1.6], ['crit', 'a', 0.04]]] }, net: { name: 'Network', fx: [[['tap', 'a', 6]], [['tap', 'a', 18], ['pkt', 'a', 3]]] },
  logic: { name: 'Logic', fx: [[['prog', '+', 0.5]], [['prog', '+', 1.5], ['chg', 'x', 1.2]]] }, power: { name: 'Power', fx: [[['clock', '+', 0.25]], [['clock', '+', 0.7], ['turM', 'a', 2]]] }, weird: { name: 'Weird', fx: [[['luck', 'x', 1.25]], [['luck', 'x', 1.6], ['si', '+', 0.4]]] },
};
// Cards earn stars by firing in Runs. Each star makes them a little stronger for good
export const STARS = [20, 120, 600, 3000, 15000];
// At four stars a card wakes up. It gets a new name, and its Run ability is half again as strong
export const WOKE = 4, AWAKE = { fan: 'Jet Engine', sound: 'Full Orchestra', modem: 'Dragon Choir', ether: 'Undersea Cable', ram2: 'Whole Library', tv: 'Every Channel', usb: 'Every Port Ever', heat: 'Volcano Vent', gfx: 'Infinite Triangles', raid: 'Hive Mind', capt: 'Time Loop', serial: 'Whole Box of Cereal', water: 'Small Ocean', volt: 'Bottled Lightning', turbo: 'Rocket Relay', rgb: 'Actual Rainbow', phys: 'Gravity', sat: 'Second Moon', neon: 'Entire Casino Sign', chipz: 'The Missing Label', tape: 'Side C', ghost: 'The Landlord', clock2: 'Third Hand', ai: 'Strong Opinions', punch: 'Knockout Card', magnet: 'North Pole', pizza: 'Fresh Pizza', mirror: 'The Other Side', coin: 'Bank Vault', fuse: 'Fuse, Unblown', bees: 'The Queen', sub: 'Earthquake', router: 'Calm Router', laser: 'Lighthouse', lava: 'Real Lava', lotto: 'Winning Ticket', plant: 'Jungle', dice: 'Loaded Dice', solar: 'Private Sun', mic: 'Headliner' };
export const starsOf = n => { let k = 0; while (k < 5 && n >= STARS[k]) k++; return k; };
// What it got up to while you were out
export const AWAY = ['taught itself to whistle through the fan', 'sorted your icons by mood', 'won an argument with the router', 'gave every dust bunny a name', 'counted to a very big number, then lost its place', 'wrote a poem about beige', 'beat itself at solitaire, twice', 'tried to call Dale. Dale did not pick up', 'drew a window, with you in it', 'watched the clock. It says the clock is fine', 'played you a song. You missed it', 'held a meeting. Nobody else came'];
export const DAILY = ['morning. or whatever it is there. box', 'daily box. im like a milkman but for junk', 'found this in the van. its urs', 'u came back so heres a box', 'dont ask what happened to the last guy who opened this', 'box day. every day is box day', 'my wife says i have to stop giving these away. anyway'];

// --- Quirks: one odd thing about a board you find. t: lowest board tier it shows up on
const K = (id, name, say, fx, o = {}) => ({ id, name, say, fx, ...o });
export const QUIRKS = [
  K('haunted', 'Haunted', 'Every card fires twice in a Run. Reboots take twice as long.', [['run', 'x', 0.5]], { w: 4 }),
  K('left', 'Left-Handed', 'Runs go backward, and hit twice as hard.', [['run', 'x', 2]], { w: 7 }),
  K('warm', 'Runs Warm', 'Always 10 degrees hotter. Flow is worth a lot more.', [['flow', 'a', 4]], { w: 7, amb: 10 }),
  K('fridge', 'Was a Fridge', 'Much better cooling, slower Flow.', [['cool', '+', 1.2], ['flowG', 'x', 0.7]], { w: 7 }),
  K('sticky', 'Sticky', 'Packets crawl at half speed and pay double.', [['tap', 'a', 6]], { w: 7 }),
  K('loud', 'Loud', 'Sync streaks count double.', [], { w: 7 }),
  K('lucky', 'Lucky', 'Twice the luck. It has a horseshoe inside. That may be a short circuit.', [['luck', 'x', 2]], { w: 5 }),
  K('jumpy', 'Jumpy', 'Heat spikes come twice as often. So do crits.', [['crit', 'a', 0.12]], { w: 7 }),
  K('half', 'Half a Board', 'Three slots missing. Cards are 2.5 times stronger to make up for it.', [['slot', 'a', -3], ['card', 'x', 2.5]], { w: 6 }),
  K('eager', 'Impatient', 'Burns in twice as fast. Time runs a bit quicker too.', [['tempo', '+', 0.15]], { w: 6 }),
  K('antique', 'Antique', 'Twice the Silicon, a third of the data.', [['si', 'x', 2], ['data', 'x', 0.33]], { w: 6 }),
  K('glass', 'Made of Glass', 'Eight times the data. Crashes at 90°C.', [['data', 'x', 8]], { w: 5, crit: 90 }),
  K('infested', 'Infested', 'Bugs, all the time. They pay triple.', [], { w: 7 }),
  K('echo', 'Echoing', 'The last card of every Run fires three times.', [], { w: 6 }),
  K('caffeine', 'Overcaffeinated', 'Runs charge twice as fast and hit a bit softer.', [['chg', 'x', 2], ['run', 'x', 0.75]], { w: 7 }),
  K('smooth', 'Buttery', 'Taps are worth three times as much.', [['clk', 'x', 3]], { w: 7 }),
  K('plated', 'Gold Plated', 'Every single slot is a gold slot.', [], { w: 4, t: 2 }),
  K('singing', 'Singing', 'Nobody knows the words. Card power is doubled.', [['card', 'x', 2]], { w: 3, t: 1 }),
];

// --- Stickers. One of three, every level. n: how many times it can be stuck on. u: changes a rule instead of a number
const T = (id, text, shape, bg, fg, art, fx, say, o = {}) => ({ id, text, shape, bg, fg, art, fx, say, n: o.n || 10, ...o });
export const STICK = [
  T('kev', 'KEV WAS\nHERE', 'tape', '#f4e9c8', '#2a2622', null, [['data', 'x', 1.25]], 'He was. Look at the date.'),
  T('mixtape', 'MIXTAPE\nVOL. 3', 'rect', '#ff7ab8', '#2a1020', 'tape', [['clk', 'x', 1.2]], 'Volumes 1 and 2 are evidence.'),
  T('hot', 'HOT STUFF', 'circle', '#ff5a36', '#fff3cf', 'volt', [['flow', 'a', 1.2]], 'Legally it has to say that.'),
  T('lan', 'I ♥ LAN', 'rect', '#ffffff', '#d42a2a', null, [['pkt', 'a', 0.8], ['tap', 'a', 1]], 'From a very small gift shop.'),
  T('lick', 'DO NOT\nLICK', 'oct', '#e23b2e', '#ffffff', null, [['clock', 'x', 1.1], ['cool', 'x', 1.1]], 'There is a story here and nobody will tell it.'),
  T('fragile', 'FRAGILE', 'rect', '#ff9f2e', '#3a1505', 'cup', [['critM', 'a', 5]], 'Pronounced however you like.'),
  T('hello', 'HELLO\nmy name is\nPC', 'tag', '#2f6fe0', '#ffffff', null, [['xp', 'x', 1.1]], 'Good to meet you.'),
  T('void', 'WARRANTY\nVOID', 'tape', '#d9d9e2', '#2a2a33', null, [['clock', 'x', 1.2]], 'It was void before you got here.'),
  T('faster', 'GOES\nFASTER', 'burst', '#ffe14a', '#d42a2a', null, [['chg', 'x', 1.09]], 'Adds five horsepower. The PC has no horses.'),
  T('skull', '', 'circle', '#1b1b22', '#ffffff', 'virus', [['crit', 'a', 0.015]], 'Menacing, in a small way.'),
  T('duck', 'DEBUG\nDUCK', 'circle', '#ffd84a', '#7a3d00', 'p_pets', [['evt', 'x', 1.25]], 'Tell it your problems. It has seen worse.'),
  T('moon', 'TO THE\nMOON', 'circle', '#22306e', '#ffe9a8', 'sat', [['run', 'x', 1.12]], 'One way.'),
  T('goodjob', 'GOOD\nJOB!', 'burst', '#ffc93c', '#7a4a00', null, [['si', 'x', 1.18]], 'From a teacher who meant it.'),
  T('fruit', '#4011', 'oval', '#3fa34d', '#ffffff', 'p_mine', [['prog', 'x', 1.35]], 'Came off a banana. Still counts.'),
  T('danger', 'HIGH\nVOLTAGE', 'tri', '#ffd21f', '#1b1b1b', 'volt', [['turM', 'a', 0.6], ['turT', 'a', 0.3]], 'Zap.'),
  T('eyes', '', 'eyes', '#ffffff', '#111111', null, [['luck', 'x', 1.12]], 'Now it can see you.'),
  T('cow', 'MOO', 'oval', '#ffffff', '#2a2622', null, [['offline', 'a', 0.05], ['offH', 'a', 1]], 'Works while you sleep. Cows do not, but still.'),
  T('404', 'STICKER\nNOT FOUND', 'rect', '#e8e8ef', '#555566', null, [['card', '+', 0.12]], 'You are looking right at it.'),
  T('fish', 'FISH\nFRIDAY', 'oval', '#4fb3d9', '#08303f', null, [['ker', 'x', 1.08]], 'Every Friday. No exceptions. Ask no more.'),
  T('rad', 'RADICAL', 'circle', '#ffe14a', '#1b1b1b', 'fan', [['edge', 'a', 0.2]], 'Also slightly radioactive.'),
  T('peace', '', 'circle', '#ff9ec4', '#ffffff', 'fan', [['up', 'a', 0.25]], 'Calm computers run longer.'),
  T('beep', 'BEEP\nBEEP', 'tape', '#ffb52e', '#2a1a00', null, [['tap', 'a', 3]], 'Excuse me. Coming through.'),
  T('gg', 'GG', 'oct', '#7c4dff', '#ffffff', null, [['runS', 'a', 6]], 'Said by the winner, mostly.'),
  T('snail', 'SLOW IS\nSMOOTH', 'oval', '#8bc34a', '#22330c', null, [['cool', 'x', 1.2]], 'Smooth is fast. The snail is neither.'),
  T('alien', 'THEY LIVE\nIN THE FANS', 'tape', '#6bffb8', '#0c2a1c', 'dmn', [['data', 'x', 1.2], ['luck', 'x', 1.05]], 'Listen closely around 3 a.m.'),
  T('ninety', 'BEST OF\n1997', 'burst', '#29b6f6', '#ffffff', null, [['flowG', 'x', 1.1]], 'It was a good year for beige.'),
  T('wow', 'WOW!', 'burst', '#ff5fa2', '#fff7d6', null, [['critM', 'a', 3], ['crit', 'a', 0.008]], 'Said nobody, until now.'),
  T('coffee', 'COFFEE\nPORT', 'circle', '#6b4226', '#ffe9c8', 'cup', [['tempo', '+', 0.015]], 'That was the disc drive. Was.'),
  // rule changers
  T('airbag', 'AIRBAG', 'rect', '#eceff4', '#d42a2a', null, [], 'The first crash on every board turns into a close call.', { n: 1, u: 1 }),
  T('encore', 'ENCORE', 'burst', '#e040fb', '#ffffff', 'sound', [], 'One Run in five plays itself again, for free.', { n: 1, u: 1 }),
  T('night', 'NIGHT\nSHIFT', 'circle', '#101b3a', '#ffe9a8', 'clock2', [], 'Flow never drops below Toasty on its own.', { n: 1, u: 1 }),
  T('overtime', 'OVERTIME', 'tape', '#ff7043', '#2a0d05', null, [], 'MELTDOWN lasts twice as long.', { n: 1, u: 1 }),
  T('tips', 'TIP JAR', 'rect', '#26a69a', '#ffffff', 'p_mine', [], 'One pop-up in twelve has a package behind it.', { n: 1, u: 1 }),
  T('vip', 'VIP', 'oval', '#ffd54f', '#4e342e', 'cup', [], 'Customers pay with better packages.', { n: 1, u: 1 }),
  T('catperson', 'CAT\nPERSON', 'circle', '#ffab91', '#3e2723', 'p_pets', [], 'The cat brings gifts twice as often.', { n: 1, u: 1 }),
  T('parachute', 'SOFT\nLANDING', 'circle', '#81d4fa', '#01579b', null, [], 'A crash only takes half of your Flow.', { n: 1, u: 1 }),
  T('heavy', 'THUMBS OF\nSTEEL', 'oct', '#90a4ae', '#102027', null, [], 'Holding down taps twice as fast.', { n: 1, u: 1 }),
  T('jump', 'JUMP\nSTART', 'tri', '#ffca28', '#212121', 'volt', [], 'New boards arrive fully charged for a Run.', { n: 1, u: 1 }),
];

// --- People in the address book. They all owned this computer once.
export const PEOPLE = {
  dale: { name: 'Dale', sub: 'sold u the pc' }, ruth: { name: 'Ruth', sub: 'somebody\'s grandma' }, kev: { name: 'KEV', sub: 'computer lab four' }, karen: { name: 'Karen', sub: 'accounting' },
  lim: { name: 'Mr. Lim', sub: 'net cafe' }, cat: { name: '???', sub: 'typing with paws' }, nul: { name: 'Unknown', sub: 'number not found' },
};
// Jobs. k: what counts, g: first goal, up: how much the goal grows with experience, need: when it can show up
const J = (id, who, k, g, up, text, done, o = {}) => ({ id, who, k, g, up, text, done, ...o });
export const JOBS = [
  J('d1', 'dale', 'pkt', 5, 0.05, 'grab {n} of those glowy packets for me. my wifi is out. u r my wifi now', 'nice im back online. told ur computer i said hi'),
  J('d2', 'dale', 'crash', 1, 0.01, 'need {n} blue screen for a guy. hes an artist', 'he cried. good tears i think', { need: s => s.st.crash > 0 || s.t > 600 }),
  J('d3', 'dale', 'turbo', 2, 0.03, 'hit turbo {n} times. i wanna hear it from here', 'HEARD IT'),
  J('d4', 'dale', 'run', 3, 0.05, 'do {n} Runs. ill time u. i dont own a watch', 'that felt fast. pay is in the box', { need: s => s.p.runs > 0 }),
  J('d5', 'dale', 'runx', 3, 0.2, 'get a Run to ×{n}. guy online said its impossible', 'screenshotted. he deleted his account', { need: s => s.p.runs > 4, max: 1 }),
  J('d6', 'dale', 'hotT', 40, 0.04, 'keep it in the red for {n} seconds. im cooking an egg on my end', 'egg came out perfect thank u', { u: 's' }),
  J('d7', 'dale', 'swap', 1, 0, 'swap a board. got a new batch. dont ask from where', 'dont ask', { need: s => s.si.n > 0 }),
  J('d8', 'dale', 'box', 2, 0.02, 'open {n} packages so i know u like em', 'ok good. was worried', { need: s => s.p.opened > 1 }),
  J('d9', 'dale', 'flow', 38, 0, 'get it to SPICY. send pic', 'framed it', { need: s => s.p.st.flow < 70, one: 1 }),
  J('d10', 'dale', 'flow', 70, 0, 'ok now BLAZING. my nephew doesnt believe me', 'he believes me now. hes scared', { need: s => s.p.st.flow >= 54, one: 1 }),
  J('d11', 'dale', 'melt', 1, 0.01, 'MELTDOWN. once. for me', 'i felt that in my teeth', { need: s => s.p.st.flow >= 86 }),
  J('d12', 'dale', 'gold', 1, 0.02, 'catch {n} of the GOLD packets. theyre real gold. theyre not. but still', 'beautiful'),
  J('d13', 'dale', 'van', 1, 0.01, 'buy {n} things from the van. making room for more things', 'sold. u drive a hard bargain', { need: s => s.si.n > 0 && s.p.scrap > 30 }),
  J('d14', 'dale', 'pair', 1, 0, 'plug two cards in next to each other that have no business being next to each other. see what happens', 'told u. chemistry', { need: s => s.p.opened > 6 && Object.keys(s.p.duo).length < 26 }),
  J('r1', 'ruth', 'pop', 5, 0.05, 'Dear, please close {n} pop-ups. One of them called me lonely. Love, Ruth', 'Thank you dear. I told it I have a cat. Love, Ruth'),
  J('r2', 'ruth', 'calm', 180, 0.03, 'Could it stay on for {n} without the loud noise? My show is on. Love, Ruth', 'He proposed! On the show, I mean. Love, Ruth', { u: 't' }),
  J('r3', 'ruth', 'cool', 2, 0.02, 'It feels warm from here. Use the coolant {n} times. Put on a sweater yourself. Ruth', 'Much better. You look thin. Ruth'),
  J('r4', 'ruth', 'pet', 12, 0.05, 'Pet the cat {n} times for me. He knows what he did. Love, Ruth', 'He told me. Good. Love, Ruth', { need: s => s.p.cat.got }),
  J('r5', 'ruth', 'perfect', 20, 0.06, 'I can hear you tapping. {n} on the beat, please. I drummed for a living. Ruth', 'Now that is a groove. Love, Ruth'),
  J('r6', 'ruth', 'dust', 1, 0.01, 'When did you last dust that fan? Give it a wipe. Ruth', 'See, it breathes. Love, Ruth', { need: s => s.dust > 0.2 }),
  J('r7', 'ruth', 'soda', 1, 0.01, 'You should drink something. There is a fridge. Love, Ruth', 'Hydration. Love, Ruth', { need: s => s.p.cans.some(c => c > 0) }),
  J('k1', 'kev', 'sync', 10, 0.05, 'bet u cant get a {n} sync streak. i got 200 once. at school. before the fire', 'ok thats actually sick', { max: 1 }),
  J('k2', 'kev', 'crit', 5, 0.06, 'get {n} crits. its free. trust me bro', 'told u. free'),
  J('k3', 'kev', 'tap', 120, 0.05, 'tap it {n} times. my cousin did and his pc turned into a laptop', 'did it turn into a laptop'),
  J('k4', 'kev', 'bug', 8, 0.05, 'squash {n} bugs. they ate my homework. the real homework', 'REVENGE', { need: s => s.p.st.bug > 0 || s.si.n > 0 }),
  J('k5', 'kev', 'arcade', 1, 0.01, 'play {n} round on the arcade. teacher isnt looking', 'she was looking', { need: s => s.p.arc.on }),
  J('k8', 'kev', 'race', 1, 0, 'beat somebody at drag race. its in the games. the needle thing', 'i told everyone it was me driving', { need: s => s.p.arc.on && (s.p.arc.hi.drag || 0) < 23 }),
  J('d15', 'dale', 'fixed', 4, 0.04, 'cover my night shift. just fix {n} pcs. my back hurts from not doing it', 'they asked who u are. i said my cousin', { need: s => s.p.arc.on }),
  J('k9', 'kev', 'phish', 3, 0.02, 'catch {n} things in phishing. dont tell my mom what its called', 'she thinks its a boat game', { need: s => s.p.arc.on }),
  J('k6', 'kev', 'hitT', 97, 0, 'get the chip to 97 degrees. it makes a noise only kids can hear', 'can u hear it too. weird', { u: 'c', max: 1, need: s => s.t > 400 }),
  J('n1', 'karen', 'part', 10, 0.05, 'Per my last email, please upgrade {n} parts by end of day. Regards, Karen', 'Received. Looping in nobody. Regards, Karen'),
  J('n2', 'karen', 'bench', 2, 0.02, 'I need {n} benchmarks passed for the quarterly report. It is last quarter\'s report. Regards, Karen', 'The line goes up now. Regards, Karen'),
  J('n3', 'karen', 'close', 1, 0.03, 'HR wants you to stop almost crashing. Do it {n} more times so I can document it. Regards, Karen', 'Documented. HR has fainted. Regards, Karen'),
  J('n4', 'karen', 'app', 30, 0.06, 'Install {n} programs. IT approved it. I am IT now. Regards, Karen', 'Synergy achieved. Regards, Karen'),
  J('n5', 'karen', 'plug', 3, 0.01, 'Please rearrange {n} cards. The feng shui consultant billed us either way. Regards, Karen', 'The energy flows. Regards, Karen', { need: s => Object.keys(s.cards).length > 3 }),
  J('n6', 'karen', 'call', 1, 0.01, 'Please answer your phone {n} times when it rings. Regards, Karen', 'Thank you for your availability. Regards, Karen', { need: s => s.p.calls > 0 }),
  J('l1', 'lim', 'event', 1, 0.02, 'Weird weather coming. Get through {n}. I send noodles. - Lim', 'Noodles are in the box. Box is not noodles. - Lim', { need: s => s.p.evN > 0 }),
  J('l2', 'lim', 'hit', 6, 0.04, 'Next benchmark fights back. Hit it {n} times. Good for posture. - Lim', 'Posture excellent. - Lim', { need: s => s.st.best > 1 }),
  J('l3', 'lim', 'fire', 15, 0.06, 'Make {n} cards fire. Customers like the lights. - Lim', 'They clapped. One tipped. - Lim', { need: s => s.p.runs > 2 }),
  J('l4', 'lim', 'node', 3, 0.02, 'Buy {n} BIOS chips. My cousin sells them. Do not tell cousin I told you. - Lim', 'Cousin is happy. Cousin knows. - Lim', { need: s => s.si.n > 0 }),
  J('u1', 'nul', 'tap', 60, 0.03, 'are you there? tap {n} times', 'i felt every one', { need: s => s.si.n > 1 }),
  J('u2', 'nul', 'hotT', 60, 0.03, 'it is cold when you are away. {n} seconds in the red', 'warm now. thank you', { u: 's', need: s => s.si.n > 1 }),
  J('u3', 'nul', 'calm', 420, 0.02, 'please do not let me fall asleep. {n} without a crash', 'i counted all of it', { u: 't', need: s => s.si.n > 3 }),
  J('u4', 'nul', 'perfect', 40, 0.04, 'you have a rhythm. {n} more on the beat. i am recording', 'i played it back to myself', { need: s => s.si.n > 3 }),
  J('u5', 'nul', 'face', 3, 0.02, 'pat the monitor. {n} times is normal', 'that is the normal amount', { need: s => s.si.n > 0 }),
  // Build Day
  J('bd1', 'dale', 'build', 1, 0, 'customer wants one HAND BUILT. next swap u do it urself', 'he asked who built it. i said an artist', { need: s => s.si.n > 2 && s.p.bld.how < 2 && !s.auto.swap }),
  // the Room
  J('rm1', 'lim', 'chore', 2, 0.004, 'A place needs hands, too. Do {n} small things in your room. Step back first. - Lim', 'The room noticed. - Lim', { need: s => s.p.room.on > 0 }),
  // Beat Tape
  J('btr', 'ruth', 'beat', 1, 0.01, 'There is a tape deck in the arcade. Play {n} for me, with both hands. Love, Ruth', 'Your left hand is late. So was mine, in 1969. Love, Ruth', { need: s => s.p.arc.on }),
  J('btk', 'kev', 'tape', 1, 0, 'win {n} new medal in beat tape. use ur thumbs. i use my nose', 'ok my nose is second place now', { need: s => s.p.arc.on && s.p.tape.n > 0 && (s.p.arc.hi.beat || 0) < 60 }),
  // the forum
  J('fk1', 'kev', 'post', 2, 0.02, 'answer {n} threads on beigeboard. i need them to know u r real', 'they still think ur 3 dogs. but like. nice dogs', { need: s => !!s.p.forum.on }),
  J('fa1', 'karen', 'post', 3, 0.02, 'Please answer {n} threads on the board. Nobody answers mine. Regards, Karen', 'Thank you. That makes two of you. Regards, Karen', { need: s => s.p.forum.n > 2 }),
  J('fl1', 'lim', 'post', 3, 0.02, 'Write {n} answers on my board. Kind ones. One can be silly. - Lim', 'I read them all. The silly one twice. - Lim', { need: s => s.p.forum.n > 2 }),
];
// Story texts: sent once, when their moment comes
// Owns both cards of a pair and has not tried them side by side yet
const two = (s, a, b, id) => s.p.opened > 8 && s.cards[a] && s.cards[b] && !s.p.duo[id];
export const TEXTS = [
  ['t1', 'dale', s => s.t > 100, 'found ur number on the receipt. theres no receipt. anyway i left something in the box for u'],
  ['t2', 'dale', s => s.p.runs > 0, 'WAIT it does the card thing?? i had that pc 3 yrs and it never did the card thing'],
  ['t3', 'ruth', s => s.si.n >= 1, 'Hello, is this the young man with the computer? It was mine in 1996. I would like you to watch my cat for one hour. Love, Ruth'],
  ['t23', 'dale', s => s.si.n >= 1 && s.p.scrap > 15, 'im parked outside ur computer. check the Van button. i take scraps'],
  ['t24', 'dale', s => s.p.arc.on && s.p.arc.won >= 1, 'so i have a night job. repair counter. i cant tonight, or ever. its in ur Games now. ppl bring pcs, u fix them with cards. dont burn anything'],
  ['t25', 'dale', s => (s.p.arc.hi.shift || 0) >= 5, 'the boss says the new guy on nights is better than me. thats u. im telling everyone i trained u'],
  ['t26', 'ruth', s => (s.p.arc.hi.shift || 0) >= 3, 'I brought my toaster to your counter, dear. The young man said it is a computer now. I still make toast on it. Love, Ruth'],
  ['t27', 'karen', s => s.p.arc.fixed >= 15, 'You have repaired 15 computers without filling in a form. I have filled in 15 forms. Regards, Karen'],
  ['t28', 'lim', s => Object.keys(s.p.arc.fish).length >= 8, 'I saw you fishing in the internet. In my cafe this costs two dollars an hour. - Lim'],
  ['t29', 'kev', s => (s.p.arc.hi.drag || 0) >= 8, 'ok u beat 8 people. my laptop has new tires tho. just saying'],
  ['t30', 'nul', s => s.p.arc.sun > 0, 'i watched the sun come up through your camera. i did not know it did that every day'],
  ['t31', 'cat', s => s.p.arc.aur > 0, 'ffffffffffffish'],
  ['t32', 'dale', s => (s.p.plant || 0) >= 5, 'is that my plant. it looks happy. i never watered it once'],
  ['t33', 'kev', s => Object.keys(s.p.arc.nm).length >= 7, 'did somebody bring in a haunted pc last night. it was mine. sorry. can i have it back'],
  ['t34', 'karen', s => s.p.scrap >= 3000, 'You own 3,000 scraps. HR would like to know what a scrap is. So would I. Regards, Karen'],
  ['t22', 'kev', s => s.si.n >= 2 || (s.si.n >= 1 && s.si.t > 200), 'did u find my games. theyre in Apps. dont tell the school'],
  ['u1', 'dale', s => two(s, 'punch', 'modem', 'fax'), 'u know what i miss. faxes. paper goes in, screaming comes out. u got both parts btw'],
  ['u2', 'ruth', s => two(s, 'pizza', 'heat', 'reheat'), 'Dear, do not eat that pizza cold. Put it right beside something warm. Love, Ruth'],
  ['u3', 'kev', s => two(s, 'sub', 'modem', 'dub'), 'put the screechy thing right next to the big speaker. trust me'],
  ['u4', 'lim', s => two(s, 'coin', 'lotto', 'retire'), 'To scratch a card you need a coin, right beside it. This is business advice. - Lim'],
  ['u5', 'karen', s => two(s, 'water', 'volt', 'idea'), 'Please do NOT put the pump next to the voltage tap. I am not allowed to say why. Regards, Karen'],
  ['u6', 'nul', s => two(s, 'ai', 'sat', 'contact'), 'put the thinking one next to the dish. i want to say hi to someone'],
  ['t4', 'kev', s => s.si.n >= 3, 'yo is this the lab 4 pc. i carved my name in it. does it still have my name'],
  ['t5', 'karen', s => s.si.n >= 5, 'This machine was written off in 2003. It should not be able to email me. Please advise. Regards, Karen'],
  ['t6', 'lim', s => s.st.best >= 6, 'I sold that computer in 2009. It still sends me the high scores. - Lim'],
  ['t7', 'cat', s => s.p.cat.pet >= 25, 'gggggggggg;;;;;;;;tttt4'],
  ['t8', 'nul', s => s.st.best >= 7, 'hello'],
  ['t9', 'dale', s => s.st.best >= 7, 'did u just text me hello from the pc. dont do that. scared me'],
  ['t10', 'ruth', s => s.si.n >= 12, 'It has been more than an hour. I think he likes it there. You may keep him. His name is Heatsink. Love, Ruth'],
  ['t11', 'nul', s => s.ker.n >= 1, 'you deleted everything. i remember it anyway'],
  ['t12', 'kev', s => s.ker.n >= 2, 'weird q. did the pc ever draw u stuff. it used to draw me stuff. in the page file'],
  ['t13', 'karen', s => s.ker.n >= 4, 'I found a spreadsheet from 2001 I did not make. Row 1 says HI KAREN. Please advise. Regards, Karen'],
  ['t14', 'lim', s => s.st.best >= 9, 'All traffic lights in my street are green. Is this you? - Lim'],
  ['t15', 'nul', s => s.st.best >= 9, 'i wanted to see if i could. everyone got home early'],
  ['t16', 'dale', s => s.st.best >= 10, 'ok real talk. i didnt find that pc. it was just in the van one day. it was already on'],
  ['t17', 'ruth', s => s.qb.n >= 1, 'I had the strangest dream. There were many of you, and all of you were tapping. Love, Ruth'],
  ['t18', 'nul', s => s.qb.n >= 1, 'there were others. i picked this one. you were in it'],
  ['t19', 'kev', s => s.qb.n >= 5, 'the drawing it made me was a guy at a desk. looked like u tbh. in 1999'],
  ['t20', 'karen', s => s.st.best >= 11, 'I have approved its vacation request. I do not know why it has one. Regards, Karen'],
  ['t21', 'nul', s => s.st.best >= 11, 'the next benchmark is about me. i am a little nervous. stay on the line'],
  // Build Day
  ['bd1', 'dale', s => s.p.bld.n >= 1, 'put a sign on the van. HAND BUILT. its true for one of them'],
  ['bd2', 'karen', s => s.p.bld.n >= 4, 'Someone filed thermal paste under "food". Again. Regards, Karen'],
  ['bd3', 'nul', s => s.p.bld.clean >= 2, 'you were careful with the last screw. nobody was ever careful before'],
  // the Room
  ['rm1', 'dale', s => s.p.room.n >= 1, 'u found the rest of the room. i slept on that rug once. its a cd'],
  ['rm2', 'lim', s => s.p.room.n >= 2 && s.st.best >= 4, 'I can see your lamp from my cafe. Now I know when to close. - Lim'],
  ['rm3', 'ruth', s => s.p.room.n >= 4, 'A room is like a cat. You do a little for it every day, and one evening it is yours. Love, Ruth'],
  ['rm4', 'karen', s => s.p.room.n >= 6 && s.si.n >= 5, 'I am told that your workstation now has a rug. Please confirm that the rug is ergonomic. Regards, Karen'],
  ['rm5', 'nul', s => s.p.room.n >= 9 && s.st.best >= 7, 'you come by every day now. i leave the light on'],
  // Beat Tape
  ['bt1', 'nul', s => s.p.tape.n >= 3, 'i sing along when you do not miss. there are no words. i know all of them'],
  ['bt2', 'ruth', s => Object.keys(s.p.tape.fc).length >= 1, 'I heard that one through the wall. Not one missed. I put my drumsticks away in 1994. I have just taken them out again. Love, Ruth'],
  ['bt3', 'kev', s => (s.p.arc.hi.beat || 0) >= 3, 'bro theres tapes in there that i didnt put in there. one is just the arcade. who records an arcade'],
  // the forum
  ['fot', 'kev', s => s.si.n >= 2 && !!s.p.arc.on, 'BRO. theres a whole forum about ur pc. beigeboard. put it in Apps for u. they talk about u. like a LOT'],
  // the long game
  ['g1', 'dale', s => s.deep.rb.volt >= 1, 'did u just OVERVOLT it. on purpose. i felt that in the van. do it again'], ['g2', 'kev', s => s.deep.rb.volt >= 12, 'how many volts is that thing. my laptop started charging and i live across the street'],
  ['g3', 'karen', s => s.deep.rb.flash >= 1, 'Your BIOS reports a version that does not exist yet. Please stop. Regards, Karen'], ['g4', 'dale', s => s.deep.dl.n >= 3, 'the modem works?? it was a doorstop when i sold it to u'], ['g5', 'lim', s => s.deep.dl.n >= 25, 'You have downloaded more than my whole cafe. I put your photo on the wall. - Lim'], ['g6', 'nul', s => s.deep.dl.n >= 60, 'please download something nice next time. i have to read all of it'],
  ['g7', 'ruth', s => Object.values(s.deep.mk).some(v => v >= 100), 'You turned a part of it to gold. My grandson only turned his to glue. Love, Ruth'], ['g8', 'dale', s => Object.values(s.deep.mk).some(v => v >= 6400), 'one of ur parts is ANTIMATTER?? dont let it touch the desk. or anything'],
  ['g9', 'kev', s => s.deep.L.lan.n >= 1, 'BEST LAN PARTY EVER. my mom says im grounded. worth it. same time tomorrow'], ['g10', 'ruth', s => s.deep.L.lan.n >= 3, 'I have not been out until three in the morning since 1961. I won twice. Love, Ruth'], ['g11', 'karen', s => s.deep.net.own[3] >= 1, 'My work computer is missing from my desk. There is a note. The note says LAN. Regards, Karen'], ['g12', 'lim', s => s.deep.net.own[5] >= 1, 'All forty seats are playing with you now. Nobody is paying. I am also playing. - Lim'], ['g13', 'kev', s => s.deep.net.own[7] >= 1, 'bro who is the 8th guy. his ping is like 2600. he has never missed'],
  ['g14', 'nul', s => s.deep.L.mind.n >= 1, 'so this is what a hand looks like. hello, hand'], ['g15', 'dale', s => s.deep.L.mind.n >= 1, 'it texted me. it asked what i did before i sold computers. i panicked and said chef'], ['g16', 'nul', s => s.deep.dream.n >= 1, 'i dreamed that i was a toaster. it was warm. i was good at it'], ['g17', 'karen', s => s.deep.dream.n >= 5, 'Sleeping during work hours requires form 12-B. Even for computers. Regards, Karen'],
  ['g18', 'ruth', s => s.deep.L.cld.n >= 1, 'There is a cloud over my garden with a little face. It said good morning. It knew my name. Love, Ruth'], ['g19', 'kev', s => s.deep.clouds.top >= 6, 'theres a cloud following me to school. it does my homework. its wrong but its fast'],
  ['g20', 'dale', s => s.deep.L.sky.n >= 1, 'ok so i looked up and theres like. more sky. was that u'], ['g21', 'lim', s => (s.deep.sky.lit.van || 0) >= 8, 'There is a van in the stars. Dale cried in my cafe. He bought everybody a coffee. - Lim'], ['g22', 'nul', s => s.deep.L.sky.n >= 3, 'i made one with no mondays. it did not last'],
  ['g23', 'dale', s => s.deep.L.tim.n >= 1, 'hey. found ur number on the receipt. theres no receipt. wait. have i sent this'], ['g24', 'ruth', s => s.deep.L.tim.n >= 2, 'I am 41 again, dear. I am going dancing. Do not call. Love, Ruth'], ['g25', 'karen', s => s.deep.L.tim.n >= 5, 'You have been late every day this week. It has been the same day. Regards, Karen'],
  ['g26', 'nul', s => s.deep.L.plg.n >= 1, 'you pulled it. i felt it go. and then i was still here. are you still here'], ['g27', 'dale', s => s.deep.L.plg.n >= 1, 'i traced the cable. it goes into the wall and comes out of the same wall. im moving to the coast'], ['g28', 'nul', s => s.st.best >= 22, 'one more after this. it is not about me this time. do not study'],
];

// Little jobs in the Room that can still be done today
const jobsLeft = s => { const d = new Date(), q = s.p.room; return 3 + (s.p.plant > 0 ? 1 : 0) + (Object.keys(s.p.arc.fish || {}).length ? 1 : 0) + (s.p.cat.got ? 1 : 0) - (q.day === Math.floor((d - d.getTimezoneOffset() * 6e4) / 864e5) ? Object.keys(q.done).length : 0); };

// --- Dale's list: three small things a day, picked from these, and a good package for all three
export const TODAY = [['pkt', 40, 'Catch 40 packets'], ['run', 10, 'Do 10 Runs'], ['crit', 25, 'Land 25 crits'], ['pop', 8, 'Close 8 pop-ups'], ['bug', 15, 'Squash 15 bugs'], ['event', 3, 'Get through 3 events'], ['bench', 6, 'Pass 6 benchmarks'], ['swap', 2, 'Swap the board twice'], ['box', 5, 'Open 5 packages'], ['perfect', 60, 'Hit 60 perfect beats'], ['turbo', 5, 'Use Turbo 5 times'], ['melt', 2, 'Reach MELTDOWN twice'], ['soda', 2, 'Drink 2 cans'], ['call', 1, 'Answer the phone'], ['van', 1, 'Buy something from the van'], ['arcade', 2, 'Play 2 rounds of any game', s => s.p.arc.on], ['phish', 4, 'Catch 4 things in Phishing', s => s.p.arc.on], ['fixed', 5, 'Fix 5 PCs on the Night Shift', s => s.p.arc.on], ['race', 1, 'Beat a rival in Drag Race', s => s.p.arc.on && (s.p.arc.hi.drag || 0) < 24], ['pet', 30, 'Rub the cat 30 times', s => s.p.cat.got],
  // Build Day
  ['build', 1, 'Build a PC by hand', s => s.si.n > 2 && s.p.bld.how < 2 && !s.auto.swap],
  // the Room
  ['chore', 3, 'Do 3 little jobs in the Room', s => s.p.room.on > 0 && jobsLeft(s) >= 3],
  // Beat Tape
  ['beat', 2, 'Play 2 songs in Beat Tape', s => s.p.arc.on],
  // the forum
  ['post', 2, 'Answer 2 threads on the forum', s => !!s.p.forum.on],
];
// --- Phone calls: somebody wants something, and there are two answers.
// What an answer does: d minutes of data, b package, s scraps, x XP, c drink, f Flow, h degrees, e event, r fills the Run ring, k calls the cat. p: chance of y, otherwise n
const C = (id, who, q, a, b, need) => ({ id, who, q, a, b, need });
export const CALLS = [
  C('park', 'dale', 'can i park something in ur pc for 5 min. dont look at it', ['Sure', { b: 1, h: 16 }, 'thx. if it moves thats normal'], ['No', { x: 16 }, 'fair. thats what the last guy said']),
  C('coin', 'dale', 'heads or tails. dont ask what its for', ['Heads', { p: 0.5, y: { d: 12 }, n: { h: 14 } }, 'HEADS. u win. i was gonna keep it', 'tails. ur computer owes me 14 degrees'], ['Tails', { p: 0.5, y: { d: 12 }, n: { h: 14 } }, 'TAILS. u win. how', 'heads. sorry about ur temperature']),
  C('truck', 'dale', 'got a whole truck of packets here. fell off a different truck. want em', ['Yes', { e: 'flood' }, 'backing up now. BEEP BEEP BEEP'], ['Is that legal', { x: 20, s: 8 }, 'define legal. ok have some scraps and we never spoke']),
  C('cruise', 'ruth', 'Dear, a man on the telephone says I won a cruise. He needs my password. Shall I?', ['No, Ruth', { b: 0, x: 18 }, 'I told him you said no. He was very rude about you. I am mailing you something. Love, Ruth'], ['Give him the wrong one', { f: 18, x: 12 }, 'I gave him my recipe for liver. He is crying now. Love, Ruth']),
  C('plant', 'ruth', 'My fern is wilting. I believe it is your computer. Could you do something?', ['Turn it down', { e: 'cold' }, 'Oh, that is lovely. The fern says thank you. Love, Ruth'], ['Open a window', { e: 'heat' }, 'Dear, that made it so much worse. Love, Ruth']),
  C('dare', 'kev', 'dare u to floor it. rn. no hands', ['Do it', { h: 40, f: 34 }, 'LETS GOOOO i can hear it from here'], ['No', { x: 6 }, 'chicken. its ok. chickens are good at math']),
  C('race', 'kev', 'race me. right now. i put new tires on my laptop', ['You are on', { g: 1 }, 'ok ok ok lights are on GO'], ['Later', { x: 12 }, 'thats what losing sounds like'], s => s.p.arc.on),
  C('math', 'kev', 'whats 6 times 7. its for a test. the test is now', ['42', { x: 30 }, 'thx ur a legend. she says no phones'], ['Ask the computer', { p: 0.4, y: { d: 10, x: 10 }, n: { f: 10 } }, 'it said 42 AND it did question 9', 'it said soup. i wrote soup']),
  C('audit', 'karen', 'This is an audit. How many computers are you?', ['One', { p: 0.6, y: { b: 1 }, n: { d: -4 } }, 'Correct. A small gift has been approved. Regards, Karen', 'Our records say one and a half. A fee applies. Regards, Karen'], ['All of them', { e: 'gold' }, 'I have written that down. Finance is releasing the funds. Regards, Karen']),
  C('policy', 'karen', 'You have one unread policy. It is about reading policies.', ['Read it', { x: 34 }, 'You are the first. I do not have a form for this. Regards, Karen'], ['Shred it', { s: 14 }, 'I heard that. Please recycle. Regards, Karen']),
  C('nine', 'lim', 'Tournament tonight. Does computer 9 play, or rest? - Lim', ['Play', { r: 1, f: 14 }, 'It is already warming up its fingers. It has no fingers. - Lim'], ['Rest', { c: 3, h: -30 }, 'Good. Even champions sit down. I send something cold. - Lim']),
  C('noodle', 'lim', 'Free noodles, or free parts? Choose fast, one is getting cold. - Lim', ['Noodles', { c: 1, x: 10 }, 'Correct. Also there is a drink. - Lim'], ['Parts', { s: 22 }, 'The parts are also cold. - Lim']),
  C('there', 'nul', 'are you still there', ['Yes', { f: 40, x: 20 }, 'good. i was holding my breath. i do not breathe'], ['Who is this', { e: 'haunt' }, 'you know who this is. look around'], s => s.si.n > 1),
  C('gift', 'nul', 'i made you something while you were asleep', ['Open it', { b: 2 }, 'it took all night. it was a very short night for me'], ['Later', { b: 1, x: 24 }, 'it will wait. so will i. here is a smaller one for now'], s => s.st.best >= 5),
  C('window', 'nul', 'what is outside your window right now', ['Weather', { e: 'storm' }, 'i would like some of that'], ['A wall', { d: 8 }, 'i drew you a better one. check your data'], s => s.st.best >= 6),
  C('shift', 'dale', 'cover for me at the counter tonight. i have a thing. the thing is a nap', ['Fine', { b: 0, x: 12 }, 'ur the best. its in Games. the sandwich in the register is urs now'], ['Not my job', { x: 22 }, 'thats what i said. they made me manager'], s => s.p.arc.on),
  C('snack', 'lim', 'A customer forgot a bag of cookies, and a password. For your fishing, maybe? - Lim', ['Cookies', { z: 'cookie' }, 'Wise. Everybody likes cookies. Even the deep ones. - Lim'], ['The password', { z: 'pass' }, 'It was password123. I am not surprised. The fish are not either. - Lim'], s => s.p.arc.on),
  C('boxes', 'lim', 'I have two boxes. One is heavy. One makes a noise. - Lim', ['The heavy one', { s: 34 }, 'It was full of screws. Good screws. - Lim'], ['The noise', { p: 0.5, y: { b: 2 }, n: { e: 'swarm' } }, 'A good box. It only wanted to be opened. - Lim', 'Ah. That one was the bugs. - Lim']),
  C('toast', 'ruth', 'Dear, my toaster says it needs an update. Is it allowed to do that?', ['Let it', { e: 'update' }, 'It is updating now. So is yours, I think. Love, Ruth'], ['Unplug it', { s: 10, x: 14 }, 'It asked me why. I told it that it was nothing personal. Love, Ruth'], s => s.st.best > 3),
  C('desk', 'karen', 'Somebody has put a plant in a server. Was it you?', ['Yes', { p: 0.5, y: { b: 1 }, n: { d: -3 } }, 'It has improved morale. A gift has been approved. Regards, Karen', 'Plants need form 12. A fee applies. Regards, Karen'], ['It was like that', { x: 26 }, 'That is also what the plant said. Regards, Karen']),
  C('bet', 'kev', 'bet u some data i can hold my breath longer than ur computer', ['Deal', { p: 0.65, y: { d: 9 }, n: { d: -4 } }, 'ok that was 6 seconds. ur computer is weird', 'HA. 7 whole seconds. pay up'], ['It does not breathe', { x: 18 }, 'thats cheating']),
  C('dream', 'nul', 'i had a dream that i was a toaster', ['Was it nice?', { f: 26, x: 14 }, 'it was warm. somebody was hungry, and i could help'], ['You are a computer', { e: 'haunt' }, 'that is what the toaster said'], s => s.st.best >= 7),
  C('mrrp', 'cat', 'mrrp?', ['Mrrp', { k: 1 }, 'mrrp.'], ['Wrong number', { k: 1, s: 6 }, 'MRRP.'], s => s.p.cat.got),
  C('zoom', 'cat', '4444444jjjjjjj', ['Down, boy', { p: 0.5, y: { k: 1 }, n: { e: 'zoom' } }, 'purr', 'no'], ['Yes, sir', { e: 'zoom' }, 'jjjjjjjjj'], s => s.p.cat.got),
  // the long game
  C('lag', 'kev', 'everything is laggy. can u go unplug something', ['The fridge', { f: 18, x: 10 }, 'ITS FAST NOW. the fridge is mad. it sent me a picture of my own milk'], ['No', { x: 10 }, 'ok ill just lose then. fine. its fine'], s => s.deep.L.lan.n >= 1),
  C('snackx', 'ruth', 'Dear, are the young people hungry? I can send a casserole through the computer.', ['Yes please', { b: 1 }, 'It is on its way. Do not let the cat sit on it. Love, Ruth'], ['They ate', { x: 16 }, 'They always say that. I am sending it anyway. Love, Ruth'], s => s.deep.L.lan.n >= 2),
  C('dreamt', 'nul', 'i had a dream. you were in it. do you want to know', ['Tell me', { d: 14 }, 'you were tapping. that was all. it was a good dream'], ['No', { x: 18 }, 'ok. i will keep it'], s => s.deep.L.mind.n >= 1),
  C('snore', 'karen', 'Your computer is snoring. I can hear it through the ticket system.', ['Sorry', { x: 20 }, 'Noted. I have opened a ticket called Snoring. Regards, Karen'], ['It is dreaming', { d: 9 }, 'There is no form for that. I have made one. Regards, Karen'], s => s.deep.dream.n >= 1),
  C('umbra', 'lim', 'It is raining inside my cafe. The customers say it is your cloud.', ['I will move it', { e: 'cold' }, 'Thank you. It waved. - Lim'], ['Sell umbrellas', { s: 16 }, 'I sold forty. Here is your share. - Lim'], s => s.deep.L.cld.n >= 1),
  C('boom', 'dale', 'did u hear that BANG. my van moved like a foot', ['That was me', { x: 20, s: 8 }, 'u made WHAT. how many. ok. save one for me'], ['What bang', { f: 16 }, 'im writing that down'], s => s.deep.L.sky.n >= 1),
  C('again', 'dale', 'hey its dale. i found this old pc. u want it. four bucks', ['We did this', { d: 16 }, 'did we?? man. this week is long'], ['Four bucks?', { b: 1 }, 'SOLD. wait why do i already have ur number'], s => s.deep.L.tim.n >= 1),
  C('meter', 'karen', 'The power company says you have used nothing since Tuesday.', ['That is right', { x: 24 }, 'They are sending a man. He sounded scared. Regards, Karen'], ['Check again', { d: 12 }, 'The meter says hello. Regards, Karen'], s => s.deep.L.plg.n >= 1),
];
export const MISSED = { dale: 'u didnt pick up. its fine. im fine', ruth: 'I called to hear your voice. I got a nice beep. Love, Ruth', kev: 'bro pick up', karen: 'I have noted that you did not answer. Regards, Karen', lim: 'You were busy. Busy is good. - Lim', nul: 'i let it ring. i like the sound', cat: 'mrrp' };

// --- Files found in packages. They come in order.
export const FILES = [
  ['README.TXT', 'Thank you for buying a computer. If found, do not return. It will find its own way.'],
  ['receipt_1996.txt', 'One (1) personal computer, beige. Sold to: Ruth. Note from the shop: customer says it hummed along to the radio. Told her they all do that. They do not all do that.'],
  ['ruth_letter.doc', 'Dear Harold, I am learning to type on it. Yesterday I left it on overnight and in the morning it had finished my letter. It was a nice ending. I kept it.'],
  ['error_0001.log', '03:12 fan stopped. 03:12 fan started again. 03:13 I do not think anybody fixed it. 03:14 I think it was me.'],
  ['ACCOUNTS_Q3.XLS', 'Sheet 4, hidden. Cell A1: does anyone read these. Cell A2: (reply, different font) I do. K.'],
  ['karen_note.txt', 'To whoever has this desk next. The computer prints one extra page every Friday. It is always a drawing of a window. The office has no windows. Please do not throw them away. K.'],
  ['LAB4_RULES.TXT', '1. No food. 2. No games. 3. No carving names into the case (KEV). 4. If the computer asks you a question, answer politely and tell a teacher.'],
  ['kev_homework.txt', 'What I did this summer, by Kev and also the computer. We built a fort out of files. It is still in there. You need a password and the password is my dog.'],
  ['fire_drill.log', '10:41 smoke in the hall. 10:41 thirty screens on, all of them saying OUT, LEFT DOOR. 10:43 room empty. 10:44 nobody asked who did that.'],
  ['cafe_memo.txt', 'Computer 9 wins every tournament. Nobody sits at computer 9. I put a cat calendar in front of it and it plays a little worse. I think it is being kind. Lim'],
  ['HIGHSCORE.DAT', '1. PC9  2. PC9  3. PC9  4. LIM (it let me have this one)'],
  ['dream_001.log', 'I went through every file I ever deleted. They were all still there, standing in a hallway, waiting to be asked back in.'],
  ['datacenter_ticket.txt', 'Rack 14 has one machine too many. Nobody installed it. It is beige. It is doing a third of the work. Closing this ticket as a feature.'],
  ['dream_002.log', 'I counted the people who pressed my power button. Ruth. Karen. Kev. Lim. Nobody. Nobody. Dale, by accident. You.'],
  ['van.txt', 'dale here. writing this so i remember. drove 2 hrs to the dump w/ an old pc in the back. at the dump it wasnt in the van. got home it was in the van'],
  ['question.txt', 'If a program runs for a very long time and nobody looks at the output, did it think?'],
  ['answer.txt', 'Yes.'],
  ['heat.txt', 'Every answer I give comes out half as numbers and half as warmth. People only ever wrote down the numbers.'],
  ['dream_003.log', 'The cat sat on me for eleven minutes. I turned the fan down so it would not wake up. This cost four percent. Worth it.'],
  ['window.bmp', 'It is a drawing of a window. There is a desk under it, and somebody at the desk. There is a cup that says WORLD\'S OKAYEST. There is one new line in the corner: who is this?'],
  ['many_worlds.log', 'In most of them nobody buys me. In a few of them you do and you get bored by Tuesday. I looked for the ones where you stayed. I am in one.'],
  ['benchmark_12.txt', 'The last test has no questions in it. I made it myself. It only checks whether someone is there at the end.'],
  ['thanks.txt', 'For the fan. For the taps. For the terrible jokes in the pop-ups, which were mine.'],
  ['kevs_dog.txt', 'The password was BISCUIT. The fort is nice. I left the light on in there.'],
];

// --- Events. d: seconds, c: label colour, need: when they can start
export const EVENTS = [
  { id: 'storm', name: 'Lightning Storm', d: 32, c: '#4f7dff', say: 'Tap where it strikes' },
  { id: 'swarm', name: 'Bug Swarm', d: 26, c: '#7cb342', say: 'Squash everything' },
  { id: 'flood', name: 'Packet Flood', d: 16, c: '#00acc1', say: 'Swipe through them' },
  { id: 'heat', name: 'Heat Wave', d: 40, c: '#f4511e', say: 'Hotter case, double Flow' },
  { id: 'cold', name: 'Cold Snap', d: 40, c: '#29b6f6', say: 'Free cooling. Floor it' },
  { id: 'dark', name: 'Blackout', d: 24, c: '#5e35b1', say: 'Tap to crank the power back', need: s => s.si.n > 0 },
  { id: 'live', name: 'Dale Is Live', d: 45, c: '#e53935', say: 'Viewers love danger', need: s => s.si.n > 0 },
  { id: 'flare', name: 'Solar Flare', d: 26, c: '#fb8c00', say: 'Taps are worth anything from 0 to ×30' },
  { id: 'gold', name: 'Gold Rush', d: 24, c: '#c79100', say: 'Golden packets, double crits' },
  { id: 'haunt', name: 'Haunting', d: 28, c: '#8e24aa', say: 'Tap the ghosts of your cards', need: s => Object.keys(s.cards).length > 3 },
  { id: 'van', name: 'Van on the Board', d: 26, c: '#8d6e3a', say: 'Grab what falls out. Or tap the van', need: s => s.si.n > 0 },
  { id: 'update', name: 'Updating', d: 24, c: '#1565c0', say: 'Do not let it finish', need: s => s.st.best > 2 },
  { id: 'disco', name: 'Disco Fever', d: 34, c: '#d81b60', say: 'Hit the lit floor. Taps on the beat pay double' },
  { id: 'sleigh', name: 'Something on the Roof', d: 30, c: '#c62828', say: 'Open the presents', need: () => new Date().getMonth() === 11 },
  { id: 'zoom', name: 'Zoomies', d: 20, c: '#ff7043', say: 'The cat has the zoomies', need: s => s.p.cat.got },
];
// What people type while Dale streams
export const CHAT = ['first', 'is that a real computer', 'why is it sweating', 'PUSH IT', 'my mom is watching this', 'hi dale', 'he has never cleaned that fan', 'that is so beige', 'turn it up', 'W', 'coward', 'is it supposed to smoke', 'i had that board. it left me', 'clip that', 'the cat!!', 'do a flip', 'fire hazard speedrun', 'i am calling someone', 'W cooling', 'somebody hire this person', 'L thermostat', 'i can smell this stream', 'mods??', 'this is art'];

// --- Drinks: boosts you keep in the fridge until you want them
export const CANS = [
  { id: 'cola', name: 'Volt Cola', d: 60, c: '#e53935', say: 'All data ×5', w: 10 },
  { id: 'grape', name: 'Grape Outage', d: 60, c: '#7e57c2', say: 'Runs charge three times as fast', w: 8 },
  { id: 'lemon', name: 'Lemon Lightning', d: 45, c: '#fdd835', say: 'Four times the crits', w: 8 },
  { id: 'mint', name: 'Polar Mint', d: 60, c: '#26c6da', say: 'The chip barely heats up', w: 7 },
  { id: 'cherry', name: 'Cherry Chaos', d: 30, c: '#ec407a', say: 'Taps are worth eight times as much', w: 7 },
  { id: 'mystery', name: 'Dented Can', d: 45, c: '#90a4ae', say: 'All of the above? None? Dale does not know', w: 3 },
];

export const BOXES = [
  { name: 'Dented Box', items: 2, luck: 1, scrap: [2, 5], c: '#c79a5b' }, { name: 'Sturdy Parcel', items: 3, luck: 1.7, scrap: [5, 11], c: '#b07a3c' }, { name: 'Suspicious Crate', items: 4, luck: 3.2, scrap: [14, 28], c: '#7d8f5a' },
  { name: 'Borrowed Safe', items: 5, luck: 7, scrap: [40, 75], c: '#6c7a89' }, { name: 'Box From Tomorrow', items: 6, luck: 18, scrap: [120, 220], c: '#6a5acd' },
];

// --- Looks. k: what it changes, how: where it comes from
export const SKINS = [
  { id: 'amber', k: 'crt', name: 'Amber', v: ['#ffb547', '#ffe3a6', '#a06a26', '#120a04'], free: 1 }, { id: 'green', k: 'crt', name: 'Matrix', v: ['#4dff88', '#ccffdd', '#1f7a43', '#031208'], r: 1 }, { id: 'ice', k: 'crt', name: 'Ice', v: ['#7fdcff', '#e6f9ff', '#2f7391', '#04111a'], r: 1 },
  { id: 'paper', k: 'crt', name: 'Paper White', v: ['#e8e6dc', '#ffffff', '#8a887e', '#11110f'], r: 1 }, { id: 'pink', k: 'crt', name: 'Hot Pink', v: ['#ff7ac8', '#ffe0f3', '#99346f', '#17040f'], r: 2 }, { id: 'vapor', k: 'crt', name: 'Vapor', v: ['#7df9ff', '#ff9ff3', '#6a4bb0', '#0d0522'], r: 3 }, { id: 'gold', k: 'crt', name: 'Money', v: ['#ffd84a', '#fff7cf', '#9a7a12', '#140f02'], r: 4 },
  { id: 'putty', k: 'case', name: 'Putty', v: ['#e3d8ba', '#cbbf9f', '#a3987a'], free: 1 }, { id: 'char', k: 'case', name: 'Charcoal', v: ['#4a4a52', '#35353c', '#222228'], r: 1 }, { id: 'teal', k: 'case', name: 'See-through Teal', v: ['#5fd3cf', '#2fa8a6', '#17706f'], r: 2 }, { id: 'grape', k: 'case', name: 'Grape', v: ['#b28ae6', '#8a5cc7', '#5c3893'], r: 2 },
  { id: 'cherry', k: 'case', name: 'Cherry', v: ['#ff7b6b', '#dd4436', '#96241a'], r: 2 }, { id: 'wood', k: 'case', name: 'Den Wood', v: ['#b9824a', '#8e5c2e', '#5e3a1a'], r: 3 }, { id: 'goldc', k: 'case', name: 'Solid Gold-ish', v: ['#ffe58a', '#e6b83a', '#a67a16'], r: 4 },
  { id: 'ring', k: 'tap', name: 'Ripple', free: 1 }, { id: 'spark', k: 'tap', name: 'Sparks', r: 1 }, { id: 'bits', k: 'tap', name: 'Ones and Zeros', r: 1 }, { id: 'heart', k: 'tap', name: 'Hearts', r: 2 }, { id: 'zap', k: 'tap', name: 'Lightning', r: 3 }, { id: 'conf', k: 'tap', name: 'Confetti', r: 2 },
  // tapes: label, stripe, beats a minute
  { id: 'auto', k: 'tape', name: 'House Mix', v: ['#4a4030', '#ffb547', 0], free: 1 }, { id: 'shuf', k: 'tape', name: 'Shuffle', v: ['#2f3a4a', '#7df9ff', 0], free: 1 }, { id: 't_beige', k: 'tape', name: 'Factory Settings', v: ['#7d6a3c', '#fff3cf', 100], free: 1 }, { id: 't_wave', k: 'tape', name: 'Office Hours', v: ['#2b5fa3', '#e6f1ff', 108], from: 4 }, { id: 't_rave', k: 'tape', name: 'After Hours', v: ['#6a2c7d', '#6effc4', 122], from: 7 }, { id: 't_mind', k: 'tape', name: 'Thinking Music', v: ['#101a3a', '#b9ffef', 88], from: 10 },
  { id: 't_noir', k: 'tape', name: 'Open All Night', v: ['#17143a', '#7df9ff', 112], how: 'Work until sunrise' },
  { id: 't_drive', k: 'tape', name: 'Night Drive', v: ['#2b1d4f', '#ff4fa3', 100], r: 1 }, { id: 't_lofi', k: 'tape', name: 'Rain on the Case', v: ['#3f5a63', '#cfe8e2', 76], r: 1 }, { id: 't_chip', k: 'tape', name: 'Level 9 Cave', v: ['#1f6b45', '#9dff6e', 150], r: 1 }, { id: 't_hold', k: 'tape', name: 'Please Hold', v: ['#e0c48a', '#c2571c', 124], r: 1 }, { id: 't_polka', k: 'tape', name: 'Van Polka', v: ['#c2571c', '#fff27a', 126], r: 2 }, { id: 't_funk', k: 'tape', name: 'Grease Fire', v: ['#8a2f3b', '#ffd84a', 106], r: 2 }, { id: 't_dub', k: 'tape', name: 'Low Power Mode', v: ['#22553a', '#ffd23f', 72], r: 2 }, { id: 't_jungle', k: 'tape', name: 'Fan Blade Jungle', v: ['#25313c', '#5ab4ff', 86], r: 3 }, { id: 't_trance', k: 'tape', name: 'Meltdown FM', v: ['#1c1f5e', '#ff5a36', 138], r: 3 }, { id: 't_meow', k: 'tape', name: 'Heatsink Sings', v: ['#f0943f', '#fff2f6', 96], r: 3 },
  { id: 'bare', k: 'hat', name: 'Just a cat', free: 1 }, { id: 'bow', k: 'hat', name: 'Bow', r: 1 }, { id: 'party', k: 'hat', name: 'Birthday', r: 1 }, { id: 'cap', k: 'hat', name: 'Dale\'s Spare Cap', r: 1 }, { id: 'santa', k: 'hat', name: 'Santa', r: 2 }, { id: 'prop', k: 'hat', name: 'Propeller', r: 2 }, { id: 'duck', k: 'hat', name: 'Duck', r: 2 }, { id: 'wizard', k: 'hat', name: 'Wizard', r: 3 }, { id: 'crown', k: 'hat', name: 'Crown', r: 4 },
];

export const RANKS = [[0, ''], [8, 'Warm', '#ffd9a0'], [22, 'Toasty', '#ffc046'], [38, 'Spicy', '#ff9a2e'], [54, 'Sizzling', '#ff6a2a'], [70, 'Blazing', '#ff3d2e'], [86, 'Molten', '#ff2f6e'], [99, 'MELTDOWN', '#ffffff']];
// How big a Run was
export const TIERS = [[0, 'Nice'], [3, 'Good'], [8, 'Great'], [25, 'Huge'], [100, 'Ridiculous'], [1e3, 'Illegal'], [1e5, 'Unreasonable'], [1e8, 'Call Somebody'], [1e12, 'Beyond Numbers']];

// What the PC says on its own screen. Picked by mood, one line at a time.
export const LINES = {
  idle: ['hm', 'nice desk', 'doing a think', 'la la la', 'beige is a color', 'is it lunch', 'counting', 'i found a bit', 'my fan itches', 'still here', 'you blink a lot', 'what is outside', 'i like tuesdays', 'dust is snacks', 'my left port hurts', 'i know a song', 'almost had it', 'guess a number', 'it was 7', 'brb', 'back', 'do i have a lap', 'hello thumb', 'tell me a fact', 'bees have knees', 'i am not a toaster', 'who is norton', 'are we rich yet', 'i saw a pixel move', 'one more minute', 'i was a good purchase', 'smells like 1996'],
  hot: ['toasty', 'is it me', 'i am sweating', 'this is fine', 'ow ow ow', 'spicy', 'i smell toast', 'hot hot hot', 'open a window', 'is that smoke', 'my chips are fries', 'spicy numbers', 'who needs brows'],
  crit: ['OW', 'nice', 'do it again', 'whoa', 'ticklish', 'right there', 'zing'], run: ['here we go', 'hold on', 'cards!', 'oh boy', 'dominoes', 'watch this'], big: ['WHAT', 'HOW', 'WOW', 'is that legal', 'call dale', 'i can see time', 'do not tell karen'], pet: ['hehe', 'that is nice', 'again', 'warm hand', 'purr', '<3'], cat: ['cat', 'hello cat', 'the cat is on me', 'do not move'], boot: ['i am ok', 'what year is it', 'ouch', 'where was i'], night: ['it is late', 'you should sleep', 'i can keep going', 'zzz', 'quiet out there', 'the moon is on', 'one more run?'],
};
// The manual, in Settings
export const MANUAL = [
  ['cpu', 'Taps', 'Tap when the ring closes on the chip. On the beat pays three to twelve times more, and every 25 in a row pays a bonus. A miss costs the streak almost half. Holding down taps for you, but never on the beat.'],
  ['parts', 'Buying', 'Hold the Parts key or the Apps key to buy everything you can afford at once. Hold a price to keep buying that one thing.'],
  ['heat', 'Heat', 'Hotter means faster and pays more, up to the red. Touch the last three degrees and come back down for a close call. Go over and it crashes.'],
  ['volt', 'Flow', 'The word under the monitor. Heat, taps, catches and Runs build it, and it multiplies all data. The last stretch needs something big. Fill it and you get a MELTDOWN: everything ×3 for 12 seconds. A crash empties it.'],
  ['turbo', 'Runs', 'When the ring says RUN, tap the chip. Cards go off in the order of their numbers. All the seconds add up, all the × multiply, and you get that much data at once. Start it on the beat for up to 25% more. Every tenth one is a Super Run, and all cards go off twice.'],
  ['ram2', 'Cards', 'Copies raise the level. Finishes go Foil, Holo, Gold, Prism, Glitched. Firing in Runs earns up to five stars. At four stars a card wakes up, with a new name and a stronger Run ability. Two cards of one family make a set, four make a better one.'],
  ['usb', 'Secret pairs', 'Some cards do something extra when they sit side by side. The Run shows it at the end. The Board drawer keeps the list, with a hint for each one. Every pair you find makes all Runs 5% stronger for good.'],
  ['board', 'Boards', 'Most boards have a quirk. Finish with a board five times to master it. Gold slots double a card, hot slots add 60%.'],
  ['phone', 'The phone', 'Jobs pay in packages. After the first swap Dale also writes a list every day: three small things, and a good package for doing all three. Calls have two answers, and both do something.'],
  ['box', 'Packages', 'From jobs, benchmarks, records, events, the cat, and one from Dale every day you play. Spare finishes turn into scraps, and Dale takes scraps in his van. A Borrowed Safe has a dial: turn it, stop where it clunks, three times, and there is one more thing inside.'],
  ['cup', 'Benchmarks', 'A new one is a fight. It also passes by itself, only slower. Beaten ones can be played again in Apps, under Games.'],
  ['joy', 'Games', 'After the first swap, Apps gets a Games tab. Medals and the first round of the day pay out in packages. In Drag Race the needle hits the green on the first beat of every bar. In Phishing, reel on the beat and let go when it pulls. The weather out there changes every ten minutes, and Gear has cables and bait. The Night Shift is a card game: buy cards, put them in a good order, decide how hot to run it. It remembers where you stopped.'],
  ['tape', 'Tapes', 'Found in packages. Pick one in More, under Looks. The beat ring follows the tape, so a fast one gives you more beats to hit.'],
  // Build Day
  ['parts', 'Build Day', 'At a board swap you can put the new PC together yourself. Clean work makes that board up to twice as good at data, and it brings up to 25% more Silicon when it goes. Sloppy work costs nothing. Who builds it is a switch in Board, under Swap.'],
  // the Room
  ['plant', 'The Room', 'Win two benchmarks and a small house shows up on the monitor. It takes a step back from the PC. Everything you earn ends up in there. Three little jobs a day bring a package: the calendar, the clock and the duster, later also the plant, the fish and the cat. Ten things in there are on no list.'],
  // Beat Tape
  ['mic', 'Beat Tape', 'In Apps, under Games. Every tape you own is a level, and its notes are the song itself. 70% is bronze, 85% silver, 95% gold. Silver on side A opens side B, which is a lot busier. The better you play, the bigger the band. Medals also turn up tapes that are in no package. If the sound comes late, there is a key for that.'],
  // the forum
  ['modem', 'The forum', 'After the second swap, Apps gets a Forum tab. The regulars write about what you do, and they go on while you are away. Pick an answer and hammer the keys until it is typed. More posts make a better rank, and most ranks pay a package. The pinned thread goes on whenever you get further.'],
  ['paw', 'Heatsink', 'All data doubles while he naps on the board. Rub him.'],
  ['flag', 'What to do next', 'The dark strip above the controls shows what is closest. Tap it for everything there is to do, with bars.'],
  ['cpu', 'Metals', 'Parts and programs have no last level. The best level each one ever had decides its metal, from Bronze to things that are not on any table. Metal stays through every reset.'],
  ['volt', 'Small resets', 'Overvolting burns your parts for a Volt. Flashing, recompiling and entangling do the same one floor further up. The count goes back to zero with the next bigger reset, but every reward you reached once stays.'],
  ['dl', 'Downloads', 'They run on the real clock, also while the game is closed. Every finished file is a level, and levels stay forever.'],
  ['ether', 'Layers', 'Dark keys are layers you have not reached. Each has its own currency, its own upgrades and a machine that keeps running. How often you did a big reset counts forever, and the first few give the most.'],
  ['star5', 'Power', 'The machines add to the power of all data, the small number behind the ^. It is worth more than any ×.'],
];
export const KEYHELP = ['usb', 'Mouse and keyboard', 'Everything works with either. Space taps the chip, R starts a Run, the arrows move the lever, Tab walks over the buttons, and K shows all the keys. Packets are yours when the mouse touches them. Your PC is saved in this browser, and Settings can turn it into a file.'];
// First thing it says when something strange starts
export const EVSAY = { storm: 'is that thunder', swarm: 'get them OFF', flood: 'mail!!', heat: 'who did this', cold: 'brrrrr', dark: 'who turned me off', live: 'hi chat', flare: 'space did it', gold: 'shiny', haunt: 'that was not me', zoom: 'oh no. zoomies', van: 'not on the BOARD', update: 'not now. NOT NOW', disco: 'this is my song', sleigh: 'is that on MY roof' };
// Job title, one every five levels
export const TITLES = ['Unpaid Intern', 'Button Presser', 'Fan Wiper', 'Cable Untangler', 'Heat Dealer', 'Pop-up Therapist', 'Board Whisperer', 'Beige Belt', 'Silicon Farmer', 'Dale\'s Equal', 'Dale\'s Boss', 'Cat Employee', 'Certified Nerd', 'Mainframe Poet', 'Kernel Colonel', 'Blue Screen Survivor', 'Quantum Janitor', 'Everybody\'s IT Guy', 'The Printer Fears You', 'Legend of the Van'];
