import { NextResponse } from "next/server";
import { BRANCH_CLASSES, classLabel, findClass } from "@/content/classes";
import { getPage } from "@/content/programs";

/**
 * Admissions enquiry endpoint, shared by every school's landing pages.
 *
 * Validates the lead, checks the Cloudflare Turnstile token, maps the lead to
 * the DigitalCaampus lead API payload (see ENQUIRY_FORMS_INTEGRATION.md) and
 * forwards it server-side, so the API token never reaches the browser. The
 * lead carries `school` and `program` (the landing page it came from); the
 * class is checked against that branch's class master and the page's
 * curricula, and the branch's own CRM ids (class, curriculum, admission type)
 * go out with the lead.
 *
 * Environment (see .env.example; production reads them from GitHub secrets):
 *   LEAD_API_URL              POST endpoint of the lead API
 *   LEAD_API_AUTH_TOKEN       value for the payload's "AuthToken"; a branch can
 *                             have its own as LEAD_API_AUTH_TOKEN_<SCHOOL>
 *                             (e.g. LEAD_API_AUTH_TOKEN_ALWAL), which wins
 *   LEAD_API_SOURCE           value for the payload's "Source" (default "Website")
 *   LEAD_CHANNEL_ID           leadChannelId (fixed, default 1)
 *   LEAD_SOURCE_ID            leadSourceId (fixed, default 1; the API rejects leads without it)
 *   LEAD_SOURCE_NAME          leadSourceName when the URL has no utm_source (default "Website");
 *                             the CRM rejects leads without a source name
 *   LEAD_WEBHOOK_URL_<SCHOOL> Lead webhook of a branch that is not on DigitalCaampus
 *                             (`delivery: "webhook"` in its class master: Boduppal,
 *                             Keesara). Its leads go there instead, as
 *                             { parent_name, student_name, phone, email,
 *                             curriculum, class, area }.
 *   TURNSTILE_SECRET_KEY      Cloudflare Turnstile secret. When set, every lead
 *                             must carry a valid token; when unset (local
 *                             development) the check is skipped with a warning.
 *   ENQUIRY_ALLOWED_ORIGINS   Comma-separated origins allowed to call this route
 *                             cross-site (CORS). Only needed when the static export
 *                             (npm run build:static) is hosted on a different domain
 *                             from this API. Unset = same-origin only.
 */

type LeadPayload = {
  AuthToken: string;
  Source: string;
  /* Optional: the Early Years hero form asks for the parent's name, mobile and programme only. */
  studentName?: string;
  email?: string;
  mobileNumber: string;
  classId: number;
  /* The CRM keeps curriculum and admission type as separate fields on the lead. */
  curriculumId: number;
  admissionTypeId: number;
  leadChannelId: number;
  leadSourceId: number;
  /* utm_source, else the configured default: the CRM rejects leads without one. */
  leadSourceName: string;
  leadMedium: string;
  leadCampaignName: string;
  fatherName: string;
  /* Empty strings when the visitor did not allow location, as in the reference integration. */
  leadLatitude: string;
  leadLongitude: string;
  leadCity: string;
  customValues: {
    gclid: string;
    fbclid: string;
  };
};

const INDIA_MOBILE_RE = /^[6-9]\d{9}$/;
const INTL_RE = /^\d{6,14}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
const NAME_RE = /^[A-Za-z][A-Za-z .'-]{1,59}$/;
const COORD_RE = /^-?\d{1,3}(\.\d+)?$/;

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

function clean(value: unknown, max = 200) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Keeps only the entries that have a value, so absent optionals are omitted from the payload. */
function present<T extends Record<string, string>>(obj: T): Partial<T> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== "")) as Partial<T>;
}

function bad(error: string, status = 422) {
  return NextResponse.json({ ok: false, error }, { status });
}

/** Body of a branch lead webhook (branches with `delivery: "webhook"` in their class master). */
type WebhookLead = {
  parent_name: string;
  student_name: string;
  phone: string;
  email: string;
  curriculum: string;
  class: string;
  area: string;
};

/**
 * Sends the lead to the branch's own webhook, LEAD_WEBHOOK_URL_<SCHOOL>. The
 * URL carries the webhook's key, so it lives in the environment, never in the
 * code or the browser.
 */
async function deliverToWebhook(tag: string, school: string, lead: WebhookLead, source: string): Promise<Response> {
  const name = `LEAD_WEBHOOK_URL_${school.toUpperCase()}`;
  const url = process.env[name];
  const summary = JSON.stringify({ curriculum: lead.curriculum, class: lead.class, source });
  if (!url) {
    if (process.env.NODE_ENV === "production") {
      console.error(`${tag} ${name} is not set; lead not delivered`, summary);
      return bad("The enquiry service is not configured. Please call us instead.", 503);
    }
    console.info(`${tag} (dev, no ${name}) would send:`, JSON.stringify(lead));
    return NextResponse.json({ ok: true });
  }
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(lead),
      signal: AbortSignal.timeout(15_000),
    });
    const text = await res.text();
    if (res.status === 409) {
      console.info(`${tag} duplicate (webhook)`, summary, text.slice(0, 200));
      return NextResponse.json({ ok: true, duplicate: true });
    }
    if (!res.ok) {
      console.error(`${tag} lead webhook error`, res.status, text.slice(0, 500));
      return bad("We could not save your enquiry right now. Please call us instead.", 502);
    }
    console.info(`${tag} delivered (webhook)`, summary);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(`${tag} lead webhook unreachable`, err instanceof Error ? err.message : err);
    return bad("We could not reach the enquiry service. Please call us instead.", 502);
  }
}

/** The branch's own token when configured (LEAD_API_AUTH_TOKEN_ALWAL), else the shared one. */
function authTokenFor(school: string) {
  return process.env[`LEAD_API_AUTH_TOKEN_${school.toUpperCase()}`] || process.env.LEAD_API_AUTH_TOKEN || "";
}

/** The visitor's IP for Turnstile, when a proxy or Cloudflare passes it on. */
function clientIp(request: Request) {
  return request.headers.get("cf-connecting-ip") || request.headers.get("x-real-ip") || request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "";
}

let warnedNoTurnstile = false;

/**
 * Verifies the Turnstile token with Cloudflare. Returns "" when it passes, or
 * a short reason. Without TURNSTILE_SECRET_KEY the check is skipped (local
 * development); production logs a warning once so a missing secret is noticed.
 */
async function verifyTurnstile(token: string, ip: string, tag: string): Promise<string> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (!warnedNoTurnstile) {
      warnedNoTurnstile = true;
      (process.env.NODE_ENV === "production" ? console.error : console.info)(`${tag} TURNSTILE_SECRET_KEY is not set; leads are accepted without the Turnstile check`);
    }
    return "";
  }
  if (!token) return "missing-token";
  try {
    const res = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ secret, response: token, ...(ip ? { remoteip: ip } : {}) }),
      signal: AbortSignal.timeout(10_000),
    });
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (data.success) return "";
    return data["error-codes"]?.join(",") || `http-${res.status}`;
  } catch (err) {
    return `unreachable: ${err instanceof Error ? err.message : String(err)}`;
  }
}

/**
 * CORS for the static export, whose pages may be served from another domain.
 * Origins are matched exactly against ENQUIRY_ALLOWED_ORIGINS; a request from
 * anywhere else gets no CORS headers and the browser blocks the response.
 */
const ALLOWED_ORIGINS = (process.env.ENQUIRY_ALLOWED_ORIGINS ?? "")
  .split(",")
  .map((o) => o.trim().replace(/\/$/, ""))
  .filter(Boolean);

function withCors(request: Request, response: Response): Response {
  const origin = request.headers.get("origin");
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    response.headers.set("Access-Control-Allow-Origin", origin);
    response.headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    response.headers.set("Access-Control-Allow-Headers", "Content-Type");
    response.headers.set("Access-Control-Max-Age", "86400");
    response.headers.append("Vary", "Origin");
  }
  return response;
}

export async function OPTIONS(request: Request) {
  return withCors(request, new Response(null, { status: 204 }));
}

export async function POST(request: Request) {
  return withCors(request, await handleEnquiry(request));
}

async function handleEnquiry(request: Request): Promise<Response> {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return bad("Invalid request", 400);
  }

  // Honeypot: bots fill the hidden "website" field, people don't.
  if (clean(body.website)) {
    return NextResponse.json({ ok: true });
  }

  // The landing page the form was on decides which branch and curricula are valid.
  const page = getPage(clean(body.school, 30), clean(body.program, 10));
  if (!page) return bad("Unknown landing page.", 400);
  const tag = `[${page.key}]`;
  const branch = BRANCH_CLASSES[page.school.slug];

  const studentName = clean(body.studentName);
  const parentName = clean(body.parentName);
  const email = clean(body.email);
  const countryCode = clean(body.countryCode, 6).replace(/[^\d+]/g, "") || "+91";
  const national = clean(body.phone, 20).replace(/[\s()-]/g, "");
  const classId = Number(clean(body.classId, 10));
  const curriculumId = Number(clean(body.curriculumId, 10));
  const latitude = clean(body.leadLatitude, 20);
  const longitude = clean(body.leadLongitude, 20);
  const city = clean(body.leadCity, 80);

  if (studentName && !NAME_RE.test(studentName)) return bad("Please enter a valid student name.");
  if (!NAME_RE.test(parentName)) return bad("Please enter a valid parent name.");
  if (email && !EMAIL_RE.test(email)) return bad("Please enter a valid email address.");
  const phoneOk = countryCode === "+91" ? INDIA_MOBILE_RE.test(national) : INTL_RE.test(national);
  if (!phoneOk) return bad("Please enter a valid phone number.");
  const cls = findClass(page.school.slug, classId);
  if (!cls || cls.curriculumId !== curriculumId) {
    return bad("Please select the curriculum and grade.");
  }
  if (!page.curriculumIds.includes(cls.curriculumId) || !page.program.includesClass(cls.className, cls.kind)) {
    return bad("This grade is not offered on this page. Please select another.");
  }
  if (!branch.verified && branch.delivery !== "webhook") {
    console.warn(`${tag} class ids for ${page.school.slug} are placeholders (src/content/classes/${page.school.slug}.ts); classId ${cls.id} is not the CRM's`);
  }

  // Cloudflare Turnstile: the token is single-use, so it is checked once the fields are known to be valid.
  const turnstileFailure = await verifyTurnstile(clean(body.turnstileToken, 4096), clientIp(request), tag);
  if (turnstileFailure) {
    console.warn(`${tag} turnstile rejected`, turnstileFailure);
    return bad("We could not verify your browser. Please try again, or call us instead.", 403);
  }

  const hasLocation = COORD_RE.test(latitude) && COORD_RE.test(longitude);

  if (branch.delivery === "webhook") {
    return deliverToWebhook(tag, page.school.slug, {
      parent_name: parentName,
      student_name: studentName,
      // Dialling code and number together, e.g. +919876543210.
      phone: `${countryCode}${national}`,
      email,
      curriculum: cls.curriculum,
      class: classLabel(cls.className),
      // The visitor's locality, when they allowed location; empty otherwise.
      area: hasLocation ? city : "",
    }, clean(body.source, 10));
  }

  const payload: LeadPayload = {
    AuthToken: authTokenFor(page.school.slug),
    Source: process.env.LEAD_API_SOURCE || "Website",
    ...present({ studentName, email }),
    // National number for India; other countries carry their dialling code.
    mobileNumber: countryCode === "+91" ? national : `${countryCode.replace("+", "")}${national}`,
    // The branch's own CRM ids.
    classId: cls.id,
    curriculumId: cls.curriculumId,
    admissionTypeId: branch.admissionTypeId,
    leadChannelId: Number(process.env.LEAD_CHANNEL_ID ?? 1),
    leadSourceId: Number(process.env.LEAD_SOURCE_ID ?? 1),
    leadSourceName: clean(body.utmSource, 100) || process.env.LEAD_SOURCE_NAME || "Website",
    leadMedium: clean(body.utmMedium, 100),
    leadCampaignName: clean(body.utmCampaign, 150),
    fatherName: parentName,
    leadLatitude: hasLocation ? latitude : "",
    leadLongitude: hasLocation ? longitude : "",
    leadCity: hasLocation ? city : "",
    customValues: {
      gclid: clean(body.gclid, 200),
      fbclid: clean(body.fbclid, 200),
    },
  };

  const url = process.env.LEAD_API_URL;
  if (!url) {
    const redacted = { ...payload, AuthToken: "***" };
    if (process.env.NODE_ENV === "production") {
      console.error(`${tag} LEAD_API_URL is not set; lead not delivered`, JSON.stringify(redacted));
      return bad("The enquiry service is not configured. Please call us instead.", 503);
    }
    console.info(`${tag} (dev, no LEAD_API_URL) would send:`, JSON.stringify(redacted));
    return NextResponse.json({ ok: true });
  }
  if (!payload.AuthToken) {
    console.error(`${tag} LEAD_API_AUTH_TOKEN is not set; lead not delivered`);
    return bad("The enquiry service is not configured. Please call us instead.", 503);
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15_000),
    });
    const text = await res.text();
    // The CRM answers 409 when this mobile number already has a lead in the
    // branch. From the visitor's side that is not a failure: they are on file.
    if (res.status === 409) {
      console.info(`${tag} duplicate`, JSON.stringify({ classId: cls.id, source: clean(body.source, 10), detail: text.slice(0, 200) }));
      return NextResponse.json({ ok: true, duplicate: true });
    }
    if (!res.ok) {
      console.error(`${tag} lead API error`, res.status, text.slice(0, 500));
      return bad("We could not save your enquiry right now. Please call us instead.", 502);
    }
    console.info(`${tag} delivered`, JSON.stringify({ branchId: branch.branchId, classId: cls.id, curriculumId: cls.curriculumId, source: clean(body.source, 10), page: clean(body.page, 300) }));
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(`${tag} lead API unreachable`, err instanceof Error ? err.message : err);
    return bad("We could not reach the enquiry service. Please call us instead.", 502);
  }
}
