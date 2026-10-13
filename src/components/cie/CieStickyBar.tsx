import { ClipboardList, MessageCircle, Phone } from "lucide-react";
import type { CieContent } from "@/content/types";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";

/** Small screens: fixed Call / WhatsApp / Enquire bar (mobile frame 1-1054). */
export function CieStickyBar({ content }: { content: CieContent }) {
  const { contact, stickyBar } = content;
  const cell = "cie-sticky__item cie-display flex h-16 flex-col items-center justify-center gap-1 text-[14px] font-bold";
  return (
    <nav className="cie-sticky fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 border-t border-cie-line bg-white lg:hidden" aria-label="Quick actions">
      <CbseTrackedLink track="phone" href={contact.phoneHref} className={`${cell} text-cie-ink`}>
        <Phone className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        {stickyBar.call}
      </CbseTrackedLink>
      <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className={`${cell} text-cie-ink`}>
        <MessageCircle className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        {stickyBar.whatsapp}
      </a>
      <CbseTrackedLink track="apply" href="#cie-enquire" className={`${cell} cie-sticky__item--enquire bg-cie-red text-white`}>
        <ClipboardList className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        {stickyBar.enquire}
      </CbseTrackedLink>
    </nav>
  );
}
