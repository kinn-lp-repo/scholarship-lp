import { ArrowRight } from "lucide-react";
import type { SsSectionProps } from "./SsShared";

/** The navy "Discover" strip under the hero: one link per section (a 2-column grid on phones). */
export function SsDiscover({ content }: SsSectionProps) {
  const { discover } = content;
  return (
    <nav className="ss-discover bg-ss-navy text-white" aria-label="Discover">
      <div className="ss-container ss-discover__inner lg:flex lg:items-stretch">
        <p className="ss-discover__label ss-display flex items-center pt-6 pb-4 text-[22px] font-bold text-ss-gold-light lg:w-[122px] lg:py-0">{discover.label}</p>
        <ul className="ss-discover__list grid grid-cols-2 border-t border-white/15 lg:flex lg:flex-1 lg:border-x lg:border-t-0 lg:divide-x lg:divide-white/15">
          {discover.links.map((l, i) => (
            <li key={l.href} className={`ss-discover__item border-b border-white/15 lg:flex-1 lg:border-b-0 ${i % 2 === 0 ? "border-r lg:border-r-0" : ""}`}>
              <a href={l.href} className="ss-discover__link flex h-[56px] items-center justify-between gap-3 pr-4 pl-1 text-[12px] font-semibold tracking-[0.12em] whitespace-nowrap uppercase transition-colors hover:bg-white/5 lg:h-[66px] lg:px-5 lg:text-[12.5px]">
                {l.label}
                <ArrowRight className="h-4 w-4 shrink-0 text-ss-gold-light" strokeWidth={2} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
