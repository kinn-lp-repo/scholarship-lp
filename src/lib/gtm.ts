/**
 * Google Tag Manager events.
 *
 * Each branch has its own container (`gtmId` in src/content/schools.ts),
 * loaded on its pages by src/app/[school]/layout.tsx. The events pushed here are the Pallavi Group's site-wide "PGOS Events System"
 * (the events script used on the group's websites), so the same GTM
 * triggers work on these pages:
 *
 *   eventsSystemLoaded         once per page load, when the tracking is ready
 *   <program>-pgosFormSubmitted the gateway accepted a new lead; pushed once on the
 *                              thank-you page (<page>/thank-you/): formId, formType,
 *                              formSource, program and the form's field values
 *                              (select fields carry the option text, e.g. "Grade I")
 *   <program>-mobevenT         a tel: link was clicked: phoneNumber, elementText,
 *                              pageUrl, pageTitle, program
 *   <program>-emaiLevenT       a mailto: link was clicked: emailAddress,
 *                              elementText, pageUrl, pageTitle, program
 *
 * <program> is the landing page's programme slug, so each curriculum fires its
 * own event: ey-pgosFormSubmitted, cbse-mobevenT, cie-emaiLevenT, ss-… (the
 * Senior Secondary placeholder pages). /pk-alwal is an Early Years page (ey-).
 *
 * Every event carries an ISO `timestamp`. Each push also dispatches a
 * `customEventTracked` DOM event (detail: { eventName, eventData }) for any
 * other listener, and `window.PGOSEvents.track` is exposed as on the group's
 * sites. These names are the triggers configured inside the GTM container,
 * so they must not be renamed.
 *
 * Difference from the script: it attaches to forms and links on
 * DOMContentLoaded; here the React components call the helpers directly,
 * which also covers forms that re-mount (after "Send another enquiry").
 */

type EventData = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: EventData[];
    PGOSEvents?: { track: typeof trackEvent; initialize: () => void };
  }
}

/** Pushes an event to the dataLayer (with a timestamp) and announces it as a DOM event. */
export function trackEvent(eventName: string, eventData: EventData = {}) {
  if (typeof window === "undefined") return;
  const eventObject: EventData = { event: eventName, timestamp: new Date().toISOString(), ...eventData };
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(eventObject);
  console.info("Custom event triggered:", eventName, eventObject);
  document.dispatchEvent(new CustomEvent("customEventTracked", { detail: { eventName, eventData }, bubbles: true, cancelable: true }));
}

/**
 * The form's field values for tracking, keyed by the field's name (or id, or
 * placeholder), lower-cased with non-alphanumerics as "_". Password and file
 * inputs and empty fields are left out; a select contributes its option text.
 * Same rules as the group's events script.
 */
export function extractFormData(form: HTMLFormElement): Record<string, string> {
  const data: Record<string, string> = {};
  form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>("input, select, textarea").forEach((input) => {
    if (input.type === "password" || input.type === "file") return;
    const name = input.name || input.id || ("placeholder" in input && input.placeholder) || "field";
    const value = input instanceof HTMLSelectElement ? input.options[input.selectedIndex]?.text || input.value || "" : input.value || "";
    if (value.trim()) data[name.replace(/[^a-zA-Z0-9]/g, "_").toLowerCase()] = value.trim();
  });
  return data;
}

/** The event name for a page's programme: "ey" + "mobevenT" → "ey-mobevenT". */
const programEvent = (program: string, name: string) => `${program}-${name}`;

/** The data of a form's pgosFormSubmitted event, read from the form at submit time (the thank-you page pushes it later). */
export function formSubmittedData(form: HTMLFormElement, { formId, source, program }: { formId: string; source: string; program: string }): EventData {
  return { formId, formType: "main_enquiry", formSource: source, program, ...extractFormData(form) };
}

/** An enquiry form was submitted and the gateway accepted it as a new lead (not on every submit, unlike the site script). */
export function trackFormSubmitted(program: string, data: EventData) {
  trackEvent(programEvent(program, "pgosFormSubmitted"), data);
}

function linkContext(link: HTMLAnchorElement) {
  return { elementText: (link.textContent ?? "").trim(), pageUrl: window.location.href, pageTitle: document.title };
}

/** A tel: link was clicked. */
export function trackPhoneClick(link: HTMLAnchorElement, program: string) {
  trackEvent(programEvent(program, "mobevenT"), { phoneNumber: link.getAttribute("href")?.replace(/^tel:/, "") ?? "", ...linkContext(link), program });
}

/** A mailto: link was clicked. */
export function trackEmailClick(link: HTMLAnchorElement, program: string) {
  trackEvent(programEvent(program, "emaiLevenT"), { emailAddress: link.getAttribute("href")?.replace(/^mailto:/, "") ?? "", ...linkContext(link), program });
}

let installed = false;

/**
 * Exposes window.PGOSEvents and announces the tracking as loaded, once per
 * page load (called from src/components/lp/LpBootstrap.tsx in the root layout).
 */
export function installPgosEvents() {
  if (typeof window === "undefined" || installed) return;
  installed = true;
  window.PGOSEvents = {
    track: trackEvent,
    // The site script re-attaches DOM listeners here; on these pages the components push the events themselves.
    initialize: () => {},
  };
  if (process.env.NODE_ENV !== "production") console.log("PGOS Events System Loaded");
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: "eventsSystemLoaded", message: "PGOS Events System Initialized Successfully" });
}

/**
 * The Google Tag Manager loader, delayed for page speed: the container
 * (and every tag in it: Ads, GA4, Facebook, Clarity, ...) loads on the
 * visitor's first scroll, tap, click, key press or mouse move, or 4 s after
 * the page became interactive, whichever comes first. Loading it straight
 * away cost about 2 s of blocked main thread on a mid-range phone. Events
 * pushed before it loads (form submits, clicks) wait in window.dataLayer and
 * are processed when the container arrives, so none are lost; only a visitor
 * who leaves within 4 s without touching the page is not counted. The
 * thank-you pages (src/lib/thankYou.ts) load it straight away, so their page
 * view and conversion are never missed.
 */
export const gtmLoaderScript = (gtmId: string) =>
  `(function(w,d,l,i){w[l]=w[l]||[];var done=false;function load(){if(done)return;done=true;w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var j=d.createElement('script');j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+(l!='dataLayer'?'&l='+l:'');d.head.appendChild(j);}['scroll','pointerdown','touchstart','keydown','mousemove'].forEach(function(e){w.addEventListener(e,load,{passive:true,once:true});});if(w.location.pathname.indexOf('/thank-you')>-1)load();else setTimeout(load,4000);})(window,document,'dataLayer',${JSON.stringify(gtmId)});`;
