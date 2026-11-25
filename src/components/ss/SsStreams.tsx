import Image from "next/image";
import { ArrowRight } from "lucide-react";
import type { SsStream } from "@/content/types";
import { SsSectionHead, type SsSectionProps } from "./SsShared";
import { STREAM_ICONS } from "./streamIcons";

const ROW_KEYS = ["core", "electives", "exams", "careers"] as const;

function StreamHeader({ s }: { s: SsStream }) {
  const Icon = STREAM_ICONS[s.key];
  return (
    <div className="relative h-[152px] overflow-hidden border-t-[3px] border-ss-green">
      <Image src={s.photo.src} alt={s.photo.alt} fill sizes="(min-width: 1024px) 236px, 100vw" className="object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-ss-navy/55 to-ss-navy/85" aria-hidden="true" />
      <div className="absolute inset-0 flex flex-col justify-between p-4">
        <span className="ss-stream-tile">
          <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <span className="ss-display text-[22px] leading-tight font-bold text-white">{s.name}</span>
      </div>
    </div>
  );
}

/** "Four streams. Many ways forward.": the comparison table (a stack of cards on phones), one column per stream the branch offers. */
export function SsStreams({ content }: SsSectionProps) {
  const { streams, streamsSection: sec } = content;
  const rows = ROW_KEYS.map((key) => ({ key, label: sec.rows[key] }));
  return (
    <section id="ss-streams" className="ss-streams bg-ss-cream">
      <div className="ss-container ss-streams__inner pt-16 pb-16 lg:pt-[118px] lg:pb-[110px]">
        <SsSectionHead tone="red" eyebrow={sec.eyebrow} title={sec.title} intro={sec.intro} />

        {/* Desktop: one table, the row names down the left. */}
        <table className="ss-streams__table mt-12 hidden w-[calc(100%+24px)] table-fixed border-separate border-spacing-x-3 border-spacing-y-0 lg:-mx-3 lg:mt-[64px] lg:table">
          <thead>
            <tr>
              <td className="w-[168px]" />
              {streams.map((s) => (
                <th key={s.key} scope="col" className="p-0 text-left align-bottom font-normal">
                  <StreamHeader s={s} />
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.key}>
                <th scope="row" className="ss-caps border-b border-ss-line pt-5 pr-4 pb-5 text-left align-top text-ss-body">
                  {r.label}
                </th>
                {streams.map((s) => (
                  <td key={s.key} className="border-b border-ss-line-light bg-white px-4 pt-5 pb-5 align-top text-[15.5px] leading-snug font-bold text-ss-ink">
                    {s[r.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td />
              {streams.map((s) => (
                <td key={s.key} className="bg-white px-4 py-4">
                  <a href="#ss-hero-form" className="ss-link text-[12px] tracking-[0.1em] text-ss-green hover:text-ss-green-dark">
                    {sec.guide}
                    <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                  </a>
                </td>
              ))}
            </tr>
          </tfoot>
        </table>

        {/* Phones: one card per stream, each with its rows. */}
        <ul className="ss-streams__cards mt-10 grid gap-4 lg:hidden">
          {streams.map((s) => (
            <li key={s.key} className="bg-white">
              <StreamHeader s={s} />
              <dl>
                {rows.map((r) => (
                  <div key={r.key} className="border-b border-ss-line-light px-4 py-3.5">
                    <dt className="ss-caps text-[11px] text-ss-body">{r.label}</dt>
                    <dd className="mt-1 text-[15.5px] leading-snug font-bold text-ss-ink">{s[r.key]}</dd>
                  </div>
                ))}
              </dl>
              <a href="#ss-hero-form" className="ss-link px-4 py-4 text-ss-green">
                {sec.guide}
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
