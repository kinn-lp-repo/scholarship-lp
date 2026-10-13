import { ShieldCheck } from "lucide-react";
import type { EyProps } from "./EyPage";
import { Doodle } from "./EyDoodles";
import { EyEnquiryForm } from "./EyEnquiryForm";
import { EyPhoto, EyStars, TONES, TONE_INK } from "./EyShared";

export function EyHero({ content }: EyProps) {
  const { hero, form } = content;
  return (
    <section id="ey-hero" className="ey-hero relative overflow-hidden">
      <div className="ey-container relative pt-9 pb-14 lg:pt-[69px] lg:pb-16">
        <div className="ey-hero__grid grid gap-10 lg:grid-cols-[587px_minmax(0,1fr)] lg:gap-x-[67px]">
          {/* Copy, stats and the short form */}
          <div className="ey-hero__copy relative">
            <p className="ey-eyebrow ey-hero__eyebrow">{hero.eyebrow}</p>
            <h1 className="ey-hero__title ey-h1 mt-4 lg:mt-4">
              {hero.title[0]}
              <br />
              {hero.title[1]}
              <span className="ey-accent">{hero.accent}</span>
            </h1>
            <p className="ey-hero__body ey-lead mt-4 lg:mt-[17px] lg:max-w-[540px] lg:text-[19px]">{hero.body}</p>

            <dl className="ey-hero__stats mt-6 flex flex-wrap items-center gap-y-3 lg:mt-[33px] lg:flex-nowrap lg:whitespace-nowrap">
              <div className="flex items-center gap-2 pr-4 max-lg:basis-full lg:pr-[19px]">
                <dt className="ey-display text-[20px] font-semibold text-ey-ink lg:text-[22px]">{hero.rating.value}</dt>
                <dd className="flex items-center gap-2">
                  <EyStars className="h-3" />
                  <span className="text-[13px] text-ey-body lg:text-[14px]">{hero.rating.text}</span>
                </dd>
              </div>
              {hero.stats.map((s, i) => (
                <div key={s.label} className={`flex items-center gap-2 border-l border-ey-line px-4 lg:px-[19px] ${i === 0 ? "max-lg:basis-auto max-lg:border-l-0 max-lg:pl-0" : ""}`}>
                  <dt className="ey-display text-[20px] font-semibold text-ey-ink lg:text-[22px]">{s.value}</dt>
                  <dd className="text-[13px] text-ey-body lg:text-[14px]">{s.label}</dd>
                </div>
              ))}
            </dl>

            <div id="ey-enquire" className="ey-hero__form mt-7 lg:mt-[27px]">
              <EyEnquiryForm id="ey-hero-form" source="hero" layout="hero" title={hero.form.title} subtitle={hero.form.subtitle} button={hero.form.button} note={hero.form.note} form={form} />
            </div>
            <Doodle name="heart" className="absolute top-[666px] -left-[51px] hidden h-[44px] w-[46px] xl:block" />
          </div>

          {/* Photo arch with its badges, then the four facts as a 2×2 grid. On desktop the
              column stretches to the copy column's height and the photo takes what the grid
              leaves, so the tiles end level with the form. */}
          <div className="ey-hero__media relative mx-auto flex w-full max-w-[518px] flex-col lg:mt-[14px]">
            <Doodle name="cloud" className="absolute -top-[47px] -left-[135px] hidden h-[62px] w-[115px] lg:block" />
            <Doodle name="sun" className="absolute -top-[62px] right-[10px] h-[70px] w-[70px] lg:right-[20px] lg:h-[88px] lg:w-[88px]" />
            <div className="ey-hero__visual relative lg:flex lg:min-h-[440px] lg:flex-1 lg:flex-col">
              <div className="ey-hero__frame relative aspect-[358/346] overflow-hidden lg:aspect-auto lg:flex-1 rounded-t-[259px] rounded-b-[40px] border-8 border-white bg-ey-photo shadow-ey-soft">
                <EyPhoto image={hero.photo} sizes="(min-width: 1024px) 518px, 100vw" priority />
                <span className="ey-pill absolute right-6 bottom-6 hidden lg:inline-flex">{hero.photoPill}</span>
              </div>
              <p className="ey-hero__age ey-display absolute top-[10%] -right-1 inline-flex h-[50px] items-center rounded-full bg-ey-badge px-[18px] text-[19px] font-semibold text-ey-brown shadow-ey-soft lg:top-[63px] lg:-right-[4px]">
                {hero.ageBadge}
              </p>
              <Doodle name="star" className="absolute top-[70%] -right-3 hidden h-[55px] w-[55px] lg:block" />
              <div className="ey-hero__safe relative -mt-16 mx-3 flex items-start gap-4 rounded-[22px] bg-white px-5 py-4 shadow-ey-card lg:absolute lg:bottom-[26px] lg:-left-[38px] lg:mx-0 lg:mt-0 lg:w-[320px] lg:px-[22px] lg:py-[18px]">
                <ShieldCheck className="mt-2 h-9 w-9 shrink-0 text-ey-green" strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <p className="ey-display text-[17px] font-medium text-ey-ink">{hero.safeCard.title}</p>
                  <p className="mt-1 text-[14px] leading-[1.9] text-ey-body lg:leading-[29px]">{hero.safeCard.text}</p>
                </div>
              </div>
            </div>

            {/* Four facts */}
            <ul className="ey-hero__tiles mt-10 grid grid-cols-2 gap-3 lg:mt-6 lg:gap-[15px]">
              {hero.tiles.map(({ icon: Icon, title, text }, i) => {
                const tone = TONES[i % 4];
                return (
                  <li key={title} className={`ey-hero__tile ey-tone--${tone} flex flex-col gap-3 rounded-[22px] p-4 lg:min-h-[86px] lg:flex-row lg:items-center lg:gap-4 lg:px-5 lg:py-3`}>
                    <span className="ey-icon-circle h-10 w-10 shrink-0 bg-white text-ey-ink" aria-hidden="true">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <span>
                      <span className="ey-display block text-[17px] leading-tight font-medium text-ey-ink lg:text-[18px]">{title}</span>
                      <span className={`mt-1.5 block text-[13px] leading-snug font-semibold lg:text-[13.5px] ${TONE_INK[tone].text}`}>{text}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
