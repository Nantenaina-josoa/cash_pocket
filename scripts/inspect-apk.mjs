import { open } from "node:fs/promises";

// Inspect ZIP central-directory names without extracting or loading a large APK.
export async function inspectApk(path) {
  const fd = await open(path, "r");
  try {
    const { size } = await fd.stat();
    const tail = Buffer.alloc(Math.min(size, 65557));
    if ((await fd.read(tail, 0, tail.length, size - tail.length)).bytesRead !== tail.length)
      throw Error("ZIP tronqué");
    let end = tail.length - 22;
    while (end >= 0) {
      if (tail.readUInt32LE(end) === 0x06054b50 &&
          end + 22 + tail.readUInt16LE(end + 20) === tail.length) break;
      end--;
    }
    if (end < 0) throw Error("Fin ZIP absente");
    const count = tail.readUInt16LE(end + 10);
    const length = tail.readUInt32LE(end + 12);
    const offset = tail.readUInt32LE(end + 16);
    if (tail.readUInt16LE(end + 4) || tail.readUInt16LE(end + 6) ||
        count === 65535 || length > 64 * 1024 * 1024 ||
        offset + length > size - tail.length + end)
      throw Error("Format ZIP non pris en charge");
    const central = Buffer.alloc(length);
    if ((await fd.read(central, 0, length, offset)).bytesRead !== length)
      throw Error("Répertoire ZIP tronqué");
    const abis = new Set();
    let manifest = false;
    let cursor = 0;
    for (let i = 0; i < count; i++) {
      if (cursor + 46 > length || central.readUInt32LE(cursor) !== 0x02014b50)
        throw Error("Entrée ZIP invalide");
      const nameLength = central.readUInt16LE(cursor + 28);
      const next = cursor + 46 + nameLength + central.readUInt16LE(cursor + 30) + central.readUInt16LE(cursor + 32);
      if (next > length) throw Error("Entrée ZIP tronquée");
      const name = central.toString("utf8", cursor + 46, cursor + 46 + nameLength);
      if (name === "AndroidManifest.xml") manifest = true;
      const match = /^lib\/(arm64-v8a|armeabi-v7a|x86_64|x86)\/libcash_pocket_lib\.so$/.exec(name);
      if (match) abis.add(match[1]);
      cursor = next;
    }
    if (!manifest || !abis.size) throw Error("Manifeste ou bibliothèque Cash Pocket absente");
    return [...abis].sort();
  } finally {
    await fd.close();
  }
}
