/**
 * Copy for Pallavi International School, Gandipet · Cambridge International (/gandipet/cie).
 *
 * Starts from the Cambridge template (src/content/template-cie.ts), which
 * fills in the school facts and leaves [bracketed] placeholders for the rest.
 * Replace whole sections below as this page's own copy arrives, e.g.
 *
 *   export default {
 *     ...base,
 *     hero: { ...base.hero, body: "…" },
 *   } satisfies CieContent;
 */
import type { CieContent } from "@/content/types";
import { buildCieContent } from "@/content/template-cie";
import { requirePage } from "@/content/programs";

const base = buildCieContent(requirePage("gandipet", "cie"));

/* Gandipet has no residential facility, so the design's Boarding section (and its nav link) is left out. */
const { boarding: _noBoarding, ...withoutBoarding } = base;
void _noBoarding;

export default { ...withoutBoarding } satisfies CieContent;
