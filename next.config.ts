import type { NextConfig } from "next";
import path from "node:path";
import { PAGE_LIST } from "./src/content/programs";

/**
 * Two build modes:
 *
 *   npm run build         Server build (.next). The enquiry form posts to the
 *                         built-in /api/enquiry route. With STANDALONE_BUILD=1
 *                         (the deploy workflow) it also writes
 *                         .next/standalone, a self-contained Node server.
 *   npm run build:static  Static export (out/). Plain HTML/CSS/JS for any web
 *                         host. There is no server, so the form posts to
 *                         NEXT_PUBLIC_ENQUIRY_ENDPOINT instead (see
 *                         scripts/build-static.mjs and .env.example).
 */
const isStaticExport = process.env.STATIC_EXPORT === "1";
const isStandalone = process.env.STANDALONE_BUILD === "1";

const nextConfig: NextConfig = {
  // The parent directories contain an unrelated package-lock.json; pin the
  // workspace root so Turbopack and next/font resolve against this project.
  turbopack: {
    root: path.resolve(__dirname),
  },
  ...(isStaticExport
    ? {
        output: "export",
        // /alwal/cbse → out/alwal/cbse/index.html, which every static host serves
        // at /alwal/cbse/ without extra rewrite rules.
        trailingSlash: true,
        // No image optimizer without a server; the files are served as-is.
        images: { unoptimized: true },
      }
    : {
        ...(isStandalone ? { output: "standalone" as const } : {}),
        // The Early Years photos are served at quality 90 (EyPhoto); everything else uses the default 75.
        images: { qualities: [75, 90] },
        // Landing pages live under /<school>/<program> (src/content/programs.ts).
        // A bare school URL (/alwal) goes to that branch's first programme.
        // (Redirects need a server; the static build writes out/<school>/index.html instead.)
        async redirects() {
          return Object.entries(PAGE_LIST).map(([school, programs]) => ({
            source: `/${school}`,
            destination: `/${school}/${programs[0]}`,
            permanent: false,
          }));
        },
      }),
};

export default nextConfig;
