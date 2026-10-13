import { Phone } from "lucide-react";
import type { SectionProps } from "./CbsePage";
import { CbseLogo } from "./CbseLogo";
import { CbseTrackedLink } from "./CbseTrackedLink";

export function CbseNavbar({ page, content }: SectionProps) {
  const { contact: CONTACT, nav: NAV } = content;
  return (
    <header id="top" className="cbse-navbar sticky top-0 z-50 bg-white shadow-[0_1px_0_#e9edeb] lg:shadow-none">
      <div className="cbse-container cbse-navbar__inner flex h-[68px] items-center justify-between gap-4 lg:h-20">
        <CbseLogo school={page.school} priority />
        <div className="cbse-navbar__actions flex shrink-0 items-center gap-6">
          <CbseTrackedLink
            track="phone"
            href={CONTACT.phoneHref}
            className="cbse-navbar__phone hidden items-center gap-3 text-[18px] font-medium text-cbse-green hover:text-cbse-green-dark lg:inline-flex"
          >
            <Phone className="cbse-navbar__phone-icon h-6 w-6" strokeWidth={1.5} aria-hidden="true" />
            {CONTACT.phoneDisplay}
          </CbseTrackedLink>
          <CbseTrackedLink track="apply" href="#cbse-enquire" className="cbse-navbar__cta cbse-btn cbse-btn--primary cbse-btn--nav">
            {NAV.enquire}
          </CbseTrackedLink>
        </div>
      </div>
    </header>
  );
}
