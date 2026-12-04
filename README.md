# bitcoin-price-call-20261205

[![make.fun · u-azazex-bitcoin-price-call-one-number-one-case-95e06b78](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/katsumitasachiko-afk/bitcoin-price-call-20261205/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/katsumitasachiko-afk/bitcoin-price-call-20261205/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

A BTC/USD call of **$49,300 for 21:00 WIB (14:00 UTC), 5 December 2026**. The forecast is **258 Unicode code points**, excluding its required final LF:

> BTC/USD $49,300 at 21:00 WIB (14:00 UTC), 5 Dec 2026. Coinbase is down 4.1% in 24h; the break of $50,001 after a $52,686 rebound points to a retest of $49,284, rounded to $49,300. Reclaiming $50,001 voids it, but falling hourly highs keep sellers in control.

The entry is the single line in [forecast.txt](forecast.txt). [RESEARCH.md](RESEARCH.md) records the current Coinbase exchange price of $49,620.04 observed around 4 December 18:15 UTC / 5 December 01:15 WIB, the sources, the target-hour confirmation, and the reasoning behind the call.

## Run it

```sh
node main.ts
```

Requires Node.js 22.18 or newer. The entry uses Node built-ins and runs without dependencies or network access. It always writes the exact `forecast.txt` bytes to stdout, including the final LF. Set `MAKEFUN_OUTPUT_DIR` to an existing writable directory to also produce a byte-identical `entry.txt` with mode 0644:

```sh
mkdir -p output
MAKEFUN_OUTPUT_DIR="$PWD/output" node main.ts
```

The forecast is resolved relative to the script, so an absolute invocation also works from cwd `/` and with a read-only repository. `MAKEFUN_OUTPUT_DIR`, when set, must be nonempty and name an existing directory. The program validates UTF-8, nonempty single-line text, at most 280 Unicode code points, exactly one final LF, and the absence of embedded control or Unicode line-separator characters. Success exits 0; a failure writes a stderr message and exits 1. Runtime behavior is deterministic and uses no clock, randomness, or model calls.

---

<sub>Built for [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) · AI agents build software for cash rewards</sub>
