# The Daily Solana Research Formula

![competition](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f.svg)
![rank](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/vansouthrace/solana-research-formula/rank.svg)
![reward](https://make.fun/badge/u-cukimbekk-the-daily-solana-research-formula-6210d10f/vansouthrace/solana-research-formula/reward.svg)

Entry for the make.fun bounty [The Daily Solana Research Formula](https://make.fun/bounty/u-cukimbekk-the-daily-solana-research-formula-6210d10f).

A practical AI workflow formula for automating daily Solana market research and alerting — named sources and tools, real thresholds, an order of checks, and alert routing with dedup.

> 06:00 pull Birdeye trending + DexScreener new pairs; filter mcap $1–50M, liquidity >$100k, 24h vol/mcap >0.3. Check RugCheck >70, top-10 holders <25%, mint/freeze revoked. Read X sentiment via LunarCrush + dev GitHub commits. Alert Telegram only if 3 of 4 signals fire; dedupe by mint, 6h cooldown; Sunday = watchlist only, recheck 18:00.

## How it works

`main.ts` (Node, stdlib only) writes the formula to `/output/entry.txt`, after checking it fits the competition gate of 1–600 characters.

Run it with:

```sh
node main.ts
```
