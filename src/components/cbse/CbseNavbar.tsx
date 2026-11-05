import type { SectionProps } from "./CbsePage";
import { CbseLogo } from "./CbseLogo";
import { CbseTrackedLink } from "./CbseTrackedLink";

export function CbseNavbar({ page, content }: SectionProps) {
  const { nav: NAV } = content;
  return (
    <header id="top" className="cbse-navbar sticky top-0 z-50 bg-white shadow-[0_1px_0_#e9edeb] lg:shadow-none">
      <div className="cbse-container cbse-navbar__inner flex h-[68px] items-center justify-center gap-4 lg:h-20 lg:justify-between">
        <CbseLogo school={page.school} priority />
        <div className="cbse-navbar__actions hidden shrink-0 items-center lg:flex">
          <CbseTrackedLink track="apply" href="#cbse-enquire" className="cbse-navbar__cta cbse-btn cbse-btn--primary cbse-btn--nav">
            {NAV.enquire}
          </CbseTrackedLink>
        </div>
      </div>
    </header>
  );
}
