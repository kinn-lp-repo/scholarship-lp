import { Check } from "lucide-react";
import type { EyContent } from "@/content/types";
import type { EyProps } from "./EyPage";
import { Doodle, type DoodleName } from "./EyDoodles";
import { EyEyebrow, EyHeadingText } from "./EyShared";
import { EyCardDeck } from "./EyCardDeck";

/* Card tone, doodle and coloured text per programme, in the design's order. */
const STYLE: { tone: string; doodle: DoodleName; ink: string; doodleClass: string }[] = [
  { tone: "sun", doodle: "sun", ink: "text-ey-brown", doodleClass: "h-[72px] w-[72px]" },
  { tone: "sky", doodle: "cloud", ink: "text-ey-blue", doodleClass: "h-[52px] w-[92px] mt-2.5" },
  { tone: "mint", doodle: "star", ink: "text-ey-green-dark", doodleClass: "h-[64px] w-[64px] mt-1" },
];

type Card = EyContent["programmes"]["cards"][number];

function ProgrammeCard({ card, index, as: Tag = "li" }: { card: Card; index: number; as?: "li" | "article" }) {
  const s = STYLE[index % 3];
  return (
    <Tag className={`ey-programme ey-tone--${s.tone} flex h-full flex-col items-center rounded-[32px] px-8 pt-9 pb-[34px] text-center lg:pt-12`}>
      <Doodle name={s.doodle} className={s.doodleClass} />
      <h3 className="ey-programme__name ey-display mt-auto pt-6 text-[30px] leading-none font-medium text-ey-ink">{card.name}</h3>
      <p className={`ey-programme__age mt-[14px] inline-flex h-[30px] items-center rounded-full bg-white px-[14px] text-[13px] font-bold ${s.ink}`}>{card.age}</p>
      <p className={`ey-programme__tagline ey-display mt-[18px] text-[18px] font-medium ${s.ink}`}>{card.tagline}</p>
      <ul className="ey-programme__points mt-[18px] w-full space-y-[14px] rounded-[20px] bg-white/60 px-[22px] py-[22px] text-left">
        {card.points.map((pt) => (
          <li key={pt} className="flex items-center gap-3 text-[15px] text-ey-ink">
            <Check className="h-4 w-4 shrink-0 text-ey-green" strokeWidth={2} aria-hidden="true" />
            {pt}
          </li>
        ))}
      </ul>
    </Tag>
  );
}

export function EyProgrammes({ content }: EyProps) {
  const p = content.programmes;
  return (
    <section id="ey-programmes" className="ey-programmes bg-white py-16 lg:pt-[106px] lg:pb-[103px]">
      <div className="ey-container">
        <header className="mx-auto max-w-[820px] text-center">
          <EyEyebrow center>{p.eyebrow}</EyEyebrow>
          <EyHeadingText heading={p} className="mt-3 lg:mt-[14px]" />
          <p className="ey-lead mx-auto mt-3 max-w-[540px] lg:mt-[17px]">{p.body}</p>
        </header>

        {/* Phones: a swipeable stacked deck. */}
        <div className="mt-10 md:hidden">
          <EyCardDeck label={p.eyebrow} items={p.cards.map((card, i) => ({ key: card.name, label: card.name, node: <ProgrammeCard card={card} index={i} as="article" /> }))} />
        </div>

        {/* Tablet and desktop: the design's three columns. */}
        <ul className="ey-programmes__cards mt-10 hidden gap-6 md:grid md:grid-cols-3 lg:mt-[57px]">
          {p.cards.map((card, i) => (
            <ProgrammeCard key={card.name} card={card} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
