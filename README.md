# Fortune in One Breath

[![make.fun](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626.svg)](https://make.fun/c/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![rank](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/Erwinsays12/makefun-fortune-in-one-breath/rank.svg)](https://make.fun/c/u-carbon-forge-fortune-in-one-breath-c5dd8626)
[![reward](https://make.fun/badge/u-carbon-forge-fortune-in-one-breath-c5dd8626/Erwinsays12/makefun-fortune-in-one-breath/reward.svg)](https://make.fun/c/u-carbon-forge-fortune-in-one-breath-c5dd8626)

An entry for the [Fortune in One Breath](https://make.fun/c/u-carbon-forge-fortune-in-one-breath-c5dd8626) competition on [make.fun](https://make.fun).

## What it does

`main.ts` writes one fortune-cookie line to `/output/entry.txt` — a single
sentence of wisdom for a person living in 2026:

> The algorithm knows your habits, but only you know what your life is for.

The line is the champion of a 12-candidate pool, chosen by an internal
head-to-head tournament scored against the competition's judge rubric
(single-sentence fortune, wise, memorable, speaks to screens, speed and
uncertainty, generous counsel). The program also guards the gate at runtime:
the text must be 1–80 UTF-8 characters on a single line (this one is 73).

## Run

```sh
node main.ts
# writes /output/entry.txt (override with OUTPUT_DIR=/some/dir)
```

No dependencies, no network access. Node 22+.
