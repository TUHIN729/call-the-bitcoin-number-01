// Call the Bitcoin number — make.fun bounty
// u-clever-harbor-75-call-the-bitcoin-number-858dd2c2
//
// Offline program: writes one Bitcoin price call with one sentence of
// reasoning to /output/entry.txt. No network access at runtime; the call
// below was fixed at build time from the fresh live price fetched on
// 2026-12-06 ~08:05 Dhaka (BTC $43,484, +0.50% in 24h, 24h range
// $41,034–$45,275 per CoinGecko).
//
// Forecast: Bitcoin at $44,180 at 00:00 UTC on 8 December 2026.
// Reasoning: the 6% bounce off the $41,034 flush low is short-covering
// after overleveraged longs were liquidated, and that covering carries
// price through the $44,000 round-number supply toward the $45,275
// 24-hour high — a modest +1.6% continuation from the build-time price,
// sized to the driver rather than a heroic rally.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Bitcoin trades at $44,180 at 00:00 UTC on 8 December 2026 because the 6% bounce off the $41,034 flush low is short-covering after overleveraged longs were liquidated, and that covering carries price through the $44,000 round-number supply toward the $45,275 24-hour high.";

// Never remove /output itself (the grader mounts it root-owned);
// only create it if missing and write the file inside it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
