import { MapPin, Phone } from "lucide-react";
import type { EyProps } from "./EyPage";
import { EyLogo } from "./EyShared";
import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";

/** Footer: logo, phone and location, and the group line. The design's "Book a campus visit" strip form was removed on request; the forms are in the hero and the visit section. */
export function EyFooter({ page, content }: EyProps) {
  const { footer, contact } = content;
  return (
    <footer className="ey-footer bg-white pb-20 lg:pb-[34px]">
      <div className="mx-auto w-full max-w-[1248px] border-t border-[#eef0ef] px-4 sm:px-6 lg:px-10">
        <div className="mx-auto max-w-[1168px] pt-8 lg:pt-[34px]">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <EyLogo school={page.school} className="max-w-[300px] lg:max-w-[400px]" />
            <ul className="ey-footer__contacts flex flex-col gap-3 text-[15px] font-semibold text-ey-ink lg:flex-row lg:items-center lg:gap-[22px]">
              <li>
                <CbseTrackedLink track="phone" href={contact.phoneHref} className="flex items-center gap-2.5 hover:text-ey-green">
                  <Phone className="h-4 w-4 text-ey-green" strokeWidth={1.75} aria-hidden="true" />
                  {footer.contacts.phone}
                </CbseTrackedLink>
              </li>
              <li>
                <a href={contact.mapsHref} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 hover:text-ey-green">
                  <MapPin className="h-4 w-4 text-ey-green" strokeWidth={1.75} aria-hidden="true" />
                  {footer.contacts.location}
                </a>
              </li>
            </ul>
          </div>
          <p className="ey-footer__text mt-6 text-[14px] leading-relaxed text-ey-body lg:mt-[29px]">{footer.text}</p>
        </div>
      </div>
    </footer>
  );
}
