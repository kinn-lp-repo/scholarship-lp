import type { ProgramSlug } from "@/content/programs";
import type { SchoolSlug } from "@/content/schools";

/**
 * The thank-you page (<landing page>/thank-you/, e.g. /alwal/cbse/thank-you/
 * or /pk-alwal/thank-you/). After the gateway accepts a new lead the enquiry
 * form stores the pgosFormSubmitted event data here and opens the page with a
 * full page load, so GTM sees a real page view of the thank-you URL. The page
 * reads the entry once: the event fires for a real enquiry only, never on a
 * reload or a direct visit.
 */

const KEY = "lp-thank-you";

type Pending = { school: SchoolSlug; program: ProgramSlug; eventData: Record<string, unknown> };

/** The current landing page's thank-you URL (the trailing slash matches the static export). */
export const thankYouPath = () => `${window.location.pathname.replace(/\/$/, "")}/thank-you/`;

/** Remembers the accepted enquiry for the thank-you page; false when storage is unavailable. */
export function rememberThankYou(pending: Pending): boolean {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(pending));
    return true;
  } catch {
    return false;
  }
}

/** The enquiry waiting for this page's thank-you, removed as it is read; null on a reload or direct visit. */
export function takeThankYou(school: SchoolSlug, program: ProgramSlug): Pending | null {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    sessionStorage.removeItem(KEY);
    const pending = JSON.parse(raw) as Pending;
    return pending.school === school && pending.program === program ? pending : null;
  } catch {
    return null;
  }
}
