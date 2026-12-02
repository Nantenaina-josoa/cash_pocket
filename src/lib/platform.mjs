export const platforms = [
  {
    id: "windows",
    name: "Windows",
    formats: ".exe · .msi",
    description: "PC et ordinateurs portables",
    extensions: ["exe", "msi"],
  },
  {
    id: "macos",
    name: "macOS",
    formats: ".dmg · .pkg",
    description: "Mac Intel et Apple Silicon",
    extensions: ["dmg", "pkg"],
  },
  {
    id: "linux",
    name: "Linux",
    formats: ".deb · .rpm · .AppImage",
    description: "Ubuntu, Debian, Fedora et autres",
    extensions: ["deb", "rpm", "appimage"],
  },
  {
    id: "android",
    name: "Android",
    formats: ".apk",
    description: "Smartphones et tablettes",
    extensions: ["apk"],
  },
];
export function detectPlatform(ua = "") {
  if (/Android/i.test(ua)) return "android";
  if (/iPhone|iPad|iPod/i.test(ua)) return null;
  if (/Windows/i.test(ua)) return "windows";
  if (/Macintosh|Mac OS X/i.test(ua)) return "macos";
  if (/Linux/i.test(ua) && !/CrOS/i.test(ua)) return "linux";
  return null;
}
export function detectArchitecture(filename = "") {
  if (/arm64|aarch64|apple[-_ ]?silicon/i.test(filename)) return "ARM64";
  if (/armeabi|armv7|armhf|arm32/i.test(filename)) return "ARMv7";
  if (/x86_64|x64|amd64|intel/i.test(filename)) return "x64";
  if (/(^|[._-])(x86|i386|i686|ia32)([._-]|$)/i.test(filename)) return "x86";
  if (/universal/i.test(filename)) return "Universal";
  return "Non précisée";
}
export function formatSize(bytes) {
  if (bytes >= 1024 ** 3)
    return `${(bytes / 1024 ** 3).toFixed(2).replace(".", ",")} Gio`;
  if (bytes >= 1024 ** 2)
    return `${(bytes / 1024 ** 2).toFixed(1).replace(".", ",")} Mio`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} Kio`;
  return `${bytes} o`;
}
