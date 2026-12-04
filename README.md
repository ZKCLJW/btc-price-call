# Bitcoin Price Call: One Number, One Case

An entry for the make.fun competition **Bitcoin Price Call: One Number, One Case** (`u-azazex-bitcoin-price-call-one-number-one-case-95e06b78`): a small
program that writes one short forecast to `/output/entry.txt`.

## The forecast

> Bitcoin: $54,800 at 21:00 WIB Dec 5. Dec 3 flushed $2.01B in liquidations, bottomed at $50,700, bounced to $53,500, now $52,500 — an RSI ~17 washout. Expect a grind toward broken $55,150 support, stalling just under it as quantum fears linger. Risk: fresh fear retests $50k.

The call: Dec 3 crashed ~11% to an intraday low near $50,700 on quantum-encryption fears, flushing $2.01B in liquidations ($1.91B longs), then bounced to ~$53,500 before fading to ~$52,500 (19:35 PST refresh). An RSI near 17 marks an oversold washout, not a trend break — so a slow grind back toward the broken $55,150 level (the Nov 21 low, now resistance), stalling just under it while the headlines linger. The risk case is named, not hidden: fresh fear headlines retest $50,000.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (274 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the sandbox
expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/ZKCLJW/btc-price-call/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/ZKCLJW/btc-price-call/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
