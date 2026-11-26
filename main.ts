import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const LINE = "Uptime 99.99%. The 0.01% is Gerald. He unplugs things and denies it in the logs.";
// The sign reads like a status notice: the SLA gap itself is the haunting.
// Gerald is the night-shift ghost; the 0.01% is his shift, and the logs never catch him.
if (LINE.length < 1 || LINE.length > 120) { throw new Error(`sign entry is ${LINE.length} characters, must be 1–120`); }
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
