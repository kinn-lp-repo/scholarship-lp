import type { SectionProps } from "./CbsePage";
import { CbseLogo } from "./CbseLogo";

export function CbseFooter({ page, content }: SectionProps) {
  const { footer: FOOTER } = content;
  return (
    <footer className="cbse-footer border-t border-cbse-line pt-[52px] pb-[120px] lg:pt-[57px] lg:pb-[56px]">
      {/* The 1440 frame runs the footer wider than the page grid (64px gutters). */}
      <div className="cbse-footer__inner mx-auto flex w-full max-w-[1440px] flex-col gap-[30px] px-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-16">
        <CbseLogo school={page.school} />
        <p className="cbse-footer__text text-[14px] leading-[1.55] text-cbse-body lg:text-[15px]">{FOOTER.text}</p>
      </div>
    </footer>
  );
}
