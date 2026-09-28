/**
 * Copy for Pallavi International School, Thumukunta · CBSE (/thumukunta/cbse).
 *
 * Starts from the CBSE template (src/content/template.ts), which fills in
 * the school facts and leaves [bracketed] placeholders for the rest.
 * Replace whole sections below as this page's own copy arrives, e.g.
 *
 *   export default {
 *     ...base,
 *     hero: { ...base.hero, title: "…" },
 *   } satisfies CbseContent;
 */
import type { CbseContent } from "@/content/types";
import { buildCbseContent } from "@/content/template";
import { requirePage } from "@/content/programs";

const base = buildCbseContent(requirePage("thumukunta", "cbse"));

export default { ...base } satisfies CbseContent;
