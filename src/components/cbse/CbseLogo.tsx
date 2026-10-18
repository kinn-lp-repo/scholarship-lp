import Image from "next/image";
import type { School } from "@/content/schools";
import { hasPublicFile } from "@/lib/public-file";

type Props = { school: School; className?: string; priority?: boolean };

/**
 * The branch's logo (public/images/logos/<slug>.svg) at the navbar height
 * (40px mobile, 52px desktop). While the file is missing the
 * school name is shown as a wordmark so the layout does not change.
 */
export function CbseLogo({ school, className = "", priority = false }: Props) {
  const hasLogo = hasPublicFile(school.logo.src);
  return (
    <a href="#top" className={`cbse-logo inline-flex min-w-0 items-center ${className}`} aria-label={school.name}>
      {hasLogo ? (
        // aspectRatio pins the CSS ratio to the declared width/height: the image optimizer rescales the PNG to a srcset width whose rounded height skews the natural ratio, so with w-auto the logo rendered a pixel off its declared width and next/image warned about it.
        <Image
          src={school.logo.src}
          alt={school.name}
          width={school.logo.width}
          height={school.logo.height}
          priority={priority}
          style={{ aspectRatio: `${school.logo.width} / ${school.logo.height}` }}
          className="cbse-logo__img h-10 w-auto max-w-full object-contain object-left lg:h-[52px]"
        />
      ) : (
        <span className="cbse-logo__wordmark cbse-display text-lg font-bold leading-tight tracking-[-0.02em] text-cbse-green lg:text-xl">{school.name}</span>
      )}
    </a>
  );
}
