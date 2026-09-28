import { Phone } from "lucide-react";
import type { SectionProps } from "./CbsePage";
import { CbseLogo } from "./CbseLogo";
import { CbseTrackedLink } from "./CbseTrackedLink";

export function CbseNavbar({ page, content }: SectionProps) {
  const { contact, nav } = content;
  return (
    <header id="top" className="cbse-navbar sticky top-0 z-50 border-b border-cbse-line bg-white">
      <div className="cbse-container cbse-navbar__inner flex h-[68px] items-center justify-between gap-4 lg:h-20">
        <CbseLogo school={page.school} priority />
        <div className="cbse-navbar__actions flex items-center gap-5">
          <CbseTrackedLink
            track="phone"
            href={contact.phoneHref}
            className="cbse-navbar__phone hidden items-center gap-3 text-lg font-medium text-cbse-green hover:text-cbse-green-dark lg:inline-flex"
          >
            <Phone className="cbse-navbar__phone-icon h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
            {contact.phoneDisplay}
          </CbseTrackedLink>
          <CbseTrackedLink track="apply" href="#cbse-enquire" className="cbse-navbar__cta cbse-btn cbse-btn--nav hidden lg:inline-flex">
            {nav.enquire}
          </CbseTrackedLink>
        </div>
      </div>
    </header>
  );
}
