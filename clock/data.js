export const KEYS = {
  data: { name: 'All data', mult: 1 }, prog: { name: 'Program output', mult: 1 },
  clock: { name: 'Top clock speed', mult: 1 }, cool: { name: 'Cooling', mult: 1 },
  si: { name: 'Silicon', mult: 1 }, ker: { name: 'Kernels', mult: 1 }, qb: { name: 'Qubits', mult: 1 }, bench: { name: 'Benchmark speed', mult: 1 },
  edge: { name: 'Redline bonus', unit: '×', base: 1 }, up: { name: 'Uptime bonus', unit: '×', base: 0.5 }, upS: { name: 'Uptime speed', mult: 1 },
  tap: { name: 'Packets and pop-ups', unit: 's of data each', base: 6 }, pkt: { name: 'Packets', unit: '/min', base: 5 },
  turT: { name: 'Turbo time', unit: 's', base: 7 }, turM: { name: 'Turbo power', unit: '×', base: 3 },
  gov: { name: 'Thermostat skill', unit: '%', base: 0.6 }, boot: { name: 'Reboot speed', mult: 1 },
  offline: { name: 'Offline data', unit: '%', base: 0.4 }, offH: { name: 'Offline limit', unit: 'h', base: 8 },
  offers: { name: 'Boards to choose from', base: 3 }, slot: { name: 'Extra slots', base: 0 }, card: { name: 'Card power', mult: 1 }, thr: { name: 'Daemon threads', base: 0 },
  obs: { name: 'Observation', unit: 's of data', base: 45 }, tempo: { name: 'Time speed', mult: 1 },
  exp: { name: 'All data', base: 1 }, siE: { name: 'Silicon', base: 1 }, kerE: { name: 'Kernels', base: 1 }, drag: { name: 'Bottleneck relief', unit: '%' },
};

// need: log10 of data made on this board before the benchmark can start
export const BENCH = [
  { id: 'boot', name: 'Reach the Desktop', need: 3.2, say: 'Four minutes. A personal best.' },
  { id: 'calc', name: 'Pocket Calculator', need: 5.2, say: '2 + 2 = 4.0000001. Close enough to sell.' },
  { id: 'mines', name: 'Field of Mines', need: 7.4, say: 'It flagged itself.' },
  { id: 'page', name: 'Load One Web Page', need: 10, say: 'Most of it was cookies.' },
  { id: 'donut', name: 'Spinning Donut', need: 15, say: 'Rendered in full glaze.' },
  { id: 'rain', name: 'Weather Forecast', need: 23, say: 'Tomorrow: yes.' },
  { id: 'chat', name: 'Small Talk', need: 34, say: 'It asked how you are. It waited for the answer.' },
  { id: 'mouse', name: 'One Mouse Brain', need: 48, say: 'It wants cheese. The whole tower wants cheese.' },
  { id: 'city', name: 'Every Traffic Light', need: 70, say: 'Green wave. All of them. Everywhere.' },
  { id: 'fold', name: 'Protein Origami', need: 98, say: 'It folded a crane, then cured something.' },
  { id: 'cosmos', name: 'Small Universe', need: 240, say: 'Something in there is building a computer.' },
  { id: 'self', name: 'Itself', need: 360, say: 'It passed. It knows it passed.' },
];

export const HARD = [
  { id: 'cpu', name: 'Processor', cost: 30, g: 2.1, max: 1e9, fx: [['clock', 'x', 1.06]], what: 'Raises the top of the lever.' },
  { id: 'cool', name: 'Cooler', cost: 30, g: 2.1, max: 1e9, fx: [['cool', 'x', 1.06]], what: 'Run faster at the same heat.' },
  { id: 'ram', name: 'Memory', cost: 60, g: 1.8, max: 1e9, what: 'Programs make more data. Doubles every 10 levels.' },
  { id: 'gpu', name: 'Graphics Card', cost: 600, g: 2.2, max: 80, fx: [['tap', 'a', 0.5]], what: 'Packets and pop-ups are worth more.' },
  { id: 'nic', name: 'Network Card', cost: 1500, g: 2.4, max: 40, fx: [['pkt', 'a', 0.4]], what: 'More bonus packets on the bus.' },
  { id: 'ssd', name: 'Storage', cost: 5000, g: 2.5, max: 80, fx: [['up', 'a', 0.05]], what: 'Staying up without a crash pays more.' },
  { id: 'psu', name: 'Power Supply', cost: 3e4, g: 3, max: 60, fx: [['turT', 'a', 0.12], ['turM', 'a', 0.1]], what: 'Turbo lasts longer and hits harder.' },
  { id: 'paste', name: 'Thermal Paste', cost: 2e5, g: 3.2, max: 80, fx: [['edge', 'a', 0.06]], what: 'Running in the red pays more.' },
];

export const PROGS = [
  { id: 'ram', name: 'free_ram.exe', cost: 15, g: 1.14, out: 0.16, say: 'Downloads more RAM. Allegedly.' },
  { id: 'pets', name: 'cursor_pets.scr', cost: 600, g: 1.145, out: 1.3, say: 'A tiny dog chases your mouse. He is unpaid.' },
  { id: 'tool', name: 'toolbar_buddy', cost: 16000, g: 1.15, out: 11, say: 'You did not install this. It installed you.' },
  { id: 'mine', name: 'legit_miner_v9', cost: 400000, g: 1.155, out: 120, say: 'The v9 means it is safe.' },
  { id: 'saver', name: 'screensaver_farm', cost: 1.2e7, g: 1.16, out: 1300, say: 'Four thousand logos. One of them hits the corner.' },
  { id: 'dial', name: 'dialup_dragon', cost: 4e8, g: 1.165, out: 18000, say: 'That screech is him singing.' },
  { id: 'bot', name: 'trenchcoat_ai', cost: 1.6e10, g: 1.17, out: 270000, say: 'Three if-statements in a coat.' },
  { id: 'cloud', name: 'basement_cloud', cost: 1e12, g: 1.175, out: 5.1e6, say: 'Somebody else\'s computer. Also in your basement.' },
];

const N = (id, name, x, y, req, max, cost, g, fx, say) => ({ id, name, at: [x, y], req, max, cost, g, fx, say });
export const BIOS = [
  N('post', 'Power On', 0, 0, [], 1, 1, 1, [['data', 'x', 2]], 'One short beep. All good.'),
  // Up: clock and heat
  N('k1', 'Multiplier', 0, -2, ['post'], 5, 1, 2, [['clock', '+', 0.12], ['cool', '+', 0.12]], ''),
  N('k2', 'Bigger Fan', -2, -2, ['k1'], 5, 4, 2.4, [['cool', '+', 0.15]], ''),
  N('k3', 'Voltage', 2, -2, ['k1'], 5, 5, 2.4, [['clock', '+', 0.15]], ''),
  N('k4', 'Load Line', 0, -4, ['k2', 'k3', 'k1'], 10, 20, 2.4, [['clock', '+', 0.08], ['cool', '+', 0.08]], ''),
  N('k5', 'Red Zone', -2, -5, ['k4'], 10, 150, 2.8, [['edge', 'a', 0.15]], ''),
  N('k6', 'Undervolt', 2, -5, ['k4'], 10, 300, 2.8, [['clock', 'x', 1.06], ['cool', 'x', 1.06]], ''),
  N('k7', 'Base Clock', 0, -7, ['k5', 'k6'], 20, 2e4, 4.6, [['clock', 'x', 1.08], ['cool', 'x', 1.08]], ''),
  N('k8', 'Steady Hands', -2, -8, ['k7'], 6, 5e6, 30, [['gov', 'a', 0.06], ['edge', 'a', 0.25]], ''),
  N('k9', 'Vapor Chamber', 2, -8, ['k7'], 10, 5e6, 18, [['clock', 'x', 1.18], ['cool', 'x', 1.18]], ''),
  N('k10', 'Unlocked Chip', 0, -10, ['k8', 'k9'], 1e9, 1e13, 16, [['clock', 'x', 1.25], ['cool', 'x', 1.25]], 'No upper limit. No warranty either.'),
  // Right: programs
  N('p1', 'Autostart', 2, 0, ['post'], 5, 1, 2, [['prog', '+', 0.4]], ''),
  N('p2', 'Prefetch', 4, -1, ['p1'], 5, 4, 2.4, [['prog', 'x', 1.18]], ''),
  N('p3', 'Wake Timer', 4, 1, ['p1'], 6, 3, 2.2, [['offline', 'a', 0.1], ['offH', 'a', 2]], ''),
  N('p4', 'Dual Channel', 6, 0, ['p2', 'p3'], 10, 20, 2.4, [['prog', '+', 0.25]], ''),
  N('p5', 'Tight Timings', 8, -1, ['p4'], 10, 300, 2.8, [['prog', 'x', 1.14]], ''),
  N('p6', 'Long Session', 8, 1, ['p4'], 8, 150, 2.8, [['up', 'a', 0.15], ['upS', '+', 0.15]], ''),
  N('p7', 'Shadow Cache', 10, 0, ['p5', 'p6'], 20, 2e4, 4.6, [['prog', 'x', 1.17]], ''),
  N('p8', 'Sleep Talk', 12, 1, ['p7'], 4, 5e6, 40, [['offline', 'a', 0.1], ['offH', 'a', 6]], ''),
  N('p9', 'Branch Oracle', 12, -1, ['p7'], 10, 5e6, 18, [['prog', 'x', 1.4]], ''),
  N('p10', 'Endless Loop', 14, 0, ['p8', 'p9'], 1e9, 1e13, 16, [['prog', 'x', 1.6]], 'while (true)'),
  // Left: packets, pop-ups, turbo
  N('n1', 'Open Port', -2, 0, ['post'], 5, 2, 2, [['pkt', 'a', 0.6]], ''),
  N('n2', 'Ad Revenue', -4, -1, ['n1'], 5, 6, 2.4, [['tap', 'a', 1]], ''),
  N('n3', 'Turbo Button', -4, 1, ['n1'], 5, 6, 2.4, [['turT', 'a', 0.6]], ''),
  N('n4', 'Fast Lane', -6, 0, ['n2', 'n3'], 10, 25, 2.4, [['tap', 'a', 0.5], ['data', '+', 0.12]], ''),
  N('n5', 'Packet Storm', -8, -1, ['n4'], 10, 300, 2.8, [['pkt', 'a', 0.5], ['tap', 'a', 0.5]], ''),
  N('n6', 'Nitrous Rail', -8, 1, ['n4'], 10, 300, 2.8, [['turM', 'a', 0.4]], ''),
  N('n7', 'Bus Width', -10, 0, ['n5', 'n6'], 20, 3e4, 4.6, [['data', 'x', 1.2]], ''),
  N('n8', 'Clickbait', -12, -1, ['n7'], 10, 5e6, 18, [['tap', 'a', 3]], ''),
  N('n9', 'Afterburner', -12, 1, ['n7'], 10, 5e6, 18, [['turM', 'a', 0.8], ['turT', 'a', 0.4]], ''),
  N('n10', 'Free Lunch', -14, 0, ['n8', 'n9'], 1e9, 2e13, 16, [['data', 'x', 1.8]], 'There is one. You found it.'),
  // Down: silicon and boards
  N('s1', 'Salvage', 0, 2, ['post'], 5, 2, 2.2, [['si', '+', 0.25]], ''),
  N('s2', 'Good Eye', -2, 2, ['s1'], 1, 15, 1, [['offers', 'a', 1]], 'You can tell which capacitors are lying.'),
  N('s3', 'Spare Parts', 2, 2, ['s1'], 5, 8, 2.4, [['data', '+', 0.45]], ''),
  N('s4', 'Clean Room', 0, 4, ['s2', 's3', 's1'], 10, 30, 2.5, [['si', '+', 0.2]], ''),
  N('s5', 'Riser Cable', -2, 5, ['s4'], 3, 400, 25, [['slot', 'a', 1]], 'One more slot on every board.'),
  N('s6', 'Etching', 2, 5, ['s4'], 10, 400, 3, [['si', 'x', 1.15]], ''),
  N('s7', 'Smaller Nanometers', 0, 7, ['s5', 's6'], 20, 4e4, 5, [['si', 'x', 1.18]], ''),
  N('s8', 'Quick Boot', -2, 8, ['s7'], 5, 2e7, 60, [['tempo', '+', 0.1]], 'Skips the logo. Skips the dread.'),
  N('s9', 'Rare Earths', 2, 8, ['s7'], 10, 1e7, 18, [['data', 'x', 1.8]], ''),
  N('s10', 'Perfect Wafer', 0, 10, ['s8', 's9'], 1e9, 5e13, 20, [['si', 'x', 1.4]], 'Not one dead transistor.'),
  // Bridges
  N('b1', 'Interrupts', 4, -3, ['k3', 'p2'], 5, 40, 3, [['clock', '+', 0.06], ['cool', '+', 0.06], ['prog', '+', 0.15]], ''),
  N('b2', 'Heat Lamp', -4, -3, ['k2', 'n2'], 5, 40, 3, [['cool', '+', 0.12], ['tap', 'a', 0.4]], ''),
  N('b3', 'Parity', 4, 3, ['s3', 'p3'], 5, 40, 3, [['prog', '+', 0.3], ['si', '+', 0.08]], ''),
  N('b4', 'Jumper Wires', -4, 3, ['s2', 'n3'], 5, 40, 3, [['card', '+', 0.12]], ''),
  N('b5', 'North Bridge', 7, -4, ['k6', 'p5'], 10, 2e5, 14, [['data', 'x', 1.35]], ''),
  N('b6', 'Ground Plane', -7, -4, ['k5', 'n5'], 10, 2e5, 14, [['cool', 'x', 1.12], ['edge', 'a', 0.1]], ''),
  N('b7', 'South Bridge', 7, 4, ['s6', 'p6'], 10, 2e5, 14, [['prog', 'x', 1.4]], ''),
  N('b8', 'Bent Pins', -7, 4, ['s5', 'n6'], 10, 2e5, 14, [['card', '+', 0.2], ['data', '+', 0.4]], 'Straightened with a credit card.'),
];

// Motherboards. pcb: solder mask, ink: silkscreen, glow: traces. m: what each collection star keeps for good
const B = (id, name, tier, slots, fx, m, pcb, ink, glow, say) => ({ id, name, tier, slots, fx, m, pcb, ink, glow, say });
export const BOARDS = [
  B('flea', 'Flea Market 386', 0, 4, [['data', '+', 0.3]], [['data', '+', 0.06]], '#1f6b45', '#e9f2dc', '#ffc861', 'Smells like a basement. Has a name tag.'),
  B('beige', 'Office Reject', 0, 4, [['prog', '+', 0.8], ['clock', '+', -0.1]], [['prog', '+', 0.08]], '#7d6a3c', '#fff3cf', '#7de0ff', 'Still has a spreadsheet on it.'),
  B('cafe', 'Net Cafe Special', 0, 5, [['pkt', 'a', 3], ['tap', 'a', 3]], [['tap', 'a', 0.1]], '#8a2f3b', '#ffe3dd', '#ffd84a', 'Sticky. Do not ask.'),
  B('school', 'Computer Lab Four', 0, 5, [['up', 'a', 0.8], ['upS', '+', 0.5]], [['up', 'a', 0.03]], '#2b5fa3', '#e6f1ff', '#9dff6e', 'Somebody carved KEV in the case.'),
  B('cold', 'Garage Freezer', 1, 5, [['cool', '+', 0.6]], [['cool', '+', 0.04]], '#20808a', '#ddfffb', '#ff9e5e', 'Runs cold. Hums at night.'),
  B('drag', 'Drag Strip', 1, 5, [['clock', '+', 0.7], ['turM', 'a', 1]], [['clock', '+', 0.04]], '#c2571c', '#fff0dd', '#fff27a', 'Flame decals count as cooling.'),
  B('chip', 'Scrap Sorter', 1, 6, [['si', '+', 0.8], ['data', '+', -0.25]], [['si', '+', 0.03]], '#4d5a31', '#f1f7d2', '#ff7ab8', 'Worth more dead than alive.'),
  B('cards', 'Slot Machine', 1, 9, [['card', '+', 0.3]], [['card', '+', 0.02]], '#6a2c7d', '#fbe6ff', '#6effc4', 'So many slots. So little sense.'),
  B('server', 'Rack Runaway', 2, 7, [['prog', '+', 2.5], ['up', 'a', 1]], [['prog', '+', 0.14]], '#25313c', '#d8e8f5', '#5ab4ff', 'Escaped a data center. Do not call them.'),
  B('gamer', 'RGB Overlord', 2, 7, [['clock', '+', 0.6], ['cool', '+', 0.6], ['edge', 'a', 1]], [['edge', 'a', 0.02]], '#17171d', '#ffffff', '#ff4fd8', 'Every color, all at once, forever.'),
  B('white', 'Studio White', 2, 8, [['data', '+', 2]], [['data', '+', 0.12]], '#e8e6df', '#3a3a3a', '#ff5a36', 'Too clean to be yours.'),
  B('time', 'Wrong Century', 3, 8, [['tempo', '+', 0.6]], [['tempo', '+', 0.005]], '#5b3b22', '#ffe9b8', '#7df9ff', 'Brass, walnut, and it takes punch cards.'),
  B('gold', 'Crown Jewels', 3, 9, [['si', '+', 2], ['data', '+', 1.5]], [['si', '+', 0.05]], '#a8842c', '#2d1f00', '#ffffff', 'Solid gold traces. Insured by nobody.'),
  B('proto', 'Prototype Zero', 3, 12, [['data', '+', 4], ['card', '+', 0.5]], [['data', '+', 0.2], ['card', '+', 0.02]], '#101a3a', '#b9ffef', '#8affc1', 'No serial number. No screws. Warm.'),
];
export const TIERN = ['Dodgy', 'Decent', 'Mint', 'Unreleased'];

// Expansion cards. rule: how neighbors and position change its power
export const RULES = {
  none: 'Works anywhere.', crowd: '+25% for each card next to it.', loner: '×2.5 if nothing is next to it.', twin: '+70% for each neighbor of the same family.',
  riser: 'Cards next to it are 40% stronger.', rim: '×1.6 on the edge of the board.', core: '×1.8 away from the edge.', row: '+15% for every card in its row.',
};
const C = (id, name, fam, rule, fx, say) => ({ id, name, fam, rule, fx, say });
export const CARDS = [
  C('fan', 'Slot Fan', 'air', 'rim', [['cool', '+', 0.12]], 'A fan for your fans.'),
  C('sound', 'Sound Card', 'media', 'none', [['up', 'a', 0.1]], 'Plays the good beep.'),
  C('modem', 'Dial-Up Modem', 'net', 'loner', [['tap', 'a', 0.8]], 'Nobody pick up the phone.'),
  C('ether', 'Ethernet Card', 'net', 'twin', [['pkt', 'a', 0.5]], 'Click. Connected.'),
  C('ram2', 'Memory Riser', 'logic', 'crowd', [['prog', '+', 0.2]], 'Stacks of stacks.'),
  C('tv', 'TV Tuner', 'media', 'rim', [['data', '+', 0.12]], 'Gets one channel. It is static.'),
  C('usb', 'Too Many Ports', 'logic', 'riser', [['data', '+', 0.05]], 'Wrong way up. Still wrong. There we go.'),
  C('heat', 'Heat Pipe', 'air', 'row', [['cool', '+', 0.1], ['edge', 'a', 0.04]], 'Moves the problem elsewhere.'),
  C('gfx', 'Triangle Pusher', 'media', 'core', [['clock', '+', 0.12]], 'Eleven triangles a second.'),
  C('raid', 'Raid Controller', 'logic', 'twin', [['up', 'a', 0.08], ['prog', '+', 0.12]], 'If one dies, they all pretend.'),
  C('capt', 'Capture Card', 'media', 'crowd', [['data', '+', 0.14]], 'Remembers what you did.'),
  C('serial', 'Serial Port', 'net', 'row', [['si', '+', 0.06]], 'Cereal, but wrong.'),
  C('water', 'Pump Card', 'air', 'core', [['cool', '+', 0.22]], 'Water near electricity. Relax.'),
  C('volt', 'Voltage Tap', 'power', 'loner', [['clock', '+', 0.2]], 'Tingles.'),
  C('turbo', 'Turbo Relay', 'power', 'none', [['turM', 'a', 0.25], ['turT', 'a', 0.15]], 'Click for faster.'),
  C('rgb', 'RGB Controller', 'power', 'crowd', [['clock', '+', 0.06], ['cool', '+', 0.06], ['edge', 'a', 0.06]], 'Science says red is faster.'),
  C('phys', 'Physics Card', 'logic', 'core', [['data', '+', 0.22]], 'Calculates one falling barrel.'),
  C('sat', 'Satellite Dish', 'net', 'rim', [['tap', 'a', 1], ['pkt', 'a', 0.3]], 'Points at the moon. Moon points back.'),
  C('neon', 'Neon Tube', 'power', 'riser', [['edge', 'a', 0.08]], 'Hums in B flat.'),
  C('chipz', 'Mystery Chip', 'weird', 'none', [['si', '+', 0.1]], 'The label has been sanded off.'),
  C('tape', 'Tape Drive', 'weird', 'loner', [['prog', '+', 0.6]], 'Side B is all data.'),
  C('ghost', 'Haunted Card', 'weird', 'twin', [['data', '+', 0.3]], 'It was not plugged in when it started.'),
  C('clock2', 'Second Hand', 'weird', 'core', [['tempo', '+', 0.012]], 'Found in a very old watch.'),
  C('ai', 'Thinking Cap', 'weird', 'riser', [['data', '+', 0.2], ['si', '+', 0.05]], 'It suggested its own slot.'),
];
export const FAM = { air: '#62d2ff', media: '#ff9f5a', net: '#7ce38b', logic: '#ffe066', power: '#ff6b6b', weird: '#c79bff' };

export const KERN = [
  { id: 'u1', name: 'Clean Install', cost: 2, g: 5, max: 1e9, fx: [['data', 'x', 3]], what: 'No bloat. No mercy.' },
  { id: 'u2', name: 'Silicon Drivers', cost: 2, g: 5, max: 1e9, fx: [['si', 'x', 1.5]], what: 'Finally, the right ones.' },
  { id: 'u3', name: 'Background Tasks', cost: 4, g: 3.5, max: 20, fx: [['offline', 'a', 0.1], ['offH', 'a', 3]], what: 'It works while you sleep.' },
  { id: 'u4', name: 'Scheduler', cost: 10, g: 7, max: 1e9, fx: [['prog', 'x', 2.2]], what: 'Everyone gets a turn. Quickly.' },
  { id: 'u5', name: 'Clock Governor', cost: 10, g: 7, max: 1e9, fx: [['clock', 'x', 1.3], ['cool', 'x', 1.3]], what: 'Rules the ticks and the tocks.' },
  { id: 'u6', name: 'Device Manager', cost: 25, g: 6, max: 20, fx: [['card', '+', 0.1], ['pkt', 'a', 0.4]], what: 'No more yellow question marks.' },
  { id: 'u7', name: 'Plug and Pray', cost: 40, g: 150, max: 3, fx: [['slot', 'a', 1]], what: 'One more slot on every board.' },
  { id: 'u8', name: 'Interrupt Timer', cost: 150, g: 12, max: 15, fx: [['tempo', '+', 0.06]], what: 'Asks the time more often.' },
  { id: 'u9', name: 'File Compression', cost: 1000, g: 40, max: 15, fx: [['siE', '^', 0.01]], what: 'Silicon bends upward.' },
  { id: 'u10', name: 'Bare Metal', cost: 2e4, g: 100, max: 20, fx: [['exp', '^', 0.005]], what: 'Data bends upward. Slightly. It adds up.' },
  { id: 'u11', name: 'Kernel Panic Room', cost: 2e4, g: 10, max: 1e9, fx: [['ker', 'x', 1.3]], what: 'Panic turned into profit.' },
  { id: 'u12', name: 'Root Access', cost: 1e6, g: 14, max: 1e9, fx: [['data', 'x', 12], ['si', 'x', 1.5]], what: 'With great power comes no undo.' },
];

// Daemons: background helpers. Buy threads with kernels, hand them out however you like
export const DAEMONS = [
  { id: 'cron', name: 'crond', fx: [['prog', 'x', 1.5]], say: 'On time. Every time. Judging you.' },
  { id: 'heat', name: 'thermald', fx: [['clock', 'x', 1.18], ['cool', 'x', 1.18]], say: 'Sits by the vent.' },
  { id: 'scrap', name: 'scrapd', fx: [['si', 'x', 1.14]], say: 'Finds coins in the couch of the machine.' },
  { id: 'net', name: 'pingd', fx: [['tap', 'a', 2], ['pkt', 'a', 0.4]], say: 'Ping? Pong.' },
  { id: 'watch', name: 'watchdogd', fx: [['up', 'a', 0.25], ['edge', 'a', 0.12], ['gov', 'a', 0.02]], say: 'Good boy.' },
  { id: 'idle', name: 'idled', fx: [['offline', 'a', 0.05], ['data', 'x', 1.2]], say: 'Works best when nobody is looking.' },
  { id: 'fork', name: 'forkd', fx: [['ker', 'x', 1.09]], say: 'Makes more of itself. Politely.' },
  { id: 'time', name: 'timed', fx: [['tempo', '+', 0.02]], say: 'Five seconds ahead of you.' },
];

export const VIRUS = [
  { id: 'fanless', name: 'Fan Club', rule: 'The Cooler cannot be upgraded.', goal: [32, 56, 90, 170, 340], fx: [['cool', 'x', 1.5], ['clock', 'x', 1.5]] },
  { id: 'blue', name: 'Blue Monday', rule: 'Crashes at 70°C instead of 100°C.', goal: [36, 62, 96, 185, 360], fx: [['edge', 'a', 0.3], ['data', 'x', 2]] },
  { id: 'price', name: 'Ransomware', rule: 'Every price is raised to the power of 1.4.', goal: [30, 52, 82, 150, 300], fx: [['data', 'x', 4]] },
  { id: 'worm', name: 'Bookworm', rule: 'Only your first four programs run.', goal: [34, 58, 92, 175, 340], fx: [['prog', 'x', 6]] },
  { id: 'root', name: 'Rootkit', rule: 'Your BIOS does nothing.', goal: [29, 50, 80, 145, 280], fx: [['data', 'x', 8]] },
  { id: 'slow', name: 'Throttler', rule: 'Data gained is raised to the power of 0.75.', goal: [30, 52, 82, 148, 290], fx: [['exp', '^', 0.003]] },
  { id: 'ads', name: 'Pop-up Plague', rule: 'No turbo, no packets, and ads cover half your output.', goal: [40, 68, 108, 210, 420], fx: [['ker', 'x', 1.2]] },
  { id: 'bomb', name: 'Logic Bomb', rule: 'This board burns out after 10 minutes.', goal: [36, 62, 98, 185, 360], fx: [['tempo', '+', 0.06]] },
  { id: 'empty', name: 'Dust Bunnies', rule: 'Cards do nothing and Memory stops at level 10.', goal: [37, 63, 100, 195, 390], fx: [['siE', '^', 0.005]] },
  { id: 'zip', name: 'everything.zip', rule: 'Throttler and Ransomware, unpacked together.', goal: [27, 45, 72, 130, 250], fx: [['exp', '^', 0.004], ['qb', '+', 0.2]] },
];

export const GATES = [
  { id: 'q1', name: 'NOT Gate', cost: 1, g: 3, max: 1e9, fx: [['data', 'x', 1e3]], what: 'Turns no into data.' },
  { id: 'q2', name: 'Hadamard', cost: 1, g: 3.5, max: 1e9, fx: [['si', 'x', 12]], what: 'Every chip is two chips until you count.' },
  { id: 'q3', name: 'Phase Shift', cost: 2, g: 5, max: 1e9, fx: [['ker', 'x', 2]], what: 'It is only a phase.' },
  { id: 'q4', name: 'Clock Skew', cost: 3, g: 7, max: 20, fx: [['tempo', '+', 0.12]], what: 'Now is negotiable.' },
  { id: 'q5', name: 'Tunneling', cost: 4, g: 9, max: 20, fx: [['drag', 'a', 0.004]], what: 'Goes through the bottleneck. Literally through.' },
  { id: 'q6', name: 'Entangler', cost: 8, g: 9, max: 30, fx: [['siE', '^', 0.01], ['kerE', '^', 0.005]], what: 'Touch one, the other flinches.' },
  { id: 'q7', name: 'Swap Gate', cost: 15, g: 60, max: 2, fx: [['slot', 'a', 1]], what: 'One more slot on every board.' },
  { id: 'q8', name: 'Error Correction', cost: 60, g: 9, max: 1e9, fx: [['qb', 'x', 1.25]], what: 'Fewer mistakes. More qubits.' },
  { id: 'q9', name: 'Toffoli', cost: 200, g: 8, max: 1e9, fx: [['data', 'x', 1e6]], what: 'Three in, a million out.' },
  { id: 'q10', name: 'Oracle', cost: 1e4, g: 20, max: 1e9, fx: [['data', 'x', 1e8]], what: 'Already knew you would buy this.' },
];

// Processor architectures
export const ARCH = [
  { id: 'stock', name: 'Stock Chip', cost: 0, fx: [], what: 'Square, honest, a bit slow.', say: 'It came with the case.' },
  { id: 'liquid', name: 'Liquid Core', cost: 2, fx: [['data', 'x', 100]], what: 'Crashes at 112°C instead of 100°C, so the red zone goes further.', say: 'Do not drink the computer.' },
  { id: 'twin', name: 'Twin Socket', cost: 12, fx: [['prog', 'x', 1e3], ['up', 'a', 1]], what: 'Two chips share the load. Heat spikes are half as bad.', say: 'They finish each other\'s cycles.' },
  { id: 'photon', name: 'Photon Bus', cost: 80, fx: [['pkt', 'a', 8], ['data', 'x', 1e5]], what: 'Turbo makes no extra heat at all.', say: 'All light, no weight.' },
  { id: 'cat', name: 'Boxed Cat', cost: 600, fx: [['tempo', '+', 0.3], ['data', 'x', 1e8]], what: 'Half of all crashes turn out not to have happened.', say: 'Alive. Dead. Overclocked.' },
];

export const KM = [
  [1, 'Hardware can upgrade itself'], [2, 'Programs can install themselves'], [3, 'Benchmarks pass instantly if you are 10 times past the mark'], [4, 'Boards can swap themselves'],
  [6, 'Earn 1% of your pending Silicon every second'], [8, 'The BIOS can flash itself'], [12, 'Keep half your BIOS levels through a format'], [20, 'Earn 10% of your pending Silicon every second'],
];
export const QM = [
  [1, 'Start every format with 1% of your best Silicon'], [2, 'Earn 0.1% of your pending Kernels every second'], [3, 'Kernel upgrades and threads can buy themselves'], [5, 'Keep your daemon threads through a quantum leap'], [8, 'Earn 1% of your pending Kernels every second'], [12, 'Formatting no longer resets anything'],
];

// Pop-ups: [title, body, button]
export const ADS = [
  ['You are visitor 1,000,000', 'Again. For the ninth time today.', 'Claim nothing'], ['Hot chips in your area', 'They are at 94°C and waiting.', 'Cool story'], ['Your PC is 400% slow', 'We measured. With a ruler.', 'Speed up'], ['Free cursor', 'It looks like the other cursor.', 'Obviously yes'],
  ['Doctors hate this fan', 'It spins the wrong way on purpose.', 'Let it'], ['Update required', 'To see what was updated, please update.', 'Fine'], ['Congratulations!', 'You have been selected by a random number.', 'Thanks, 7'], ['Download more pixels', 'Your screen has room for three more.', 'Add pixels'],
  ['Is your wallpaper lonely?', 'Meet other wallpapers tonight.', 'Introduce them'], ['Tax software 1997', 'Now with 1998.', 'Party time'], ['Win a boat', 'The boat is a JPEG.', 'Ahoy'], ['Printer found', 'It is not yours. It is printing.', 'Run'],
  ['Registry cleaner', 'Found 9,000 problems. Made 12 more.', 'Clean harder'], ['Your warranty', 'It expired while you read this.', 'Rest in peace'], ['Secret menu', 'It is the regular menu, darker.', 'Ooh'], ['Buddy wants to help', 'He looks like you are writing a letter.', 'Go home, Buddy'],
  ['Free trial', '30 days left. Of 30 days. Forever.', 'Extend'], ['Mouse battery low', 'The mouse has a wire.', 'Charge wire'], ['One weird driver', 'It drives fine. It is just weird.', 'Install'], ['Password too weak', 'It is at the gym now.', 'Good for it'],
  ['Weather alert', 'Cloudy inside the case.', 'Umbrella'], ['Unregistered hypercamera', 'You know what you did.', 'I do'], ['Font sale', 'Slightly used serifs.', 'Take them'], ['Someone viewed your files', 'They said the folder names are bad.', 'Rude'],
  ['Earn data from home', 'You are already home.', 'Checks out'], ['Defrag party', 'Bring your own blocks.', 'RSVP'], ['Virus scan complete', 'The scan was the virus.', 'Classic'], ['Low disk space', 'The disk is spacing out.', 'Snap'],
  ['Cookie policy', 'Our policy is: yes.', 'Nom'], ['Screen saver expired', 'Your screen is no longer saved.', 'Repent'], ['Meet the manager', 'Task Manager. He is not happy.', 'Uh oh'], ['Legal notice', 'By closing this you agree to close this.', 'Agree'],
];
// Crash codes: the first time you see each one, it goes in the museum
export const ERRORS = [
  ['0x0000TOAST', 'The processor is now a breakfast item.'], ['0xOUCH', 'Something inside touched something else inside.'], ['0x00B00BOO', 'A ghost was dereferenced.'], ['0xCAFE0FF', 'Ran out of coffee. So did you.'],
  ['0x404HEAT', 'Cooling not found. Plenty of heat found.'], ['0xBADF00D', 'The memory went off.'], ['0x7YEARS', 'A mirror broke in the mirror drive.'], ['0xOOPS', 'We would rather not say.'],
  ['0xD00DLE', 'The page file was full of drawings.'], ['0xSNEEZE', 'Dust. So much dust.'], ['0x1ST_APRIL', 'This one is real, unfortunately.'], ['0xLEFTPAD', 'Eleven lines went missing and took everything with them.'],
  ['0xSTACKPANCAKE', 'The stack overflowed. With syrup.'], ['0xNULLISLAND', 'Everything pointed at the same nowhere.'], ['0xHALFLIFE', 'The clock is ticking at two speeds.'], ['0xDEADFISH', 'The screensaver aquarium has bad news.'],
  ['0xUNPLUGGED', 'Did you try turning it off? It did.'], ['0xRACECAR', 'A race condition, forward and backward.'], ['0xTHREADBARE', 'All threads came loose.'], ['0xKERNELCORN', 'It popped.'],
  ['0xHEISENBUG', 'It was fine until you looked.'], ['0xOFFBYONE', 'The error is actually the next one.'], ['0xLASTSTRAW', 'It was a very small straw.'], ['0xFINE', 'This is fine.'],
];

export const ACH = [
  ['a1', 'Hello, World', 'Install a program', s => s.prog[0] >= 1], ['a2', 'Tab Hoarder', 'Own 100 of any program', s => Math.max(...s.prog) >= 100], ['a3', 'Task Manager Weeps', 'Own 500 of any program', s => Math.max(...s.prog) >= 500], ['a4', 'Infinite Tabs', 'Own 2,000 of any program', s => Math.max(...s.prog) >= 2e3], ['a5', 'It Is Raining', 'Own a basement_cloud', s => s.prog[7] >= 1],
  ['h1', 'Warm to the Touch', 'Run at 80°C', s => s.st.hot >= 80], ['h2', 'Living on the Edge', 'Run at 97°C', s => s.st.hot >= 97], ['h3', 'Sunbather', 'Spend 10 minutes in the red', s => s.st.red >= 600], ['h4', 'Lava Lamp', 'Spend 5 hours in the red', s => s.st.red >= 18e3], ['h5', 'Core Temperature', 'Spend 50 hours in the red', s => s.st.red >= 18e4],
  ['c1', 'Blue Screen Debut', 'Crash', s => s.st.crash >= 1], ['c2', 'Percussive Maintenance', 'Crash 25 times', s => s.st.crash >= 25], ['c3', 'Have You Tried Off', 'Crash 200 times', s => s.st.crash >= 200],
  ['e1', 'Bug Collector', 'Find 8 crash codes', (s, c) => c.errs >= 8], ['e2', 'Error Museum', 'Find all 24 crash codes', (s, c) => c.errs >= 24],
  ['p1', 'Swatter', 'Close a pop-up', s => s.st.pop >= 1], ['p2', 'Ad Blocker', 'Close 100 pop-ups', s => s.st.pop >= 100], ['p3', 'Pest Control', 'Close 2,500 pop-ups', s => s.st.pop >= 2500], ['p4', 'Seen It All', 'Meet all 32 pop-ups', (s, c) => c.ads >= 32],
  ['k1', 'Got One', 'Catch a packet', s => s.st.pkt >= 1], ['k2', 'Packet Sniffer', 'Catch 300 packets', s => s.st.pkt >= 300], ['k3', 'Whole Bandwidth', 'Catch 8,000 packets', s => s.st.pkt >= 8e3],
  ['t1', 'Press It', 'Use Turbo', s => s.st.turbo >= 1], ['t2', 'Heavy Thumb', 'Use Turbo 100 times', s => s.st.turbo >= 100], ['t3', 'Turbocharged', 'Use Turbo 1,500 times', s => s.st.turbo >= 1500],
  ['u1', 'Stable Genius', 'Stay up for 10 minutes', s => s.st.up >= 600], ['u2', 'Five Nines', 'Stay up for 2 hours', s => s.st.up >= 7200], ['u3', 'Do Not Touch It', 'Stay up for 12 hours', s => s.st.up >= 43200],
  ['b1', 'It Boots', 'Pass Reach the Desktop', s => s.st.best >= 1], ['b2', 'Math Rock', 'Pass Pocket Calculator', s => s.st.best >= 2], ['b3', 'Careful Now', 'Pass Field of Mines', s => s.st.best >= 3], ['b4', 'Page One', 'Pass Load One Web Page', s => s.st.best >= 4], ['b5', 'Glazed', 'Pass Spinning Donut', s => s.st.best >= 5], ['b6', 'Partly Cloudy', 'Pass Weather Forecast', s => s.st.best >= 6],
  ['b7', 'How Are You', 'Pass Small Talk', s => s.st.best >= 7], ['b8', 'Squeak', 'Pass One Mouse Brain', s => s.st.best >= 8], ['b9', 'Green Wave', 'Pass Every Traffic Light', s => s.st.best >= 9], ['b10', 'Crane', 'Pass Protein Origami', s => s.st.best >= 10], ['b11', 'Let There Be Bits', 'Pass Small Universe', s => s.st.best >= 11], ['b12', 'I Am', 'Pass Itself', s => s.st.best >= 12],
  ['s1', 'New Old Board', 'Swap your motherboard', s => s.si.n >= 1], ['s2', 'Regular at the Flea Market', 'Swap 10 boards', s => s.si.n >= 10], ['s3', 'Hoarder', 'Swap 100 boards', s => s.si.n >= 100], ['s4', 'E-Waste', 'Swap 1,000 boards', s => s.si.n >= 1e3],
  ['f1', 'Are You Sure', 'Format the drive', s => s.ker.n >= 1], ['f2', 'Fresh Start', 'Format 10 times', s => s.ker.n >= 10], ['f3', 'Very Sure', 'Format 50 times', s => s.ker.n >= 50],
  ['q1', 'Spooky', 'Take a quantum leap', s => s.qb.n >= 1], ['q2', 'Many Worlds', 'Take 5 quantum leaps', s => s.qb.n >= 5], ['q3', 'All of Them at Once', 'Take 15 quantum leaps', s => s.qb.n >= 15], ['q4', 'Good Eye', 'Observe at 95% or better', s => s.st.obs >= 0.95],
  ['d1', 'Full House', 'Fill 8 slots at once', (s, c) => c.filled >= 8], ['d2', 'Collector', 'Own 12 different cards', (s, c) => c.kinds >= 12], ['d3', 'Binder Full', 'Own all 24 cards', (s, c) => c.kinds >= 24],
  ['m1', 'Board Expert', 'Master a motherboard', (s, c) => c.mastered >= 1], ['m2', 'Board Room', 'Master all 14 motherboards', (s, c) => c.mastered >= 14],
  ['v1', 'Quarantine', 'Clean a virus', (s, c) => c.cleaned >= 1], ['v2', 'Antibodies', 'Clean 15 virus tiers', (s, c) => c.cleaned >= 15], ['v3', 'Immune', 'Clean all 50 virus tiers', (s, c) => c.cleaned >= 50],
  ['z1', 'Overtime', 'Play for 10 hours', s => s.t >= 36e3], ['z2', 'Salaried', 'Play for 100 hours', s => s.t >= 36e4],
];
