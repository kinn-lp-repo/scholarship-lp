import type { CieContent } from "@/content/types";
import { toneAt } from "./CieShared";

/** Strip under the hero: five facts with tinted icon tiles; a list on small screens, five columns on desktop. */
export function CieTrust({ content }: { content: CieContent }) {
  const tones = ["mint", "yellow", "sky", "blush", "mint"];
  return (
    <section className="cie-trust border-y border-cie-line bg-white" aria-label="Why parents choose us">
      <ul className="cie-container cie-trust__list grid py-3 lg:grid-cols-5 lg:py-0">
        {content.trust.map((item, i) => {
          const Icon = item.icon;
          return (
            <li
              key={item.text}
              className={`cie-trust__item flex min-h-16 items-center gap-[14px] py-2 lg:min-h-[84px] lg:py-4 lg:pr-4 lg:pl-[14px] lg:border-r lg:border-cie-line`}
            >
              <span className={`cie-trust__icon cie-icon-tile cie-tone--${tones[i] ?? toneAt(i)}`} aria-hidden="true">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <span className="cie-trust__text text-[14.5px] leading-[18px] text-cie-ink lg:text-[14px]">{item.text}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
