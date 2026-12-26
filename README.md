# Overclock

An incremental game about a dusty old PC that you push far past what is good for it, for iPhone and for any computer with a browser. Tap the chip on the beat, ride the red without crashing, set off chains of expansion cards, and swap, format and leap your way to a LAN party, and from there a good deal further. It takes 600 to 700 hours. There is a cat.

![Six screens from the game: a Run on the motherboard, two from Night Shift, Phishing under northern lights, a Drag Race at sunset, and the safe with its dial](docs/preview.jpg)

## What is in it

- 40 expansion cards that fire one by one in a Run, with 36 secret pairs to find
- Nine big resets, each with its own film, currency and upgrades, and four small ones in between
- Machines that keep running: a network of your friends' PCs, dreams, clouds to merge, a night sky to light, a clockwork, a fuse box
- 20 boards and 24 benchmarks that fight back
- A phone full of odd jobs, texts and calls from the people who owned this PC before you
- Games on its monitor: Night Shift (a card roguelike about fixing PCs until sunrise), Beat Tape, Drag Race, Phishing, Bug Breaker, Defrag, Long Cable
- Packages, stickers, tapes, story files, a safe to crack, events, and the cat

Everything is drawn and played by the game's own code. It carries no pictures or sound files, only fonts and the app icon.

## Play on a computer or a Chromebook

1. Download [`dist/Overclock.html`](dist/Overclock.html) (the arrow at the top right of that page). It is one file and needs no internet.
2. Open it. On a Chromebook: Files app, Downloads, double-click. It opens as a page in Chrome.

Mouse, trackpad, touch screen and keyboard all work. Press `K` in the game for the list of keys, `F` for full screen.

**Your save.** The browser remembers your PC, and a newer `Overclock.html` finds it again, also when the file has another name. Clearing the browser's data deletes it, and a private window or a guest session never keeps it. So take a save file with you now and then: More, Settings, Save files, Download a save file.

**From the phone to the computer:** on the phone More, Settings, Back up or restore, Copy, and send the text to yourself. On the computer More, Settings, Save files, Copy or paste as text, paste it and press Load. The same works the other way round.

If the file only shows a warning or does not open at all, the school or company that manages the computer blocks pages that are opened from a file. The game cannot do anything about that.

## Play on an iPhone

1. Download [`dist/Overclock.ipa`](dist/Overclock.ipa). It is not signed.
2. Sign and install it with a signing app on the phone, such as KSign. It needs iOS 15 or newer.

Install newer builds over the old one to keep your save. More, then Settings, has a text to back it up.

## Status

Version 3.0, build 7, the same content for the phone and for computers. The length comes from simulated players, nobody has played it through yet. Both pass their tests in Chromium, the app also in Safari's engine. Neither has been confirmed on a real iPhone or a real Chromebook yet.

## Build it yourself

No Mac needed, Linux with Node and Python will do.

```
tools/setup.sh                   once
node tools/build.mjs clock dev   then open build/clock/index.html in a browser
python3 tools/pack.py clock      writes dist/Overclock.ipa
node tools/build.mjs clock html  writes dist/Overclock.html
```

`tools/setup.sh tests` and `python3 tests/run.py` run the tests. [NOTES.md](NOTES.md) has the plan and the balance numbers, [CLAUDE.md](CLAUDE.md) explains how the code is organized.

## Also in here

Voidmunch, a smaller incremental game about a hungry little black hole. It shares the engine and lives in `void/`, ready to install as `dist/Voidmunch.ipa`.

## Credits

The code is under the [MIT license](LICENSE). It uses [break_infinity.js](https://github.com/Patashu/break_infinity.js) for very large numbers. The fonts are Saira Condensed, Saira Extra Condensed, Permanent Marker, VT323, Bagel Fat One and Figtree, each under its own license in [`licenses/`](licenses).
