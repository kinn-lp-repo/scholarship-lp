import { ClipboardList, Phone } from "lucide-react";
import type { CieContent } from "@/content/types";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";

/** Small screens: fixed Call / Enquire bar. */
export function CieStickyBar({ content }: { content: CieContent }) {
  const { contact, stickyBar } = content;
  const cell = "cie-sticky__item cie-display flex h-16 flex-col items-center justify-center gap-1 text-[14px] font-bold";
  return (
    <nav className="cie-sticky fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-cie-line bg-white lg:hidden" aria-label="Quick actions">
      <CbseTrackedLink track="phone" href={contact.phoneHref} className={`${cell} text-cie-ink`}>
        <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        {stickyBar.call}
      </CbseTrackedLink>
      <CbseTrackedLink track="apply" href="#cie-enquire" className={`${cell} cie-sticky__item--enquire bg-cie-red text-white`}>
        <ClipboardList className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        {stickyBar.enquire}
      </CbseTrackedLink>
    </nav>
  );
}
