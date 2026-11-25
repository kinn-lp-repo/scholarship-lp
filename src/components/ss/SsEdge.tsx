import Image from "next/image";
import { SsSectionHead, SsTile, type SsSectionProps } from "./SsShared";

/** "School, coaching and guidance. One campus.": four tiled points, then the edge-to-edge photo strip. */
export function SsEdge({ content }: SsSectionProps) {
  const { edge } = content;
  return (
    <section id="ss-edge" className="ss-edge bg-white">
      <div className="ss-container ss-edge__inner pt-16 lg:pt-[122px]">
        <SsSectionHead tone="red" eyebrow={edge.eyebrow} title={edge.title} intro={edge.intro} />
        <ul className="ss-edge__list mt-10 grid divide-y divide-ss-line-light lg:mt-[80px] lg:grid-cols-4 lg:divide-x lg:divide-y-0 lg:divide-ss-line-light">
          {edge.items.map(({ tone, icon, title, text }) => (
            <li key={title} className="py-8 first:pt-0 last:pb-0 lg:px-7 lg:py-0 lg:first:pl-0 lg:last:pr-0">
              <SsTile tone={tone} icon={icon} />
              <h3 className="ss-h3 mt-7">{title}</h3>
              <p className="ss-text mt-3">{text}</p>
            </li>
          ))}
        </ul>
      </div>
      <ul className="ss-edge__strip mt-12 flex gap-3 overflow-x-auto px-5 pb-16 [scrollbar-width:none] lg:mx-auto lg:mt-[64px] lg:grid lg:max-w-[1208px] lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-5 lg:pb-[120px] [&::-webkit-scrollbar]:hidden" aria-label="Senior school photos">
        {edge.strip.map((p) => (
          <li key={p.src} className="relative h-[180px] w-[180px] shrink-0 lg:aspect-[308/230] lg:h-auto lg:w-full">
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1208px) 221px, (min-width: 1024px) calc((100vw - 104px) / 5), 180px" className="object-cover" />
          </li>
        ))}
      </ul>
    </section>
  );
}
