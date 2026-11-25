import { CbseLogo } from "@/components/cbse/CbseLogo";
import type { SsSectionProps } from "./SsShared";

/** The dark green footer: the branch logo on a white chip, the affiliation and the copyright line. */
export function SsFooter({ page, content }: SsSectionProps) {
  const { footer } = content;
  return (
    <footer className="ss-footer bg-ss-green-deep py-7 text-white/80">
      <div className="ss-container ss-footer__inner flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="ss-footer__logo inline-flex h-11 max-w-full items-center bg-white px-3">
          <CbseLogo school={page.school} className="[&_img]:h-7 lg:[&_img]:h-7" />
        </div>
        {footer.affiliation && <p className="ss-footer__affiliation text-[15px] lg:text-[16px]">{footer.affiliation}</p>}
        <p className="ss-footer__legal text-[15px] lg:text-[16px]">{footer.legal}</p>
      </div>
    </footer>
  );
}
