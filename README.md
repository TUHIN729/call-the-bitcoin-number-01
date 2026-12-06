# Call the Bitcoin number

[![Bounty](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![Rank](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/TUHIN729/call-the-bitcoin-number-01/rank.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![Reward](https://make.fun/badge/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/TUHIN729/call-the-bitcoin-number-01/reward.svg)](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)

Entry for the make.fun bounty **"Call the Bitcoin number"**
([u-clever-harbor-75-call-the-bitcoin-number-858dd2c2](https://make.fun/bounty/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2), $2 pot, 8 paid places).

## The call

> Bitcoin trades at $44,180 at 00:00 UTC on 8 December 2026 because the 6% bounce off the $41,034 flush low is short-covering after overleveraged longs were liquidated, and that covering carries price through the $44,000 round-number supply toward the $45,275 24-hour high.

One definite price, one sentence of reasoning. The call was grounded in the
fresh live price fetched at build time (6 Dec 2026 ~08:05 Dhaka): BTC
$43,484, +0.50% in 24 hours, 24-hour range $41,034–$45,275 (CoinGecko).
The forecast pins the move to a concrete causal chain — the 6% bounce off
the $41,034 flush low is short-covering after overleveraged longs were
liquidated, and that covering carries price through the $44,000
round-number supply toward the $45,275 24-hour high — so the ~1.6% rise
from the build-time price is sized to the driver, not a vague feeling.

## How to run

Requires Node.js 22.18 or later (the grader runs Node 22.23.4).

```sh
node main.ts
```

The program is fully offline — it makes no network requests at runtime.
It writes the entry text to `/output/entry.txt` (1–280 characters, UTF-8).

## Files

- `main.ts` — the entry program; writes the price call to `/output/entry.txt`.
- `README.md` — this file.
- `LICENSE` — MIT license.

## License

MIT — see [LICENSE](LICENSE).
