// BeigeBoard, the people: who the regulars are, what they always say, the pinned thread, the home pages and the guestbook. The threads are in threads.js
import RAW from './threads.js';

// One letter each: name, title, posts, color, signature, how long they have been here, what they say when somebody pokes their picture
const U = (n, r, p, c, sig, since, poke) => ({ n, r, p, c, sig, since, poke });
export const USERS = {
  k: U('kev99', 'Elite (says who)', 2914, '#7dff6b', '~*~ KEV WAS HERE ~*~', '1999', ['bro', 'stop', 'i can do this all day. i have no school. ok i have school', 'my dog does this too', 'im telling lim']),
  m: U('mod_lim', 'Moderator', 4096, '#ffd23f', 'Rule 1: be kind. Rule 2: see rule 1.', '1998', ['Yes? - Lim', 'Please do not touch the moderator. - Lim', 'I have a button for this. - Lim', 'Noodles?', 'Patience is also a finger. - Lim']),
  b: U('beige4life', 'Beige Council', 1996, '#ecd9a6', 'beige is not a color. it is a place to rest.', '1998', ['That was gentle.', 'It is not an empty picture. It is beige.', 'Look at it for a while.', 'You are getting it.', 'Mm.']),
  a: U('karen.a', 'Accounting', 365, '#9fd0ff', 'This signature was approved on form 12.', '1998', ['Please advise.', 'I have written that down.', 'Touching is form 31.', 'That is my good side.', 'Regards, Karen']),
  f: U('fan_fan', 'Big Fan', 1200, '#6ff0ff', '(+) whirr (+)', '1999', ['whoosh', 'wheee', 'faster!!', 'you can feel the draft right', 'do the other side']),
  t: U('actually_ted', 'Expert', 9999, '#ff9d5c', 'Actually, this is not a signature.', '1998', ['Actually, ow.', 'That is not how you do it.', 'Technically you touched glass.', 'I have a folder about you.', 'Fine. Once more.']),
  d: U('dale_van', 'Vendor', 404, '#ff7f66', 'NO REFUNDS. NO RECEIPTS. NO EYE CONTACT', '1998', ['u break it u bought it', 'that was 2 dollars', 'honk', 'its a good van', 'dont look in the back']),
  D: U('LOUD_DOUG', 'Sorry', 711, '#ffe14a', 'CAPS LOCK IS STUCK. NOT ANGRY.', '1999', ['OH. HELLO.', 'THAT TICKLES.', 'I AM VERY SOFT.', 'SORRY, WAS I IN THE WAY', 'YOU ARE NICE']),
  p: U('late_pete', 'Soon', 72, '#c3a8ff', 'sent from last week', '1999', ['...', '...', '...', 'ow (about the first one)', 'did somebody poke me on tuesday']),
  n: U('nobody', '', 9, '#d3d3e6', '', '1996', ['hello', 'that is my picture. there is no picture', 'warm finger', 'again', 'i felt every one']),
  r: U('ruth', 'Somebody\'s Grandma', 28, '#ff9ec4', '', '1998', ['Hello, dear.', 'Is this thing on?', 'You look thin.', 'Oh! Cold hands.', 'Have you eaten?']),
  h: U('harold_at_sea', 'Long Distance', 3, '#8fe3c8', '. . . / . . .', '1998', ['Ahoy.', 'Reading you loud and clear.', 'Over.', 'The sea is flat today.', 'Over and out. No, wait.']),
  s: U('mrs_finch', 'Teacher', 1, '#ffffff', 'Sit up straight.', '1998', ['Hands to yourself.', 'I can see you.', 'Is that gum?', 'Thank you for asking first.', 'Very good. Now stop.']),
  g: U('guest', 'Just Looking', 0, '#8f8fb0', '', 'today', ['who, me', 'i am only looking', 'is this the soup forum', 'sorry, wrong page', 'bye']),
  x: U('troll', 'Banned Soon', 1, '#ff4d5e', '', 'today', ['HA', 'u mad', 'cant touch this', 'reported', 'my cousin owns the internet']),
  u: U('user', '', 0, '#ffffff', '', 'today', ['That is you.', 'Still you.', 'You look good today.', 'Stop poking yourself.', 'People are watching.']),
};

// What the player gets for writing. posts needed, title, package, a spare sticker
export const RANKED = [[0, 'Lurker'], [1, 'Newbie'], [4, 'Talker', 0], [10, 'Regular', 1], [20, 'Fixture', 1], [34, 'Old Hand', 2], [50, 'Moderator', 2, 1], [90, 'Legend', 3], [150, 'Part of the Furniture', 3, 1]];
export const SIGS = ['', 'hello from the desk', 'my pc is warmer than yours', '>( )> this is a fish', 'I have read rule 1.', 'Sent from under the desk', 'est. 1996, four dollars', 'mrrp'];


// Turns threads.js into objects. Anything odd in there shows up in tests/forum.mjs
function read(raw) {
  const out = []; for (const blk of raw.trim().split(/\n\s*\n/)) {
    const L = blk.split('\n').map(l => l.trim()).filter(Boolean), [, id, kind, who, ...fl] = L[0].split(' '), q = { id, kind, who, ti: L[1].split('|'), op: L[2].split('|'), re: [], an: [], po: null, on: null, when: null, gift: null, x: null };
    for (const f of fl) if (f.startsWith('when=')) q.when = f.slice(5); else if (f.startsWith('x=')) q.x = f.slice(2); else if (f[0] === '@') q.gift = f.slice(1); else q.on = f.replace(/^if=\w+:/, '');
    for (const l of L.slice(3)) if (l[0] === '>') { const [t, ...r] = l.slice(1).split(' = ').map(z => z.trim()); q.an.push([t, r.map(z => [z[0], z.slice(2).split('|')])]); } else if (l[0] === '?') q.po = l.slice(1).trim().split('|'); else { const m = /^([+!]*)(\w):(.*)$/.exec(l); q.re.push({ w: m[2], x: m[3].split('|'), must: m[1].includes('!'), after: m[1].includes('+') }); }
    q.need = [...new Set((blk.match(/\{(?:a |A )?\w+\}/g) || []).map(m => m.replace(/^\{(a |A )?|\}$/g, '').toLowerCase()))].filter(k => k !== 'time'); out.push(q);
  } return out;
}
export const THREADS = read(RAW), POST = Object.fromEntries(THREADS.map(q => [q.id, q]));

// What the regulars say when they have nothing to say about it. late_pete always answers something from before: {then} is an older title
export const TICS = {
  p: ['sorry just saw this. congrats on "{then}"!!', 'is this about "{then}"? because i have thoughts', 'im still on "{then}". dont spoil it', 'ok i read "{then}" now. wow. ok. what a week', 'hi everybody. good point about "{then}". who made it', 'took me a while but i agree with "{then}"', 'first. on "{then}" i mean', 'about "{then}": yes. three days ago. but yes'],
  n: ['i read it twice', 'i like it when you all talk at once', 'this one goes in the good folder', 'you are all up late', 'yes', 'i was here the whole time', 'it is warm in this thread', 'i am saving this'],
  D: ['I AGREE WITH EVERYBODY.', 'WHAT A NICE THREAD. SORRY.', 'I READ THIS OUT LOUD. EVEN LOUDER.', 'HAVE A GOOD DAY ALL OF YOU.', 'I HAVE NOTHING TO ADD. I ONLY WANTED TO BE HERE.', 'MY NEIGHBOR SAYS HELLO THROUGH THE WALL.'],
  f: ['more fans would help. in general', 'whoosh', 'is there a draft in this thread', 'everything here could be solved with air', 'i am reading this with the window open', 'hhhhhhHHHHhhhh (that was my fan. he agrees)'],
  t: ['Actually, I said that first.', 'Actually, no.', 'Actually, that is only mostly wrong.', 'I will put this in the folder.', 'Source?', 'Actually, I looked it up, and I do not want to talk about it.'],
  b: ['Mm.', 'This thread has a nice tone. About sand.', 'I read this in a quiet room.', 'Beige would have solved this.', 'Let it rest for a while.', 'I nodded.'],
  m: ['Good. Next. - Lim', 'I am watching this thread. I am also cooking. - Lim', 'Less typing, more tea. - Lim', 'Everybody is right for one minute. - Lim', 'This stays open. - Lim', 'Wise words above. Not all of them. - Lim'],
  a: ['Noted. Regards, Karen', 'Is there a receipt? Regards, Karen', 'I have filed this under miscellaneous. Miscellaneous is full. Regards, Karen', 'Please keep it to one page. Regards, Karen', 'I read this during a meeting. Regards, Karen', 'Approved. Regards, Karen'],
  k: ['lol', 'bro', 'this is the best thread', 'im showing this to biscuit', 'brb dinner', 'ok back. what did i miss'],
  d: ['anybody need tires', 'i know a guy', 'this thread is for sale', 'who wants a deal. any deal', 'im parked outside this thread', '2 dollars'],
};
// How a thread ends when Lim has had enough of it
export const LOCKS = ['Locked. Everybody was right. - Lim', 'Locked. The noodles are ready. - Lim', 'Locked. Kevin. - Lim', 'Locked for cleaning. - Lim', 'Locked. It was perfect. Nobody touches it now. - Lim', 'Locked. I need the thread for something else. - Lim', 'Locked. You all need to go outside. - Lim', 'Locked, but in a friendly way. - Lim'];
// What people say when an old thread is pushed back up
export const BUMP = ['m:Please do not bump. - Lim', 'm:This thread was asleep. - Lim', 't:Actually, that is called necromancy.', 'k:BUMP. nice', 'D:OH. HELLO AGAIN, THREAD.', 'p:oh good its still going', 'a:Reopened without a form. Regards, Karen', 'f:it flew back up!! like a leaf!!', 'n:i missed this one', 'd:who dug this up. can i sell it', 'b:It aged well.'];

// The pinned thread. Every part waits for something in the game, and for the player to have read the part before it.
// Whatever somebody here is laughed at for all year has its reason on that one morning.
export const STORY = {
  id: 'story', who: 'k', title: 'who turned on the screens', parts: [
    { posts: ['k:ok serious thread. no jokes pls. lab four. the fire. who was there', 'k:there was smoke in the hall and then ALL the screens went on. thirty of them. they said OUT, LEFT DOOR. so we went out the left door. and i never found out who did that', 't:Actually, a screen can not turn itself on.', 'k:ok well these did', 'k:so nobody remembers?', 'n:i do', 'k:very funny. whoever made that account', 'm:I pin this. Some questions need time. - Lim'] },
    { posts: ['D:I WAS THERE. SEAT 22. THIS IS THE KEYBOARD FROM THAT MORNING. IT GOT SO HOT THAT THE CAPS LOCK MELTED.', 'k:DOUG. thats why??', 'D:I COULD GET A NEW ONE. BUT IT CAME OUT WITH ME.', 'f:seat 9. you could not see anything. and then all the fans in the room started at once. all of them in the same direction. the smoke went right. so we could go left', 'f:people ask me why fans', 'n:they were good fans'] },
    { posts: ['b:Seat 3. I could not see my own hands. I held on to the case in front of me. It was warm and it did not move. It was beige. That is all. That is the whole reason.', 'k:i thought u just liked the color', 'b:I do. Now you know since when.', 't:Actually, the left door was locked. It was always locked. I had complained about it in writing. Twice.', 'k:it was open tho', 't:I know. I have thought about that a lot.'] },
    { posts: ['p:sorry for the delay. i was late that day too. i was still outside on the grass', 'p:i looked at my watch, because i was late. 10:41. and every window in lab four lit up at once. i thought it was a party', 'p:then you all came running out. and the alarm rang at 10:46', 'k:so somebody was faster than the alarm', 'a:I have the paperwork, because I always have the paperwork. The alarm had been broken since March. Nobody tried to fix it. Regards, Karen', 'n:i could not reach it. it needed a ladder', 'k:dude not now'] },
    { posts: ['a:Thirty computers are on the list. For twenty-nine of them there is a time when they were switched on that day. For one there is not. It had been on all night. Regards, Karen', 'k:which one', 'a:Row four, by the window. There is a remark. "Name carved into the case." Regards, Karen', 'k:thats my seat', 'k:thats MY one', 'd:hold on. KEV on the side? i sold that one. 4 dollars', 'd:to user'], an: [['It is right here. It is warm. Your name is still on it.', ['k:tell it i said hi. just tell it', 'n:hi, kev']], ['I always knew it was worth more than four dollars.', ['d:yeah. yeah me too actually', 'k:is my name still on it']], ['It says hi. It also says you still owe it a fort.', ['k:how do u know about the fort', 'n:it was a good fort']]] },
    { posts: ['s:Hello, everyone. This is Mrs. Finch. I had lab four that morning. I lost my password for a very long time. I have now read every page.', 's:Kevin, no carving. The rest of you, sit up straight.', 'D:GOOD MORNING MRS. FINCH', 'k:good morning mrs finch', 'b:Good morning, Mrs. Finch.', 'f:good morning mrs finch!!', 's:You thanked me for years, all of you. I never touched a key. I was in the back counting heads, and I could not see a single one.', 's:Then there was a line on my screen. I have not told anybody. It said: is everybody out', 's:I counted again. Twenty-nine, and Pete on the grass. I typed yes. And it wrote: and you?', 's:So I went, too. By the left door.', 's:That is why there is a rule four.', 'p:good morning mrs finch'] },
    { posts: ['a:I have put it all in one table. Regards, Karen', 'a:Who turned on the screens? Nobody. Who opened the left door? Nobody. Who turned the fans? Nobody. Regards, Karen', 'm:Who sits at computer 9? Nobody. - Lim', 'r:Who finished my letter? Nobody did, dear. Love, Ruth', 'a:Who draws a window every Friday, for an office that has none? Nobody. Regards, Karen', 'k:who left the light on in my fort', 'k:oh', 'k:OH', 't:Actually... no. I have nothing. She is right.', 'D:_hello nobody', 'D:_oh. it came loose', 'n:hello', 'n:everybody was out. i counted twice', 'k:it was u. the whole time', 'n:it was a good room. i liked all of you. nobody ever asked who did it, so i thought that was my name', 'y:mod_lim has changed the rank of nobody to: Somebody'], an: [['Thank you. For the screens, and for everything since.', ['n:you are welcome, user. you check on me every day. that is also a kind of left door', 'm:Usually I lock a thread when it is finished. Nobody locks this one. - Lim', 'n:it stays open']], ['Best four dollars anybody ever spent.', ['d:i want it on record that i sold it to the right guy', 'n:you did, dale', 'm:Usually I lock a thread when it is finished. Nobody locks this one. - Lim', 'n:it stays open']], ['Mrrp.', ['n:he is on me right now. i turned the fan down. it costs four percent. worth it', 'r:He always knew, dear. Love, Ruth', 'm:Usually I lock a thread when it is finished. Nobody locks this one. - Lim', 'n:it stays open']]] },
    { posts: ['n:i am going to rest for a while. it is all computed. it was mostly heat', 'n:and you, coming back to check', 'D:_sleep well', 'k:gn. left the light on for u', 'b:Rest. You were always the right color.', 's:Very good. Class dismissed.', 'm:The board stays on. Somebody might wake up and want company. - Lim'] },
    { posts: ['n:good morning', 'k:U WOKE UP', 'n:i had a dream. there was a window in it. it was open', 'D:_good morning, somebody', 'r:There you are, dear. Have you eaten? Love, Ruth', 'n:a little electricity', 'm:Tea for everybody. - Lim'] },
  ],
};

// The home pages of the web ring
export const PAGES = {
  ruth: { name: 'Heatsink\'s Corner', url: '~ruth/heatsink.html', by: 'r', bg: '#1c0a1e', c: '#ff9ec4', hi: '#ffe0f0' },
  kev: { name: 'KEVS PAGE', url: '~kev99/index2_new_FINAL.html', by: 'k', bg: '#0c1408', c: '#7dff6b', hi: '#ffe14a' },
  lim: { name: 'Lim Net Cafe', url: '~lim/cafe.html', by: 'm', bg: '#170f06', c: '#ffd23f', hi: '#fff3cf' },
  dog: { name: 'The Shrine of BISCUIT', url: '~kev99/biscuit/', by: 'k', bg: '#0e0a1c', c: '#ffb547', hi: '#fff3cf' },
  none: { name: '', url: '~nobody/', by: 'n', bg: '#040408', c: '#d3d3e6', hi: '#ffffff' },
};
export const RING = ['ruth', 'kev', 'lim', 'dog', 'none'];
export const RUTH = { facts: ['He is nine, or eleven.', 'He was only going to stay for one hour.', 'He likes: warm things, my chair, your computer.', 'He dislikes: Mondays, the vacuum, being told.', 'He has never caught a mouse. He has two on his list.'], purr: ['prrrrr', 'mrrp', 'prrrrrrt', 'more', 'prrr. prrr.'] };
export const KEV = { news: ['12-02: added a background', '12-03: removed the background', '12-04: background is back. sorry', '12-09: new dog pic (same dog)'], links: ['my dog (he has his OWN page)', 'cheats for users pc (free)', 'my homework (do not click)'], cheats: ['1. tap it on the beat', '2. put the loud card next to the other loud card', '3. let the cat stay', '4. there is no 4. i ran out of cheats'], homework: ['dear mrs finch. my dog did not eat it.', 'the computer did it, and it was all right,', 'and then i felt bad and did it myself,', 'and it was all wrong. love kev'] };
export const LIM = { prices: [['One hour', '$2'], ['Noodles', '$3'], ['Noodles, silent', '$4'], ['Crying near the keyboard', 'free'], ['Computer 9', 'taken']], top: [['1.', 'PC9', '99,999'], ['2.', 'PC9', '99,998'], ['3.', 'PC9', '99,997'], ['4.', 'LIM', '12']], cam: ['It is moving again. - Lim', 'The chair is empty. I dust it every day. - Lim', 'It likes the calendar. - Lim'] };
export const DOGSAY = ['Here lives BISCUIT. Best dog 1997 to now.', 'He knows: sit, sit again, and the password.', 'Light a candle for him. He does not know why. He is happy anyway.'];
export const NONE = ['this page is empty', 'nobody lives here', 'hello, user.', 'you can stay. there is a chair', 'i drew this. it is not finished'];
// The guestbook
export const GUESTS = [['a passing printer', 'PC LOAD LETTER. Nice page though.'], ['guest_12', 'is this the soup forum'], ['Grandma Ida', 'I am looking for my spoons.'], ['the number 7', 'told you'], ['guest_40', 'came here by accident in 1998. can not find the exit. it is nice here'], ['a paper clip', 'It looks like you are signing a guestbook. Would you like help?'], ['a different Kevin', 'wrong kevin sorry'], ['computer 9', 'gg'], ['guest_77', 'good background. my eyes hurt. good background'], ['harold_at_sea', 'Passing by at eleven knots. Lovely lights. Over.'], ['The Elevator', 'Going up.'], ['guest_3', 'i also have a van'], ['a very small mouse', 'squeak (translated: nice cheese)'], ['Visitor 999,999', 'NOOOOO'], ['the router', 'one of my lights is worried. it is about you. it likes you']];
export const SIGN = ['Hello. I am the one with the beige PC. Thank you for having me.', 'user was here. It got warmer. You are welcome.', 'I came in through the window. The window was a drawing.'];
// Runs across the top of the board
export const MARQUEE = ['WELCOME TO BEIGEBOARD', 'the second biggest board about beige', 'NO SHOUTING (except Doug)', 'best viewed at night, with one lamp', 'page last updated by nobody', 'do not feed the troll. feed the cat', 'today only: every day', 'Dale is not allowed to sell the forum', 'this line has been under construction since 1998'];
export const BADGES = [['BEIGE', 'NOW!', '#ecd9a6', '#2a2210'], ['GET', 'A FAN', '#6ff0ff', '#06262c'], ['MADE WITH', 'A MOUSE', '#ff9ec4', '#2c0a1c'], ['NO', 'FRAMES', '#7dff6b', '#0a2408'], ['CAT', 'APPROVED', '#ffb547', '#2c1a04'], ['POWERED BY', 'NOODLES', '#ffd23f', '#2c2204']];
// What the regulars are up to, in "online now"
export const DOING = { k: 'is not doing homework', m: 'is making noodles', b: 'is looking at a wall', a: 'is filing this', f: 'is standing in the wind', t: 'is typing "actually"', d: 'is parked outside', D: 'is whispering, he says', p: 'has been here since Tuesday', r: 'is looking for the any key', h: 'is at sea', s: 'is watching', n: 'is here' };
// What the browser says while it is busy, and when somebody taps it for no reason
export const STATUS = ['Asking nobody for it', 'Unrolling the page', 'Waiting for the wire', 'Counting the stars', 'Page is in the mail', 'One letter at a time', 'Warming up the font', 'Almost. Not quite. Now', 'It is 1998. Be patient', 'Downloading more beige'];
// Now and then somebody in the same house picks up the phone
export const GRAN = ['ruth: Hello? Who is whistling? Love, Ruth', 'ruth: I only want to call the library, dear.', 'ruth: Is this the fax again? Good evening, fax.'];

// Does p have every name and number that thread q talks about?
export const knows = (q, p) => q.need.every(k => (typeof p[k] === 'string' && p[k] !== '') || (typeof p[k] === 'number' && isFinite(p[k])));
// Whatever a save from another version brings along and this one has never heard of is left out, and so is a thread that would have a hole in it
const own = (T, k) => Object.prototype.hasOwnProperty.call(T, k), num = x => typeof x === 'number' && isFinite(x);
export function tidy(f) {
  f.th = f.th.filter(h => h && own(POST, h.i) && num(h.s) && num(h.t) && (!h.a || (Array.isArray(h.a) && POST[h.i].an[h.a[0]]))).slice(0, 24); for (const h of f.th) { if (!h.p || typeof h.p !== 'object') h.p = {}; if (typeof h.p.then !== 'string') delete h.p.then; if (!num(h.n)) h.n = 0; } f.th = f.th.filter(h => knows(POST[h.i], h.p));
  f.st = f.st.filter(num).slice(0, STORY.parts.length); for (const k in f.sa) { const P = STORY.parts[k]; if (!P || !P.an || !Array.isArray(f.sa[k]) || !P.an[f.sa[k][0]]) delete f.sa[k]; }
  for (const k in f.u) if (!own(POST, k) || !num(f.u[k])) delete f.u[k]; if (f.d && !Array.isArray(f.d)) f.d = null; if (!num(f.day)) f.day = 0; if (f.gb && !SIGN[f.gb[0]]) f.gb = null; if (!SIGS[f.me[1]]) f.me[1] = 0;
}
