import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, cp, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { inspectApk } from "../scripts/inspect-apk.mjs";
import { parseRelease } from "../src/lib/releases.mjs";

test("La préparation ne copie que les métadonnées des captures", async () => {
  const dir = await mkdtemp(join(tmpdir(), "cashpocket-test-"));
  try {
    await mkdir(join(dir, "scripts"));
    await mkdir(join(dir, "src", "data"), { recursive: true });
    await cp(new URL("../scripts/prepare.mjs", import.meta.url), join(dir, "scripts", "prepare.mjs"));
    for (const p of ["android", "desktop", "tablet"])
      await mkdir(join(dir, "public", "screenshots", p), { recursive: true });
    await writeFile(join(dir, "public", "screenshots", "desktop", "test.png"), "test");
    execFileSync(process.execPath, [join(dir, "scripts", "prepare.mjs")]);
    const data = JSON.parse(await readFile(join(dir, "src", "data", "generated.json"), "utf8"));
    assert.equal(data.screenshots.length, 1);
    assert.equal(data.files, undefined);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test("Catalogue stable : liens GitHub réels, architecture, taille et empreinte", () => {
  const repo = "owner/repo";
  const asset = {
    name: "CashPocket-armv7.apk", size: 20000000, state: "uploaded",
    browser_download_url: "https://github.com/owner/repo/releases/download/v2.9.1/CashPocket-armv7.apk",
    digest: "sha256:" + "a".repeat(64), download_count: 3,
  };
  const release = { tag_name: "v2.9.1", assets: [
    asset,
    { ...asset, name: "CashPocket-arm64.apk", digest: null },
    { ...asset, name: "notes.txt" },
    { ...asset, browser_download_url: "https://example.org/fake.apk" },
    { ...asset, size: 134 },
  ] };
  const data = parseRelease(release, repo);
  assert.equal(data.version, "2.9.1");
  assert.equal(data.files.length, 2);
  assert.deepEqual(data.files[0].abis, ["armeabi-v7a"]);
  assert.deepEqual(data.files[1].abis, ["arm64-v8a"]);
  assert.equal(data.files[0].sha256, "a".repeat(64));
  assert.equal(data.files[1].sha256, null);
  assert.equal(data.files[0].downloadCount, 3);
  assert.equal(parseRelease({ ...release, draft: true }, repo).files.length, 0);
  assert.equal(parseRelease({ ...release, prerelease: true }, repo).files.length, 0);
});

// Minimal directory fixture: tests ABI discovery, not installability or signatures.
test("Détection des ABI APK à partir du contenu ZIP, et non du nom", async () => {
  const dir = await mkdtemp(join(tmpdir(), "cashpocket-apk-"));
  try {
    const path = join(dir, "misleading-x64.apk");
    const entries = ["AndroidManifest.xml", "lib/armeabi-v7a/libcash_pocket_lib.so", "lib/arm64-v8a/libcash_pocket_lib.so"];
    const records = entries.map((name) => {
      const bytes = Buffer.from(name);
      const header = Buffer.alloc(46);
      header.writeUInt32LE(0x02014b50);
      header.writeUInt16LE(bytes.length, 28);
      return Buffer.concat([header, bytes]);
    });
    const central = Buffer.concat(records);
    const end = Buffer.alloc(22);
    end.writeUInt32LE(0x06054b50);
    end.writeUInt16LE(records.length, 8);
    end.writeUInt16LE(records.length, 10);
    end.writeUInt32LE(central.length, 12);
    await writeFile(path, Buffer.concat([central, end]));
    assert.deepEqual(await inspectApk(path), ["arm64-v8a", "armeabi-v7a"]);
    await writeFile(path, "not an APK");
    await assert.rejects(inspectApk(path));
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
