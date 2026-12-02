import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, cp, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { inspectApk } from "../scripts/inspect-apk.mjs";
test("Le manifeste indexe uniquement les fichiers présents et calcule SHA-256", async () => {
  const dir = await mkdtemp(join(tmpdir(), "cashpocket-test-"));
  try {
    for (const name of ["src", "scripts", "public"])
      await cp(new URL(`../${name}/`, import.meta.url), join(dir, name), {
        recursive: true,
      });
    // Isoler la fixture des éventuels fichiers officiels présents dans le projet.
    await rm(join(dir, "public", "downloads"), {
      recursive: true,
      force: true,
    });
    await rm(join(dir, "public", "screenshots"), {
      recursive: true,
      force: true,
    });
    for (const p of ["android", "windows", "linux", "macos"])
      await mkdir(join(dir, "public", "downloads", p), { recursive: true });
    for (const p of ["android", "desktop", "tablet"])
      await mkdir(join(dir, "public", "screenshots", p), { recursive: true });
    const content = "test-only";
    await writeFile(
      join(dir, "public", "downloads", "windows", "Test x64.exe"),
      content,
    );
    await writeFile(
      join(dir, "public", "downloads", "windows", "ignored.txt"),
      content,
    );
    await writeFile(
      join(dir, "public", "screenshots", "desktop", "test.png"),
      content,
    );
    await writeFile(
      join(dir, "public", "downloads", "android", "pointer.apk"),
      "version https://git-lfs.github.com/spec/v1\noid sha256:" +
        "a".repeat(64) + "\nsize 189864817\n",
    );
    execFileSync(process.execPath, [join(dir, "scripts", "prepare.mjs")]);
    const data = JSON.parse(
      await readFile(join(dir, "src", "data", "generated.json"), "utf8"),
    );
    assert.equal(data.files.length, 1);
    assert.deepEqual(data.blockedFiles, [
      { platform: "android", name: "pointer.apk" },
    ]);
    assert.equal(data.files[0].url, "/downloads/windows/Test%20x64.exe");
    assert.equal(
      data.files[0].sha256,
      createHash("sha256").update(content).digest("hex"),
    );
    assert.equal(data.files[0].size, content.length);
    assert.equal(data.screenshots.length, 1);
    await writeFile(
      join(dir, "public", "downloads", "android", "empty.apk"),
      "",
    );
    assert.throws(() =>
      execFileSync(process.execPath, [join(dir, "scripts", "prepare.mjs")], {
        stdio: "pipe",
      }),
    );
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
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
