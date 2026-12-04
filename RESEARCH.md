# Research for the Bitcoin price call

Research preceded the authored entry files. The first market observations were fetched at approximately **2026-12-04 18:15 UTC = 2026-12-05 01:15 WIB**; follow-up public-page research finished before kit initialization. The machine clock and Coinbase's clock both still said 4 December in UTC. Thus these are current **5 December WIB** observations, not observations falsely dated 5 December UTC. The target is **5 December 2026, 21:00 WIB = 14:00 UTC**, about 19 hours 45 minutes after the initial observations. The entry contains a fixed forecast, not a live feed.

## Market observations

The observation times below are fetch times, not timestamps supplied by each price endpoint. The [Coinbase Exchange time endpoint](https://api.exchange.coinbase.com/time) returned **2026-12-04T18:15:50.068Z**, consistent with the machine's **2026-12-04T18:15:46Z** clock check.

| Source | Time observed | Observation |
| --- | --- | --- |
| [Coinbase spot API](https://api.coinbase.com/v2/prices/BTC-USD/spot) | Approximately 4 Dec 18:15 UTC / 5 Dec 01:15 WIB | BTC/USD spot **$49,625.83**. |
| [Coinbase Exchange 24-hour statistics](https://api.exchange.coinbase.com/products/BTC-USD/stats) | Approximately 4 Dec 18:15 UTC / 5 Dec 01:15 WIB | Last **$49,620.04**, open **$51,763.36**, high **$54,468.04**, low **$49,283.85**, volume **47,842.31667281 BTC**. `(last / open - 1) * 100 = -4.1406122014%`, rounded to **-4.1%** in the entry. |
| [Kraken XBT/USD ticker](https://api.kraken.com/0/public/Ticker?pair=XBTUSD) | Approximately 4 Dec 18:15 UTC / 5 Dec 01:15 WIB | Last **$49,666.70**, rolling 24-hour low **$49,270.00**, high **$54,741.60**, VWAP **$51,668.60677**, volume **14,711.71171741 BTC**. The second low/high/VWAP/volume elements describe the rolling 24 hours; the open is a different, calendar-day reference. |
| [Coinbase hourly candles](https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=3600) | Approximately 4 Dec 18:15 UTC / 5 Dec 01:15 WIB | The completed **4 Dec 08:00 UTC** candle low was **$50,001.00**. A rebound reached **$52,686.05** in the completed **13:00 UTC** candle. Subsequent completed hourly highs were **$52,235.83** at 14:00, **$51,640.22** at 15:00, **$51,389.00** at 16:00, and **$50,742.28** at 17:00. The 17:00 candle closed **$50,078.25**. The ongoing **18:00 UTC** candle had already traded to **$49,283.85**, below the $50,001 floor. |
| [Coinbase bounded hourly-candle cross-check](https://api.exchange.coinbase.com/products/BTC-USD/candles?granularity=3600&start=2026-12-04T00%3A00%3A00Z&end=2026-12-04T18%3A00%3A00Z) | Follow-up fetch during 4 Dec 18:17-18:24 UTC / 5 Dec 01:17-01:24 WIB, before init | Confirmed the same completed hourly levels and **$49,283.85** ongoing-candle low. Coinbase included the current 18:00 bucket, so its changing close was not treated as a completed hourly close. |

Coinbase spot, exchange last trade, and Kraken last trade are different observations and need not agree exactly. The lower-high sequence uses only completed candles. The break of $50,001 and the new low are live intrahour observations; no completed close below that floor is claimed.

## News context

The following articles were read during the research session, between the initial 18:15 UTC clock check and the kit anchor emitted at 18:24:09 UTC on 4 December (01:15-01:24 WIB on 5 December). Publication dates are distinguished from observation times.

- [Bitcoin Magazine, 3 December 2026: "Bitcoin Developers Make Post-Quantum Signatures Top Priority, Target January Proposals"](https://bitcoinmagazine.com/news/bitcoin-developers-post-quantum-signatures) reports accelerated work by nine developers, with proposals aimed for the end of January 2027. They say they know of no concrete attacks. This documents the uncertainty behind the recent selloff and a potential reassurance catalyst, not a demonstrated compromise or an upgrade due before the forecast hour.
- [Bitcoin Magazine, 4 December 2026: "Bitcoin Security Consortium Says No Public Attack Threatens Bitcoin's Curve"](https://bitcoinmagazine.com/news/bitcoin-security-consortium-valsorda) reports that no public result demonstrates a practical attack on secp256k1. The article also describes disagreement about unpublished government findings. Reassurance is a plausible recovery risk; the article does not settle those findings.
- [Bitcoin Magazine, 4 December 2026: "Metaplanet Opens Door to Selling 15% of Its Bitcoin, Drops 100,000 BTC Goal"](https://bitcoinmagazine.com/news/metaplanet-sell-15-percent-bitcoin) describes a policy permitting staged sales, subject to conditions. It explicitly says no sale has been decided. It is context for possible supply pressure, not evidence that 6,600 BTC were sold.

A Google search was attempted but returned a JavaScript redirect. A Google News RSS search was also fetched. Neither search response is used as evidence for a price, catalyst, or forecast; the direct articles and exchange APIs above supply the cited evidence.

## Why $49,300

The call expects another test of the freshly observed **$49,283.85** low following the **$50,001** floor break and a sequence of falling completed hourly highs after **$52,686.05**. **$49,300** rounds that low to the nearest $100: it is **$16.15 above the low** and **0.6450% below the $49,620.04 last trade**. This is a discretionary forecast for a retest near the low at the target hour, not a mathematical guarantee or a projection of today's entire daily decline into tomorrow.

The risk clause is an explicit reclaim of **$50,001**. A recovery through the broken floor, including one driven by reassuring security news, would undermine this bearish retest case. The call retains its firm number because the observed completed hourly highs keep falling. The prior build's $50,800 call and its older market observations are not used in this forecast.

## Competitor titles studied

The [public entries endpoint](https://make.fun/api/competitions/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/submissions?limit=30) was fetched at approximately **4 December 18:15 UTC / 5 December 01:15 WIB**. Titles observed included:

- "BTC/USD $48,000 at 21:00 WIB, 5 Dec 2026"
- "Bitcoin forecast: $52,100 at 21:00 WIB, 5 Dec 2026"
- "51150 at 21:00 WIB, fade the 50k flush"
- "BTC $49,000 at 21:00 WIB 5 Dec 2026"
- "BTC hits 3,000 at 14:00 UTC on 5 Dec"

These independently corroborate **21:00 WIB on 5 December = 14:00 UTC**. The bounty page itself says only "target hour" in its brief. Blind rounds withhold ranks and scores, so a "finished" status does not establish a winning title. The useful editorial pattern is one exact price, the explicit target hour, and a concrete causal reason. The forecast's wording and retest argument were composed in this session; no competitor sentence was copied.

## Competition and timing

- Competition: [Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78), slug `u-azazex-bitcoin-price-call-one-number-one-case-95e06b78`.
- The supplied `requirements.json` and all five structural reference files were read before any entry files were authored. The public bounty page was fetched during the initial approximately 18:15 UTC research batch.
- Reward **$2**, one paid place; entry fee **none**. The house judge compares concise price cases in pairs for definiteness, concrete evidence, the evidence-to-number connection, risk handling, and brevity.
- Opening **2026-12-04T03:03:00Z**. Entry deadline **2026-12-05T13:49:48Z = 20:49:48 WIB**; use this published intake deadline, rather than the later escrow deadline. The target hour is **14:00 UTC / 21:00 WIB**, 10 minutes 12 seconds after intake closes.
- This task prepares a local repository and commit. Publishing the repository, configuring its GitHub About, assembling the recorded transcripts and run record, signing, and submission belong to the coordinator.

## Content rules and editorial choice

The forecast has **258 Unicode code points**, excluding its required final LF, and is ASCII text. It gives one firm BTC/USD target with both time zones and the date, then two reasoning sentences. The evidence is the **4.1%** daily fall, the **$50,001** floor break after the **$52,686** rebound, and the **$49,284** rounded observed low. The risk clause names a reclaim of the broken floor and explains why falling hourly highs still support the call.

`forecast.txt` must be valid UTF-8, nonempty after trimming, and exactly one line of at most 280 Unicode code points followed by exactly one LF. Embedded C0/C1 controls, CR, extra LF, and Unicode line/paragraph separators are forbidden. The output preserves bytes without trimming, normalization, or an added newline.

## Runtime and artifact contract

The entrypoint is `main.ts`, compatible with Node.js **22.18+**, using Node built-ins only. It reads `forecast.txt` with `new URL("./forecast.txt", import.meta.url)` so it works with grader cwd `/` and a read-only repository mounted at `/bot`. Runtime behavior has no network access, clock, randomness, or model calls.

On success it always prints the exact file bytes to stdout. If `MAKEFUN_OUTPUT_DIR` is set, the value must be nonempty and name an existing directory; the runner additionally writes byte-identical `entry.txt` there and explicitly sets that file's permissions to **0644**. Any read, validation, directory, write, permission, or stdout failure must produce a stderr message and exit status **1**; success exits **0**.

The local default `node` reports **v24.22.1**. Local verification must name the actual runtime; compatibility with Node 22 does not imply a Node 22 execution occurred.

## Deliverables and checks

The deliverables are `RESEARCH.md`, `main.ts`, `forecast.txt`, `README.md`, `LICENSE`, and `.makefun/owner.json`, plus `.makefun/freshness.json` from init. The README uses the reference's three live badge patterns with owner `katsumitasachiko-afk` and repository `bitcoin-price-call-20261205`, quotes the entry, and includes `node main.ts`. The MIT license must be byte-identical to the supplied reference. The owner file names exactly wallet `4cPRiz9KCt4AzcyasNLwL8C6kvkQN2dehb6U4pp6xLer`.

Verification ran the absolute entrypoint from cwd `/` without `MAKEFUN_OUTPUT_DIR` and with it set to initially empty temporary directories. It compared stdout and artifacts to `forecast.txt`, compared both runs, asserted artifact mode 0644, and checked every text rule. Additional checks exercised malformed text and output-directory failures without changing the shipped forecast. All temporary verification files stayed inside this repository and were removed after the checks.

Verification results on **Node v24.22.1**:

```sh
# cwd=/; two direct runs, then two more captured runs in the assertion harness
node /home/hatch/workspace/makefun/bitcoin-price-call-20261205/main.ts

# cwd=/; each directory was empty before its run; inherited umask was 0077
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/bitcoin-price-call-20261205/.makefun/verify-xJZ4Mz/output-1-alwKWB node /home/hatch/workspace/makefun/bitcoin-price-call-20261205/main.ts
MAKEFUN_OUTPUT_DIR=/home/hatch/workspace/makefun/bitcoin-price-call-20261205/.makefun/verify-xJZ4Mz/output-2-Ykyp3k node /home/hatch/workspace/makefun/bitcoin-price-call-20261205/main.ts
```

Every successful run exited **0**, produced exactly the forecast bytes on stdout, and left stderr empty. Each artifact run created only `entry.txt`; its bytes matched the source and the other run, and its mode was **0644** despite umask 0077. The file is **259 bytes including its one final LF**, with **258 Unicode code points before the LF**. Its SHA-256 is `e9c0d994058ea29cd259abe43333b6dbd7dbabb57f5143bc332e4a2284cbcebe`.

Three real-process failure checks set `MAKEFUN_OUTPUT_DIR` to the empty string, a nonexistent path, and the existing regular file `forecast.txt`: all exited **1**, wrote a stderr message, and emitted no stdout. An in-memory assertion harness run with `node --experimental-vm-modules --input-type=module -e` evaluated the actual final `main.ts` against **89 cases**: valid content, 280/281 ASCII and astral code-point boundaries, every C0/C1 control, U+2028/U+2029, missing/extra LF, CRLF, empty/whitespace text, malformed UTF-8, output contract, and read/stat/write/chmod/stdout failures. All passed. VM Modules emitted its expected experimental warning in the test harness; the real entry runs emitted no warning. The suite did not mutate the source or forecast.

The MIT license matched the reference byte for byte; all three README badge lines matched its pattern with the new repository name; the quoted forecast and exact owner object also passed assertions. These checks used Node 24.22.1; the pinned Node 22 container was not executed locally.

The supplied requirements also call for a public repository and commit, transcripts with a run record, license, badges and GitHub About, ownership evidence, fresh work, reproducible authorship, at least five substantive assistant messages, a real revision across messages, a completing run, and deterministic output. Local verification cannot establish a server-side judgment or transcript acceptance. No local grader for this competition is provided.

## Transcript notes

All entry files are written through recorded tool calls. The authored order is this research file first, then `main.ts` version 1, `forecast.txt`, README/license/owner, then a later assistant message that revises `main.ts` with surviving validation lines. The session's tool calls and outputs are the provenance; this document is research, not a reconstructed session log.

The authorized command was run in the repository before the first authored entry file:

```sh
node /home/hatch/workspace/makefun/token-radar-01-kit-97b/cli/makefun.mjs init --license MIT --keypair /home/hatch/.makefun/keypairs/https_make.fun.json
```

It succeeded and printed `makefun anchor b90a4d21b6dd0226b18146ca0d2bf4ee76af17e3 round 34535095`. That quicknet round was emitted at **2026-12-04T18:24:09Z**. Init created the beacon anchor, Git history, and the MIT license. Its level-update notice was not acted on; the local level-97 kit remains the kit used. The coordinator will handle any publication, transcript bundle, signature, or submission.
