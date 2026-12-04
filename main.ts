// Bitcoin Price Call: One Number, One Case
// Writes one 280-char-max forecast to /output/entry.txt, deterministically.
// Anchored on live CoinGecko data fetched 2026-12-04 23:46 UTC:
// BTC $45,755, -13.6% in 24h on $92.9B volume; hourly chart fell
// $52,886 -> $45,755 over 24h, the slide stalling at $45,700 in the
// last hour (revised 23:46 UTC: first draft anchored $45,698 at 23:45,
// fresh print $45,755 shows sellers pausing, so the case now names the
// stall and keeps the $44,300 target on momentum carrying it through
// $45,000 overnight before exhaustion near the round level).
// Target: 21:00 WIB (14:00 UTC) on 5 December 2026.
// No network at run time: the call is embedded, output is byte-identical
// on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$44,300 by 21:00 WIB (14:00 UTC) 5 Dec 2026. BTC fell 13.6% in 24h to $45,755 on $92.9B volume, sliding $52,886 to $45,755, stalling at $45,700. Momentum carries it through $45,000 overnight, then selling exhausts near the round level. Reclaim of $48,000 kills the call.";

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(outPath.slice(0, outPath.lastIndexOf("/")) || ".", { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
