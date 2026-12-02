"use client";
import { useEffect, useState } from "react";
import site from "../data/site.json";
import { emptyCatalog, parseRelease, releasePage } from "./releases.mjs";

export const releasesUrl = releasePage(site.releaseRepository);
const initial = { ...emptyCatalog, loading: true, error: false };
let request;

function loadRelease() {
  if (!request) {
    request = fetch(`https://api.github.com/repos/${site.releaseRepository}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" },
    }).then(async (response) => {
      if (response.status === 404) return { ...emptyCatalog, loading: false, error: false };
      if (!response.ok) throw Error("GitHub indisponible");
      return { ...parseRelease(await response.json(), site.releaseRepository), loading: false, error: false };
    }).catch(() => {
      request = undefined;
      return { ...emptyCatalog, loading: false, error: true };
    });
  }
  return request;
}

export function useRelease() {
  const [catalog, setCatalog] = useState(initial);
  useEffect(() => {
    let active = true;
    loadRelease().then((value) => { if (active) setCatalog(value); });
    return () => { active = false; };
  }, []);
  return catalog;
}
