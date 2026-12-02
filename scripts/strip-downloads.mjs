import { rm } from "node:fs/promises";
// Legacy binaries remain in Git until the migration is confirmed, never in the deployed export.
await rm(new URL("../out/downloads/", import.meta.url), { recursive: true, force: true });
