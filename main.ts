import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const microwaveExcuseZeonD2 =
  "My magnetron took a vow of silence and went to the mountains, so now I just rotate your dinner like a very committed lazy Susan";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), microwaveExcuseZeonD2, "utf8");
