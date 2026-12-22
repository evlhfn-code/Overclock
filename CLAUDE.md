# Overclock

An incremental game about a dusty PC, for iPhone. It is one HTML page (own WebGL2 engine, own synth, DOM for the menus) inside a small Objective-C app. It builds on Linux without Xcode. The player signs the `.ipa` with KSign on the phone.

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
sim/balance.sh 300               simulated players: hours until every milestone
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
3. `python3 tests/old_saves.py keep 2.1-build-6` keeps a save of this version for later.
4. Look at the pictures: `tests/pictures.py`, `tests/phones.py se3,p16,pmax,ipad`, `tests/night_pictures.py`.
5. Update `NOTES.md` and commit with `dist/Overclock.ipa`, because that is where the phone downloads it from.

## Where things are

| File in `clock/` | What |
| --- | --- |
| `core.js`, `play.js` | The rules. Heat, money, resets, card layout and Runs in `core.js`. Beat, Flow, charge, packages, jobs, events, levels in `play.js`. Both run in Node without a screen |
| `data.js`, `more.js` | All content: parts, apps, boards, cards, awards, benchmarks. Stickers, pairs, quirks, texts, calls, files, events |
| `main.js` | The game loop, input, what the PC says, the monitor, the tutorial notes |
| `view.js`, `geo.js`, `world.js`, `stage.js` | WebGL scene and shaders, models, things on the board, the live show (Runs, events, fights, the cat) |
| `ui.js`, `box.js`, `phone.js`, `safe.js`, `style.css` | Panels, packages and stickers, the phone, the safe |
| `arcade.js`, `drag.js`, `phish.js`, `night.js` + `shift.js` | Games on the monitor. Night Shift has its rules in `night.js` and its show in `shift.js` |
| `sound.js`, `band.js`, `tapes.js`, `shared/audio.js` | Sound effects and songs, instruments, collectable songs, the synth |
| `cine.js`, `face.js`, `toys.js`, `art.js` | Reset films, the PC's face, sprites, icons and card faces |

## Things that bite

- **All arcade games share one prototype.** A game with the id `x` has `i_x` (start), `t_x(dt)`, `d_x`/`m_x`/`u_x` (touch) and `p_x(c, t)` (paint). Every other method name must be different from those of all the other games.
- **The monitor is a CRT shader and washes out bright areas.** Use dark fills with bright lines and text.
- **The label texture is full at 40 cards.** Card 41 needs a new spot in `labels()` in `art.js`.
- **Balance works on a log scale.** Capped multipliers, even x100, hardly change the time to beat. Permanent ones add up. Run `sim/balance.sh` after touching numbers.
- **Never show a result before its animation.** Money, clock and rewards on screen keep the old value until the Run has played out (`w.old` in `shift.js`).
- **Rewards pay once.** Pay and save in the same step, because the phone can kill the app at any moment (`tests/night_kill.py`).
- **Award ids must be unique**, `tests/content.mjs` checks.

## Writing tests

`tools/gt.py` drives the built page: `step(sec)` moves the game clock without drawing, CSS animations keep running in real time, so wait for those with `t.g.wait_for_timeout`. End scripts for `ev()` with `;0` when the result is not needed. `SET` and `LATE` in `tests/lib.py` jump to the middle and the end of the game. There is usually no GPU: use pixel ratio 1 (`T('clock', 1)`) unless the test takes pictures.
