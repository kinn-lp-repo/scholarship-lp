import type { ProgramSlug } from "@/content/programs";
import type { SchoolSlug } from "@/content/schools";
import type { Attribution, VisitorLocation } from "@/lib/geo";

/**
 * Sends an enquiry to the lead gateway (the proxy-server repo), which holds
 * the CRM tokens, stores the lead and delivers it to the branch's CRM with
 * retries. The pages hold no CRM URL or token.
 *
 *   Production   POST /api/enquiry on the page's own domain; nginx on the
 *                server passes it to the gateway's /sites/pallavi/enquiry.
 *   Local dev    NEXT_PUBLIC_ENQUIRY_URL, e.g. a gateway on
 *                http://localhost:8787/sites/pallavi/enquiry.
 *
 * The gateway validates the fields again, checks the class against the
 * branch's class master and the page's programme, and picks the delivery
 * (DigitalCaampus or the branch webhook for Boduppal and Keesara).
 *
 * Answers: {ok:true}, {ok:true, duplicate:true} when the CRM already has the
 * number, {ok:true, queued:true} when the CRM was slow (the gateway retries),
 * or {ok:false, error} with a message for the visitor.
 */

const ENQUIRY_URL = process.env.NEXT_PUBLIC_ENQUIRY_URL || "/api/enquiry";

export type LeadInput = {
  school: SchoolSlug;
  program: ProgramSlug;
  /** Which form on the page sent it. */
  source: "hero" | "cta";
  studentName: string;
  parentName: string;
  email: string;
  countryCode: string;
  phone: string;
  curriculumId: number;
  classId: number;
  attribution: Attribution;
  location: VisitorLocation | null;
  /** Single-use Cloudflare Turnstile token ("" when Turnstile is not configured). */
  turnstileToken: string;
};

export type LeadResult = { duplicate: boolean };

const UNREACHABLE = "We could not reach the enquiry service. Please call us instead.";
const FAILED = "We could not save your enquiry right now. Please call us instead.";

const TIMEOUT_MS = 15_000;

/** Resolves when the gateway accepted the lead (or already had it); rejects with a message for the visitor. */
export async function submitLead(input: LeadInput): Promise<LeadResult> {
  let res: Response;
  try {
    res = await fetch(ENQUIRY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        studentName: input.studentName.trim(),
        parentName: input.parentName.trim(),
        email: input.email.trim(),
        countryCode: input.countryCode,
        phone: input.phone.trim(),
        // The gateway reads every field as a string.
        curriculumId: String(input.curriculumId),
        classId: String(input.classId),
        // Empty strings when the visitor did not allow location.
        leadLatitude: input.location?.latitude ?? "",
        leadLongitude: input.location?.longitude ?? "",
        leadCity: input.location?.city ?? "",
        utmSource: input.attribution.source,
        utmMedium: input.attribution.medium,
        utmCampaign: input.attribution.campaign,
        gclid: input.attribution.gclid,
        fbclid: input.attribution.fbclid,
        gbraid: input.attribution.gbraid,
        wbraid: input.attribution.wbraid,
        turnstileToken: input.turnstileToken,
        source: input.source,
        school: input.school,
        program: input.program,
        page: window.location.href,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (err) {
    console.error("[enquiry] gateway unreachable:", err);
    throw new Error(UNREACHABLE);
  }
  const json = (await res.json().catch(() => null)) as { ok?: boolean; duplicate?: boolean; error?: string } | null;
  if (!res.ok || !json?.ok) {
    console.error(`[enquiry] gateway responded ${res.status}:`, json);
    throw new Error(json?.error || FAILED);
  }
  return { duplicate: Boolean(json.duplicate) };
}
