import type { CbseContent } from "@/content/types";
import { CbseEnquiryForm } from "./CbseEnquiryForm";

export function CbseHero({ content }: { content: CbseContent }) {
  const { hero } = content;
  return (
    <section id="cbse-hero" className="cbse-hero relative">
      {/* Mint block behind the form card (desktop frame only) */}
      <div aria-hidden="true" className="cbse-hero__block absolute top-0 right-0 hidden h-[640px] w-[calc(50%-142px)] bg-cbse-mint-100 lg:block" />

      <div className="cbse-container cbse-hero__inner relative grid gap-10 pt-10 pb-14 lg:grid-cols-[1fr_548px] lg:gap-14 lg:pt-[72px] lg:pb-[72px]">
        <div className="cbse-hero__copy lg:pt-2.5">
          <p className="cbse-hero__eyebrow cbse-eyebrow">{hero.eyebrow}</p>
          <h1 className="cbse-hero__title cbse-h1 mt-7 max-w-[640px] lg:mt-9">{hero.title}</h1>
          <p className="cbse-hero__body cbse-lead cbse-lead--hero mt-7 max-w-[660px] lg:mt-12">{hero.body}</p>

          <dl className="cbse-hero__stats mt-9 grid grid-cols-3 gap-4 lg:mt-11 lg:max-w-[640px] lg:gap-6">
            {hero.stats.map((stat) => (
              <div key={stat.label} className="cbse-hero__stat border-l-2 border-cbse-gold pl-3 lg:pl-3.5">
                <dt className="cbse-hero__stat-value cbse-display text-[22px] font-semibold leading-tight tracking-[-0.02em] text-cbse-ink lg:text-[28px]">{stat.value}</dt>
                <dd className="cbse-hero__stat-label mt-1 text-[13px] leading-snug text-cbse-body lg:text-sm">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div id="cbse-enquire" className="cbse-hero__form">
          <CbseEnquiryForm id="cbse-hero-form" source="hero" title={hero.form.title} subtitle={hero.form.subtitle} />
        </div>
      </div>
    </section>
  );
}
