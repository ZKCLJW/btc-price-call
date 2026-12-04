// Bitcoin Price Call: One Number, One Case.
//
// One program, one job: write a single short forecast to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt when set).
// Node standard library only. No network, no randomness — the same
// bytes come out every run.
//
// The call (274 of 280 chars, refreshed after the competition opened,
// Dec 3 19:35 PST, BTC ~$52,500 and -11.4% in 24h): Dec 3 flushed
// $2.01B of liquidations and bottomed near $50,700 on
// quantum-encryption fears, then bounced to ~$53,500 before fading
// to ~$52,500. RSI near 17 is an oversold washout, not a broken
// trend, so the grind back toward the broken $55,150 level stalls
// just under it while the headlines linger. Target: $54,800 at
// 21:00 WIB Dec 5.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT =
  "Bitcoin: $54,800 at 21:00 WIB Dec 5. Dec 3 flushed $2.01B in liquidations, bottomed at $50,700, bounced to $53,500, now $52,500 — an RSI ~17 washout. Expect a grind toward broken $55,150 support, stalling just under it as quantum fears linger. Risk: fresh fear retests $50k.";

const LIMIT = 280;

function points(text: string): number {
  return [...text].length;
}

function check(text: string): void {
  const n = points(text);
  if (n < 1 || n > LIMIT) {
    throw new Error(`forecast must be 1..${LIMIT} characters, got ${n}`);
  }
  if (text.trim() === "") {
    throw new Error("forecast must not be only whitespace");
  }
}

function main(): void {
  check(TEXT);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, TEXT, "utf8");
  const back = readFileSync(file, "utf8");
  if (back !== TEXT) {
    throw new Error("entry.txt did not round-trip");
  }
  console.log(`wrote entry.txt (${points(TEXT)} characters)`);
}

main();
