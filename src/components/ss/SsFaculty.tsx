import Image from "next/image";
import { SsSectionHead, type SsSectionProps } from "./SsShared";

/** "Experienced teachers. Guidance that stays with you.": three green numbers, four support cards and four teacher cards. */
export function SsFaculty({ content }: SsSectionProps) {
  const { faculty } = content;
  return (
    <section id="ss-faculty" className="ss-faculty bg-ss-cream">
      <div className="ss-container ss-faculty__inner pt-16 pb-16 lg:pt-[120px] lg:pb-[120px]">
        <SsSectionHead tone="red" eyebrow={faculty.eyebrow} title={faculty.title} intro={faculty.intro} />
        <dl className="ss-faculty__stats mt-10 grid grid-cols-3 gap-4 border-t-2 border-ss-navy pt-6 lg:mt-[60px] lg:gap-10 lg:pt-7">
          {faculty.stats.map((s) => (
            <div key={s.label}>
              <dt className="ss-display break-words text-[14px] leading-tight font-extrabold tracking-[-0.02em] text-ss-green lg:text-[20px]">{s.value}</dt>
              <dd className="mt-1.5 text-[13px] text-ss-body lg:text-[15px]">{s.label}</dd>
            </div>
          ))}
        </dl>
        <ul className="ss-faculty__cards mt-10 grid gap-3 sm:grid-cols-2 lg:mt-[48px] lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-ss-line-light">
          {faculty.cards.map(({ icon: Icon, title, text }) => (
            <li key={title} className="bg-white p-6">
              <Icon className="h-6 w-6 text-ss-red" strokeWidth={1.75} aria-hidden="true" />
              <h3 className="mt-6 text-[17px] font-bold text-ss-ink">{title}</h3>
              <p className="mt-2 text-[15px] leading-[1.55] text-ss-body">{text}</p>
            </li>
          ))}
        </ul>
        <ul className="ss-faculty__teachers mt-8 grid gap-4 sm:grid-cols-2 lg:mt-10 lg:grid-cols-4 lg:gap-5">
          {faculty.teachers.map((t) => (
            <li key={t.subject} className="bg-white p-4">
              <div className="relative h-[240px] overflow-hidden">
                <Image src={t.photo.src} alt={t.photo.alt} fill sizes="(min-width: 1024px) 244px, 50vw" className="object-cover" />
                <span className="absolute bottom-3 left-3 bg-ss-ink/85 px-2.5 py-1 text-[11px] font-semibold text-white">{faculty.photoTag}</span>
              </div>
              <p className="ss-caps mt-5 text-ss-red-text">{t.subject}</p>
              {t.name && <p className="mt-2 text-[17px] font-bold text-ss-ink">{t.name}</p>}
              {t.meta && <p className="mt-1 text-[14px] text-ss-body">{t.meta}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
