import { readdir, writeFile } from "node:fs/promises";
const root = new URL("../", import.meta.url);
const absolute = (p) => new URL(p, root);
const screenshots = [];
for (const p of ["desktop", "tablet", "android"]) {
  const dir = absolute(`public/screenshots/${p}/`);
  for (const entry of (await readdir(dir, { withFileTypes: true })).sort(
    (a, b) => a.name.localeCompare(b.name),
  )) {
    if (entry.isFile() && /\.(png|jpe?g|webp|avif)$/i.test(entry.name))
      screenshots.push({
        device: p,
        url: `/screenshots/${p}/${encodeURIComponent(entry.name)}`,
        name: entry.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
      });
  }
}
await writeFile(
  absolute("src/data/generated.json"),
  JSON.stringify({ screenshots }, null, 2) + "\n",
);
console.log(`CashPocket : ${screenshots.length} capture(s).`);
