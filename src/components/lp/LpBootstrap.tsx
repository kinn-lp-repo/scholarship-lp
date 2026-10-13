"use client";

import { useEffect } from "react";
import { getVisitorLocation } from "@/lib/geo";
import { installPgosEvents } from "@/lib/gtm";

/**
 * Runs once per page visit, from the root layout:
 *
 * - exposes window.PGOSEvents and pushes `eventsSystemLoaded` (src/lib/gtm.ts);
 * - asks the browser for the visitor's location. If they allow it, the
 *   latitude, longitude and city are captured and every enquiry form on the
 *   page sends them in hidden fields (leadLatitude, leadLongitude, leadCity).
 *   If they decline, the lead goes out without them. Nothing is shown either way.
 */
export function LpBootstrap() {
  useEffect(() => {
    installPgosEvents();
    void getVisitorLocation();
  }, []);
  return null;
}
