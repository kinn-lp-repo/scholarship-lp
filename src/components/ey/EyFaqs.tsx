import { Plus } from "lucide-react";
import type { EyProps } from "./EyPage";
import { Doodle } from "./EyDoodles";
import { EyEyebrow } from "./EyShared";

/**
 * FAQs as an accordion: native <details>/<summary>, so it works without
 * JavaScript, with the keyboard and with screen readers, and the answers stay
 * in the HTML for search engines. The first question starts open; sharing a
 * `name` makes opening one close the others (browsers without support simply
 * allow several open at once).
 */
export function EyFaqs({ content }: EyProps) {
  const f = content.faqs;
  return (
    <section id="ey-faqs" className="ey-faqs bg-white pt-16 lg:pt-[104px]">
      <div className="ey-container grid gap-8 lg:grid-cols-[minmax(0,1fr)_695px] lg:gap-x-12">
        {/* Desktop: the heading stays pinned below the sticky navbar (86px + gap) while the questions scroll past, until the section ends. */}
        <div className="ey-faqs__intro lg:sticky lg:top-[110px] lg:self-start">
          <EyEyebrow>{f.eyebrow}</EyEyebrow>
          <h2 className="ey-h2 mt-3 lg:mt-[17px] lg:max-w-[400px] lg:text-[52px] lg:leading-[1.1]">
            {f.title} <span className="ey-accent">{f.accent}</span>
          </h2>
          <p className="ey-lead mt-3 max-w-[400px] lg:mt-[22px]">{f.body}</p>
          <Doodle name="drop" className="mt-12 hidden h-[60px] w-[44px] lg:block" />
        </div>
        <div className="ey-faqs__list grid content-start gap-3 lg:-mt-[9px]">
          {f.items.map((item, i) => (
            <details
              key={item.q}
              name="ey-faq"
              open={i === 0}
              className="ey-faq group rounded-[20px] border-b border-ey-line bg-white lg:border-0 lg:shadow-[0_8px_30px_-16px_rgb(35_48_42/0.18)]"
            >
              <summary className="ey-faq__q flex cursor-pointer list-none items-center justify-between gap-4 rounded-[20px] py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ey-green lg:px-[26px] lg:py-[22px] [&::-webkit-details-marker]:hidden">
                <span className="ey-display text-[18px] leading-snug font-medium text-ey-ink">{item.q}</span>
                <span
                  aria-hidden="true"
                  className="ey-faq__icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ey-mint/50 text-ey-green-dark transition-transform duration-200 group-open:rotate-45 group-open:bg-ey-mint"
                >
                  <Plus className="h-4 w-4" strokeWidth={2.25} />
                </span>
              </summary>
              <p className="ey-faq__a -mt-1.5 pr-12 pb-4 text-[15px] leading-[26px] text-ey-body lg:px-[26px] lg:pr-[74px] lg:pb-[24px]">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
