import { CalendarDays, Phone } from "lucide-react";
import type { EyContent } from "@/content/types";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";

/** Phones: Call / Book a visit bar, fixed to the bottom of the screen. */
export function EyMobileBar({ content }: { content: EyContent }) {
  const { contact, mobileBar } = content;
  return (
    <nav className="ey-mbar" aria-label="Quick actions">
      <CbseTrackedLink track="phone" href={contact.phoneHref} className="ey-mbar__item">
        <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        {mobileBar.call}
      </CbseTrackedLink>
      <CbseTrackedLink track="apply" href="#ey-enquire" className="ey-mbar__item ey-mbar__item--book">
        <CalendarDays className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        {mobileBar.book}
      </CbseTrackedLink>
    </nav>
  );
}
