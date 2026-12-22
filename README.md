# Overclock

An incremental game for iPhone about a dusty old PC that you push far past what is good for it. Tap the chip on the beat, ride the red without crashing, set off chains of expansion cards, and swap, format and leap your way through hundreds of hours. There is a cat.

![Six screens from the game: a Run on the motherboard, two from Night Shift, Phishing under northern lights, a Drag Race at sunset, and the safe with its dial](docs/preview.jpg)

## What is in it

- 40 expansion cards that fire one by one in a Run, with 36 secret pairs to find
- 20 boards, 12 benchmark fights, three reset layers, each with its own little film
- A phone full of odd jobs, texts and calls from the people who owned this PC before you
- Games on its monitor: Night Shift (a card roguelike about fixing PCs until sunrise), Drag Race, Phishing, Bug Breaker, Defrag, Long Cable
- Packages, stickers, tapes, story files, a safe to crack, events, and the cat

Everything is drawn and played by the game's own code. It carries no pictures or sound files, only fonts and the app icon.

## Install

1. Download [`dist/Overclock.ipa`](dist/Overclock.ipa). It is not signed.
2. Sign and install it with a signing app on the phone, such as KSign. It needs iOS 15 or newer.

Install newer builds over the old one to keep your save. More, then Settings, has a code to back it up.

Status: version 2.0, build 5. It passes its tests in Chromium and in Safari's engine on a computer. It has not been confirmed on a real iPhone yet.

## Build it yourself

No Mac needed, Linux with Node and Python will do.

```
tools/setup.sh                   once
node tools/build.mjs clock dev   then open build/clock/index.html in a browser
python3 tools/pack.py clock      writes dist/Overclock.ipa
```

`tools/setup.sh tests` and `python3 tests/run.py` run the tests. [NOTES.md](NOTES.md) has the plan and the balance numbers, [CLAUDE.md](CLAUDE.md) explains how the code is organized.

## Also in here

Voidmunch, a smaller incremental game about a hungry little black hole. It shares the engine and lives in `void/`, ready to install as `dist/Voidmunch.ipa`.

## Credits

The code is under the [MIT license](LICENSE). It uses [break_infinity.js](https://github.com/Patashu/break_infinity.js) for very large numbers. The fonts are Saira Condensed, Saira Extra Condensed, Permanent Marker, VT323, Bagel Fat One and Figtree, each under its own license in [`licenses/`](licenses).
