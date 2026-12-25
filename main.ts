import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "I'm at 1% because you used me as a flashlight, DJ, map, and therapist; tell the charger I died doing four jobs.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
