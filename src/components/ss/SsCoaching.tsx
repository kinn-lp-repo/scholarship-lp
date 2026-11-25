import { SsSectionHead, type SsSectionProps } from "./SsShared";

/** "Prepare for JEE and NEET alongside school.": the integrated programme (green) beside the IIT Foundation programme (white). */
export function SsCoaching({ content }: SsSectionProps) {
  const { coaching } = content;
  const { integrated: a, foundation: b } = coaching;
  const BadgeA = a.badgeIcon;
  const BadgeB = b.badgeIcon;
  return (
    <section id="ss-coaching" className="ss-coaching bg-white">
      <div className="ss-container ss-coaching__inner pt-16 pb-16 lg:pt-[120px] lg:pb-[112px]">
        <SsSectionHead tone="red" eyebrow={coaching.eyebrow} title={coaching.title} intro={coaching.intro} />
        <div className="ss-coaching__cards mt-10 grid gap-6 lg:mt-[56px] lg:grid-cols-2 lg:gap-6">
          <article className="ss-coaching__card ss-coaching__card--integrated bg-ss-green-dark p-6 text-white lg:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex h-9 items-center gap-2 bg-ss-gold px-3.5 text-[14px] font-bold text-ss-ink">
                <BadgeA className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                {a.badge}
              </span>
              <span className="text-[15px] font-bold text-ss-gold-light">{a.grades}</span>
            </div>
            <h3 className="ss-display mt-7 text-[28px] leading-[1.1] font-bold tracking-[-0.02em] lg:text-[32px]">{a.title}</h3>
            <p className="mt-4 text-[17px] leading-[1.6] text-white/85">
              <strong className="font-bold text-white">{a.focusLabel}</strong> {a.focus}
            </p>
            <ul className="mt-7 divide-y divide-white/15 border-y border-white/15">
              {a.items.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4 py-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-white/10 text-ss-gold-light">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[17px] font-bold">{title}</p>
                    {text && <p className="mt-1 text-[15px] leading-[1.55] text-white/75">{text}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex items-center gap-4 border border-dashed border-white/35 p-4">
              <span className="flex h-12 w-[90px] shrink-0 items-center justify-center bg-white px-1 text-center text-[10px] leading-tight font-semibold text-ss-body uppercase">{a.partner.logo}</span>
              <div>
                <p className="ss-caps text-ss-gold-light">{a.partner.label}</p>
                <p className="mt-1 text-[16px] font-bold">{a.partner.name}</p>
              </div>
            </div>
            <p className="mt-7 text-[17px] leading-[1.5] font-bold">{a.closing}</p>
          </article>

          <article className="ss-coaching__card ss-coaching__card--foundation flex flex-col border border-ss-line bg-white p-6 lg:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex h-9 items-center gap-2 bg-ss-cream px-3.5 text-[14px] font-bold text-ss-green">
                <BadgeB className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                {b.badge}
              </span>
              <span className="text-[15px] font-bold text-ss-red-text">{b.grades}</span>
            </div>
            <h3 className="ss-display mt-7 text-[28px] leading-[1.1] font-bold tracking-[-0.02em] text-ss-ink lg:text-[32px]">{b.title}</h3>
            <p className="mt-4 text-[17px] leading-[1.6] text-ss-body">
              <strong className="font-bold text-ss-ink">{b.focusLabel}</strong> {b.focus}
            </p>
            <ul className="mt-7 divide-y divide-ss-line-light border-y border-ss-line-light">
              {b.items.map(({ icon: Icon, title, text }) => (
                <li key={title} className="flex gap-4 py-5">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center bg-ss-cream text-ss-ink">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[17px] font-bold text-ss-ink">{title}</p>
                    {text && <p className="mt-1 text-[15px] leading-[1.55] text-ss-body">{text}</p>}
                  </div>
                </li>
              ))}
            </ul>
            <dl className="mt-9 grid grid-cols-2 gap-3 lg:mt-auto lg:pt-10">
              {b.stats.map((s) => (
                <div key={s.label} className="bg-ss-cream p-5">
                  <dt className="ss-display break-words text-[16px] leading-tight font-bold text-ss-green">{s.value}</dt>
                  <dd className="mt-2 text-[15px] text-ss-body">{s.label}</dd>
                </div>
              ))}
            </dl>
          </article>
        </div>
      </div>
    </section>
  );
}
