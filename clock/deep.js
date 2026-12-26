// The long game. Four small resets between the big ones, downloads that run on the real clock, tiers for parts and apps,
// and six big layers after the quantum leap, each with its own currency, upgrades and machine.
// Only rules in here, no screen: deepui.js draws the panels, deepfilm.js the films. sim/long.mjs plays all of it.
import { D, ZERO, lg, p10, bulk, clamp } from '../shared/num.js';

const Z = () => D(0), one = d => lg(d.add(1)), INF = 1e9;
const soft = (x, s, p) => (x <= s ? x : s * Math.pow(x / s, p));

// --- numbers that steer the length. T: how many zeros of data a layer asks for. P: how fast its currency grows with them. E, q: how much its machine bends all data upward. H: hours after which a machine is worth twice as much, because they get better with age
export const DT = {
  lan: { T: 640, P: 9, age: 10800, E: 0.032, q: 0.45, H: 27 }, mind: { T: 1450, P: 9, age: 28800, E: 0.041, q: 0.45, H: 43 }, cld: { T: 4200, P: 9, age: 36000, E: 0.052, q: 0.45, H: 60 },
  sky: { T: 17300, P: 9, age: 43200, E: 0.066, q: 0.45, H: 83 }, tim: { T: 8e4, P: 9, age: 54000, E: 0.025, q: 0.45, H: 106 }, plg: { T: 265e3, P: 9, age: 72000, E: 0.07, q: 0.45, H: 140 }, end: 1e6,
};

// --- small resets. at: what they count, in the unit of the bar. need: where the next one is. gives: per step
export const RUNGS = [
  { id: 'volt', name: 'Overvolt', unit: 'Volt', units: 'Volts', from: c => c.s.stage > 0 || c.s.st.best > 1 || c.s.si.n > 0, at: c => c.s.hw.cpu, need: n => Math.round(20 + 14 * n + 0.3 * n * n), gives: [['data', 'x', 2.5], ['clock', 'x', 1.12], ['cool', 'x', 1.12]], loses: 'Your Parts burn out. Data and Apps stay.', say: 'More volts. What could happen.' },
  { id: 'flash', name: 'Flash the BIOS', unit: 'Version', units: 'Versions', from: c => c.s.si.n >= 3 || c.s.ker.n > 0, at: c => lg(c.s.si.tot), need: n => 4.3 + 1.6 * n + 0.15 * n * n, gives: [['si', 'x', 2], ['data', 'x', 4]], loses: 'This board, your Silicon and the BIOS chips go back to zero.', say: 'Do not unplug it now. Seriously.' },
  { id: 'comp', name: 'Recompile', unit: 'Build', units: 'Builds', from: c => c.s.ker.n >= 3, at: c => lg(c.s.ker.tot), need: n => 1.9 + 1 * n + 0.12 * n * n, gives: [['ker', 'x', 1.8], ['si', 'x', 3]], loses: 'Kernels, their upgrades and everything under them go. Threads stay.', say: '4,096 warnings. No errors. Ship it.' },
  { id: 'ent', name: 'Entangle', unit: 'Pair', units: 'Pairs', from: c => c.s.qb.n >= 3, at: c => lg(c.s.qb.tot), need: n => 1.6 + 0.7 * n + 0.1 * n * n, gives: [['qb', 'x', 1.6], ['ker', 'x', 2.5]], loses: 'Qubits, gates and everything under them go. Chips stay.', say: 'Poke one. The other says ow.' },
];
// The highest step ever reached opens these for good: [step, text, effects, flag]
export const FEATS = {
  volt: [[2, 'Overvolting fills the Run ring', null, 'ring'], [4, 'A quarter of your Parts survives an Overvolt', null, 'keep'], [6, 'Taps ×3', [['clk', 'x', 3]]], [9, 'The PC overvolts itself', null, 'auto'], [13, 'Runs ×3', [['run', 'x', 3]]], [18, 'Silicon ×3', [['si', 'x', 3]]], [25, 'Every board starts at 5 Volts', null, 'start'], [34, 'Kernels ×2', [['ker', 'x', 2]]], [45, 'All data ×1,000', [['data', 'x', 1e3]]], [60, 'Qubits ×2', [['qb', 'x', 2]]], [80, 'Downloads 20% faster', [['dl', 'x', 1.2]]], [110, 'Links ×2', [['lan', 'x', 2]]], [150, 'Thoughts ×2', [['mind', 'x', 2]]], [200, 'Drops ×2', [['cld', 'x', 2]]], [260, 'Stars ×2', [['sky', 'x', 2]]], [320, 'Moments ×2', [['tim', 'x', 2]]], [390, 'Sparks ×2', [['plg', 'x', 2]]], [460, 'Downloads 20% faster', [['dl', 'x', 1.2]]], [540, 'Data exponent +0.2', [['exp', '^', 0.2]]]],
  flash: [[1, 'BIOS chips hold 20% more levels for each Version'], [2, 'Boards burn in twice as fast', null, 'burn'], [3, 'Keep 2% of your Silicon through a flash', null, 'keep'], [5, 'Card power +50%', [['card', '+', 0.5]]], [7, 'The BIOS flashes itself', null, 'auto'], [9, 'Kernels ×2', [['ker', 'x', 2]]], [12, 'All data ×1,000', [['data', 'x', 1e3]]], [15, 'Qubits ×2', [['qb', 'x', 2]]], [19, 'Downloads 20% faster', [['dl', 'x', 1.2]]], [24, 'Links ×2', [['lan', 'x', 2]]], [30, 'Thoughts ×2', [['mind', 'x', 2]]], [40, 'Drops ×2', [['cld', 'x', 2]]], [54, 'Stars ×2', [['sky', 'x', 2]]], [72, 'Moments ×2', [['tim', 'x', 2]]], [95, 'Sparks ×2', [['plg', 'x', 2]]], [120, 'Downloads 20% faster', [['dl', 'x', 1.2]]], [145, 'Data exponent +0.2', [['exp', '^', 0.2]]]],
  comp: [[1, 'Every Build is a free level of the endless Kernel upgrades'], [2, 'Drives settle twice as fast', null, 'burn'], [3, 'Formats start with 5% of your best Silicon', null, 'keep'], [5, 'Silicon ×100', [['si', 'x', 100]]], [7, 'The kernel recompiles itself', null, 'auto'], [9, 'Qubits ×2', [['qb', 'x', 2]]], [12, 'Downloads 20% faster', [['dl', 'x', 1.2]]], [16, 'Links ×2', [['lan', 'x', 2]]], [21, 'Thoughts ×2', [['mind', 'x', 2]]], [29, 'Drops ×2', [['cld', 'x', 2]]], [38, 'Stars ×2', [['sky', 'x', 2]]], [50, 'Moments ×2', [['tim', 'x', 2]]], [66, 'Sparks ×2', [['plg', 'x', 2]]], [82, 'Downloads 20% faster', [['dl', 'x', 1.2]]], [98, 'Data exponent +0.2', [['exp', '^', 0.2]]]],
  ent: [[1, 'Every Pair is a free level of the endless gates'], [2, 'Leaps cool down twice as fast', null, 'burn'], [3, 'Leaps start with a tenth of your best Kernels', null, 'keep'], [5, 'Kernels ×50', [['ker', 'x', 50]]], [7, 'Pairs entangle themselves', null, 'auto'], [10, 'Links ×2', [['lan', 'x', 2]]], [14, 'Downloads 20% faster', [['dl', 'x', 1.2]]], [19, 'Thoughts ×2', [['mind', 'x', 2]]], [25, 'Drops ×2', [['cld', 'x', 2]]], [31, 'Stars ×2', [['sky', 'x', 2]]], [38, 'Moments ×2', [['tim', 'x', 2]]], [46, 'Sparks ×2', [['plg', 'x', 2]]], [55, 'Downloads 20% faster', [['dl', 'x', 1.2]]], [64, 'Data exponent +0.2', [['exp', '^', 0.2]]]],
};
export const RUNG = Object.fromEntries(RUNGS.map(r => [r.id, r]));

// --- tiers. The best level a part ever had decides them, so they survive everything
export const tierOf = best => (best < 25 ? 0 : 1 + Math.floor(Math.log2(best / 25) + 1e-9));
export const tierAt = t => 25 * Math.pow(2, t);

// --- downloads: real time, one file after another. t: seconds for the first level, g: how much longer every next one takes
const F = (id, name, t, g, fx, need, say) => ({ id, name, t, g, fx, need, say });
export const FILES_ = [
  F('fix', 'fix_everything_v2.exe', 90, 1.62, [['data', 'x', 4]], () => 1, 'v1 broke it.'),
  F('ramx', 'more_ram_trust_me.iso', 240, 1.66, [['prog', 'x', 5]], () => 1, 'It is a picture of RAM. Somehow it helps.'),
  F('fan', 'fan_noise_10_hours.wav', 300, 1.68, [['clock', 'x', 1.3], ['cool', 'x', 1.3]], () => 1, 'The PC heard it and felt cooler.'),
  F('sic', 'silicon_FINAL_final2.zip', 420, 1.7, [['si', 'x', 1.7]], s => s.si.n > 0, 'Not the final one.'),
  F('thumb', 'thumb_workout.avi', 600, 1.75, [['clk', 'x', 1.6], ['run', 'x', 1.4]], s => s.si.n > 0, 'Three sets of ten thousand.'),
  F('luck', 'forward_to_7_friends.eml', 900, 1.95, [['luck', 'x', 1.12], ['xp', 'x', 1.08]], s => s.si.n > 1, 'Or you will have bad luck. Your call.'),
  F('ker', 'kernel32_but_better.dll', 1500, 1.75, [['ker', 'x', 1.6]], s => s.ker.n > 0, 'It asks nicely before it crashes.'),
  F('zone', 'time_zone_patch.msi', 3600, 2.7, [['tempo', '+', 0.08]], s => s.ker.n > 1, 'You now live slightly in the future.'),
  F('qbt', 'quantum_for_dogs.pdf', 3600, 1.8, [['qb', 'x', 1.5]], s => s.qb.n > 0, 'Page one: sit. Page two: also do not sit.'),
  F('bend', 'number_go_up.xls', 7200, 2.05, [['exp', '^', 0.004]], s => s.qb.n > 1, 'One cell. It says MORE.'),
  F('lan', 'lan_party_playlist.m3u', 5400, 1.85, [['lan', 'x', 1.5], ['bw', 'x', 3]], s => s.deep.L.lan.n > 0, 'It is one song, 40 times.'),
  F('drm', 'dream_diary.doc', 7200, 1.85, [['mind', 'x', 1.5], ['dust', 'x', 2.5]], s => s.deep.L.mind.n > 0, 'Tuesday: I was a toaster again.'),
  F('rain', 'rain_on_a_tin_roof.mp3', 9000, 1.85, [['cld', 'x', 1.5], ['rain', 'x', 2.5]], s => s.deep.L.cld.n > 0, 'Ten seconds, looped by hand.'),
  F('map', 'map_of_everything.bmp', 10800, 1.85, [['sky', 'x', 1.5], ['lit', 'x', 2.5]], s => s.deep.L.sky.n > 0, 'You are here. And here.'),
  F('cuck', 'cuckoo_clock.mid', 12600, 1.85, [['tim', 'x', 1.5], ['spin', 'x', 1.6]], s => s.deep.L.tim.n > 0, 'The bird is a volunteer.'),
  F('dont', 'do_not_open.zip', 14400, 1.85, [['plg', 'x', 1.5], ['amp', 'x', 2.5]], s => s.deep.L.plg.n > 0, 'You opened it.'),
];
export const FILE = Object.fromEntries(FILES_.map(f => [f.id, f]));

const U = (id, name, cost, g, fx, what, max = INF) => ({ id, name, cost, g, fx, what, max });
// --- the six big layers. bench: the benchmark that opens it. cur, one: what it pays. y: what its machine makes
export const LAYERS = [
  {
    id: 'lan', name: 'LAN party', cur: 'Links', one: 'Link', y: 'Bandwidth', bench: 11, verb: 'Throw a LAN party', self: 'LAN parties happen by themselves', count: 'Parties', took: 'the last party', lose: 'Everybody brings a PC, yours starts from zero. Qubits, gates, Pairs and everything under them go. Cards, stars, stickers and downloads stay.', say: 'Kev brings snacks. Ruth brings a cable that is older than Kev.',
    perks: [[1, 'The network opens. Every party makes data, Silicon, Kernels and Qubits stronger'], [2, 'Quantum gates buy themselves'], [3, 'Keep your chips through a party'], [4, 'Leaps can happen by themselves'], [6, 'Earn 1% of your pending Qubits every second'], [10, 'A leap no longer resets anything']],
    ups: [U('l1', 'Longer Cable', 2, 6, [['bw', 'x', 3]], 'Reaches the bathroom now.'), U('l2', 'Shared Folder', 2, 7, [['qb', 'x', 3], ['ker', 'x', 10]], 'Somebody put a horse in it.'), U('l3', 'Group Download', 5, 6, [['dl', '+', 0.15]], 'Seven PCs, one file, no patience.', 20), U('l4', 'Snack Table', 6, 12, [['run', 'x', 20], ['clk', 'x', 20]], 'Orange dust on every key.'), U('l5', 'Overkill Switch', 25, 40, [['exp', '^', 0.02]], '48 ports. You use three.', 40), U('l6', 'Host Advantage', 40, 25, [['data', 'x', 1e12], ['si', 'x', 1e3]], 'It is your basement.'), U('l7', 'Same Time Zone', 60, 60, [['tempo', '+', 0.15]], 'It is 3 in the morning everywhere.', 30), U('l8', 'Low Ping', 150, 35, [['bw', 'x', 8]], 'You hit them before they join.'), U('l9', 'Sleepover', 400, 50, [['lan', 'x', 1.6]], 'Nobody told their parents.')],
  },
  {
    id: 'mind', name: 'The PC', cur: 'Thoughts', one: 'Thought', y: 'Dream dust', bench: 12, verb: 'Let it wake up', self: 'It wakes up by itself', count: 'Awakenings', took: 'it last woke up', lose: 'It wakes up and forgets the whole evening. Links, the network and everything under them go. Cards, stars, stickers and downloads stay.', say: 'It would like to know who has been tapping it.',
    perks: [[1, 'It can dream. Every awakening makes everything below stronger'], [2, 'Link upgrades and network PCs buy themselves'], [3, 'It remembers its friends. The PCs on the network stay'], [4, 'LAN parties can happen by themselves'], [6, 'Earn 1% of your pending Links every second'], [10, 'A LAN party no longer resets anything']],
    ups: [U('m1', 'Pillow Mode', 2, 6, [['dust', 'x', 3]], 'The keyboard is now a mattress.'), U('m2', 'Small Talk', 2, 7, [['lan', 'x', 3], ['bw', 'x', 20]], 'It asked Kev about his weekend.'), U('m3', 'Curiosity', 5, 6, [['dl', '+', 0.15]], 'It reads the files before you do.', 20), U('m4', 'Muscle Memory', 8, 12, [['run', 'x', 1e3], ['clk', 'x', 1e3]], 'It has no muscles. It remembers yours.'), U('m5', 'Opinions', 30, 40, [['exp', '^', 0.025]], 'It thinks your wallpaper is brave.', 40), U('m6', 'Vivid Colors', 40, 30, [['luc', 'x', 2]], 'It dreams in 16 million of them.'), U('m7', 'Impatience', 80, 70, [['tempo', '+', 0.2]], 'Are we there yet? It is.', 30), U('m8', 'Deep Sleep', 200, 35, [['dust', 'x', 9]], 'Do not press any key.'), U('m9', 'Self Help', 500, 50, [['mind', 'x', 1.6]], 'Chapter one: you are a good computer.')],
  },
  {
    id: 'cld', name: 'The cloud', cur: 'Drops', one: 'Drop', y: 'Rain', bench: 14, verb: 'Upload it', self: 'It uploads itself', count: 'Uploads', took: 'the last upload', lose: 'It leaves the case and moves into the sky. Thoughts, its dreams and everything under them go. Cards, stars, stickers and downloads stay.', say: 'Turns out the cloud is just clouds.',
    perks: [[1, 'The clouds arrive. Every upload makes everything below stronger'], [2, 'Thoughts spend themselves'], [3, 'Dream dust survives an upload'], [4, 'It can wake up by itself'], [6, 'Earn 1% of your pending Thoughts every second'], [10, 'Waking up no longer resets anything']],
    ups: [U('c1', 'Umbrella Stand', 2, 6, [['rain', 'x', 3]], 'It collects what drips off.'), U('c2', 'Silver Lining', 2, 7, [['mind', 'x', 3], ['dust', 'x', 20]], 'Every one has one. This one is real silver.'), U('c3', 'Tail Wind', 5, 6, [['dl', '+', 0.15]], 'Downloads fall down faster than they climb.', 20), U('c4', 'Cloud Nine', 8, 14, [['lan', 'x', 30], ['bw', 'x', 1e3]], 'One to eight are fine, too.'), U('c5', 'Weather Machine', 30, 40, [['exp', '^', 0.03]], 'One dial. It says: more.', 40), U('c6', 'Puff Factory', 15, 14, [['puff', 'a', 1]], 'New clouds arrive one size bigger.', 60), U('c7', 'Jet Stream', 80, 80, [['tempo', '+', 0.25]], 'Your PC is now a tail wind.', 30), U('c8', 'Monsoon', 200, 35, [['rain', 'x', 9]], 'Bring a boat. You have one.'), U('c9', 'Backup of the Backup', 500, 50, [['cld', 'x', 1.6]], 'It is clouds all the way up.')],
  },
  {
    id: 'sky', name: 'The sky', cur: 'Stars', one: 'Star', y: 'Starlight', bench: 16, verb: 'Bang', self: 'Bangs happen by themselves', count: 'Universes', took: 'the last bang', lose: 'It boots a universe, and yours is in the way. Drops, the clouds and everything under them go. Cards, stars on cards, stickers and downloads stay.', say: 'Loud, bright, and nobody signed for it.',
    perks: [[1, 'The night sky opens. Every universe makes everything below stronger'], [2, 'Drops spend themselves'], [3, 'The clouds survive a bang'], [4, 'Uploads can happen by themselves'], [6, 'Earn 1% of your pending Drops every second'], [10, 'An upload no longer resets anything']],
    ups: [U('s1', 'Brighter Bulbs', 2, 6, [['lit', 'x', 3]], 'Somebody has to change them.'), U('s2', 'Gravity', 2, 7, [['cld', 'x', 3], ['rain', 'x', 20]], 'Pulls the rain down. Pulls everything down.'), U('s3', 'Shooting Star', 5, 6, [['dl', '+', 0.15]], 'It is a file. It is coming right at you.', 20), U('s4', 'Dark Matter', 8, 14, [['mind', 'x', 40], ['dust', 'x', 1e3]], 'Most of it is matter. All of it is dark.'), U('s5', 'Speed of Light', 30, 40, [['exp', '^', 0.035]], 'Raised by popular demand.', 40), U('s6', 'Expansion', 80, 90, [['tempo', '+', 0.3]], 'It needs the space.', 30), U('s7', 'Supernova', 200, 35, [['lit', 'x', 9]], 'Please look directly at it.'), U('s8', 'Second Universe', 500, 50, [['sky', 'x', 1.6]], 'For guests.')],
  },
  {
    id: 'tim', name: 'Time', cur: 'Moments', one: 'Moment', y: 'Turns', bench: 18, verb: 'Rewind', self: 'Time rewinds itself', count: 'Rewinds', took: 'the last rewind', lose: 'Back to the day you bought it. Stars, the sky and everything under them go. Cards, stickers and downloads stay, because they are stubborn.', say: 'Hey its Dale. Wait. Did we do this already?',
    perks: [[1, 'The clockwork opens. Every rewind makes everything below stronger'], [2, 'Stars buy what Stars can buy'], [3, 'The night sky survives a rewind'], [4, 'Bangs can happen by themselves'], [6, 'Earn 1% of your pending Stars every second'], [10, 'A bang no longer resets anything']],
    ups: [U('t1', 'Drop of Oil', 2, 6, [['spin', 'x', 1.6]], 'It stops ticking and starts purring.'), U('t2', 'Yesterday Again', 2, 7, [['sky', 'x', 3], ['lit', 'x', 20]], 'You know how it ends. Skip ahead.'), U('t3', 'Already Downloaded', 5, 6, [['dl', '+', 0.15]], 'It was finished tomorrow.', 20), U('t4', 'Old Friends', 8, 14, [['cld', 'x', 50], ['rain', 'x', 1e3]], 'Dale is 25 and still sells PCs.'), U('t5', 'Hindsight', 30, 40, [['exp', '^', 0.04]], 'Twenty twenty.', 40), U('t6', 'Leap Second', 80, 90, [['tempo', '+', 0.35]], 'Nobody noticed. You did.', 30), U('t7', 'Bigger Spring', 200, 35, [['spin', 'x', 2.6]], 'It hums when you walk by.'), U('t8', 'Deja Vu', 500, 50, [['tim', 'x', 1.6]], 'You read this before.')],
  },
  {
    id: 'plg', name: 'The plug', cur: 'Sparks', one: 'Spark', y: 'Current', bench: 20, verb: 'Pull the plug', count: 'Times unplugged', took: 'the plug was pulled', lose: 'Out it comes. It keeps running, and that raises questions. Moments, the clockwork and everything under them go. Cards, stickers and downloads stay.', say: 'The cable was never connected to anything.',
    perks: [[1, 'The fuse box opens. Every pull makes everything below stronger'], [2, 'Moments spend themselves'], [3, 'The clockwork survives a pull'], [4, 'Rewinds can happen by themselves'], [6, 'Earn 1% of your pending Moments every second'], [10, 'A rewind no longer resets anything']],
    ups: [U('g1', 'Static Socks', 2, 6, [['amp', 'x', 3]], 'Shuffle, shuffle, zap.'), U('g2', 'Extension Cord', 2, 7, [['tim', 'x', 3], ['spin', 'x', 3]], 'Plugged into itself. It works. Do not look at it.'), U('g3', 'Wireless Power', 5, 6, [['dl', '+', 0.15]], 'You can feel it in your teeth.', 20), U('g4', 'Loose Ends', 8, 14, [['sky', 'x', 60], ['lit', 'x', 1e3]], 'One of them is live.'), U('g5', 'Open Circuit', 30, 40, [['exp', '^', 0.04]], 'It goes on and on.', 60), U('g6', 'Lightning Rod', 200, 35, [['amp', 'x', 9]], 'You are the rod.'), U('g7', 'Perpetual Motion', 500, 50, [['plg', 'x', 1.6]], 'The patent office hung up.')],
  },
];
export const LAY = Object.fromEntries(LAYERS.map(l => [l.id, l])), LIDX = Object.fromEntries(LAYERS.map((l, i) => [l.id, i]));

// --- the network: every PC makes more of the one to its left, the first one makes Bandwidth
export const PCS = [
  { id: 'kev', name: 'Kev\'s Laptop', cost: 1, g: 5, col: '#ff8a3c', say: 'Six stickers. One of them covers the crack.' }, { id: 'ruth', name: 'Ruth\'s Beige Tower', cost: 6, g: 9, col: '#e3d8ba', say: 'It still has the plastic on. She likes the plastic.' },
  { id: 'lim', name: 'Lim\'s Screen Wall', cost: 90, g: 18, col: '#6fd0ff', say: 'Nine monitors. He plays on the small one.' }, { id: 'karen', name: 'Karen\'s Work PC', cost: 3e3, g: 40, col: '#ff7ab8', say: 'Property of Accounting. It is not supposed to be here.' },
  { id: 'dale', name: 'Dale\'s Van Server', cost: 2e5, g: 100, col: '#9dff6e', say: 'Runs on the car battery. The van does not.' }, { id: 'cafe', name: 'The Net Cafe', cost: 4e7, g: 300, col: '#ffd84a', say: 'All forty seats. Nobody asked the owner.' },
  { id: 'fridge', name: 'A Smart Fridge', cost: 2e10, g: 1200, col: '#bfe9ff', say: 'It joined by itself. It is winning.' }, { id: 'moon', name: 'Something on the Moon', cost: 5e13, g: 6000, col: '#d6c2ff', say: 'The ping is terrible. The aim is not.' },
];
// --- the clouds, by size
export const CLOUDS = ['Wisp', 'Puff', 'Sheep', 'Cotton', 'Pillow', 'Whale', 'Grumpy One', 'Thunderhead', 'Storm', 'Hurricane', 'Red Spot', 'Nebula', 'Cloud With a Name', 'Galaxy, Mostly Fog', 'The Big Fluff'];
export const cloudName = k => (k < CLOUDS.length ? CLOUDS[k] : 'Bigger Fluff ' + (k - CLOUDS.length + 1));
export const SKYW = 4, SKYH = 5, CELLS = SKYW * SKYH;
// --- the night sky: pictures made of stars. P: where they are (0 to 100), J: which ones are connected, fx: what one star gives, set: what the whole picture gives
const K = (id, name, P, J, fx, set, say) => ({ id, name, P, J, fx, set, say });
export const SIGNS = [
  K('floppy', 'The Floppy', [[20, 20], [74, 20], [80, 27], [80, 80], [20, 80]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], [['data', 'x', 1e20]], [['dl', 'x', 1.5]], 'It holds 1.44 suns.'),
  K('cat', 'The Cat', [[22, 30], [34, 14], [42, 28], [60, 28], [68, 14], [80, 30], [50, 78]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 0]], [['cld', 'x', 1.5]], [['tempo', '+', 0.5]], 'It is asleep. It is always asleep.'),
  K('fan', 'The Fan', [[50, 50], [50, 16], [82, 40], [70, 78], [30, 78], [18, 40]], [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5]], [['clock', 'x', 100], ['cool', 'x', 100]], [['lit', 'x', 10]], 'Blows the dust off the moon.'),
  K('mouse', 'The Mouse', [[34, 24], [66, 24], [72, 60], [50, 84], [28, 60], [50, 44]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 5], [1, 5]], [['clk', 'x', 1e4], ['run', 'x', 1e4]], [['rain', 'x', 100]], 'Left button is the North Star.'),
  K('van', 'The Van', [[12, 66], [12, 34], [56, 34], [72, 50], [88, 54], [88, 66], [30, 72], [70, 72]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 7], [7, 6], [6, 0]], [['luck', 'x', 1.2], ['mind', 'x', 1.6]], [['sky', 'x', 3]], 'Dale parked it there in 1996.'),
  K('duck', 'The Duck', [[24, 26], [40, 20], [44, 40], [70, 44], [86, 34], [72, 74], [34, 74]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 2]], [['lit', 'x', 2]], [['exp', '^', 0.1]], 'It knows what you did in the code.'),
  K('dragon', 'The Dial-Up Dragon', [[14, 40], [26, 24], [40, 34], [52, 58], [66, 42], [84, 50], [90, 72], [60, 80]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [3, 7]], [['bw', 'x', 1e4], ['lan', 'x', 3]], [['dust', 'x', 1e4]], 'You can hear him if the wind is right.'),
  K('key', 'Any Key', [[24, 24], [76, 24], [76, 76], [24, 76], [50, 50]], [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [2, 4]], [['data', 'x', 1e60], ['si', 'x', 1e6]], [['tim', 'x', 2]], 'There it is. All this time.'),
  K('pizza', 'The Last Slice', [[50, 86], [20, 26], [36, 16], [64, 16], [80, 26], [46, 42], [56, 58]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0]], [['rain', 'x', 3]], [['lit', 'x', 50]], 'Nobody wants to be the one who takes it.'),
  K('monitor', 'The Monitor', [[16, 18], [84, 18], [84, 64], [58, 64], [66, 82], [34, 82], [42, 64], [16, 64]], [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0]], [['sky', 'x', 1.3]], [['spin', 'x', 2]], 'Something in it is looking back.'),
];
export const NSTARS = SIGNS.reduce((a, k) => a + k.P.length, 0), starCost = i => Math.ceil(Math.pow(10, 0.3 * i + 0.012 * i * i));
// Universes with one law missing. goal: zeros of data for every tier, as a share of T of this layer
export const UNIS = [
  { id: 'cold', name: 'Cold Universe', rule: 'The Processor and the Cooler do nothing.', fx: [['lit', 'x', 4]] }, { id: 'mute', name: 'Quiet Universe', rule: 'Taps and Runs do nothing. Cards do nothing.', fx: [['sky', 'x', 1.5]] },
  { id: 'flat', name: 'Flat Universe', rule: 'Only your first two programs run.', fx: [['exp', '^', 0.04]] }, { id: 'alone', name: 'Lonely Universe', rule: 'The network is down. There is nobody.', fx: [['lit', 'x', 8]] },
  { id: 'awake', name: 'Sleepless Universe', rule: 'Dream dust does nothing.', fx: [['cld', 'x', 5]] }, { id: 'dry', name: 'Dry Universe', rule: 'Rain does nothing.', fx: [['sky', 'x', 2]] },
  { id: 'heavy', name: 'Heavy Universe', rule: 'The bus gets crowded much sooner.', fx: [['exp', '^', 0.06]] }, { id: 'poor', name: 'Poor Universe', rule: 'Silicon, Kernels and Qubits multiply nothing.', fx: [['tim', 'x', 1.5]] },
];
export const UNI = Object.fromEntries(UNIS.map(u => [u.id, u])), UTIER = 6;
// --- the clockwork: eight wheels, each turned by the one before it. Every full turn counts
export const WHEELS = ['Second Hand', 'Minute Hand', 'Hour Hand', 'Day Wheel', 'Moon Wheel', 'Year Wheel', 'Century Wheel', 'The Slow One'], TEETH = [12, 14, 16, 18, 20, 24, 30, 40];
// --- the fuse box: one fuse for everything you ever counted. Every third step also bends its own currency
export const FUSES = [
  { id: 'data', name: 'Data', fx: [['exp', '^', 0.02]], k: 'data' }, { id: 'si', name: 'Silicon', fx: [['si', 'x', 1e15]], k: 'si' }, { id: 'ker', name: 'Kernels', fx: [['ker', 'x', 1e9]], k: 'ker' }, { id: 'qb', name: 'Qubits', fx: [['qb', 'x', 1e6]], k: 'qb' },
  { id: 'lan', name: 'Links', fx: [['lan', 'x', 1e3], ['bw', 'x', 1e6]], k: 'lan' }, { id: 'mind', name: 'Thoughts', fx: [['mind', 'x', 200], ['dust', 'x', 1e5]], k: 'mind' }, { id: 'cld', name: 'Drops', fx: [['cld', 'x', 50], ['rain', 'x', 1e4]], k: 'cld' }, { id: 'sky', name: 'Stars', fx: [['sky', 'x', 15], ['lit', 'x', 1e3]], k: 'sky' }, { id: 'tim', name: 'Moments', fx: [['tim', 'x', 6], ['spin', 'x', 1.6]], k: 'tim' },
];
export const FUSE = Object.fromEntries(FUSES.map(f => [f.id, f]));

// --- what is saved
// What one reset gives for good: [key, zeros]. It counts as 1, 2, 2.6, 3 ... (1 + log2 of the number)
const BOON = LAYERS.map((_, i) => [['data', 24 + 22 * i * i], ['si', 3 + 3 * i * i], ['ker', 1.5 + 1.5 * i * i], ['qb', 0.8 + 0.8 * i * i], ...LAYERS.slice(0, i).map((l, j) => [l.id, 0.7 * (i - j) * (i - j)]), ['tempo', 0.05]]);
export const boonOf = i => BOON[i], boonK = n => (n ? 1 + Math.log2(n) : 0);
const lay = () => ({ n: 0, h: 0, cur: Z(), tot: Z(), t: 0, top: Z(), best: Z(), ups: {} });
export const freshDeep = () => ({
  v: 1, rk: { volt: 0, flash: 0, comp: 0, ent: 0 }, rb: { volt: 0, flash: 0, comp: 0, ent: 0 }, mk: {},
  dl: { on: 0, a: [], q: [], lv: {}, n: 0 }, // a: running files [id, seconds done], q: what comes next
  L: Object.fromEntries(LAYERS.map(l => [l.id, lay()])),
  net: { own: PCS.map(() => 0), n: PCS.map(Z), y: Z(), ping: 0 }, dream: { on: 0, best: 0, n: 0, y: Z(), t: 0 }, clouds: { g: Array(CELLS).fill(-1), t: 0, y: Z(), top: 0, n: 0, auto: 1 }, sky: { lit: {}, y: Z(), uni: {}, in: '', t: 0 }, clock: { a: WHEELS.map(() => 0), n: WHEELS.map(() => 0), y: Z(), lv: WHEELS.map(() => 0) }, fuse: { lv: {}, y: Z() },
  auto: { volt: true, flash: true, comp: true, ent: true, qb: false, lan: false, mind: false, cld: false, sky: false, tim: false, ups: true }, x: 1, goal: '',
});

export class Deep {
  constructor(core) { this.c = core; this.s = core.s; this.mul = {}; this.autoT = 0; this.bend = 1; this.bends = {}; }
  get d() { return this.s.deep; }
  has(l, n) { return this.d.L[l].n >= n; }
  feat(r, flag) { const b = this.d.rb[r]; for (const f of FEATS[r]) if (f[3] === flag) return b >= f[0]; return false; }
  // Which layers can be seen: the ones that were reached, and the next one as a locked door
  open(id) { return this.d.L[id].n > 0 || this.can(id); }
  can(id) { const s = this.s, L = LAY[id]; return s.st.best >= L.bench && lg(this.d.L[id].top) >= DT[id].T * 0.999; }

  // --- everything here that changes numbers. Called from Core.recalc(), before the cards
  add(E) {
    const { d, s } = this, u = d.sky.in, no = u && UNI[u] ? u : '';
    for (const r of RUNGS) { const n = d.rk[r.id]; if (n) E.add(r.gives, n > 40 ? 40 + Math.pow(n - 40, 0.75) : n); for (const f of FEATS[r.id]) if (f[2] && d.rb[r.id] >= f[0]) E.add(f[2], 1); }
    for (const f of FILES_) { const l = d.dl.lv[f.id]; if (l) E.add(f.fx, l); }
    LAYERS.forEach((L, i) => {
      const o = d.L[L.id]; if (!o.n) return; const k = boonK(o.n); for (const [key, z] of BOON[i]) E.addLog(key, k * z); // every reset helps, the first ones the most
      for (const q of L.ups) { const l = o.ups[q.id]; if (l) E.add(q.fx, l); }
    });
    for (const k of SIGNS) { const n = d.sky.lit[k.id] || 0; if (n) { E.add(k.fx, n); if (n >= k.P.length) E.add(k.set, 1); } }
    for (const q of UNIS) { const n = d.sky.uni[q.id]; if (n) E.add(q.fx, n); }
    for (const f of FUSES) { const l = d.fuse.lv[f.id]; if (l) E.add(f.fx, l); }
    // the machines bend all data upward. They add up, they do not multiply, or the numbers would run away
    const B = this.bends = { lan: no === 'alone' ? 0 : one(d.net.y), mind: no === 'awake' ? 0 : one(d.dream.y), cld: no === 'dry' ? 0 : one(d.clouds.y), sky: one(d.sky.y), tim: one(d.clock.y), plg: one(d.fuse.y) }; let b = 0; for (const k in B) { B[k] = DT[k].E * Math.pow(B[k], DT[k].q) * this.ripe(k); b += B[k]; } this.bend = b; void s;
  }

  // Machines get better with age, on the real clock and through every reset. This is what keeps the last stretch of a layer moving
  ripe(id) { return 1 + (this.d.L[id].h || 0) / 3600 / DT[id].H; }

  // --- small resets
  rungAt(id) { return RUNG[id].at(this.c); }
  rungNeed(id, n = this.d.rk[id]) { return RUNG[id].need(n); }
  rungOk(id) { return !this.s.virus && !this.d.sky.in && RUNG[id].from(this.c) && this.rungAt(id) >= this.rungNeed(id); }
  // How many steps are possible right now, for jumping several at once
  rungMany(id) { const v = this.rungAt(id), n = this.d.rk[id]; let k = 0; while (k < 1e5 && v >= this.rungNeed(id, n + k)) k++; return k; }
  rung(id) {
    if (!this.rungOk(id)) return 0; const { c, s, d } = this, k = Math.max(1, this.rungMany(id)); d.rk[id] += k; const best = d.rk[id] > d.rb[id]; if (best) d.rb[id] = d.rk[id];
    if (id === 'volt') { const q = this.feat('volt', 'keep') ? 0.25 : 0; for (const h in s.hw) s.hw[h] = Math.floor(s.hw[h] * q); c.recalc(); }
    else if (id === 'flash') { const keep = this.feat('flash', 'keep') ? s.si.tot.mul(0.02).floor() : ZERO; s.bios = {}; s.si.cur = Z(); s.si.tot = Z(); c.addSi(keep); c.newRun(); }
    else if (id === 'comp') { this.low(1); s.ker.cur = Z(); s.ker.tot = Z(); s.kern = {}; s.ker.t = 0; c.newRun(); }
    else { this.low(2); s.qb.cur = Z(); s.qb.tot = Z(); s.gates = {}; s.qb.t = 0; c.newRun(); }
    c.emit('rung', { id, n: d.rk[id], k, best }); return k;
  }
  // Clears everything under a layer. 0: a board, 1: up to Silicon, 2: up to Kernels, 3: up to Qubits, 4 and more: the big layers below that one
  low(k) {
    const { s, d, c } = this;
    if (k >= 1) { d.rk.flash = 0; s.bios = {}; s.si.cur = Z(); s.si.tot = Z(); s.si.run = 0; s.eon = Z(); if (s.qb.n >= 1) c.addSi(s.si.best.mul(this.feat('comp', 'keep') ? 0.05 : 0.01).floor()); }
    if (k >= 2) { d.rk.comp = 0; const best = s.ker.best || Z(); s.ker.cur = Z(); s.ker.tot = Z(); s.kern = {}; s.ker.t = 0; if (s.qb.n < 5) { s.threads = 0; s.dm = {}; } s.top = Z(); if (this.feat('ent', 'keep')) c.addKer(best.mul(0.1).floor()); }
    if (k >= 3) { d.rk.ent = 0; s.qb.cur = Z(); s.qb.tot = Z(); s.gates = {}; s.qb.t = 0; if (!this.has('lan', 3)) { s.archs = { stock: 1 }; s.arch = 'stock'; } }
    for (let i = 0; i < k - 3 && i < LAYERS.length; i++) { const id = LAYERS[i].id, o = d.L[id], up = LAYERS[i + 1]; o.cur = Z(); o.tot = Z(); o.ups = {}; o.t = 0; o.top = Z(); if (!(up && this.has(up.id, 3))) this.clearMachine(id); }
  }
  clearMachine(id) { const d = this.d; if (id === 'lan') { d.net.own = PCS.map(() => 0); d.net.n = PCS.map(Z); d.net.y = Z(); } else if (id === 'mind') { d.dream.y = Z(); d.dream.best = 0; d.dream.on = 0; } else if (id === 'cld') { d.clouds.g = Array(CELLS).fill(-1); d.clouds.y = Z(); } else if (id === 'sky') { d.sky.lit = {}; d.sky.y = Z(); } else if (id === 'tim') { const q = d.clock; q.a = WHEELS.map(() => 0); q.n = WHEELS.map(() => 0); q.lv = WHEELS.map(() => 0); q.y = Z(); } else { d.fuse.lv = {}; d.fuse.y = Z(); } }

  // --- big resets
  age(id) { return 6 * Math.pow(Math.min(1, this.d.L[id].t / DT[id].age), 1.1); }
  gain(id) { const L = lg(this.d.L[id].top), q = DT[id]; if (!(L >= q.T)) return ZERO; return p10(q.P * Math.log10(L / q.T) + Math.log10(Math.max(0.01, this.age(id))) + this.c.E.v[id]).floor(); }
  give(id, g) { const o = this.d.L[id]; o.cur = o.cur.add(g); o.tot = o.tot.add(g); if (o.tot.gt(o.best)) o.best = o.tot; }
  reset(id) {
    if (!this.can(id) || this.s.virus || this.d.sky.in) return null; const { c, s, d } = this, i = LIDX[id], o = d.L[id], g = this.gain(id), up = LAYERS[i + 1]; if (g.lt(1)) return null; this.give(id, g); o.n++; o.t = 0; c.emit('mark', id);
    if (!(up && this.has(up.id, 10))) { this.low(3 + i); o.top = Z(); if (id === 'lan') { d.net.n = d.net.own.map(D); } c.newRun(); } c.recalc(); void s; return g;
  }
  buyUp(id, k, n = 1, dry) { const L = LAY[id], u = L.ups.find(q => q.id === k); return this.c.spend(u, this.d.L[id].ups, this.d.L[id], n, dry); }
  buyUps(id) { const o = this.d.L[id]; for (const u of [...LAY[id].ups].reverse()) { const r = this.buyUp(id, u.id, Infinity, true); if (r.n) this.buyUp(id, u.id, Math.max(1, Math.floor(r.n * (u.max < INF ? 1 : 0.6)))); } void o; }

  // --- the network
  buyPC(i, n = 1, dry) { const q = PCS[i], o = this.d.L.lan, w = this.d.net, r = i && !w.own[i - 1] ? { n: 0, cost: D(q.cost), shut: 1 } : bulk(o.cur, q.cost, q.g, w.own[i], INF, n); if (dry) return r; if (!r.n) return 0; o.cur = o.cur.sub(r.cost); if (o.cur.lt(0)) o.cur = Z(); w.own[i] += r.n; w.n[i] = w.n[i].add(r.n); return r.n; }
  pcMul(i) { return p10(this.d.net.own[i] * Math.log10(2) + (i ? 0 : this.c.E.v.bw) - 1.1 - 0.12 * i); }
  // --- dreams: everything gets squeezed while it sleeps. How far it gets anyway decides how much dust it makes from then on
  dreamL(L) { return L <= 10 ? L : 10 * Math.pow(L / 10, 0.78); }
  dreamT() { return this.dreamL(DT.mind.T * 0.8); }
  lucid(best = this.d.dream.best) { return best > 0 ? p10(6 * Math.log10(best / this.dreamT()) + this.c.E.v.luc) : ZERO; }
  sleep() { const { c, d } = this; if (!d.L.mind.n || this.s.virus || d.sky.in || d.dream.on) return false; c.newRun(); d.dream.on = 1; d.dream.t = 0; c.recalc(); c.emit('sleep', 1); return true; }
  wake() { const { c, d } = this, w = d.dream; if (!w.on) return null; const L = Math.max(0, lg(this.s.run)), was = w.best, up = L > was; if (up) w.best = L; w.on = 0; w.n++; c.newRun(); c.recalc(); c.emit('sleep', 0); return { L, was, up }; }
  // --- the clouds: two of a kind become one that is bigger and rains three times as much
  puffT() { return Math.max(1.2, 14 / (1 + 0.15 * (this.d.L.cld.ups.c1 || 0))); }
  puffLv() { return Math.floor(this.c.E.v.puff || 0); }
  puff() { const q = this.d.clouds, i = q.g.indexOf(-1); if (i < 0) return -1; const L = []; q.g.forEach((v, k) => v < 0 && L.push(k)); const k = L[Math.floor(Math.random() * L.length)]; q.g[k] = this.puffLv(); if (q.g[k] > q.top) q.top = q.g[k]; q.n++; return k; }
  merge(a, b) { const g = this.d.clouds.g; if (a === b || g[a] < 0 || g[b] < 0 || g[a] !== g[b]) return false; g[b]++; g[a] = -1; if (g[b] > this.d.clouds.top) { this.d.clouds.top = g[b]; this.c.emit('cloud', g[b]); } return true; }
  mergeAny() { const g = this.d.clouds.g, at = {}; let low = null; for (let i = 0; i < CELLS; i++) { const v = g[i]; if (v < 0) continue; if (at[v] !== undefined) { if (!low || v < low[2]) low = [i, at[v], v]; } else at[v] = i; } return low && this.merge(low[0], low[1]) ? low : null; }
  rainL() { let t = 0; for (const v of this.d.clouds.g) if (v >= 0) t += Math.pow(3, v); return t ? Math.log10(t) - 0.5 + this.c.E.v.rain : -Infinity; }
  // --- the night sky
  get litN() { let n = 0; for (const k in this.d.sky.lit) n += this.d.sky.lit[k]; return n; }
  starC() { return starCost(this.litN); }
  light(id) { const o = this.d.L.sky, q = this.d.sky.lit, S = SIGNS.find(k => k.id === id); if (!S || (q[id] || 0) >= S.P.length) return 0; const c = D(this.starC()); if (o.cur.lt(c)) return 0; o.cur = o.cur.sub(c); q[id] = (q[id] || 0) + 1; this.c.recalc(); this.c.emit('lit', { id, n: q[id], full: q[id] >= S.P.length }); return 1; }
  litL() { return this.d.L.sky.n ? this.litN * Math.log10(1.5) - 0.6 + this.c.E.v.lit : -Infinity; }
  uniGoal(id) { const t = this.d.sky.uni[id] || 0; return t >= UTIER ? Infinity : DT.sky.T * [0.3, 0.6, 1.1, 2, 4, 8][t] * (id === 'heavy' || id === 'flat' ? 0.6 : 1); }
  enterUni(id) { const { c, d } = this; if ((d.sky.uni[id] || 0) >= UTIER || this.s.virus || d.dream.on || !d.L.sky.n) return false; c.newRun(); d.sky.in = id; d.sky.t = 0; c.recalc(); c.emit('uni', id); return true; }
  leaveUni(won) { const { c, d } = this, id = d.sky.in; if (!id) return; d.sky.in = ''; if (won) d.sky.uni[id] = (d.sky.uni[id] || 0) + 1; c.newRun(); c.recalc(); c.emit('unideep', { id, won, tier: d.sky.uni[id] || 0 }); }
  // --- the clockwork
  wheelCost(i, n = this.d.clock.lv[i]) { return Math.ceil(Math.pow(10, 0.4 + i * 0.9)) * Math.pow(3 + i * 0.6, n); }
  buyWheels(i, n = 1, dry) { const o = this.d.L.tim, q = this.d.clock, r = i && !q.lv[i - 1] ? { n: 0, cost: D(this.wheelCost(i, 0)), shut: 1 } : bulk(o.cur, this.wheelCost(i, 0), 3 + i * 0.6, q.lv[i], INF, n); if (dry) return r; if (!r.n) return 0; o.cur = o.cur.sub(r.cost); if (o.cur.lt(0)) o.cur = Z(); q.lv[i] += r.n; return r.n; }
  // How fast the machines run: the time speed helps, with a limit
  spinT() { return Math.min(50, Math.sqrt(this.c.tempo)); }
  // Turns a second. The first wheel is driven, every other one turns once for a few turns of the one before
  wheelV(i) { const q = this.d.clock; if (!q.lv[0]) return 0; let v = 0.05 * Math.pow(10, Math.min(12, this.c.E.v.spin)) * Math.pow(1.35, q.lv[0] - 1); for (let k = 1; k <= i; k++) { if (!q.lv[k]) return 0; v = v / TEETH[k] * Math.pow(1.35, q.lv[k] - 1); } return v; }
  turnsL() { let t = 0; this.d.clock.n.forEach((n, i) => (t += Math.log10(1 + n) * (1 + 0.35 * i))); return t; }
  // --- the fuse box
  fuseCost(id, n = this.d.fuse.lv[id] || 0) { return Math.ceil(Math.pow(10, 0.5 + 0.55 * n + 0.03 * n * n) * (id === 'data' ? 3 : 1)); }
  buyFuse(id, dry) { const o = this.d.L.plg, q = this.d.fuse.lv, c = D(this.fuseCost(id)); if (o.cur.lt(c)) return 0; if (dry) return 1; o.cur = o.cur.sub(c); q[id] = (q[id] || 0) + 1; this.c.recalc(); this.c.emit('fuse', { id, n: q[id] }); return 1; }
  fuseN() { let n = 0; for (const k in this.d.fuse.lv) n += this.d.fuse.lv[k]; return n; }
  ampL() { const n = this.fuseN(); return this.d.L.plg.n ? n * Math.log10(1.7) - 0.6 + this.c.E.v.amp : -Infinity; }

  // --- downloads
  get slots() { const s = this.s; return 1 + (s.ker.n > 0) + (s.qb.n > 0) + this.has('lan', 1) + this.has('cld', 1) + this.has('tim', 1); }
  dlTime(id, l = this.d.dl.lv[id] || 0) { const f = FILE[id]; return f.t * Math.pow(f.g, l); }
  dlSpeed() { return Math.pow(10, Math.min(12, this.c.E.v.dl)); }
  dlFiles() { return FILES_.filter(f => f.need(this.s) || this.d.dl.lv[f.id]); }
  // Starts a file, or puts it in the queue. Tapping a running one takes it out again and keeps nothing
  fetch(id) { const q = this.d.dl; if (q.a.some(x => x[0] === id)) { q.a = q.a.filter(x => x[0] !== id); return -1; } const k = q.q.indexOf(id); if (k >= 0) { q.q.splice(k, 1); return -1; } if (q.a.length < this.slots) { q.a.push([id, 0]); return 1; } if (q.q.length >= 8) return 0; q.q.push(id); return 2; }
  dlTick(dt) {
    const q = this.d.dl; if (!q.on) return; const v = this.dlSpeed(); let left = dt, n = 0; while (q.a.length > this.slots) q.a.pop();
    while (left > 1e-6 && n++ < 200) { while (q.a.length < this.slots && q.q.length) q.a.push([q.q.shift(), 0]); if (!q.a.length) return; let m = left; for (const x of q.a) m = Math.min(m, Math.max(0, this.dlTime(x[0]) - x[1]) / v); for (const x of q.a) x[1] += m * v; left -= m; for (const x of q.a.slice()) if (x[1] >= this.dlTime(x[0]) - 1e-6) { q.a.splice(q.a.indexOf(x), 1); q.lv[x[0]] = (q.lv[x[0]] || 0) + 1; q.n++; this.c.recalc(); this.c.emit('file', { id: x[0], n: q.lv[x[0]] }); if (this.d.auto.ups && !q.q.length) q.a.push([x[0], 0]); } }
  }

  // --- every moment. dt in seconds of the game's clock, also while nobody is there
  // Files and the age of the machines go by the real clock. real: seconds that passed, dt: what counts of them while nobody is there
  clock(real) { this.dlTick(real); for (const l of LAYERS) if (this.d.L[l.id].n) this.d.L[l.id].h += real; }
  tick(dt, real = dt) {
    const { d, s, c } = this, L = d.L; this.clock(real); if (!d.dl.on && (s.si.n > 1 || s.ker.n > 0)) { d.dl.on = 1; c.emit('dlopen'); }
    for (const l of LAYERS) { const o = L[l.id]; o.t += dt; if (s.run.gt(o.top)) o.top = s.run; }
    const T = dt * this.spinT();
    if (L.lan.n) { const w = d.net, k = T * 1; for (let i = PCS.length - 1; i > 0; i--) if (w.own[i]) w.n[i - 1] = w.n[i - 1].add(w.n[i].mul(this.pcMul(i)).mul(k)); if (w.own[0]) w.y = w.y.add(w.n[0].mul(this.pcMul(0)).mul(k)); }
    if (L.mind.n) { const w = d.dream; if (w.on) { w.t += dt; if (lg(s.run) > w.best) { if (w.best > 0 && !w.said) { w.said = 1; c.emit('lucid'); } w.best = lg(s.run); } } else w.said = 0; if (w.best > 0) w.y = w.y.add(this.lucid().mul(p10(c.E.v.dust - 1)).mul(T)); }
    if (L.cld.n) { const q = d.clouds, P = this.puffT(); q.t += dt; let n = 0; while (q.t >= P && n++ < 400) { q.t -= P; const k = this.puff(); if (k < 0) { if (!q.auto || !this.mergeAny()) { q.t = Math.min(q.t, P); break; } this.puff(); } } if (q.t > P * 3) q.t = 0; const r = this.rainL(); if (r > -Infinity) q.y = q.y.add(p10(r).mul(T)); }
    if (L.sky.n) { const r = this.litL(); if (r > -Infinity) d.sky.y = d.sky.y.add(p10(r).mul(T)); if (d.sky.in) { d.sky.t += dt; if (lg(s.run) >= this.uniGoal(d.sky.in)) this.leaveUni(true); } }
    if (L.tim.n) { const q = d.clock; for (let i = 0; i < 8; i++) { const v = this.wheelV(i); if (!v) break; const a = q.a[i] + v * T, n = Math.floor(a); q.a[i] = a - n; if (n) { q.n[i] += n; if (i > 2) c.emit('turn', i); } } q.y = p10(this.turnsL() * 2.2).sub(1); }
    if (L.plg.n) { const r = this.ampL(); if (r > -Infinity) d.fuse.y = d.fuse.y.add(p10(r).mul(T)); }
    // what comes in by itself
    const soft_ = (id, g, give) => { if (g.gt(0)) give(g.mul(0.01 * dt)); void id; };
    if (this.has('lan', 6) && c.canLeap()) soft_('qb', c.qbGain(), g => { s.qb.cur = s.qb.cur.add(g); s.qb.tot = s.qb.tot.add(g); });
    for (let i = 0; i < LAYERS.length - 1; i++) if (this.has(LAYERS[i + 1].id, 6) && this.can(LAYERS[i].id)) { const id = LAYERS[i].id; soft_(id, this.gain(id), g => this.give(id, g)); }
  }
  // What the machine does without being asked
  autos() {
    const { d, s, c } = this, A = d.auto, L = d.L; this.marks(); if (s.virus || d.sky.in || d.dream.on) { if (L.lan.n) this.spendAll(); return; }
    if (A.volt && this.feat('volt', 'auto')) this.rung('volt'); if (this.feat('volt', 'start') && d.rk.volt < 5) { d.rk.volt = 5; c.recalc(); }
    if (A.flash && this.feat('flash', 'auto') && this.rungOk('flash')) this.rung('flash'); if (A.comp && this.feat('comp', 'auto') && this.rungOk('comp')) this.rung('comp'); if (A.ent && this.feat('ent', 'auto') && this.rungOk('ent')) this.rung('ent');
    this.spendAll(); const x = d.x || 1;
    for (let i = LAYERS.length - 2; i >= 0; i--) { const id = LAYERS[i].id; if (A[id] && this.has(LAYERS[i + 1].id, 4) && this.can(id) && L[id].t > 30 && this.gain(id).gte(L[id].tot.mul(x))) { this.reset(id); c.emit('autodeep', id); return; } }
    if (A.qb && this.has('lan', 4) && c.canLeap() && s.qb.t > 30 && c.qbGain().gte(s.qb.tot.mul(x))) { c.leap(); c.emit('autodeep', 'qb'); }
  }
  spendAll() { this.c.batch(() => this.spend_()); }
  spend_() {
    if (!this.d.auto.ups) return; const c = this.c; if (this.has('lan', 2)) c.buyAllGates(); for (let i = 0; i < LAYERS.length - 1; i++) if (this.has(LAYERS[i + 1].id, 2)) this.spendOn(LAYERS[i].id);
  }
  // Spends one currency on everything it can buy, a bit of each
  spendOn(id) { this.c.batch(() => this.on_(id)); }
  on_(id) {
    if (!this.d.L[id].n) return; if (id === 'lan') for (let i = PCS.length - 1; i >= 0; i--) { const r = this.buyPC(i, Infinity, true); if (r.n) this.buyPC(i, Math.max(1, r.n >> 1)); }
    if (id === 'sky') { let g = 0; while (g++ < 30) { const k = SIGNS.find(q => (this.d.sky.lit[q.id] || 0) < q.P.length); if (!k || !this.light(k.id)) break; } }
    if (id === 'tim') for (let i = 7; i >= 0; i--) { const r = this.buyWheels(i, Infinity, true); if (r.n) this.buyWheels(i, Math.max(1, r.n >> 1)); }
    if (id === 'plg') for (let g = 0; g < 40; g++) { const f = [...FUSES].sort((a, b) => this.fuseCost(a.id) - this.fuseCost(b.id))[0]; if (!this.buyFuse(f.id)) break; }
    this.buyUps(id);
  }
  // Remembers the best level of every part and app
  marks() { const { d, s, c } = this, M = d.mk; let up = 0; const see = (k, v) => { const w = M[k] || 0; if (v > w) { M[k] = v; if (tierOf(v) > tierOf(w)) { up = 1; c.emit('tier', { id: k, t: tierOf(v) }); } } }; for (const k in s.hw) see(k, s.hw[k]); s.prog.forEach((v, i) => see('p' + i, v)); if (up) c.recalc(); }
  tier(k) { return tierOf(this.d.mk[k] || 0); }
}
