import { mkdirSync, writeFileSync } from "node:fs";

const line = "BTC closes next Friday at $44,200: after losing $47,474 amid $463M in long liquidations, rallies will be sold into until spot demand reclaims that level.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(line);
