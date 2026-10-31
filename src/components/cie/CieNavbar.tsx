import type { CieProps } from "./CiePage";
import { CieLogo } from "./CieShared";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";

export function CieNavbar({ page, content }: CieProps) {
  const { nav } = content;
  // Links to optional sections show only when the page has that section.
  const links = nav.links.filter((link) => (link.href !== "#cie-competitive" || content.competitive) && (link.href !== "#cie-boarding" || content.boarding));
  return (
    <header id="top" className="cie-navbar sticky top-0 z-50 border-b border-cie-line bg-white">
      <div className="cie-container cie-navbar__inner flex h-16 items-center justify-center lg:h-[82px] lg:justify-start">
        <CieLogo school={page.school} priority />
        <span aria-hidden="true" className="cie-navbar__divider ml-4 hidden h-[34px] w-px bg-cie-line lg:block lg:ml-[22px]" />
        <p className="cie-navbar__label cie-display ml-3 hidden text-[12.5px] leading-[16px] font-semibold text-cie-ink lg:block lg:ml-[15px] lg:text-[13.5px]">
          {nav.label[0]}
          <br />
          {nav.label[1]}
        </p>

        <nav className="cie-navbar__links ml-auto hidden items-center gap-[21px] xl:flex" aria-label="Sections">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="cie-navbar__link text-[15px] font-medium text-cie-body transition-colors hover:text-cie-ink">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="cie-navbar__actions ml-auto hidden items-center lg:flex xl:ml-6">
          <CbseTrackedLink track="apply" href="#cie-enquire" className="cie-navbar__cta cie-btn cie-btn--red h-9 px-4 text-[14px] lg:h-10 lg:px-[19px] lg:text-[15px]">
            {nav.enquire}
          </CbseTrackedLink>
        </div>
      </div>
    </header>
  );
}
