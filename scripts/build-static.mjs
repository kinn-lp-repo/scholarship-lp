/**
 * Static export: `npm run build:static`.
 *
 * Runs `next build` with STATIC_EXPORT=1 (see next.config.ts), which writes
 * plain HTML/CSS/JS to ./out for any static web host, then adds the pieces a
 * static host cannot get from next.config.ts:
 *
 *   - out/<school>/index.html   "/alwal" → "/alwal/cbse/" (config redirects need a server)
 *
 * The export has no server, so /api/enquiry is not part of it. The form posts
 * to NEXT_PUBLIC_ENQUIRY_ENDPOINT instead; without it the form cannot deliver
 * leads, so the script warns loudly.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");

// Same .env / .env.local resolution as next build, so the warning below is accurate.
const require = createRequire(import.meta.url);
const { loadEnvConfig } = require("@next/env");
loadEnvConfig(root, false, { info() {}, warn: console.warn, error: console.error });

const endpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT;
if (!endpoint) {
  console.warn(
    "\n[build:static] NEXT_PUBLIC_ENQUIRY_ENDPOINT is not set.\n" +
      "  The static export has no /api/enquiry, so the enquiry form will fail on a static host.\n" +
      "  Set it in .env.local to the URL of a running copy of this app's /api/enquiry\n" +
      "  (e.g. https://forms.example.com/api/enquiry) and rebuild.\n",
  );
} else {
  console.log(`[build:static] enquiry form posts to ${endpoint}`);
}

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
