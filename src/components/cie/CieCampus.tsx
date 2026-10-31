import type { CieContent } from "@/content/types";
import { CieEyebrow, CieHeading, CiePhoto } from "./CieShared";

/*
 * Gallery from the 1440 frame: a tall photo with a curved bottom-left corner,
 * a wide photo over two small ones, and a tall arch on the right. Small
 * screens put the wide photo first, then the two tall ones side by side.
 */
const TILES = [
  { area: "order-2 lg:order-none lg:col-start-1 lg:row-span-2 lg:row-start-1", shape: "rounded-3xl rounded-bl-[70px] lg:rounded-bl-[130px]", pill: "right-3.5 bottom-3.5", ratio: "aspect-[339/496]", sizes: "(min-width: 1024px) 340px, 50vw" },
  { area: "order-1 col-span-2 lg:order-none lg:col-span-2 lg:col-start-2 lg:row-start-1", shape: "rounded-3xl", pill: "left-3.5 bottom-3.5", ratio: "aspect-[537/240]", sizes: "(min-width: 1024px) 540px, 100vw" },
  { area: "order-4 lg:order-none lg:col-start-2 lg:row-start-2", shape: "rounded-3xl", pill: "left-3.5 bottom-3.5", ratio: "aspect-[260/240]", sizes: "(min-width: 1024px) 260px, 50vw" },
  { area: "order-5 lg:order-none lg:col-start-3 lg:row-start-2", shape: "rounded-3xl", pill: "left-3.5 bottom-3.5", ratio: "aspect-[260/240]", sizes: "(min-width: 1024px) 260px, 50vw" },
  { area: "order-3 lg:order-none lg:col-start-4 lg:row-span-2 lg:row-start-1", shape: "rounded-3xl rounded-t-[90px] lg:rounded-t-[130px]", pill: "left-3.5 bottom-3.5", ratio: "aspect-[260/496]", sizes: "(min-width: 1024px) 260px, 50vw" },
];

export function CieCampus({ content }: { content: CieContent }) {
  const { campus } = content;
  return (
    <section id="cie-campus" className="cie-campus bg-cie-sky py-16 lg:pt-[113px] lg:pb-[112px]">
      <div className="cie-container">
        <CieEyebrow>{campus.eyebrow}</CieEyebrow>
        <CieHeading heading={campus} className="mt-4 lg:mt-[15px]" />

        <div className="cie-campus__gallery mt-8 grid grid-cols-2 gap-3 lg:mt-[50px] lg:grid-cols-[339fr_260fr_260fr_260fr] lg:grid-rows-[240px_240px] lg:gap-4">
          {campus.gallery.map((photo, i) => {
            const tile = TILES[i % TILES.length];
            return (
              <figure key={photo.label} className={`cie-campus__tile relative overflow-hidden bg-cie-mint-100 ${tile.area} ${tile.shape} ${tile.ratio} lg:aspect-auto`}>
                <CiePhoto image={photo} sizes={tile.sizes} />
                <figcaption className={`cie-campus__pill cie-pill absolute h-[30px] px-3 text-[12.5px] lg:h-[34px] lg:px-4 lg:text-[13.5px] ${tile.pill}`}>{photo.label}</figcaption>
              </figure>
            );
          })}
        </div>

        {campus.chips.length > 0 && <ul className="cie-campus__chips mt-6 flex flex-wrap gap-2.5 lg:gap-3">
          {campus.chips.map((chip) => (
            <li key={chip} className="cie-chip">
              {chip}
            </li>
          ))}
        </ul>}
      </div>
    </section>
  );
}
