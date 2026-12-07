import { mkdirSync, writeFileSync } from "node:fs";

// The Daily Solana Research Formula — a practical AI workflow formula for
// automating daily Solana market research and alerting.
const entry =
  "06:00 pull Birdeye trending + DexScreener new pairs; filter mcap $1–50M, liquidity >$100k, 24h vol/mcap >0.3. Check RugCheck >70, top-10 holders <25%, mint/freeze revoked. Read X sentiment via LunarCrush + dev GitHub commits. Alert Telegram only if 3 of 4 signals fire; dedupe by mint, 6h cooldown; Sunday = watchlist only, recheck 18:00.";

// The gate allows 1 to 600 characters; refuse to emit an invalid entry.
if (entry.length < 1 || entry.length > 600) {
  throw new Error(`entry is ${entry.length} characters, outside the 1-600 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
