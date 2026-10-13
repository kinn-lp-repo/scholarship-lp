/**
 * Google Tag Manager events.
 *
 * Each branch has its own container (`gtmId` in src/content/schools.ts),
 * loaded on its pages by src/app/[school]/layout.tsx. The events pushed here are the Pallavi Group's site-wide "PGOS Events System"
 * (the events script used on the group's websites), so the same GTM
 * triggers work on these pages:
 *
 *   eventsSystemLoaded  once per page load, when the tracking is ready
 *   pgosFormSubmitted   an enquiry form was submitted: formId, formType,
 *                       formSource and the form's field values (select
 *                       fields carry the option text, e.g. "Grade I")
 *   formSubmit          any other form (none on these pages)
 *   mobevenT            a tel: link was clicked: phoneNumber, elementText,
 *                       pageUrl, pageTitle
 *   emaiLevenT          a mailto: link was clicked: emailAddress,
 *                       elementText, pageUrl, pageTitle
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
  if (process.env.NODE_ENV !== "production") {
    console.log("Event tracked:", eventName, eventObject);
  }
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

/** An enquiry form was submitted (fired on submit, as the site script does, once the fields are valid). */
export function trackFormSubmitted(form: HTMLFormElement, { formId, source }: { formId: string; source: string }) {
  trackEvent("pgosFormSubmitted", { formId, formType: "main_enquiry", formSource: source, ...extractFormData(form) });
}

function linkContext(link: HTMLAnchorElement) {
  return { elementText: (link.textContent ?? "").trim(), pageUrl: window.location.href, pageTitle: document.title };
}

/** A tel: link was clicked. */
export function trackPhoneClick(link: HTMLAnchorElement) {
  trackEvent("mobevenT", { phoneNumber: link.getAttribute("href")?.replace(/^tel:/, "") ?? "", ...linkContext(link) });
}

/** A mailto: link was clicked. */
export function trackEmailClick(link: HTMLAnchorElement) {
  trackEvent("emaiLevenT", { emailAddress: link.getAttribute("href")?.replace(/^mailto:/, "") ?? "", ...linkContext(link) });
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
