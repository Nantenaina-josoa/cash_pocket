import { readdir, stat, writeFile, readFile } from "node:fs/promises";
import { createReadStream } from "node:fs";
import { createHash } from "node:crypto";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";
import { platforms, detectArchitecture } from "../src/lib/platform.mjs";
import { inspectApk } from "./inspect-apk.mjs";
const root = new URL("../", import.meta.url);
const absolute = (p) => new URL(p, root);
const site = JSON.parse(await readFile(absolute("src/data/site.json"), "utf8"));
if (
  site.version !== null &&
  (typeof site.version !== "string" || !/^[\w.+-]+$/.test(site.version))
)
  throw Error("Version invalide dans site.json");
if (!Array.isArray(site.releaseNotes) || !Array.isArray(site.archive))
  throw Error("releaseNotes et archive doivent être des tableaux");
async function hash(path) {
  const h = createHash("sha256");
  for await (const chunk of createReadStream(path)) h.update(chunk);
  return h.digest("hex");
}
const files = [];
const blockedFiles = [];
for (const p of platforms) {
  const dir = absolute(`public/downloads/${p.id}/`);
  for (const entry of (await readdir(dir, { withFileTypes: true })).sort(
    (a, b) => a.name.localeCompare(b.name),
  )) {
    if (!entry.isFile() || entry.name.startsWith(".")) continue;
    const ext = extname(entry.name).slice(1).toLowerCase();
    if (!p.extensions.includes(ext)) continue;
    const path = join(fileURLToPath(dir), entry.name);
    const size = (await stat(path)).size;
    if (!size) throw Error(`Installateur vide : ${entry.name}`);
    // A Git LFS pointer is metadata, not an installable binary.
    if (size <= 1024 && (await readFile(path, "utf8")).startsWith("version https://git-lfs.github.com/spec/v1")) {
      blockedFiles.push({ platform: p.id, name: entry.name });
      console.warn(`Installateur Git LFS non récupéré : ${entry.name}`);
      continue;
    }
    let abis;
    if (p.id === "android") {
      try {
        abis = await inspectApk(path);
      } catch (error) {
        blockedFiles.push({ platform: p.id, name: entry.name });
        console.warn(`APK non indexé : ${entry.name} (${error.message})`);
        continue;
      }
    }
    files.push({
      platform: p.id,
      name: entry.name,
      format: ext,
      architecture: abis ? (abis.length > 1 ? "Multi-architecture" : ({
        "arm64-v8a": "ARM64", "armeabi-v7a": "ARMv7", x86_64: "x64", x86: "x86",
      })[abis[0]]) : detectArchitecture(entry.name),
      ...(abis ? { abis } : {}),
      size,
      sha256: await hash(path),
      url: `/downloads/${p.id}/${encodeURIComponent(entry.name)}`,
    });
  }
}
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
  JSON.stringify({ files, screenshots, blockedFiles }, null, 2) + "\n",
);
console.log(
  `CashPocket : ${files.length} installateur(s), ${screenshots.length} capture(s).`,
);
if (files.length && !site.version)
  console.warn("Renseigner la version dans src/data/site.json.");
