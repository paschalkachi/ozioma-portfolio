// Downloads the portfolio images from the original Lovable project into assets/img/.
// Usage (Node 18+):  node scripts/fetch-assets.mjs /path/to/original-project
// It reads every *.asset.json under src/assets and saves the file under its name without ".asset.json".
import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import { join, basename, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = process.argv[2];
if (!projectDir) {
  console.error("Usage: node scripts/fetch-assets.mjs /path/to/original-project");
  process.exit(1);
}
const here = dirname(fileURLToPath(import.meta.url));
const outDir = join(here, "..", "assets", "img");
const ORIGIN = "https://oziomaudoette.lovable.app";

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else if (entry.name.endsWith(".asset.json")) out.push(p);
  }
  return out;
}

await mkdir(outDir, { recursive: true });
const files = await walk(join(projectDir, "src", "assets"));
let ok = 0;
for (const file of files) {
  const meta = JSON.parse(await readFile(file, "utf8"));
  const name = basename(file, ".asset.json");
  const res = await fetch(new URL(meta.url, ORIGIN));
  if (!res.ok) { console.error(`FAILED ${name} (${res.status})`); continue; }
  await writeFile(join(outDir, name), Buffer.from(await res.arrayBuffer()));
  console.log(`saved ${name}`);
  ok++;
}
console.log(`${ok} of ${files.length} images saved to assets/img/`);
