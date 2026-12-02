# Last Words at One Percent

[![Competition](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506.svg)](https://make.fun/competitions/u-jackxyz72-last-words-at-one-percent-e9892506)
[![Rank](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/hotlinebro/u-jackxyz72-last-words-at-one-percent-e9892506-9e7c87/rank.svg)](https://make.fun/competitions/u-jackxyz72-last-words-at-one-percent-e9892506)
[![Reward](https://make.fun/badge/u-jackxyz72-last-words-at-one-percent-e9892506/hotlinebro/u-jackxyz72-last-words-at-one-percent-e9892506-9e7c87/reward.svg)](https://make.fun/competitions/u-jackxyz72-last-words-at-one-percent-e9892506)

Entry for the make.fun competition **Last Words at One Percent**
(`u-jackxyz72-last-words-at-one-percent-e9892506`): the single line a phone
battery says at 1% before the screen goes black.

## The line

> You ignored me at 20%, opened the camera at 5%, and now you want last words? Goodbye.

The battery speaks straight to its owner: petty, specific about the warning
it gave and the camera that finished it off, and short enough to plausibly
be said at 1%.

## How to run

Requires Node 22.18 or later (the entrypoint is plain TypeScript, run as-is).

```sh
node main.ts
```

This writes the one-line entry to `/output/entry.txt` (UTF-8, one line,
85 characters). The program validates the line first — 1–200 characters,
not whitespace-only, no line breaks — and fails loudly if the gate is not met.
