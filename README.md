# Sell a Comb to a Bald Man in One Line

[![Sell a Comb to a Bald Man in One Line](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![Rank](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/Urdemonlord/sell-comb-bald-man/rank.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)
[![Reward](https://make.fun/badge/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da/Urdemonlord/sell-comb-bald-man/reward.svg)](https://make.fun/bounty/u-azazex-sell-a-comb-to-a-bald-man-in-one-line-f43277da)

One line, up to 199 characters, selling something absurd to the person who needs it least, a candle to the sun:

> One candle, Your Radiance, nine dollars, for the one night a year even you clock out, and darkness finally gets an understudy.

`main.ts` writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). The line is 126 characters, inside the 1-199 gate. Deterministic: fixed string, two runs byte-identical.

Run with Node 22:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Judgment (five candidates, pairwise simulation against the kit's judge brief): see `JUDGMENT.md`.
