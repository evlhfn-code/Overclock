# Working notes

## Where it stands

**Version 2.0, build 5** (December 22, 2026). `dist/Overclock.ipa` is built from exactly the source in the first commit of 2.0.

**`dist/Overclock.html`** is the same game as one file for a computer, a Chromebook above all. It came right after build 5, so its source is newer than the one in the `.ipa`: the next build of the app contains the wide layout, the keys and the browser part too, but a phone never shows them.

**Never tested:** a real iPhone and a real Chromebook. Nobody has confirmed yet that it installs and starts, and nobody has judged haptics, sound by ear, heat, battery or frame rate on a device. Everything else below comes from tests in Chromium, in WebKitGTK (Safari's engine) and from simulated players. The first report from a device beats all of them.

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

## On a computer

The page has to work when somebody downloads it, opens it from the Files app and never thinks about it again.

- **Columns** (`wide.js`). Taller than wide, or under 600 pixels: the phone. Under 1060 pixels: monitor and controls on the left, the PC on the right, drawers cover the PC. Above that a third column holds the open drawer beside the PC. Usual Chromebook windows are 1366 x 633, 1536 x 730 and 683 x 633 (half the screen), and browser zoom makes them smaller. Under 560 pixels of height the front of the case (`front.js`) disappears.
- **Pictures that are made for upright** (games on the monitor, films) sit in the middle, the games with their keys and medals beside them.
- **Hands.** `g.by` is what the player used last: `touch`, `mouse`, `pen` or `key`. Texts and prompts follow it. The mouse collects packets by touching them. `K` lists the keys, in a monitor game the keys of that game. `Tab` walks over everything on the screen. Numbers pick whatever a window offers.
- **Hammering.** Space taps the chip and is also the biggest button of a window. Whoever hammers it, or the mouse, must not skip something unread: a window only takes Space after a pause (`g.keys.calm`), a game only starts its next round after one (`arcade.still`), and fast clicks do not close a window that has just opened (`gap` in `shared/ui.js`).
- **Pause.** A monitor game stops, sound included, when the window loses the focus or the list of keys is open (`halt()` in `arcade.js`).
- **Saving** (`web.js`). A page opened as a file shares its storage with every other file on that computer, so a newer version under another name finds the save. Only one tab plays, the newest one. If the browser keeps nothing (a preview, a private window), the game says so and carries the save over a reload in the name of the window. A save travels as a file or as text, also from and to the phone, and gets found in the middle of a mail.
- **Nothing gets lost.** The PC that a loaded save replaced stays under `overclock.before` and can come back once. If the game does not start, the page offers the save as a file, another save, the PC before, or a new start. After a sleeping laptop the game counts the time it missed. `known()` in `core.js` leaves out what this version has never heard of, so a save from a newer version still opens in an older file.
- **Speed.** In a wide window only the PC and the monitor get drawn while the columns rest (`only()` in `draw()`, `view.js`). The quality follows what the computer can do (`seek()` in `shared/gl.js`), phones keep their own rule.
- **Not there:** haptics, because browsers on a computer have none.
- **Cannot be helped:** some schools block pages that are opened from a file. A guest session and a private window forget everything at the end, so there the save file is the only way.

`tests/chromebook.py` plays all of this with real keys and clicks, in four parts: `keys`, `games`, `sizes`, `save`.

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
- **2.0 for a computer** `dist/Overclock.html`: wide layout, mouse, keyboard, save files.
