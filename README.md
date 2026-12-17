# The 3-Minute Barista Cold Brew Concentrate Formula

[![make.fun · u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/sura19/coldbrew-entry/rank.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/sura19/coldbrew-entry/reward.svg)](https://make.fun/bounty/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)

A tiny Node program that writes one home cold brew concentrate recipe
(179 characters, under the 180 cap) to `entry.txt` in the output directory.

The recipe:

> 100g medium-roast coffee, coarse as raw sugar, +500g cold water (1:5) in jar. Stir 10s, cover, fridge 16h. Paper-filter; skip last 30g—sediment is bitterness. Dilute 1:2 over ice.

Why it works:

- **Exact ratio:** 100g coffee to 500g water is a true 1:5 concentrate,
  strong enough to dilute 1:2 over ice without tasting thin.
- **Grind cue anyone can see:** "coarse as raw sugar" needs no grinder dial.
- **Repeatable steep:** 10 seconds of stirring, covered, 16 hours in the
  fridge — same jar, same cup, twice in a row.
- **The anti-bitterness secret:** the last 30g in the jar carries the
  sediment and fine particles that taste bitter and muddy. Skipping that
  final portion (instead of pouring every drop through the paper filter)
  keeps the concentrate clean and sweet.

## Files

| File | Purpose |
| --- | --- |
| `main.ts` | Writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`); validates the 180-character cap and that every required element (grams, grind, steep, dilution, secret) is present. Standard library only, no network. |
| `README.md` | This file. |
| `LICENSE` | MIT license. |

## Run

```sh
node main.ts
# or, with a custom output directory:
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```
