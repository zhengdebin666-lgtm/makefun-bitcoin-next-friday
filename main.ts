// Bitcoin Next Friday: One Number, One Reason entry.
import * as fs from "node:fs";

const entryText: string =
  "BTC closes next Friday at $44,200: rallies get sold until spot demand reclaims $47,474 after $463M in long liquidations.";

if (entryText.length > 140) throw new Error("entry too long");
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entryText, "utf8");
process.stdout.write(entryText + "\n");
