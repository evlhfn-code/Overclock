# Working notes

## Where it stands

**Version 3.0, build 7** (December 26, 2026), the long game. `dist/Overclock.ipa` and `dist/Overclock.html` come from the same source and have the same content. Build 6 (Build Day, the Room, Beat Tape, the forum) was only ever published as the page for computers, so for a phone it is new in this build, too.

**Never tested:** a real iPhone and a real Chromebook. Nobody has confirmed yet that it installs and starts, and nobody has judged haptics, sound by ear, heat, battery or frame rate on a device. Everything else below comes from tests in Chromium, in WebKitGTK (Safari's engine) and from simulated players. The first report from a device beats all of them.

The game opens muted (`set.hush`, on for everybody). The key on the monitor's edge turns the sound on, it goes quiet again after more than a minute away. `synth.hush()` turns the last knob of the mix, so the song and the beat ring keep running without sound (`tests/muted.py`).

## The long game (3.0)

A player finished every upgrade of build 5 in an hour and wrote: "make it like revo idle where there is always something to grind for". So 3.0 is built like Revolution Idle: small resets inside big resets inside bigger ones, and nothing is ever full. All rules are in `clock/deep.js`, the panels in `clock/deepui.js`, the films in `clock/deepfilm.js`, the bot that plays all of it in `sim/long.mjs`.

1. **No last level.** Parts and programs cost more in a curve that gets steeper after 400 and 2,000 levels (`bulkQ`). The best level ever gives a metal, which stays through everything: parts 8% stronger, programs ×3.
2. **Small resets.** Overvolt (every few minutes, resets the parts), Flash (Silicon and chips), Recompile (Kernels), Entangle (Qubits). Several steps at once when there is enough. The count goes to zero with the next bigger reset, the rewards in `FEATS` stay.
3. **Six layers after the leap**, each with a currency, upgrades without a limit, a film and a machine: LAN party (a network that makes itself), Mind (dreams: go as deep as you can while everything is squeezed), Cloud (merge clouds by hand), Sky (light 67 stars, visit 8 broken universes), Time (eight wheels), Plug (nine fuses). Rewards at 1, 2, 3, 4, 6 and 10 resets are always the same kind: the machine opens, the layer below spends by itself, its machine survives, it resets by itself, 1% a second, it no longer resets anything.
4. **Power.** Every machine adds to the exponent of all data. They add up and do not multiply, because everything feeds back into everything and multiplied exponents run away within a few resets.
5. **Machines get better with age** (`ripe()`), on the real clock. Without it every layer ended in a flat stretch where 5% more data took 30% more time, so the length depended wildly on how somebody played. With it an idle and a very active player finish within a few percent of each other.
6. **Downloads** run on the real clock, also past the offline limit.
7. **Always a next thing.** The strip on the case and its list (`goals()` in `deepui.js`), dark keys that fill up for layers that are not there yet.
8. **Twelve more benchmarks.** "Itself" is the old ending and opens the Mind now. The last one is "You" at 1e1,000,000 data.

## Next up

1. A player who reports how the first evening feels, and when the first LAN party really happens. The bot says 13 to 17 hours.
2. More on the PC itself that shows which layers were reached. So far there is only something in the air (`air()` in `main.js`): packets from friends, pink dust, rain, falling stars, a tick, sparks.
3. Songs for the layers. The panels are silent apart from their sounds.
4. Forum threads that know about the network, the dreams and the universes. Texts and calls do already.
5. `tests/build_day.py` counts on a slow machine: some of its waits run on the game's clock while Build Day looks at the real one, so on a fast computer the part with the mouse fails. It failed the same way before 3.0.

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

In numbers: 40 cards, 36 secret pairs, 20 boards, 18 board quirks, 24 benchmarks with 12 kinds of fights, 9 big resets with a film each, 4 small resets, 6 machines, 16 downloads, 10 constellations, 8 broken universes, 38 stickers, 201 awards, 24 story files, 32 calls, 68 texts, 45 kinds of jobs, 24 rivals, 32 species, 10 cables, 14 nightmares, 9 tools, 6 starting kits.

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

Measured with `sim/long.mjs`, `sim/live.mjs` and `sim/night.mjs`. `node tools/run.mjs sim/long.mjs h=1200 a=.4 s=1 brief=1` plays one whole game in about a minute (a: share of the time spent playing, s: seed) and prints when every reset happened. With `tune=1` it finds the thresholds that put every layer at the hours in `GOAL`.

These hours come from a bot. It buys sensibly but it does not think, so a clever player can be faster, and somebody who forgets to reset is slower.

| | |
| --- | --- |
| Beat the game ("You", 1e1,000,000), always playing actively | about 610 hours |
| Beat the game, active 35% of the time | 633 and 650 hours |
| Beat the game, active 10% of the time | about 636 hours |
| First Overvolt, first swap | 4 and 12 minutes |
| First Flash, first format | half an hour, about an hour and a half |
| First leap | 2 to 5 hours |
| LAN party, Mind, Cloud | about 15, 45 and 102 hours |
| Sky, Time, Plug | about 188, 310 and 475 hours |
| Longest time without anything new (rewards, metals, stars, fuses, universes, benchmarks) | 6 to 15 hours, after the first 250 hours |
| Night Shift, careless player | about 5 customers |
| Night Shift, casual player | about 8 customers |
| Night Shift, calculating player | sunrise in about a quarter of the shifts |

The numbers that steer it: `DT` in `clock/deep.js` (T: zeros of data a layer asks for, E and q: how much its machine adds to the power, H: how fast it ages), `TUNE` and `BENCH` in `clock/core.js` and `clock/data.js`, `TUNE` in `clock/night.js`.

## History

- **1.0** The idle game: heat lever, parts, apps, cards on a board, three reset layers, twelve benchmarks. Its game code is the first commit after the initial one.
- **2.0 build 1** Everything under "The idea behind 2.0" except what follows.
- **2.0 builds 2 to 5** Calls, Super Runs, packet chains, secret pairs, Drag Race, tapes, screensaver, daily list, records, cards that wake up at four stars, history graph, battery saver, Phishing, Night Shift, the safe, sleigh and New Year countdown, four more cards. A window tells players of the first 2.0 build what is new.
- **2.0 for a computer** `dist/Overclock.html`: wide layout, mouse, keyboard, save files.
- **2.1 build 6** Build Day, the Room, Beat Tape, the forum BeigeBoard, about fifty repairs. Only as `dist/Overclock.html`.
- **3.0 build 7** The long game, see above. The game opens muted.
