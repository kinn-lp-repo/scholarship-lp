import { ClipboardList, Phone } from "lucide-react";
import type { CbseContent } from "@/content/types";
import { CbseTrackedLink } from "./CbseTrackedLink";

/** Mobile frame: fixed Call / Enquire bar. */
export function CbseStickyBar({ content }: { content: CbseContent }) {
  const { contact, stickyBar } = content;
  return (
    <nav className="cbse-sticky fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-cbse-line bg-white lg:hidden" aria-label="Quick actions">
      <CbseTrackedLink track="phone" href={contact.phoneHref} className="cbse-sticky__item flex h-[76px] flex-col items-center justify-center gap-1.5 text-[13px] font-semibold text-cbse-ink">
        <Phone className="cbse-sticky__icon h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        {stickyBar.call}
      </CbseTrackedLink>
      <CbseTrackedLink
        track="apply"
        href="#cbse-enquire"
        className="cbse-sticky__item cbse-sticky__item--enquire flex h-[76px] flex-col items-center justify-center gap-1.5 bg-cbse-gold-soft text-[13px] font-semibold text-cbse-ink"
      >
        <ClipboardList className="cbse-sticky__icon h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
        {stickyBar.enquire}
      </CbseTrackedLink>
    </nav>
  );
}
