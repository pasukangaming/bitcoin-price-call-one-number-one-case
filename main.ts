// Bitcoin Price Call: One Number, One Case
// Forecast for 21:00 WIB (14:00 UTC) on 5 December 2026.
// Built 2026-12-05 ~08:20 WIB from fresh CoinGecko data:
// BTC $44,492, -15.99% in 24h, 24h volume $93.7B, down from ~$59.5k
// two days ago. Each hourly bounce has printed lower and $45k broke.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "BTC/USD at 21:00 WIB 5 Dec 2026: $43,700. BTC is $44,492 now, down 16% in 24h after falling from ~$59.5k, with $93.7B volume and each hourly bounce lower. No stabilization yet; $45k broke and $43k is the next support. A short-covering bounce above $46k would change the call.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORECAST, "utf8");
console.log(`Wrote ${FORECAST.length} characters to ${outDir}/entry.txt`);
