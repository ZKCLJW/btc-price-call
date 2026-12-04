// Bitcoin Price Call: One Number, One Case — entry program.
//
// Writes exactly one forecast text to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt). Node standard library only; offline;
// deterministic. The text is the whole entry: one specific BTC/USD price
// for 21:00 WIB (14:00 UTC) on 5 December 2026, plus the reasoning behind
// that number.
//
// Forecast (274/280 chars), grounded in the Dec 3 tape, refreshed post-open
// Dec 3 19:35 PST: BTC ~$52,500 (CoinGecko), -11.4% in 24h. Dec 3 crashed
// to an intraday low near $50,700 on quantum-encryption fears (NSA /
// Cloudflare warnings), flushing $2.01B in liquidations ($1.91B longs),
// then bounced to ~$53,500 before fading to ~$52,500. RSI near 17 marks an
// oversold washout, not a trend break; the broken $55,150 level (Nov 21 low)
// is now resistance, so the grind stalls just under it while the headlines
// linger.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..280 characters, not only whitespace.
const TEXT =
  "Bitcoin: $54,800 at 21:00 WIB Dec 5. Dec 3 flushed $2.01B in liquidations, bottomed at $50,700, bounced to $53,500, now $52,500 — an RSI ~17 washout. Expect a grind toward broken $55,150 support, stalling just under it as quantum fears linger. Risk: fresh fear retests $50k.";

const LIMIT = 280;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, TEXT, "utf8");
  if (readFileSync(target, "utf8") !== TEXT) {
    throw new Error("entry.txt did not round-trip: written content differs");
  }
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
