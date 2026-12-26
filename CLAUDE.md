# Overclock

An incremental game about a dusty PC, for iPhone and for computers. It is one HTML page (own WebGL2 engine, own synth, DOM for the menus). On the phone it sits inside a small Objective-C app, which builds on Linux without Xcode, and the player signs the `.ipa` with KSign on the phone. On a computer, a Chromebook above all, the page itself is the game: `dist/Overclock.html`, downloaded and opened as a file.

`NOTES.md` has the state of the game, the plan for the next build, ideas, balance numbers and what has never been tested. Read it before starting on features, and keep it up to date.

## What the game should be

Hundreds of hours to beat. Loud, juicy and funny, with something to do for the hands at every moment. Great visuals, animation, sound, music and haptics, smooth on a phone. New mechanics get explained in the game by a sticky note at the moment they matter. Every reset layer has its own film.

## Commands

```
tools/setup.sh tests             first time on a machine
node tools/build.mjs clock dev   test page in build/clock/index.html
python3 tests/run.py             quick tests, before every commit
python3 tests/run.py all         every test, before a build goes to a phone
python3 tests/films.py           one test alone
npm run lint
python3 tools/pack.py clock      release build, writes dist/Overclock.ipa
node tools/build.mjs clock html  release build for a computer, writes dist/Overclock.html
node tools/run.mjs sim/long.mjs h=1200 a=.4 brief=1   a simulated player beats the whole game: hours until every reset
```

`tools/setup.sh` alone installs only what building takes. `tools/setup.sh all` adds Safari's engine and the compiler for the iOS shell. Without them the tests `safari` and `native_shell` are skipped.

`clock/` is Overclock, `void/` is its small sister game Voidmunch, `shared/` belongs to both.

## Never break these

1. **Old saves must open.** The bundle id stays `app.incremental.overclock`. New save fields get a default in `fresh()` in `clock/core.js`, `merge()` fills them in. Never rename a field or give it a new meaning. `tests/old_saves.py` opens a save from every version that went out.
2. **iOS 15 must work.** esbuild translates syntax, not functions, so nothing newer than Safari 15 (`shared/compat.js`, `tests/old_ios.py`).
3. **The app in `native/prebuilt/` is used as it is.** Nobody can try a change to `native/main.m` without a phone, so change it only for something that needs it, and say so. `python3 tools/pack.py clock --native` compiles it again.
4. **The `.ipa` stays unsigned.** Signing happens on the phone. Do not add signing tools without asking.

## Shipping a build

1. Raise the build number in `VERS` in `tools/pack.py`.
2. `python3 tools/pack.py clock`, then `python3 tests/run.py all` (some of the tests play the packed app).
3. `python3 tests/old_saves.py keep 3.0-build-7` keeps a save of this version for later.
4. Look at the pictures: `tests/pictures.py`, `tests/phones.py se3,p16,pmax,ipad`, `tests/night_pictures.py`.
5. `node tools/build.mjs clock html`, so that the page for computers has the same content.
6. Update `NOTES.md` and commit with `dist/Overclock.ipa` and `dist/Overclock.html`, because that is where they get downloaded from.

## Where things are

| File in `clock/` | What |
| --- | --- |
| `core.js`, `play.js` | The rules. Heat, money, resets, card layout and Runs in `core.js`. Beat, Flow, charge, packages, jobs, events, levels in `play.js`. Both run in Node without a screen |
| `data.js`, `more.js` | All content: parts, apps, boards, cards, awards, benchmarks. Stickers, pairs, quirks, texts, calls, files, events |
| `deep.js`, `deepui.js`, `deepfilm.js` | The long game: rules of the small resets, downloads, metals and the six layers after the leap, their panels, their films. What a save keeps of it is `s.deep` |
| `main.js` | The game loop, input, what the PC says, the monitor, the tutorial notes |
| `view.js`, `geo.js`, `world.js`, `stage.js` | WebGL scene and shaders, models, things on the board, the live show (Runs, events, fights, the cat) |
| `ui.js`, `box.js`, `phone.js`, `safe.js`, `style.css` | Panels, packages and stickers, the phone, the safe |
| `wide.js`, `front.js`, `keys.js`, `web.js` | Only on a computer: the columns, the front of the case, the keyboard, tabs and save files |
| `arcade.js`, `drag.js`, `phish.js`, `night.js` + `shift.js` | Games on the monitor. Night Shift has its rules in `night.js` and its show in `shift.js` |
| `sound.js`, `band.js`, `tapes.js`, `shared/audio.js` | Sound effects and songs, instruments, collectable songs, the synth |
| `cine.js`, `face.js`, `toys.js`, `art.js` | Reset films, the PC's face, sprites, icons and card faces |

## Things that bite

- **All arcade games share one prototype.** A game with the id `x` has `i_x` (start), `t_x(dt)`, `d_x`/`m_x`/`u_x` (touch), `k_x(code, down, repeat)` (keyboard), `h_x(x, y)` (mouse without a button) and `p_x(c, t)` (paint). Every other method name must be different from those of all the other games.
- **There are two layouts.** Upright is the phone. In a window wider than tall the PC only gets a part of the screen: use `world.x0`, `x1`, `cx`, `zw`, `y0`, `y1` instead of `w.W` and `w.H`, and `ui.over` (a drawer covers the PC) instead of `ui.tab`. On the phone they mean the same.
- **Everything needs a mouse and a key.** `ui.open` or a new window with `.btns` gets Enter, Esc and the numbers by itself (`win()` in `keys.js`), anything else must be added there. Texts that say TAP go through `arcade.hand()`.
- **Space gets hammered.** What reacts to Space or Enter asks `g.keys.calm` first, in a monitor game `this.still`. Otherwise people skip what they have not read.
- **A wide window only draws what moves**, the PC's part and the monitor. Something new that moves further out needs a place in `pc()` in `draw()` (`view.js`). `python3 tests/chromebook.py sizes` compares the pictures.
- **Saves travel between versions.** A new field that names content (a card, a person, a skin) also belongs into `known()` in `core.js`.
- **The monitor is a CRT shader and washes out bright areas.** Use dark fills with bright lines and text.
- **The label texture is full at 40 cards.** Card 41 needs a new spot in `labels()` in `art.js`.
- **Balance works on a log scale.** Capped multipliers, even x100, hardly change the time to beat. Permanent ones add up. Anything that adds to the exponent of all data (`^`) counts far more than any ×, and exponents must never multiply each other. Run `sim/long.mjs` with a few seeds and shares after touching numbers. It should say 600 to 700 hours.
- **A × in an effect list is a number, so it ends at 1e308.** Bigger ones go in as zeros with `E.addLog` (`BOON` in `deep.js`).
- **Benchmarks 13 to 24 use the fights of the first twelve** (`AGAIN` in `stage.js`).
- **Never show a result before its animation.** Money, clock and rewards on screen keep the old value until the Run has played out (`w.old` in `shift.js`).
- **Rewards pay once.** Pay and save in the same step, because the phone can kill the app at any moment (`tests/night_kill.py`).
- **Award ids must be unique**, `tests/content.mjs` checks.

## Writing tests

`tools/gt.py` drives the built page: `step(sec)` moves the game clock without drawing, CSS animations keep running in real time, so wait for those with `t.g.wait_for_timeout`. End scripts for `ev()` with `;0` when the result is not needed. `SET` and `LATE` in `tests/lib.py` jump to the middle and the end of the game. There is usually no GPU: use pixel ratio 1 (`T('clock', 1)`) unless the test takes pictures.
