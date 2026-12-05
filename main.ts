// Entry for the 5 December 2026 world-news image bounty.
// The finished front page lives beside this file as entry.png;
// this program places a byte-for-byte copy in the output folder.
import { copyFileSync, mkdirSync, readdirSync, rmSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
const source = join(here, "entry.png");
const bytes = statSync(source).size;
if (bytes > 1048576) {
  throw new Error(`entry.png is ${bytes} bytes, over the 1 MiB limit`);
}
copyFileSync(source, join(outDir, "entry.png"));
console.log(`wrote entry.png (${bytes} bytes) for 5 December 2026`);
