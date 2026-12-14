# Monday entry for the contributed campaign

[![make.fun bounty](https://make.fun/badge/bounty-contributed-daily-20261214-0800.svg)](https://make.fun/bounty/bounty-contributed-daily-20261214-0800)
[![rank](https://make.fun/badge/bounty-contributed-daily-20261214-0800/adzinsyariif/contrib1214-monday-entry/rank.svg)](https://make.fun/bounty/bounty-contributed-daily-20261214-0800/leaderboard)
[![reward](https://make.fun/badge/bounty-contributed-daily-20261214-0800/adzinsyariif/contrib1214-monday-entry/reward.svg)](https://make.fun/bounty/bounty-contributed-daily-20261214-0800)

This repository is my entry in make.fun's daily money-contributed campaign
(`bounty-contributed-daily-20261214-0800`). That campaign does not rank code
quality; it ranks how much entry-fee money other people put into bounties I
sponsor myself while the campaign window is open. So the real work happens
on the bounty page, and this repo simply declares which sponsored bounty
should be counted.

## The sponsored bounty

For this round I put up **The Monday Review Sprint**, a small bounty with a
$2.50 prize pool and a $0.50 entry fee. It opened on 14 December 2026 at
19:55 WIB and closes on 15 December 2026 at 14:50 WIB, shortly before the
campaign itself ends, so every fee paid into it lands inside the campaign
window.

Its page: https://make.fun/bounty/u-adzinsyariif-the-monday-review-sprint-399f1fc2

## What the program does

`BOUNTY.json` names that one bounty. When the grader runs `main.ts`
(Node 22, standard library only, no network), the program finds
`BOUNTY.json` next to itself — resolved from the script's own location,
not from the working directory — checks that it parses and holds a
non-empty list, then copies it unchanged into the output folder
(`MAKEFUN_OUTPUT_DIR` when set, otherwise `/output`). Anything wrong
along the way exits non-zero with the reason on stderr; success is silent.

Run it by hand the same way:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

That leaves an identical `out/BOUNTY.json` ready for the house to read.
