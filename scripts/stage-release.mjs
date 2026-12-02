import { readdir, stat, mkdir, copyFile } from "node:fs/promises";
import { join, extname } from "node:path";
import { platforms } from "../src/lib/platform.mjs";
import { inspectApk } from "./inspect-apk.mjs";

const version = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(version || "")) throw Error("Version requise (ex. 2.9.1)");
const dest = "release-assets";
await mkdir(dest, { recursive: false });
let count = 0;
const names = new Set();
for (const p of platforms) {
  const dir = join("public", "downloads", p.id);
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isFile() || !p.extensions.includes(extname(entry.name).slice(1).toLowerCase())) continue;
    const path = join(dir, entry.name);
    if (!entry.name.includes(version)) throw Error("Version discordante : " + entry.name);
    const { size } = await stat(path);
    if (size <= 1024 || size >= 2 * 1024 ** 3) throw Error("Fichier absent, pointeur LFS ou taille invalide : " + entry.name);
    let name = entry.name;
    if (p.id === "android") {
      const abis = await inspectApk(path);
      const labels = abis.map((abi) => ({ "arm64-v8a": "arm64", "armeabi-v7a": "armv7", x86_64: "x86_64", x86: "x86" })[abi]);
      name = `CashPocket-${version}-${labels.join("-")}.apk`;
    }
    if (!/^[a-zA-Z0-9._-]+$/.test(name) || names.has(name)) throw Error("Nom invalide ou en double : " + name);
    names.add(name);
    await copyFile(path, join(dest, name));
    count++;
    console.log(name, size);
  }
}
if (!count) throw Error("Aucun installateur à publier");
