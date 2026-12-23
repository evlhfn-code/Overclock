# Working notes

## Where it stands

**Version 2.0, build 5** (December 22, 2026). `dist/Overclock.ipa` is built from exactly the source in the first commit of 2.0.

**Never tested:** a real iPhone. Nobody has confirmed yet that it installs and starts, and nobody has judged haptics, sound by ear, heat, battery or frame rate on a phone. Everything else below comes from tests in Chromium, in WebKitGTK (Safari's engine) and from simulated players. The first report from a phone beats all of them.

**Since build 5, not shipped yet:** the game opens muted (`set.hush`, on for everybody). The key on the monitor's edge turns the sound on, it goes quiet again after more than a minute away. `synth.hush()` turns the last knob of the mix, so the song and the beat ring keep running without sound (`tests/muted.py`).

## Next up

1. **Polish audit.** Go through every screen, window, event, fight and film, early, in the middle and late (`tests/pictures.py`, `tests/phones.py`, `tests/night_pictures.py`), and fix whatever looks off: crowded or cut text, things that pop in without a move, weak feedback, dull moments, colors that wash out on the monitor. One known thing: the first songs of the House Mix can peak at 1.08 for an instant (`tests/sound.py`), so the drums or the whole mix could come down a touch.
2. **Build Day.** At a board swap you put the new PC together by hand: thermal paste, screws, memory sticks, cables. Every step is a small, satisfying touch game with sound and haptics. Clean work makes that board stronger, sloppy work never hurts. It can be skipped, and after a few times it is offered instead of forced.
3. **The Room.** Zoom out from the PC to the desk it stands on. It fills up with what you earn: trophies from the fights, the plant, a fish tank with your Phishing catch, the cat's bed, tapes, lights. Everything reacts to a tap, some things do something once a day.
4. **Beat Tape.** A rhythm game in the arcade. The notes come from the game's own songs, so every tape is a level, with a medal for each. The sequencer in `shared/audio.js` already knows every note and beat, and `tests/drag_sync.py` shows how to check that picture and sound stay together.
5. **A forum from the 90s** on the monitor, with regulars who post about what you just did.

## Ideas for later

- Notifications (Run ready, van restocked) and sharing a picture of the biggest Run. Both need a change in `native/main.m`, and a phone to try it on.
- A daily Night Shift with the same shelf for everybody. A harder mode after a sunrise with all six kits.
- A daily repair: the same broken PC for everybody, three minutes, medals.
- Phishing: more species, a boat to upgrade, rare visitors.
- More fights, boards, pairs, rivals, songs. More cards need room in the label texture first.

## The idea behind 2.0

Version 1 gave the hands nothing to do: cards were silent percentages, benchmarks were loading bars, no surprises, no loot, no short goals. Version 2 is built on these:

1. **Beat.** Tap the chip on the music's beat for a Sync streak and crits. Hold to tap by itself, weaker.
2. **Flow.** 0 to 100 with ranks up to Meltdown. Multiplies all data. Heat and close calls feed it, a crash kills it.
3. **Run.** The ring around the chip fills up, then the cards fire one by one in slot order: seconds times multiplier. Every tenth is a Super Run.
4. **Loot.** Packages in five sizes, card finishes, scraps, drinks, skins, tapes, story files. The Borrowed Safe has a dial to crack.
5. **Fights.** Twelve benchmarks, each its own fight. Waiting works too, only slower.
6. **Events.** Fifteen of them, some only in December.
7. **The phone.** Jobs, texts and calls from Dale, Ruth, Kev, Karen, Lim and an unknown number, which is the PC.
8. **Levels.** Each one is a pick of three stickers that stay forever.
9. **The cat.** Naps on the warm chip, bats packets, brings presents, purrs.
10. **Games on the monitor.** Night Shift, Drag Race, Phishing, Bug Breaker, Defrag, Long Cable, Stress Test.

In numbers: 40 cards, 36 secret pairs, 20 boards, 18 board quirks, 12 fights, 38 stickers, 123 awards, 24 story files, 24 calls, 40 texts, 45 kinds of jobs, 24 rivals, 32 species, 10 cables, 14 nightmares, 9 tools, 6 starting kits.

**Night Shift** is a card roguelike that uses the real Run engine with a stand-in core (`Core.prototype.runPlan.call(...)`), so all cards, pairs and stars work in it. A shelf to buy from, 12 slots, Safe, Hot or Red risk, a nightmare every third customer, sunrise at 24, endless after that. It saves between Runs. Fixed nightmares go into the museum, each makes Runs 3% stronger for good.

**Phishing** has weather that follows the real clock in ten-minute slots, bait and cables to buy. What you caught swims through the screensaver.

Games unlock 200 seconds after the first swap, or at the second one.

## Balance

Measured with `sim/balance.sh`, `sim/live.mjs` and `sim/night.mjs`.

| | |
| --- | --- |
| Beat the game, always playing actively | 193 to 235 hours |
| Beat the game, active 30% of the time | 244 to 266 hours, measured before the last four cards |
| First swap | about 10 minutes |
| First format | about 4 hours |
| First leap | about 14 to 18.5 hours |
| Night Shift, careless player | about 5 customers |
| Night Shift, casual player | about 8 customers |
| Night Shift, calculating player | sunrise in about a quarter of the shifts |

The numbers that steer it: `TUNE` and `BENCH` in `clock/core.js` and `clock/data.js`, `TUNE` in `clock/night.js`.

## History

- **1.0** The idle game: heat lever, parts, apps, cards on a board, three reset layers, twelve benchmarks. Its game code is the first commit after the initial one.
- **2.0 build 1** Everything under "The idea behind 2.0" except what follows.
- **2.0 builds 2 to 5** Calls, Super Runs, packet chains, secret pairs, Drag Race, tapes, screensaver, daily list, records, cards that wake up at four stars, history graph, battery saver, Phishing, Night Shift, the safe, sleigh and New Year countdown, four more cards. A window tells players of the first 2.0 build what is new.
