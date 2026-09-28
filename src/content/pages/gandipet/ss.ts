/**
 * Copy for Pallavi International School, Gandipet · Senior Secondary (/gandipet/ss).
 *
 * The Senior Secondary design is not built yet, so this page uses the form-only
 * placeholder (src/content/placeholder.ts). When the design lands, switch to
 * that programme's content type and builder.
 * Replace whole sections below as this page's own copy arrives, e.g.
 *
 *   export default {
 *     ...base,
 *     hero: { ...base.hero, title: "…" },
 *   } satisfies SsContent;
 */
import type { SsContent } from "@/content/types";
import { buildPlaceholderContent } from "@/content/placeholder";
import { requirePage } from "@/content/programs";

const base = buildPlaceholderContent(requirePage("gandipet", "ss"));

export default { ...base } satisfies SsContent;
