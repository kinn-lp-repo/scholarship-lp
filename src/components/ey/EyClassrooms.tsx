import type { EyProps } from "./EyPage";
import { Doodle } from "./EyDoodles";
import { EyEyebrow, EyHeadingText, EyPhoto } from "./EyShared";

/*
 * Width each photo is drawn at, for the browser to pick a sharp enough file.
 * Landscape photos fill tall tiles by cropping, so they are drawn wider than
 * the tile: about 1.5 × the tile's height.
 */
const TILE_SIZES = [
  "(min-width: 1024px) 1040px, 100vw",
  "(min-width: 1024px) 344px, 75vw",
  "(min-width: 1024px) 344px, 75vw",
  "(min-width: 1024px) 680px, 75vw",
  "(min-width: 1024px) 680px, 75vw",
];

/*
 * Five photos as in the 1440 frame: a tall one on the left (big bottom-left
 * curve), two short ones on top right, two tall ones below (the last with a
 * big bottom-right curve).
 */
const SHAPES = [
  "lg:row-span-2 aspect-[358/250] lg:aspect-auto rounded-[28px] rounded-bl-[120px] col-span-2 lg:col-span-1",
  "aspect-square lg:aspect-auto lg:h-[229px] rounded-[28px]",
  "aspect-square lg:aspect-auto lg:h-[229px] rounded-[28px]",
  "aspect-square lg:aspect-auto lg:h-[446px] rounded-[28px]",
  "aspect-square lg:aspect-auto lg:h-[446px] rounded-[28px] rounded-br-[120px]",
];

export function EyClassrooms({ content }: EyProps) {
  const c = content.classrooms;
  return (
    <section id="ey-classrooms" className="ey-classrooms bg-white py-16 lg:pt-[106px] lg:pb-[103px]">
      <div className="ey-container">
        <header className="relative mx-auto text-center">
          <Doodle name="star" className="absolute top-[74px] left-[29px] hidden h-[43px] w-[43px] lg:block" />
          <Doodle name="heart" className="absolute top-[86px] right-[39px] hidden h-[38px] w-[41px] lg:block" />
          <EyEyebrow center>{c.eyebrow}</EyEyebrow>
          <EyHeadingText heading={c} className="mt-3 lg:mt-[14px]" />
          <p className="ey-lead mt-3 lg:mt-[17px]">{c.body}</p>
        </header>
        <ul className="ey-classrooms__grid mt-8 grid grid-cols-2 gap-4 lg:mt-[57px] lg:grid-cols-[447px_344px_344px] lg:gap-x-4 lg:gap-y-4">
          {c.photos.map((photo, i) => (
            <li key={photo.label} className={`ey-classroom ey-frame ${SHAPES[i]}`}>
              <EyPhoto image={photo} sizes={TILE_SIZES[i]} />
              {/* The first photo's big bottom-left curve would clip a pill on the left, so its pill sits on the right. */}
              <span className={`ey-pill absolute bottom-[18px] ${i === 0 ? "right-[18px]" : "left-[18px]"}`}>{photo.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
