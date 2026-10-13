import { ClipboardList, MessageCircle, Phone } from "lucide-react";
import type { SectionProps } from "./CbsePage";
import { CbseTrackedLink } from "./CbseTrackedLink";

/** Mobile frame: fixed Call / WhatsApp / Enquire bar. */
export function CbseMobileBar({ content }: SectionProps) {
  const { contact: CONTACT, stickyBar: STICKY_BAR } = content;
  return (
    <nav className="cbse-mbar" aria-label="Quick actions">
      <CbseTrackedLink track="phone" href={CONTACT.phoneHref} className="cbse-mbar__item">
        <Phone className="cbse-mbar__icon h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        {STICKY_BAR.call}
      </CbseTrackedLink>
      <a href={CONTACT.whatsappHref} target="_blank" rel="noopener noreferrer" className="cbse-mbar__item">
        <MessageCircle className="cbse-mbar__icon h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        {STICKY_BAR.whatsapp}
      </a>
      <CbseTrackedLink track="apply" href="#cbse-enquire" className="cbse-mbar__item cbse-mbar__item--enquire">
        <ClipboardList className="cbse-mbar__icon h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        {STICKY_BAR.enquire}
      </CbseTrackedLink>
    </nav>
  );
}
