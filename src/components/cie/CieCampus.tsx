import type { CieContent } from "@/content/types";
import { CieEyebrow, CieHeading, CiePhoto } from "./CieShared";

/* Equal columns balance two court photos, a tall pool photo, and a wide
 * indoor court photo above a final row of three sports. */
const TILES = [
  { area: "lg:col-start-1 lg:row-start-1", ratio: "aspect-[4/3]", sizes: "(min-width: 1024px) 390px, 50vw" },
  { area: "lg:col-start-2 lg:row-start-1", ratio: "aspect-[4/3]", sizes: "(min-width: 1024px) 390px, 50vw" },
  { area: "col-span-2 lg:col-span-1 lg:col-start-3 lg:row-start-1 lg:row-span-2", ratio: "aspect-[16/9]", sizes: "(min-width: 1024px) 390px, 100vw" },
  { area: "col-span-2 lg:col-start-1 lg:row-start-2", ratio: "aspect-[16/9]", sizes: "(min-width: 1024px) 790px, 100vw" },
  { area: "lg:col-start-1 lg:row-start-3", ratio: "aspect-[4/3]", sizes: "(min-width: 1024px) 390px, 50vw" },
  { area: "lg:col-start-2 lg:row-start-3", ratio: "aspect-[4/3]", sizes: "(min-width: 1024px) 390px, 50vw" },
  { area: "col-span-2 lg:col-span-1 lg:col-start-3 lg:row-start-3", ratio: "aspect-[16/9]", sizes: "(min-width: 1024px) 390px, 100vw" },
];

export function CieCampus({ content }: { content: CieContent }) {
  const { campus } = content;
  return (
    <section id="cie-campus" className="cie-campus bg-cie-sky py-16 lg:pt-[113px] lg:pb-[112px]">
      <div className="cie-container">
        <CieEyebrow>{campus.eyebrow}</CieEyebrow>
        <CieHeading heading={campus} className="mt-4 lg:mt-[15px]" />

        <div className="cie-campus__gallery mt-8 grid grid-cols-2 gap-3 lg:mt-[50px] lg:grid-cols-3 lg:auto-rows-[230px] lg:gap-4">
          {campus.gallery.map((photo, i) => {
            const tile = TILES[i] ?? TILES[0];
            return (
              <figure key={photo.label} className={`cie-campus__tile group relative overflow-hidden bg-cie-mint-100 rounded-3xl ${tile.area} ${tile.ratio} lg:aspect-auto`}>
                <CiePhoto image={photo} sizes={tile.sizes} className="transition-transform duration-500 ease-out motion-safe:group-hover:scale-105 motion-reduce:transition-none" />
                <figcaption className={`cie-campus__pill cie-pill absolute h-[30px] px-3 text-[12.5px] lg:h-[34px] lg:px-4 lg:text-[13.5px] bottom-3.5 left-3.5`}>{photo.label}</figcaption>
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
