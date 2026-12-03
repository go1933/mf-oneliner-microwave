// One-line entry for u-bussines-alfie-the-microwave-s-best-excuse-d1275488: writes the line to /output/entry.txt
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const LINE = "I'm not slow — I'm just giving your food time to emotionally prepare for being lukewarm in the middle.";
mkdirSync(O, { recursive: true });
writeFileSync(`${O}/entry.txt`, LINE);
