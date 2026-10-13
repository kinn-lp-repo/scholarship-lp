import type { EyProps } from "./EyPage";
import { Doodle } from "./EyDoodles";
import { EyEyebrow } from "./EyShared";

export function EyFaqs({ content }: EyProps) {
  const f = content.faqs;
  return (
    <section id="ey-faqs" className="ey-faqs bg-white pt-16 lg:pt-[104px]">
      <div className="ey-container grid gap-8 lg:grid-cols-[minmax(0,1fr)_695px] lg:gap-x-12">
        <div className="ey-faqs__intro">
          <EyEyebrow>{f.eyebrow}</EyEyebrow>
          <h2 className="ey-h2 mt-3 lg:mt-[17px] lg:max-w-[400px] lg:text-[52px] lg:leading-[1.1]">
            {f.title} <span className="ey-accent">{f.accent}</span>
          </h2>
          <p className="ey-lead mt-3 max-w-[400px] lg:mt-[22px]">{f.body}</p>
          <Doodle name="drop" className="mt-12 hidden h-[60px] w-[44px] lg:block" />
        </div>
        <dl className="ey-faqs__list grid gap-3 lg:-mt-[9px]">
          {f.items.map((item) => (
            <div key={item.q} className="ey-faq rounded-[20px] bg-white px-0 py-4 lg:px-[26px] lg:pt-[25px] lg:pb-[24px] lg:shadow-[0_8px_30px_-16px_rgb(35_48_42/0.18)]">
              <dt className="ey-display text-[18px] leading-snug font-medium text-ey-ink">{item.q}</dt>
              <dd className="mt-1.5 text-[15px] leading-[26px] text-ey-body">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
