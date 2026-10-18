import type { EyContent } from "@/content/types";
import type { EyProps } from "./EyPage";
import { EyEyebrow, EyHeadingText } from "./EyShared";
import { EyCarousel } from "./EyCarousel";

type Card = EyContent["parents"]["cards"][number];

/** A parent voice: the quote, then the parent's name and their child's class. Text only. */
function ParentCard({ card }: { card: Card }) {
  return (
    <article className="ey-parent ey-card flex h-full w-full flex-col rounded-[28px] p-7 lg:p-8">
      <blockquote className="ey-parent__quote ey-display text-[18px] leading-[29px] text-ey-ink lg:text-[19px]">{card.quote}</blockquote>
      <footer className="ey-parent__by mt-auto pt-6">
        <span className="block text-[15px] font-bold text-ey-ink">{card.name}</span>
        <span className="mt-0.5 block text-[14px] text-ey-body">{card.meta}</span>
      </footer>
    </article>
  );
}

/** "Parent voices": the branch's testimonials as a carousel, one card per view on phones, two on tablets, three on desktop. */
export function EyParents({ content }: EyProps) {
  const p = content.parents;
  return (
    <section id="ey-parents" className="ey-parents bg-ey-cream py-16 lg:pt-[106px] lg:pb-[104px]">
      <div className="ey-container">
        <header className="mx-auto text-center">
          <EyEyebrow center>{p.eyebrow}</EyEyebrow>
          <EyHeadingText heading={p} className="mt-3 lg:mt-[14px]" />
          <p className="ey-lead mt-3 lg:mt-[17px]">{p.body}</p>
        </header>

        <div className="mt-10">
          <EyCarousel label={p.eyebrow} items={p.cards.map((card, i) => ({ key: `${i}-${card.name}`, label: `${card.name}, ${card.meta}`, node: <ParentCard card={card} /> }))} />
        </div>
      </div>
    </section>
  );
}
