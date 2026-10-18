import type { EyProps } from "./EyPage";
import { EyLogo } from "./EyShared";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";

export function EyNavbar({ page, content }: EyProps) {
  const { nav } = content;
  return (
    <header id="top" className="ey-navbar sticky top-0 z-50 border-b border-[#eef0ef] bg-white">
      <div className="ey-container ey-navbar__inner flex h-[72px] items-center gap-4 lg:h-[86px]">
        <EyLogo school={page.school} priority className="max-w-full lg:max-w-[460px]" />
        <nav className="ey-navbar__links ml-auto hidden items-center gap-8 lg:flex" aria-label="Sections">
          {nav.links.map((link) => (
            <a key={link.href} href={link.href} className="ey-navbar__link ey-display text-[16px] font-medium text-ey-body transition-colors hover:text-ey-ink">
              {link.label}
            </a>
          ))}
        </nav>
        {/* Desktop only: on phones the fixed bottom bar (EyMobileBar) carries "Book a visit", so the navbar shows just the logo. */}
        <CbseTrackedLink track="apply" href="#ey-visit" className="ey-navbar__cta ey-btn ey-btn--primary ml-auto h-10 shrink-0 px-[22px] text-[15px] shadow-none max-lg:hidden lg:ml-[123px]">
          {nav.cta}
        </CbseTrackedLink>
      </div>
    </header>
  );
}
