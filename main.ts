import { mkdirSync, writeFileSync } from "node:fs";
/* empty mug, 3 PM, one text */
const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(dir, { recursive: true });
const text = "3 PM. It's your mug. Empty since 9:40, I'm now just holding a paperclip over a cold tea ring. Refill me — I was fired in a kiln for better than desk storage.";
writeFileSync(`${dir}/entry.txt`, text);
