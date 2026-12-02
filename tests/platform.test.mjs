import { test } from "node:test";
import assert from "node:assert/strict";
import {
  detectPlatform,
  detectArchitecture,
  formatSize,
} from "../src/lib/platform.mjs";
test("Détection des systèmes, Android avant Linux", () => {
  assert.equal(detectPlatform("Mozilla Android 14 Linux"), "android");
  assert.equal(detectPlatform("Windows NT 10.0"), "windows");
  assert.equal(detectPlatform("Macintosh; Intel Mac OS X"), "macos");
  assert.equal(detectPlatform("X11 Linux x86_64"), "linux");
  assert.equal(detectPlatform("iPhone Mac OS X"), null);
  assert.equal(detectPlatform("CrOS Linux"), null);
  assert.equal(detectPlatform(""), null);
});
test("Architecture sans supposition", () => {
  assert.equal(detectArchitecture("CashPocket-aarch64.deb"), "ARM64");
  assert.equal(detectArchitecture("CashPocket-x86_64.rpm"), "x64");
  assert.equal(detectArchitecture("CashPocket-i686.exe"), "x86");
  assert.equal(detectArchitecture("CashPocket-armhf.deb"), "ARMv7");
  assert.equal(detectArchitecture("CashPocket-arm32.deb"), "ARMv7");
  assert.equal(detectArchitecture("CashPocket-arm64-setup.exe"), "ARM64");
  assert.equal(detectArchitecture("CashPocket-i386.deb"), "x86");
  assert.equal(detectArchitecture("CashPocket-universal.apk"), "Universal");
  assert.equal(detectArchitecture("CashPocket.apk"), "Non précisée");
});
test("Taille des fichiers", () => {
  assert.equal(formatSize(0), "0 o");
  assert.equal(formatSize(1024), "1 Kio");
  assert.equal(formatSize(1572864), "1,5 Mio");
});
