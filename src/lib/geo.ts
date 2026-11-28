/**
 * Optional visitor location. Asks the browser once per page load; if the
 * visitor allows it, resolves latitude, longitude and a city name (via a
 * keyless reverse-geocoding service). Any refusal or failure resolves to null
 * and the form simply submits without location.
 */

export type VisitorLocation = { latitude: string; longitude: string; city: string };

let pending: Promise<VisitorLocation | null> | null = null;

export function getVisitorLocation(): Promise<VisitorLocation | null> {
  if (pending) return pending;
  pending = new Promise<VisitorLocation | null>((resolve) => {
    if (typeof window === "undefined" || !("geolocation" in navigator)) return resolve(null);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const latitude = coords.latitude.toFixed(6);
        const longitude = coords.longitude.toFixed(6);
        resolve({ latitude, longitude, city: await reverseGeocode(coords.latitude, coords.longitude) });
      },
      () => resolve(null),
      { enableHighAccuracy: false, timeout: 10_000, maximumAge: 10 * 60_000 },
    );
  });
  return pending;
}

async function reverseGeocode(lat: number, lng: number): Promise<string> {
  try {
    const res = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lng}&localityLanguage=en`, {
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) return "";
    const data = (await res.json()) as { city?: string; locality?: string; principalSubdivision?: string };
    return (data.city || data.locality || data.principalSubdivision || "").trim();
  } catch {
    return "";
  }
}

export type Attribution = { source: string; medium: string; campaign: string; term: string; content: string; gclid: string; fbclid: string; gbraid: string; wbraid: string };

const EMPTY_ATTRIBUTION: Attribution = { source: "", medium: "", campaign: "", term: "", content: "", gclid: "", fbclid: "", gbraid: "", wbraid: "" };
const ATTRIBUTION_KEY = "pallavi-attribution";

/**
 * Campaign attribution and ad click ids from the landing URL. The CRM's own
 * parameter names come first (?leadSourceName=…&leadMedium=…&leadCampaignName=…);
 * standard utm_* names are accepted as a fallback. Remembered for the session
 * so they survive if the URL is cleaned before the form is submitted.
 */
export function getAttribution(): Attribution {
  if (typeof window === "undefined") return EMPTY_ATTRIBUTION;
  const p = new URLSearchParams(window.location.search);
  const first = (...keys: string[]) => keys.map((k) => p.get(k)?.trim() ?? "").find(Boolean) ?? "";
  const fromUrl: Attribution = {
    source: first("leadSourceName", "utm_source"),
    medium: first("leadMedium", "utm_medium"),
    campaign: first("leadCampaignName", "utm_campaign"),
    term: first("utm_term"),
    content: first("utm_content"),
    gclid: first("gclid"),
    fbclid: first("fbclid"),
    // Google Ads click ids for iOS app (gbraid) and web-to-app (wbraid) traffic, sent when gclid can't be.
    gbraid: first("gbraid"),
    wbraid: first("wbraid"),
  };
  let stored: Partial<Attribution> = {};
  try {
    stored = JSON.parse(sessionStorage.getItem(ATTRIBUTION_KEY) ?? "{}") as Partial<Attribution>;
  } catch {
    stored = {};
  }
  const merged: Attribution = { ...EMPTY_ATTRIBUTION, ...stored };
  for (const k of Object.keys(fromUrl) as (keyof Attribution)[]) if (fromUrl[k]) merged[k] = fromUrl[k];
  try {
    sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(merged));
  } catch {
    /* storage unavailable: use what we have */
  }
  return merged;
}
