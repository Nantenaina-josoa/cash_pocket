import { platforms, detectArchitecture } from "./platform.mjs";

export const emptyCatalog = { version: null, files: [] };

export function releasePage(repo) {
  return `https://github.com/${repo}/releases`;
}

export function parseRelease(release, repo) {
  if (!release || release.draft || release.prerelease ||
      typeof release.tag_name !== "string" || !release.tag_name ||
      !Array.isArray(release.assets)) return emptyCatalog;
  const files = [];
  const prefix = `/${repo}/releases/download/`.toLowerCase();
  for (const a of release.assets) {
    if (typeof a.name !== "string" || !Number.isSafeInteger(a.size) || a.size <= 1024 || a.state !== "uploaded") continue;
    if (/(^|[._-])debug([._-]|$)/i.test(a.name)) continue;
    const format = a.name.split(".").pop().toLowerCase();
    const platform = platforms.find((p) => p.extensions.includes(format));
    if (!platform) continue;
    let url;
    try { url = new URL(a.browser_download_url); } catch { continue; }
    if (url.origin !== "https://github.com" || !url.pathname.toLowerCase().startsWith(prefix) || url.username || url.password) continue;
    const abis = [];
    if (platform.id === "android") {
      if (/arm64|aarch64/i.test(a.name)) abis.push("arm64-v8a");
      if (/armv7|armeabi-v7a|arm32/i.test(a.name)) abis.push("armeabi-v7a");
      if (/x86_64|x64|amd64/i.test(a.name)) abis.push("x86_64");
      if (/(^|[._-])(x86|i686|i386)([._-]|$)/i.test(a.name.replace(/x86_64/ig, ""))) abis.push("x86");
    }
    files.push({
      platform: platform.id,
      name: a.name,
      format,
      architecture: abis.length > 1 ? "Multi-architecture" : detectArchitecture(a.name),
      ...(abis.length ? { abis } : {}),
      size: a.size,
      sha256: /^sha256:[a-f0-9]{64}$/i.test(a.digest || "") ? a.digest.slice(7) : null,
      url: url.href,
      downloadCount: Number.isSafeInteger(a.download_count) && a.download_count >= 0 ? a.download_count : null,
    });
  }
  return { version: release.tag_name.replace(/^v(?=\d)/i, ""), files };
}
