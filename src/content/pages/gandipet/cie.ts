/**
 * Copy for Pallavi International School, Gandipet · Cambridge International (CIE) (/gandipet/cie).
 *
 * The Cambridge International (CIE) design is not built yet, so this page uses the form-only
 * placeholder (src/content/placeholder.ts). When the design lands, switch to
 * that programme's content type and builder.
 * Replace whole sections below as this page's own copy arrives, e.g.
 *
 *   export default {
 *     ...base,
 *     hero: { ...base.hero, title: "…" },
 *   } satisfies CieContent;
 */
import type { CieContent } from "@/content/types";
import { buildPlaceholderContent } from "@/content/placeholder";
import { requirePage } from "@/content/programs";

const base = buildPlaceholderContent(requirePage("gandipet", "cie"));

export default { ...base } satisfies CieContent;
