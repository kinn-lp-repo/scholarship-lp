import { Mail, Phone } from "lucide-react";
import { CbseLogo } from "@/components/cbse/CbseLogo";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";
import type { SsSectionProps } from "./SsShared";

/** The dark top bar (school name, phone, email) and the white navbar (the branch logo, section links, Book a visit). */
export function SsHeader({ page, content }: SsSectionProps) {
  const { contact, topbar, nav } = content;
  return (
    <>
      <div className="ss-topbar bg-ss-navy-deep text-[13px] text-white/85">
        <div className="ss-container flex h-9 items-center justify-between gap-6">
          <p className="ss-topbar__tagline truncate">{topbar.tagline}</p>
          <div className="ss-topbar__contacts hidden shrink-0 items-center gap-7 lg:flex">
            {/* A page may show a [CONFIRM …] placeholder instead of a number or address: then it is plain text, not a broken link. */}
            {contact.phoneHref.startsWith("tel:") ? (
              <CbseTrackedLink track="phone" href={contact.phoneHref} className="ss-topbar__phone inline-flex items-center gap-2 hover:text-white">
                <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                Call: {contact.phoneDisplay}
              </CbseTrackedLink>
            ) : (
              <span className="ss-topbar__phone inline-flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                Call: {contact.phoneDisplay}
              </span>
            )}
            {contact.email.includes("@") ? (
              <CbseTrackedLink track="email" href={`mailto:${contact.email}`} className="ss-topbar__email inline-flex items-center gap-2 hover:text-white">
                <Mail className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                Email: {contact.email}
              </CbseTrackedLink>
            ) : (
              <span className="ss-topbar__email inline-flex items-center gap-2">
                <Mail className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                Email: {contact.email}
              </span>
            )}
          </div>
        </div>
      </div>
      <header id="top" className="ss-navbar sticky top-0 z-50 bg-white shadow-[0_1px_0_#e9e6e0]">
        <div className="ss-container ss-navbar__inner flex h-[68px] items-center justify-between gap-6 lg:h-[84px]">
          <CbseLogo school={page.school} priority className="ss-navbar__logo" />
          <nav className="ss-navbar__links hidden items-center gap-8 lg:flex" aria-label="Sections">
            {nav.links.map((l) => (
              <a key={l.href} href={l.href} className="ss-navbar__link text-[13px] font-semibold tracking-[0.14em] text-ss-ink uppercase transition-colors hover:text-ss-navy">
                {l.label}
              </a>
            ))}
          </nav>
          <CbseTrackedLink track="apply" href="#ss-visit" className="ss-navbar__cta ss-btn ss-btn--navy ss-btn--nav shrink-0">
            {nav.cta}
          </CbseTrackedLink>
        </div>
      </header>
    </>
  );
}
