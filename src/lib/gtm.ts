/**
 * Google Tag Manager.
 *
 * The container is loaded once, for every route, in src/app/layout.tsx. The
 * helpers below push events to window.dataLayer. The event names are the
 * triggers configured inside the GTM container, so they must not be renamed:
 *
 *   reg-button        Enquire / Book-a-seat CTA clicked
 *   dpsFormSubmit     enquiry form submit button clicked (before validation)
 *   dpsFormSubmitted  enquiry form submitted successfully
 *   mobevenT          phone number link clicked
 *   emailevenT        email address link clicked
 */

/** One container for the whole group. Override per deployment with NEXT_PUBLIC_GTM_ID (inlined at build time). */
export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || "GTM-W2SMHNC";

type EventData = Record<string, unknown>;

declare global {
  interface Window {
    dataLayer?: EventData[];
  }
}

export const sendGTMEvent = (eventName: string, eventData: EventData = {}) => {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: eventName, ...eventData });
  if (process.env.NODE_ENV !== "production") {
    console.log("GTM Event Fired:", eventName, eventData);
  }
};

const base = (extra: EventData): EventData => ({
  timestamp: new Date().toISOString(),
  "gtm.uniqueEventId": Date.now(),
  ...extra,
});

/** "Apply Now" for a CTA click; anything else (e.g. "Registration Form") for a successful form submission. */
export const handleApplyClick = (buttonText: string) => {
  const eventName = buttonText === "Apply Now" ? "reg-button" : "dpsFormSubmitted";
  sendGTMEvent(eventName, base({ elementText: buttonText, contact_type: buttonText }));
};

/** Submit button clicked; fires on every attempt, whether or not the lead is accepted. */
export const handleFormSubmitClick = (buttonText: string) =>
  sendGTMEvent("dpsFormSubmit", base({ elementText: buttonText, contact_type: "Form" }));

export const handleMobileClick = (phoneNumber: string) =>
  sendGTMEvent("mobevenT", base({ elementText: phoneNumber, phoneNumber, contact_type: "Phone" }));

export const handleEmailClick = (emailAddress: string) =>
  sendGTMEvent("emailevenT", base({ elementText: emailAddress, emailAddress, contact_type: "Email" }));
