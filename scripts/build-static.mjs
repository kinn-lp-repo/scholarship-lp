/**
 * Static export: `npm run build:static`.
 *
 * Runs `next build` with STATIC_EXPORT=1 (see next.config.ts), which writes
 * plain HTML/CSS/JS to ./out for any static web host, then adds the pieces a
 * static host cannot get from next.config.ts:
 *
 *   - out/<school>/index.html   "/alwal" → "/alwal/cbse/" (config redirects need a server)
 *
 * The enquiry form posts to /api/enquiry on the same domain, which the web
 * server passes to the lead gateway (src/lib/submitLead.ts); no CRM URL or
 * token is needed to build.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");

const require = createRequire(import.meta.url);
const { loadEnvConfig } = require("@next/env");
loadEnvConfig(root, false, { info() {}, warn: console.warn, error: console.error });

console.log(`[build:static] enquiry forms post to ${process.env.NEXT_PUBLIC_ENQUIRY_URL || "/api/enquiry"}`);

if (existsSync(outDir)) rmSync(outDir, { recursive: true, force: true });

const nextBin = require.resolve("next/dist/bin/next");
const build = spawnSync(process.execPath, [nextBin, "build"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "1" },
});
if (build.status !== 0) process.exit(build.status ?? 1);

// The page list, read from the TypeScript registry without compiling it:
// PAGE_LIST is a plain object literal of `slug: ["cbse", "ey", ...]` lines.
const registry = readFileSync(path.join(root, "src/content/programs.ts"), "utf8");
const block = registry.match(/export const PAGE_LIST[^{]*\{([\s\S]*?)\n\};/)?.[1] ?? "";
const schools = [...block.matchAll(/^\s*(\w+):\s*\[\s*"(\w+)"/gm)].map(([, school, first]) => ({ school, first }));
if (!schools.length) {
  console.error("[build:static] could not read PAGE_LIST from src/content/programs.ts");
  process.exit(1);
}

for (const { school, first } of schools) {
  const home = `/${school}/${first}/`;
  const dir = path.join(outDir, school);
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    path.join(dir, "index.html"),
    `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=${home}">
<link rel="canonical" href="${home}">
<meta name="robots" content="noindex">
<title>Pallavi Group of Schools Admissions</title>
<script>location.replace(${JSON.stringify(home)} + location.search + location.hash)</script>
</head>
<body><p>Redirecting to <a href="${home}">admissions</a>…</p></body>
</html>
`,
  );
}

console.log(`\n[build:static] done. Upload the contents of ${path.relative(root, outDir)}/ to your web host.\n`);
