/**
 * Copy for Pallavi Aware International School, Saroornagar · Early Years (/saroornagar/ey).
 *
 * Starts from the Early Years template (src/content/template-ey.ts), which
 * fills in the school facts and leaves [bracketed] placeholders for the rest.
 * Replace whole sections below as this page's own copy arrives, e.g.
 *
 *   export default {
 *     ...base,
 *     hero: { ...base.hero, rating: { value: "4.6", text: "[000]+ Google reviews" } },
 *   } satisfies EyContent;
 */
import type { EyContent } from "@/content/types";
import { buildEyContent } from "@/content/template-ey";
import { requirePage } from "@/content/programs";

const base = buildEyContent(requirePage("saroornagar", "ey"));

export default { ...base } satisfies EyContent;
