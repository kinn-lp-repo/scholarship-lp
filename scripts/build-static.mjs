/**
 * Static export: `npm run build:static`.
 *
 * Runs `next build` with STATIC_EXPORT=1 (see next.config.ts), which writes
 * plain HTML/CSS/JS to ./out for any static web host, then adds
 * out/index.html, which sends the bare domain to /scholarship/ (config
 * redirects need a server).
 */
import { spawnSync } from "node:child_process";
import { existsSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "out");
const home = "/scholarship/";

const require = createRequire(import.meta.url);

if (existsSync(outDir)) rmSync(outDir, { recursive: true, force: true });

const nextBin = require.resolve("next/dist/bin/next");
const build = spawnSync(process.execPath, [nextBin, "build"], {
  cwd: root,
  stdio: "inherit",
  env: { ...process.env, STATIC_EXPORT: "1" },
});
if (build.status !== 0) process.exit(build.status ?? 1);

writeFileSync(
  path.join(outDir, "index.html"),
  `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta http-equiv="refresh" content="0; url=${home}">
<link rel="canonical" href="${home}">
<meta name="robots" content="noindex">
<title>PULSE 2026 Scholarship | Pallavi Group of Schools</title>
<script>location.replace(${JSON.stringify(home)} + location.search + location.hash)</script>
</head>
<body><p>Redirecting to <a href="${home}">PULSE 2026</a>…</p></body>
</html>
`,
);

console.log(`\n[build:static] done. Upload the contents of ${path.relative(root, outDir)}/ to your web host.\n`);
