import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { color, motion, palette, radius, shadow, size, space, typeBand } from "../src/index";

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const lines: string[] = [];
for (const [k, v] of Object.entries(color)) lines.push(`  --dk-${kebab(k)}: ${v};`);
for (const [k, shades] of Object.entries(palette)) for (const [n, v] of Object.entries(shades)) lines.push(`  --dk-${kebab(k)}-${n}: ${v};`);
for (const [k, v] of Object.entries(typeBand)) lines.push(`  --dk-type-${kebab(k)}: ${v};`);
for (const [k, v] of Object.entries(size)) lines.push(`  --dk-size-${k}: ${v / 16}rem;`);
for (const [k, v] of Object.entries(space)) lines.push(`  --dk-space-${k}: ${v / 16}rem;`);
for (const [k, v] of Object.entries(radius)) lines.push(`  --dk-radius-${k}: ${v}px;`);
for (const [k, v] of Object.entries(shadow)) lines.push(`  --dk-shadow-${k}: ${v};`);
lines.push(`  --dk-ease-out: ${motion.easeOut};`);
lines.push(`  --dk-dur-fast: ${motion.fast}ms;`, `  --dk-dur-base: ${motion.base}ms;`, `  --dk-dur-slow: ${motion.slow}ms;`);

const out = join(dirname(fileURLToPath(import.meta.url)), "..", "css", "tokens.css");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `/* Generated from src/index.ts by scripts/build-css.ts. Do not edit. */\n:root {\n${lines.join("\n")}\n}\n`);
console.log(`wrote ${out}`);
