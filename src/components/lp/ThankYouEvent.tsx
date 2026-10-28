"use client";

import { useEffect } from "react";
import type { ProgramSlug } from "@/content/programs";
import type { SchoolSlug } from "@/content/schools";
import { trackFormSubmitted } from "@/lib/gtm";
import { takeThankYou } from "@/lib/thankYou";

/** Pushes <program>-pgosFormSubmitted on the thank-you page, once per accepted enquiry (src/lib/thankYou.ts); renders nothing. */
export function ThankYouEvent({ school, program }: { school: SchoolSlug; program: ProgramSlug }) {
  useEffect(() => {
    const pending = takeThankYou(school, program);
    if (pending) trackFormSubmitted(program, pending.eventData);
  }, [school, program]);
  return null;
}
