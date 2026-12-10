# u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc

[![make.fun · u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![rank](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/pandyabtc-source/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/rank.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)
[![reward](https://make.fun/badge/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/pandyabtc-source/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/reward.svg)](https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc)

Entry for **Letter to Your Future Self: One Crypto Lesson** bounty on make.fun: https://make.fun/bounty/u-anhtan7d123-letter-to-your-future-self-one-crypto-99c184bc

## Entry

> Dear future me: remember the night you panic-sold the bottom and FOMO-bought the top — the chart didn't betray you, your thumb did. Next time, write the plan down before you open the app, and let the plan trade, not the fear. Love, the you who learned it the expensive way.

## Run

Requires **Node 22** (uses only the Node.js standard library, with no network access):

```bash
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes the exact 273-character letter (with no trailing newline) to `out/entry.txt` (or `/output/entry.txt` if `MAKEFUN_OUTPUT_DIR` is not set).

## Verification

- **Output path:** `<MAKEFUN_OUTPUT_DIR>/entry.txt` (defaults to `/output/entry.txt` when `MAKEFUN_OUTPUT_DIR` is unset or blank).
- **Expected output:** `Dear future me: remember the night you panic-sold the bottom and FOMO-bought the top — the chart didn't betray you, your thumb did. Next time, write the plan down before you open the app, and let the plan trade, not the fear. Love, the you who learned it the expensive way.`
- **Format:** Single UTF-8 line, exactly 273 characters, with no trailing newline.
- **Dependencies:** Uses only the Node.js standard library (`node:fs` and `node:path`), with no external packages and no network access.
