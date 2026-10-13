import { Trophy } from "lucide-react";
import type { CieContent } from "@/content/types";
import { CieEyebrow, CieHeading, CiePhoto } from "./CieShared";

const TILE_TONES = ["bg-cie-mint-100", "bg-cie-cream", "bg-cie-sky"];
/* Photos alternate between an arch and a rounded rectangle, as in the frame. */
const PHOTO_SHAPES = ["rounded-t-[140px] rounded-b-3xl", "rounded-3xl", "rounded-t-[140px] rounded-b-3xl", "rounded-3xl"];

export function CieMilestones({ content }: { content: CieContent }) {
  const { milestones } = content;
  return (
    <section id="cie-milestones" className="cie-milestones bg-white py-16 lg:pt-[113px] lg:pb-[114px]">
      <div className="cie-container">
        <CieEyebrow>{milestones.eyebrow}</CieEyebrow>
        <CieHeading heading={milestones} className="mt-4 lg:mt-[15px]" />
        <p className="cie-milestones__body cie-lead mt-4 lg:mt-4">{milestones.body}</p>

        <div className="cie-milestones__tiles mt-8 grid grid-cols-2 gap-3 lg:mt-[50px] lg:grid-cols-[260fr_260fr_260fr_340fr] lg:gap-4">
          {milestones.tiles.map((tile, i) => (
            <div key={tile.label} className={`cie-milestones__tile flex min-h-[150px] flex-col ${i === 2 ? "col-span-2 lg:col-span-1" : ""} rounded-[24px] px-5 pt-5 pb-5 lg:min-h-[185px] lg:rounded-[28px] lg:px-[30px] lg:pt-[33px] ${TILE_TONES[i % 3]}`}>
              <p className="cie-milestones__value cie-display text-[40px] leading-none font-extrabold tracking-[-0.03em] text-cie-ink lg:text-[58px]">{tile.value}</p>
              <p className="cie-milestones__label mt-3 text-[15px] leading-[1.45] font-bold text-cie-ink lg:mt-2 lg:text-[17px] lg:leading-[29px]">{tile.label}</p>
            </div>
          ))}
          <div className="cie-milestones__highlight col-span-2 flex min-h-[150px] flex-col justify-end rounded-[24px] bg-cie-ink px-6 pt-6 pb-6 lg:col-span-1 lg:min-h-[185px] lg:rounded-[28px] lg:px-[30px] lg:pt-8 lg:pb-[30px]">
            <Trophy className="h-6 w-6 text-cie-yellow" strokeWidth={1.75} aria-hidden="true" />
            <p className="cie-display mt-auto pt-5 text-[20px] leading-[26px] font-bold tracking-[-0.02em] text-white lg:text-[22px]">{milestones.highlight}</p>
          </div>
        </div>

        <ul className="cie-milestones__moments mt-4 grid grid-cols-2 gap-x-3 gap-y-6 lg:grid-cols-4 lg:gap-4">
          {milestones.moments.map((moment, i) => (
            <li key={`${moment.title}-${i}`} className="cie-milestones__moment">
              <div className={`cie-milestones__photo relative aspect-[280/259] overflow-hidden bg-cie-mint-100 ${PHOTO_SHAPES[i % 4]}`}>
                <CiePhoto image={moment.photo} sizes="(min-width: 1024px) 280px, 50vw" />
              </div>
              <p className="cie-milestones__name cie-display mt-3 text-[16px] leading-tight font-bold tracking-[-0.02em] text-cie-ink lg:mt-3.5 lg:text-[18px]">{moment.title}</p>
              <p className="cie-milestones__meta mt-1.5 text-[13px] text-cie-body lg:text-[14px]">{moment.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
