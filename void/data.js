export const KEYS = {
  mass: { name: 'All mass', mult: 1 }, munch: { name: 'Munch mass', mult: 1 }, orb: { name: 'Orbiter mass', mult: 1 },
  dust: { name: 'Stardust', mult: 1 }, dm: { name: 'Dark Matter', mult: 1 }, str: { name: 'Strings', mult: 1 },
  jaw: { name: 'Jaw power', mult: 1 }, goldV: { name: 'Golden value', mult: 1 },
  pull: { name: 'Pull radius', unit: '%', base: 1 }, spawn: { name: 'Snacks', unit: '/s', base: 2.4 }, cap: { name: 'Snack limit', base: 42 },
  combo: { name: 'Combo limit', base: 20 }, hold: { name: 'Combo time', unit: 's', base: 1.5 }, gold: { name: 'Golden chance', unit: '%', base: 0.012 },
  siphon: { name: 'Siphon', unit: 's of orbiter mass per munch', base: 0.01 }, frenT: { name: 'Frenzy time', unit: 's', base: 8 }, frenM: { name: 'Frenzy power', unit: '×', base: 3 },
  speed: { name: 'Instinct speed', unit: '%', base: 1 }, offline: { name: 'Offline gains', unit: '%', base: 0.4 }, offH: { name: 'Offline limit', unit: 'h', base: 8 },
  slots: { name: 'Voidling slots', base: 2 }, deal: { name: 'Laws to choose from', base: 3 }, tempo: { name: 'Time speed', mult: 1 },
  exp: { name: 'All mass', base: 1 }, drag: { name: 'Cosmic drag resistance', unit: '%' }, dustE: { name: 'Stardust', base: 1 }, dmE: { name: 'Dark Matter', base: 1 },
};

// need: log10 of the mass eaten this universe before the boss turns up
export const STAGES = [
  { id: 'counter', name: 'Kitchen Counter', need: 3.3, boss: 'Toaster', bossSay: 'Still warm. Two slices in. Rude to stop now.' },
  { id: 'floor', name: 'Bedroom Floor', need: 5.3, boss: 'Giant Teddy', bossSay: 'He has seen things. Now he is seeing one more.' },
  { id: 'yard', name: 'Back Yard', need: 7.5, boss: 'Treehouse', bossSay: 'No hole allowed, says the sign.' },
  { id: 'street', name: 'Maple Street', need: 10, boss: 'City Bus', bossSay: 'Running late anyway.' },
  { id: 'city', name: 'Downtown', need: 14, boss: 'Skyscraper', bossSay: 'Fifty floors, one bite, no elevator music.' },
  { id: 'land', name: 'The Coast', need: 19.5, boss: 'Volcano', bossSay: 'Finally, something spicy.' },
  { id: 'orbit', name: 'Low Orbit', need: 27, boss: 'The Moon', bossSay: 'Not cheese. Checked thoroughly.' },
  { id: 'solar', name: 'Solar System', need: 38, boss: 'The Sun', bossSay: 'Who turned that off?' },
  { id: 'stars', name: 'Star Field', need: 55, boss: 'Red Supergiant', bossSay: 'Five hundred suns wide. Bring a napkin.' },
  { id: 'deep', name: 'Deep Field', need: 80, boss: 'Galaxy Crash', bossSay: 'Two galaxies, one plate.' },
  { id: 'web', name: 'Cosmic Web', need: 300, boss: 'Known Universe', bossSay: 'All of it. Even the bit you live in.' },
  { id: 'outside', name: 'Outside', need: 1000, boss: 'Your Phone', bossSay: 'It was behind the glass this whole time.' },
];

// Six snacks per scale, smallest first: [name, flavour]
export const SNACKS = [
  ['Crumb', 'Where it all begins.'], ['Sprinkle', 'Fell off a donut, never looked back.'], ['Blueberry', 'One of your five a day.'], ['Sugar Cube', 'A perfect cube of poor choices.'], ['Cookie', 'Chocolate chip. You have taste.'], ['Strawberry', 'The seeds are on the outside. Nobody asked why.'],
  ['Button', 'Somewhere, a shirt hangs open.'], ['Paperclip', 'Not the maximizing kind.'], ['Die', 'Rolled a one.'], ['Crayon', 'Tastes exactly like you remember.'], ['Lost Sock', 'So this is where they go.'], ['Alarm Clock', 'Five more minutes. Forever.'],
  ['Leaf', 'Autumn, one at a time.'], ['Acorn', 'A squirrel is furious.'], ['Daisy', 'Loves me, loves me not, gone.'], ['Soccer Ball', 'Over the fence for the last time.'], ['Toadstool', 'Probably fine for you specifically.'], ['Garden Gnome', 'He blinked first.'],
  ['Traffic Cone', 'Technically still marking a hole.'], ['Hydrant', 'Dogs mourn.'], ['Mailbox', 'No more bills.'], ['Bicycle', 'Two wheels, no survivors.'], ['Taxi', 'Meter still running.'], ['Ice Cream Van', 'The music gets lower as it goes in.'],
  ['House', 'Three bed, two bath, no longer available.'], ['Water Tower', 'Hydration matters.'], ['Apartments', 'The upstairs neighbor finally stopped.'], ['Clock Tower', 'Time flies. Inward.'], ['Ferris Wheel', 'Please keep your arms inside.'], ['Stadium', 'The crowd goes mild.'],
  ['Lighthouse', 'Last seen: everywhere.'], ['Cargo Ship', 'Your package is delayed.'], ['Iceberg', 'You ate the hidden part too.'], ['Mountain', 'Because it was there.'], ['Island', 'Private. Was.'], ['Thunderhead', 'Crackles on the way down.'],
  ['Space Junk', 'Recycling.'], ['Satellite', 'Lost signal.'], ['Rocket', 'It did reach space, to be fair.'], ['Saucer', 'They came in peace.'], ['Space Station', 'Rent was astronomical.'], ['Asteroid', 'The dinosaurs send thanks.'],
  ['Comet', 'Comes back every 76 years. Came back.'], ['Dwarf Planet', 'Still a planet to you.'], ['Red Planet', 'Rusty aftertaste.'], ['Ocean World', 'Slightly salty.'], ['Ringed Planet', 'Comes with onion rings.'], ['Gas Giant', 'Excuse me.'],
  ['Red Dwarf', 'Small, cranky, warm.'], ['Yellow Star', 'Eight planets wondered where it went.'], ['Blue Giant', 'Live fast, get eaten young.'], ['Binary Pair', 'They went together. Aw.'], ['Pulsar', 'Tick. Tick. Tick. Gulp.'], ['Nebula', 'Cotton candy, light-years wide.'],
  ['Star Cluster', 'Bite-size, allegedly.'], ['Spiral Galaxy', 'Goes down like water in a sink.'], ['Elliptical', 'The egg of the cosmos.'], ['Ring Galaxy', 'A donut. We are back to donuts.'], ['Hat Galaxy', 'Formal dining.'], ['Quasar', 'Brighter than a trillion suns. Was.'],
  ['Filament', 'The spaghetti of spaghettification.'], ['Supercluster', 'A family pack.'], ['Great Void', 'You ate nothing. A lot of it.'], ['Dark Halo', 'Felt like something was there.'], ['Great Wall', 'Tear down that one.'], ['Bubble Universe', 'Pop.'],
  ['The Number 7', 'Six is relieved.'], ['A Question', 'And now there is no answer.'], ['Tuesday', 'Go straight to Wednesday.'], ['Infinity', 'Took a while.'], ['The Color Red', 'Stop signs are just signs now.'], ['Deja Vu', 'You ate this already. You ate this already.'],
];
export const CLS = [1, 2, 3, 5, 8, 13], CLSW = [32, 24, 18, 13, 8, 5], CLSAVG = 3.28;

export const GROWTH = [
  { id: 'bite', name: 'Bigger Bite', cost: 12, g: 1.38, max: 1e9, icon: 'bite', what: 'Snacks are worth more. Doubles every 10 levels.' },
  { id: 'pull', name: 'Gravity Well', cost: 60, g: 1.95, max: 60, icon: 'pull', fx: [['pull', 'a', 0.045]], what: 'Snacks fall in from further away.' },
  { id: 'feast', name: 'Buffet', cost: 150, g: 2.1, max: 60, icon: 'feast', fx: [['spawn', 'a', 0.2], ['cap', 'a', 1]], what: 'More snacks show up.' },
  { id: 'combo', name: 'Stretchy Stomach', cost: 900, g: 2.3, max: 60, icon: 'combo', fx: [['combo', 'a', 3], ['hold', 'a', 0.02]], what: 'Longer combos, bigger combo bonus.' },
  { id: 'jaw', name: 'Jaw Power', cost: 2000, g: 2.4, max: 200, icon: 'jaw', fx: [['jaw', '+', 0.3]], what: 'Chew big things and bosses faster.' },
  { id: 'gold', name: 'Golden Crumbs', cost: 20000, g: 3.1, max: 40, icon: 'gold', fx: [['gold', 'a', 0.002], ['goldV', '+', 0.1]], what: 'Golden snacks show up more and pay more.' },
  { id: 'siphon', name: 'Siphon', cost: 400000, g: 3.4, max: 60, icon: 'siphon', fx: [['siphon', 'a', 0.005]], what: 'Every munch also pulls in a slice of your orbiter mass.' },
  { id: 'fren', name: 'Feeding Frenzy', cost: 8e+06, g: 4, max: 60, icon: 'fren', fx: [['frenT', 'a', 0.15], ['frenM', 'a', 0.15]], what: 'Frenzy lasts longer and hits harder.' },
];

export const ORBS = [
  { id: 'dust', name: 'Dust Ring', cost: 60, g: 1.14, out: 0.5, say: 'Mostly lint.' },
  { id: 'pebble', name: 'Pebble Swarm', cost: 600, g: 1.145, out: 4, say: 'They think it is a ride.' },
  { id: 'moonlet', name: 'Moonlets', cost: 8000, g: 1.15, out: 34, say: 'Small moons with big dreams.' },
  { id: 'rogue', name: 'Rogue Planets', cost: 120000, g: 1.155, out: 360, say: 'Left home. Found you.' },
  { id: 'ember', name: 'Ember Stars', cost: 2.7e+06, g: 1.16, out: 4200, say: 'Slow roasted.' },
  { id: 'neutron', name: 'Neutron Twins', cost: 6.5e+07, g: 1.165, out: 55000, say: 'A teaspoon weighs a mountain.' },
  { id: 'quasar', name: 'Pocket Quasars', cost: 2.5e+09, g: 1.17, out: 850000, say: 'Do not look directly at them.' },
  { id: 'galaxy', name: 'Baby Galaxies', cost: 1.2e+11, g: 1.175, out: 1.6e+07, say: 'They call you mom.' },
];

// Constellation. at: [x, y] on the star map, req: any one of these unlocks it
const N = (id, name, x, y, req, max, cost, g, fx, say) => ({ id, name, at: [x, y], req, max, cost, g, fx, say });
export const TREE = [
  N('first', 'First Light', 0, 0, [], 1, 1, 1, [['mass', 'x', 2]], 'Something out of nothing. Your favorite recipe.'),
  // Up: the mouth
  N('m1', 'Milk Teeth', 0, -2, ['first'], 5, 1, 2, [['munch', '+', 0.6]], ''),
  N('m2', 'Wide Mouth', -1.6, -3.2, ['m1'], 5, 4, 2.4, [['pull', 'a', 0.08]], ''),
  N('m3', 'Second Stomach', 1.6, -3.2, ['m1'], 5, 5, 2.4, [['combo', 'a', 8]], ''),
  N('m4', 'Molars', 0, -4.4, ['m2', 'm3'], 10, 20, 2.4, [['jaw', '+', 0.4], ['munch', '+', 0.4]], ''),
  N('m5', 'Snack Magnet', -2, -5.8, ['m4'], 10, 150, 2.8, [['spawn', 'a', 0.2], ['cap', 'a', 2]], ''),
  N('m6', 'Iron Gut', 2, -5.8, ['m4'], 10, 300, 2.8, [['munch', 'x', 1.25]], ''),
  N('m7', 'Swallow Whole', 0, -7.2, ['m5', 'm6'], 20, 20000.0, 4.6, [['munch', 'x', 1.35], ['jaw', '+', 0.2]], ''),
  N('m8', 'Long Tongue', -1.8, -8.6, ['m7'], 5, 5000000.0, 40, [['siphon', 'a', 0.02]], ''),
  N('m9', 'Bottomless', 1.8, -8.6, ['m7'], 10, 5000000.0, 18, [['combo', 'a', 12], ['hold', 'a', 0.08]], ''),
  N('m10', 'Omnivore', 0, -10.2, ['m8', 'm9'], 1e9, 10000000000000.0, 16, [['munch', 'x', 2.5]], 'Goes on forever, like you.'),
  // Right: the orbiters
  N('o1', 'Loose Leash', 2, 0, ['first'], 5, 1, 2, [['orb', '+', 0.6]], ''),
  N('o2', 'Shared Orbit', 3.4, -1.3, ['o1'], 5, 4, 2.4, [['orb', 'x', 1.3]], ''),
  N('o3', 'Night Shift', 3.4, 1.3, ['o1'], 6, 3, 2.2, [['offline', 'a', 0.1], ['offH', 'a', 2]], ''),
  N('o4', 'Resonance', 5, 0, ['o2', 'o3'], 10, 20, 2.4, [['orb', '+', 0.4]], ''),
  N('o5', 'Tidal Lock', 6.4, -1.5, ['o4'], 10, 300, 2.8, [['orb', 'x', 1.25]], ''),
  N('o6', 'Instinct', 6.4, 1.5, ['o4'], 8, 150, 2.8, [['speed', 'a', 0.25]], 'Hands off. Mouth on.'),
  N('o7', 'Slingshot', 8, 0, ['o5', 'o6'], 20, 20000.0, 4.6, [['orb', 'x', 1.35]], ''),
  N('o8', 'Deep Sleep', 9.4, 1.6, ['o7'], 4, 5000000.0, 40, [['offline', 'a', 0.1], ['offH', 'a', 6]], ''),
  N('o9', 'Roche Limit', 9.4, -1.6, ['o7'], 10, 5000000.0, 18, [['orb', 'x', 2]], ''),
  N('o10', 'Orrery', 11, 0, ['o8', 'o9'], 1e9, 10000000000000.0, 16, [['orb', 'x', 2.5]], 'All of it, turning.'),
  // Left: luck and frenzy
  N('f1', 'Shiny Things', -2, 0, ['first'], 5, 2, 2, [['gold', 'a', 0.003]], ''),
  N('f2', 'Gilded', -3.4, -1.3, ['f1'], 5, 6, 2.4, [['goldV', '+', 0.4]], ''),
  N('f3', 'Peckish', -3.4, 1.3, ['f1'], 5, 6, 2.4, [['frenT', 'a', 0.8]], ''),
  N('f4', 'Lucky Orbit', -5, 0, ['f2', 'f3'], 10, 25, 2.4, [['goldV', '+', 0.3], ['mass', '+', 0.15]], ''),
  N('f5', 'Midas Diet', -6.4, -1.5, ['f4'], 10, 300, 2.8, [['gold', 'a', 0.003], ['goldV', '+', 0.3]], ''),
  N('f6', 'Ravenous', -6.4, 1.5, ['f4'], 10, 300, 2.8, [['frenM', 'a', 0.4]], ''),
  N('f7', 'Fool\'s Fortune', -8, 0, ['f5', 'f6'], 20, 30000.0, 4.6, [['mass', 'x', 1.25]], ''),
  N('f8', 'Jackpot', -9.4, -1.6, ['f7'], 10, 5000000.0, 18, [['goldV', 'x', 1.6]], ''),
  N('f9', 'Never Full', -9.4, 1.6, ['f7'], 10, 5000000.0, 18, [['frenM', 'a', 0.8], ['frenT', 'a', 0.4]], ''),
  N('f10', 'Loaded Dice', -11, 0, ['f8', 'f9'], 1e9, 20000000000000.0, 16, [['mass', 'x', 2]], 'The house always gets eaten.'),
  // Down: the cosmos
  N('c1', 'Afterglow', 0, 2, ['first'], 5, 2, 2.2, [['dust', '+', 0.25]], ''),
  N('c2', 'Fine Print', -1.5, 3.3, ['c1'], 1, 15, 1, [['deal', 'a', 1]], 'Read it this time.'),
  N('c3', 'Warm Start', 1.5, 3.3, ['c1'], 5, 8, 2.4, [['mass', '+', 0.5]], ''),
  N('c4', 'Inflation', 0, 4.6, ['c2', 'c3'], 10, 30, 2.5, [['dust', '+', 0.2]], ''),
  N('c5', 'Second Opinion', -1.9, 6, ['c4'], 1, 1500, 1, [['deal', 'a', 1]], ''),
  N('c6', 'Dense Dust', 1.9, 6, ['c4'], 10, 400, 3, [['dust', 'x', 1.15]], ''),
  N('c7', 'Expansion', 0, 7.4, ['c5', 'c6'], 20, 40000.0, 5, [['dust', 'x', 1.18]], ''),
  N('c8', 'Quickening', -1.8, 8.8, ['c7'], 5, 20000000.0, 60, [['tempo', '+', 0.1]], 'Everything, slightly sooner.'),
  N('c9', 'Heavy Elements', 1.8, 8.8, ['c7'], 10, 10000000.0, 18, [['mass', 'x', 2]], ''),
  N('c10', 'Eternal Dawn', 0, 10.4, ['c8', 'c9'], 1e9, 50000000000000.0, 20, [['dust', 'x', 1.4]], 'It keeps coming up.'),
  // Bridges between the arms
  N('b1', 'Cross Eyed', 2.4, -2.1, ['m3', 'o2'], 5, 40, 3, [['munch', '+', 0.4], ['orb', '+', 0.4]], ''),
  N('b2', 'Star Sign', -2.4, -2.1, ['m2', 'f2'], 5, 40, 3, [['munch', '+', 0.4], ['goldV', '+', 0.2]], ''),
  N('b3', 'Slow Cooker', 2.4, 2.1, ['c3', 'o3'], 5, 40, 3, [['orb', '+', 0.5], ['dust', '+', 0.08]], ''),
  N('b4', 'Wishbone', -2.4, 2.1, ['c2', 'f3'], 5, 40, 3, [['mass', '+', 0.35]], ''),
  N('b5', 'Accretion', 5.2, -5.2, ['m6', 'o5'], 10, 200000.0, 14, [['mass', 'x', 1.4]], ''),
  N('b6', 'Undertow', -5.2, -5.2, ['m5', 'f5'], 10, 200000.0, 14, [['pull', 'a', 0.05], ['munch', 'x', 1.4]], ''),
  N('b7', 'Perpetual Motion', 5.2, 5.2, ['c6', 'o6'], 10, 200000.0, 14, [['orb', 'x', 1.5]], ''),
  N('b8', 'Cosmic Joke', -5.2, 5.2, ['c5', 'f6'], 10, 200000.0, 14, [['mass', '+', 0.77]], 'You had to be there. At the start of time.'),
];

// Laws of physics: one per universe. m: what each mastery star keeps for good
const L = (id, name, tier, fx, m, say) => ({ id, name, tier, fx, m, say });
export const LAWS = [
  L('heavy', 'Heavy Air', 0, [['pull', 'a', 0.4], ['spawn', 'a', -0.4]], [['pull', 'a', 0.01]], 'Everything leans toward you.'),
  L('plenty', 'Law of Plenty', 0, [['spawn', 'a', 1.6], ['munch', '+', -0.15]], [['spawn', 'a', 0.03]], 'More food. Slightly worse food.'),
  L('golden', 'Golden Rule', 0, [['gold', 'a', 0.03], ['munch', '+', -0.2]], [['goldV', '+', 0.08]], 'He who has the gold is the gold.'),
  L('thick', 'Thick Soup', 0, [['munch', '+', 1.2], ['spawn', 'a', -0.6]], [['munch', '+', 0.1]], 'Chewy vacuum.'),
  L('clock', 'Clockwork', 0, [['orb', '+', 1.2], ['munch', '+', -0.5]], [['orb', '+', 0.1]], 'Wind it up, let it go.'),
  L('sugar', 'Sugar Rush', 0, [['frenM', 'a', 2], ['frenT', 'a', -2]], [['frenM', 'a', 0.05]], 'Short and very loud.'),
  L('chain', 'Chain Reaction', 1, [['combo', 'a', 40], ['hold', 'a', -0.3]], [['combo', 'a', 1]], 'Do not stop. Do not ever stop.'),
  L('twins', 'Twin Tides', 1, [['orb', '+', 2.5], ['jaw', '+', -0.4]], [['orb', '+', 0.15]], 'High, low, high, low.'),
  L('glut', 'Gluttony', 1, [['munch', '+', 3], ['orb', '+', -0.5]], [['munch', '+', 0.15]], 'A classic.'),
  L('lens', 'Bent Light', 1, [['goldV', '+', 2], ['pull', 'a', 0.1]], [['goldV', '+', 0.1]], 'It only looks closer.'),
  L('iron', 'Iron Teeth', 1, [['jaw', '+', 3], ['mass', '+', 0.4]], [['jaw', '+', 0.2]], 'Bosses hate this one law.'),
  L('ash', 'Ash and Ember', 1, [['dust', '+', 0.6], ['mass', '+', -0.3]], [['dust', '+', 0.03]], 'Burns cleaner at the end.'),
  L('echo', 'Loud Echo', 2, [['siphon', 'a', 0.05], ['orb', '+', 1]], [['siphon', 'a', 0.001]], 'Every bite rings.'),
  L('fast', 'Short Seconds', 2, [['tempo', '+', 0.5]], [['tempo', '+', 0.004]], 'Time is a flat donut.'),
  L('dense', 'Dense Space', 2, [['mass', '+', 3], ['pull', 'a', -0.25]], [['mass', '+', 0.1]], 'Less room. More stuff.'),
  L('wild', 'Wildcard', 2, [['gold', 'a', 0.02], ['frenM', 'a', 2], ['combo', 'a', 20]], [['mass', '+', 0.12]], 'Legally distinct from luck.'),
  L('still', 'Stillness', 2, [['orb', '+', 6], ['spawn', 'a', -1]], [['orb', '+', 0.2]], 'Shh.'),
  L('rich', 'Rich Dust', 2, [['dust', '+', 1.2]], [['dust', '+', 0.04]], 'Sweep it up.'),
  L('inverse', 'Inverse Square', 3, [['munch', '+', 14], ['pull', 'a', -0.3]], [['munch', '+', 0.3]], 'Get close. Closer.'),
  L('harmony', 'Harmony', 3, [['mass', '+', 7]], [['mass', '+', 0.2]], 'It all hums the same note.'),
  L('greed', 'Pure Greed', 3, [['goldV', '+', 9], ['gold', 'a', 0.02]], [['goldV', '+', 0.25]], 'Yes, all of them.'),
  L('nova', 'Nova Season', 3, [['dust', '+', 2.5], ['mass', '+', 1]], [['dust', '+', 0.06]], 'Umbrella recommended.'),
  L('hyper', 'Hypertime', 3, [['tempo', '+', 1]], [['tempo', '+', 0.006]], 'Blink and you ate it.'),
  L('perfect', 'Perfect Physics', 3, [['mass', '+', 9], ['dust', '+', 1], ['spawn', 'a', 1]], [['mass', '+', 0.25], ['dust', '+', 0.03]], 'Nobody wrote it down.'),
];
export const TIERN = ['Common', 'Curious', 'Rare', 'Impossible'];

export const DMUP = [
  { id: 'd1', name: 'Cold Appetite', cost: 2, g: 5, max: 1e9, fx: [['mass', 'x', 3]], what: 'The dark tastes better.' },
  { id: 'd2', name: 'Burnt Stars', cost: 2, g: 5, max: 1e9, fx: [['dust', 'x', 1.5]], what: 'Every ending seeds the next start.' },
  { id: 'd3', name: 'Long Memory', cost: 4, g: 3.5, max: 20, fx: [['offline', 'a', 0.1], ['offH', 'a', 3]], what: 'It remembers while you are away.' },
  { id: 'd4', name: 'Black Teeth', cost: 10, g: 7, max: 1e9, fx: [['munch', 'x', 4], ['jaw', '+', 0.5]], what: 'Sharper than light.' },
  { id: 'd5', name: 'Shadow Moons', cost: 10, g: 7, max: 1e9, fx: [['orb', 'x', 4]], what: 'You only see them when they eat.' },
  { id: 'd6', name: 'Gravity Debt', cost: 25, g: 6, max: 20, fx: [['pull', 'a', 0.04], ['spawn', 'a', 0.2], ['cap', 'a', 1]], what: 'Everything owes you.' },
  { id: 'd7', name: 'Extra Nest', cost: 40, g: 150, max: 3, fx: [['slots', 'a', 1]], what: 'Room for another voidling.' },
  { id: 'd8', name: 'Time Rot', cost: 150, g: 12, max: 15, fx: [['tempo', '+', 0.06]], what: 'Seconds go soft around you.' },
  { id: 'd9', name: 'Dust to Dust', cost: 1000, g: 40, max: 15, fx: [['dustE', '^', 0.01]], what: 'Stardust bends upward.' },
  { id: 'd10', name: 'Hollow Core', cost: 20000.0, g: 100, max: 20, fx: [['exp', '^', 0.005]], what: 'Mass bends upward. Slightly. It adds up.' },
  { id: 'd11', name: 'Entropy Tax', cost: 20000.0, g: 10, max: 1e9, fx: [['dm', 'x', 1.3]], what: 'The dark pays interest.' },
  { id: 'd12', name: 'Last Word', cost: 1000000.0, g: 14, max: 1e9, fx: [['mass', 'x', 12], ['dust', 'x', 1.5]], what: 'Gulp.' },
];

// Voidlings: small holes that live with you. need: heat deaths before the egg shows up
export const LINGS = [
  { id: 'nib', name: 'Nib', col: '#ff9d5c', cost: 3, fx: [['munch', 'x', 1.7]], say: 'Bites first, asks nothing.' },
  { id: 'orbo', name: 'Orbo', col: '#6fd3ff', cost: 5, fx: [['orb', 'x', 1.7]], say: 'Gets dizzy. Likes it.' },
  { id: 'goldie', name: 'Goldie', col: '#ffd34d', cost: 20, fx: [['goldV', 'x', 1.5], ['gold', 'a', 0.001]], say: 'Has never paid for anything.' },
  { id: 'gulp', name: 'Gulp', col: '#8dff8a', cost: 60, fx: [['jaw', 'x', 1.5], ['mass', 'x', 1.25]], say: 'Mostly jaw.' },
  { id: 'ash', name: 'Ash', col: '#d9d3ff', cost: 200, fx: [['dust', 'x', 1.2]], say: 'Leaves smudges on spacetime.' },
  { id: 'zip', name: 'Zip', col: '#ff6fae', cost: 800, fx: [['tempo', '+', 0.015], ['speed', 'a', 0.1]], say: 'Already ate this sentence.' },
  { id: 'twin', name: 'Twin', col: '#7dffe0', cost: 3000, fx: [['combo', 'a', 3], ['munch', 'x', 1.6]], say: 'There is only one. It lies.' },
  { id: 'sizzle', name: 'Sizzle', col: '#ff5b4a', cost: 10000, fx: [['frenM', 'a', 0.25], ['frenT', 'a', 0.15]], say: 'Permanently mid-tantrum.' },
  { id: 'moth', name: 'Moth', col: '#a98bff', cost: 50000, fx: [['dm', 'x', 1.12]], say: 'Ate the lamp.' },
  { id: 'hush', name: 'Hush', col: '#9fb4c9', cost: 500000, fx: [['orb', 'x', 2.5], ['offline', 'a', 0.02]], say: '...' },
  { id: 'old', name: 'Old One', col: '#c8ff5e', cost: 1e+07, fx: [['exp', '^', 0.001]], say: 'Was here before here.' },
  { id: 'zero', name: 'Zero', col: '#ffffff', cost: 1e+09, fx: [['mass', 'x', 4]], say: 'Does nothing. To everything.' },
];

// Cursed universes. goal(t): log10 mass to reach at tier t
export const CURSES = [
  { id: 'gum', name: 'Toothless', rule: 'Munching gives no mass. Orbiters only.', goal: [30, 50, 75, 140, 280], fx: [['orb', 'x', 6]] },
  { id: 'bare', name: 'Empty Skies', rule: 'Orbiters give no mass. Munch or starve.', goal: [29, 48, 72, 130, 260], fx: [['munch', 'x', 6]] },
  { id: 'price', name: 'Fine Dining', rule: 'Every price is raised to the power of 1.4.', goal: [28, 46, 70, 125, 245], fx: [['mass', 'x', 4]] },
  { id: 'sticky', name: 'Sticky Floor', rule: 'Half the pull, half the snacks, no combos.', goal: [34, 56, 84, 160, 320], fx: [['dust', 'x', 1.4]] },
  { id: 'blank', name: 'Blank Sky', rule: 'Your Constellation does nothing.', goal: [27, 44, 67, 120, 235], fx: [['mass', 'x', 8]] },
  { id: 'slow', name: 'Slow Light', rule: 'Mass gained is raised to the power of 0.75.', goal: [28, 46, 69, 122, 240], fx: [['exp', '^', 0.003]] },
  { id: 'alone', name: 'Lonely', rule: 'Voidlings sleep. No golden snacks. No frenzy.', goal: [36, 60, 92, 175, 360], fx: [['dm', 'x', 1.2]] },
  { id: 'brief', name: 'Short Fuse', rule: 'This universe ends after 10 minutes.', goal: [33, 55, 82, 150, 300], fx: [['tempo', '+', 0.06]] },
  { id: 'frail', name: 'Glass Jaw', rule: 'Growth upgrades stop at level 10.', goal: [35, 57, 88, 165, 335], fx: [['dustE', '^', 0.005]] },
  { id: 'all', name: 'Everything Hurts', rule: 'Slow Light and Fine Dining, at the same time.', goal: [25, 40, 62, 110, 215], fx: [['exp', '^', 0.004], ['str', '+', 0.2]] },
];

export const LOOM = [
  { id: 'l1', name: 'Red Thread', cost: 1, g: 3, max: 1e9, fx: [['mass', 'x', 1e3]], what: 'Ties every bite to the last.' },
  { id: 'l2', name: 'Pale Thread', cost: 1, g: 3.5, max: 1e9, fx: [['dust', 'x', 12]], what: 'Spun from the first light.' },
  { id: 'l3', name: 'Dark Thread', cost: 2, g: 5, max: 1e9, fx: [['dm', 'x', 2]], what: 'You feel it more than see it.' },
  { id: 'l4', name: 'Slow Thread', cost: 3, g: 7, max: 20, fx: [['tempo', '+', 0.12]], what: 'Pull it and the clock hurries.' },
  { id: 'l5', name: 'Slipstream', cost: 4, g: 9, max: 20, fx: [['drag', 'a', 0.004]], what: 'The universe gets out of your way.' },
  { id: 'l6', name: 'Braid', cost: 8, g: 9, max: 30, fx: [['dustE', '^', 0.01], ['dmE', '^', 0.005]], what: 'Two strands, one appetite.' },
  { id: 'l7', name: 'Cat\'s Cradle', cost: 15, g: 60, max: 2, fx: [['slots', 'a', 1]], what: 'Another voidling fits in the loops.' },
  { id: 'l8', name: 'Loose End', cost: 60, g: 9, max: 1e9, fx: [['str', 'x', 1.25]], what: 'Never cut a loose end. Eat it.' },
  { id: 'l9', name: 'Needle', cost: 200, g: 8, max: 1e9, fx: [['munch', 'x', 1e6], ['orb', 'x', 1e6]], what: 'Goes through everything.' },
  { id: 'l10', name: 'Tapestry', cost: 1e4, g: 20, max: 1e9, fx: [['mass', 'x', 1e8]], what: 'Step back and it is a picture of you.' },
];

export const FORMS = [
  { id: 'single', name: 'Singularity', cost: 0, fx: [['mass', 'x', 1]], say: 'The shape you were born as.', what: 'Simple, round, hungry.' },
  { id: 'kerr', name: 'Spinner', cost: 2, fx: [['pull', 'a', 0.5], ['munch', 'x', 100]], say: 'Drags the whole room around with it.', what: 'Huge swirl. Snacks spiral in from far away.' },
  { id: 'binary', name: 'Binary', cost: 12, fx: [['spawn', 'a', 2], ['combo', 'a', 40], ['mass', 'x', 1e3]], say: 'Two mouths. No arguments.', what: 'Splits you in two holes that circle your finger.' },
  { id: 'quasar', name: 'Lighthouse', cost: 80, fx: [['gold', 'a', 0.04], ['goldV', 'x', 100], ['mass', 'x', 1e5]], say: 'Look up. Look down. Look out.', what: 'Fires jets up and down that drag snacks in.' },
  { id: 'worm', name: 'Wormhole', cost: 600, fx: [['tempo', '+', 0.3], ['mass', 'x', 1e8]], say: 'In here, out there, gone.', what: 'Leaves a second mouth where you last let go.' },
];

export const HDM = [
  [1, 'Growth upgrades can buy themselves'], [2, 'Orbiters can buy themselves'], [3, 'Bosses are swallowed whole if you out-eat them 10 times over'], [4, 'Big Bangs can set themselves off'],
  [6, 'Earn 1% of your pending Stardust every second'], [8, 'The Constellation can buy itself'], [12, 'Keep half your Constellation levels through a Heat Death'], [20, 'Earn 10% of your pending Stardust every second'],
];
export const OBM = [
  [1, 'Start every loop with 1% of your best Stardust'], [2, 'Earn 0.1% of your pending Dark Matter every second'], [3, 'Dark Matter upgrades and voidlings can buy themselves'], [5, 'Keep voidling levels when you eat yourself'], [8, 'Earn 1% of your pending Dark Matter every second'], [12, 'Heat Death no longer resets anything'],
];

// [id, name, how, test]
export const ACH = [
  ['a1', 'First Bite', 'Eat a crumb', s => s.st.munch >= 1], ['a2', 'Snack Time', 'Munch 100 things', s => s.st.munch >= 100], ['a3', 'Growing Boy', 'Munch 1,000 things', s => s.st.munch >= 1e3],
  ['a4', 'Please Stop', 'Munch 10,000 things', s => s.st.munch >= 1e4], ['a5', 'He Will Not Stop', 'Munch 100,000 things', s => s.st.munch >= 1e5], ['a6', 'Millions Served', 'Munch 1,000,000 things', s => s.st.munch >= 1e6],
  ['b1', 'Burnt Toast', 'Eat the Toaster', s => s.st.best >= 1], ['b2', 'Stuffed', 'Eat the Giant Teddy', s => s.st.best >= 2], ['b3', 'Club Rules', 'Eat the Treehouse', s => s.st.best >= 3], ['b4', 'Fare Evasion', 'Eat the City Bus', s => s.st.best >= 4],
  ['b5', 'Going Down', 'Eat the Skyscraper', s => s.st.best >= 5], ['b6', 'Hot Sauce', 'Eat the Volcano', s => s.st.best >= 6], ['b7', 'Low Tide', 'Eat the Moon', s => s.st.best >= 7], ['b8', 'Lights Out', 'Eat the Sun', s => s.st.best >= 8],
  ['b9', 'Red Giant, Small Plate', 'Eat the Red Supergiant', s => s.st.best >= 9], ['b10', 'Head-On', 'Eat the Galaxy Crash', s => s.st.best >= 10], ['b11', 'Everything Bagel', 'Eat the Known Universe', s => s.st.best >= 11], ['b12', 'Screen Time', 'Eat Your Phone', s => s.st.best >= 12],
  ['c1', 'Warm Up', 'Reach a combo of 20', s => s.st.combo >= 20], ['c2', 'On a Roll', 'Reach a combo of 60', s => s.st.combo >= 60], ['c3', 'Unbroken', 'Reach a combo of 150', s => s.st.combo >= 150], ['c4', 'Jaws of Theseus', 'Reach a combo of 300', s => s.st.combo >= 300],
  ['g1', 'Ooh, Shiny', 'Eat a golden snack', s => s.st.gold >= 1], ['g2', 'Gold Standard', 'Eat 250 golden snacks', s => s.st.gold >= 250], ['g3', 'Fort Hole', 'Eat 5,000 golden snacks', s => s.st.gold >= 5e3],
  ['f1', 'Hangry', 'Start a frenzy', s => s.st.fren >= 1], ['f2', 'Repeat Offender', 'Start 100 frenzies', s => s.st.fren >= 100], ['f3', 'Anger Issues', 'Start 2,000 frenzies', s => s.st.fren >= 2e3],
  ['k1', 'Wish Granted', 'Catch a comet', s => s.st.comet >= 1], ['k2', 'Astronomer', 'Catch 50 comets', s => s.st.comet >= 50], ['k3', 'Tail Chaser', 'Catch 400 comets', s => s.st.comet >= 400],
  ['v1', 'Not Big Enough', 'Eat a rival hole', s => s.st.rival >= 1], ['v2', 'Apex Hole', 'Eat 40 rival holes', s => s.st.rival >= 40], ['v3', 'Only One', 'Eat 300 rival holes', s => s.st.rival >= 300],
  ['o1', 'Entourage', 'Own 50 Dust Rings', s => s.orb[0] >= 50], ['o2', 'Solar Panel', 'Own 50 Ember Stars', s => s.orb[4] >= 50], ['o3', 'Parenthood', 'Own a Baby Galaxy', s => s.orb[7] >= 1], ['o4', 'Daycare', 'Own 200 Baby Galaxies', s => s.orb[7] >= 200], ['o5', 'Overcrowded', 'Own 2,000 of any orbiter', s => Math.max(...s.orb) >= 2e3],
  ['p1', 'Let There Be', 'Cause a Big Bang', s => s.bb.n >= 1], ['p2', 'Serial Creator', 'Cause 10 Big Bangs', s => s.bb.n >= 10], ['p3', 'Banger', 'Cause 100 Big Bangs', s => s.bb.n >= 100], ['p4', 'Boom Boom', 'Cause 1,000 Big Bangs', s => s.bb.n >= 1e3],
  ['q1', 'Cold Plate', 'Reach a Heat Death', s => s.hd.n >= 1], ['q2', 'Winter Coat', 'Reach 10 Heat Deaths', s => s.hd.n >= 10], ['q3', 'Absolute Zero', 'Reach 50 Heat Deaths', s => s.hd.n >= 50],
  ['r1', 'Tail First', 'Eat yourself', s => s.ob.n >= 1], ['r2', 'Leftovers', 'Eat yourself 5 times', s => s.ob.n >= 5], ['r3', 'Acquired Taste', 'Eat yourself 15 times', s => s.ob.n >= 15],
  ['l1', 'Law Student', 'Master a law', (s, c) => c.mastered >= 1], ['l2', 'Judge', 'Master 8 laws', (s, c) => c.mastered >= 8], ['l3', 'Supreme Court', 'Master all 24 laws', (s, c) => c.mastered >= 24],
  ['z1', 'Good Parent', 'Hatch a voidling', (s, c) => c.hatched >= 1], ['z2', 'Full Nest', 'Hatch 6 voidlings', (s, c) => c.hatched >= 6], ['z3', 'The Whole Litter', 'Hatch all 12 voidlings', (s, c) => c.hatched >= 12],
  ['u1', 'Bad Luck', 'Break a curse', (s, c) => c.cursed >= 1], ['u2', 'Exorcist', 'Break 15 curse tiers', (s, c) => c.cursed >= 15], ['u3', 'Unhexed', 'Break all 50 curse tiers', (s, c) => c.cursed >= 50],
  ['x1', 'Food Critic', 'Earn 50 menu stars', (s, c) => c.stars >= 50], ['x2', 'Gourmet', 'Earn 200 menu stars', (s, c) => c.stars >= 200], ['x3', 'Ate the Menu', 'Earn all 360 menu stars', (s, c) => c.stars >= 360],
  ['t1', 'Regular', 'Play for 10 hours', s => s.t >= 36e3], ['t2', 'Part-Time Job', 'Play for 100 hours', s => s.t >= 36e4],
];
export const STARS = [10, 150, 2e3, 2.5e4, 3e5];
