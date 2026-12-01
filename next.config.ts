import type { NextConfig } from "next";
import path from "node:path";

/**
 * Two build modes:
 *
 *   npm run build         Server build (.next).
 *   npm run build:static  Static export (out/): plain HTML/CSS/JS for any web
 *                         host (see scripts/build-static.mjs).
 *
 * The only page is /scholarship; the bare domain goes there.
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  // The parent directories contain an unrelated package-lock.json; pin the
  // workspace root so Turbopack and next/font resolve against this project.
  turbopack: {
    root: path.resolve(__dirname),
  },
  ...(isStaticExport
    ? {
        output: "export",
        // /scholarship → out/scholarship/index.html, served at /scholarship/ by any static host.
        trailingSlash: true,
        // No image optimizer without a server; the files are served as-is.
        images: { unoptimized: true },
      }
    : {
        // Redirects need a server; the static build writes out/index.html instead.
        async redirects() {
          return [{ source: "/", destination: "/scholarship", permanent: false }];
        },
      }),
};

export default nextConfig;
