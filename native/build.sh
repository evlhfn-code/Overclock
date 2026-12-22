#!/bin/bash
# build.sh <background hex> <output>
# Compiles the iOS shell on Linux with clang and lld. stubs/ only lists the names of the system functions it links to (mkstubs.py writes it).
set -e; out="$(realpath -m "$2")"; cd "$(dirname "$0")"; o="$(mktemp -d)"; trap 'rm -rf "$o"' EXIT; ld="$(command -v ld64.lld || command -v ld64.lld-18)"
clang -target arm64-apple-ios15.0 -fobjc-arc -Oz -Wall -Wno-objc-root-class -Wno-unused-function -ffreestanding -fno-stack-protector -DAPP_BG=$1 -c main.m -o "$o/main.o"
"$ld" -arch arm64 -platform_version ios 15.0 17.5 -syslibroot "$PWD/stubs" -L "$PWD/stubs/usr/lib" -F "$PWD/stubs/System/Library/Frameworks" -lSystem -lobjc -framework CoreFoundation -framework Foundation -framework UIKit -framework WebKit -framework CoreHaptics -dead_strip -adhoc_codesign -headerpad 0x1000 -o "$out" "$o/main.o"
