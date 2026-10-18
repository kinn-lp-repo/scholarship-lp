import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { School } from "@/content/schools";
import type { EyHeading, EyImage } from "@/content/types";
import { hasPublicFile } from "@/lib/public-file";

/** Colours of tiles, cards and icon circles, in the order the design uses them. */
export const TONES = ["mint", "sky", "rose", "sun"] as const;
export type Tone = (typeof TONES)[number];

/** Icon-circle and small-text colours per tone. */
export const TONE_INK: Record<Tone, { circle: string; text: string }> = {
  mint: { circle: "bg-ey-mint text-ey-green-dark", text: "text-ey-green-dark" },
  sky: { circle: "bg-ey-sky text-ey-blue", text: "text-ey-blue" },
  rose: { circle: "bg-ey-rose text-ey-red", text: "text-ey-red" },
  sun: { circle: "bg-ey-yellow text-ey-brown", text: "text-ey-brown" },
};

export function EyEyebrow({ children, center = false, className = "" }: { children: ReactNode; center?: boolean; className?: string }) {
  return <p className={`ey-eyebrow ${center ? "ey-eyebrow--center" : ""} ${className}`}>{children}</p>;
}

/** Section heading: dark first part, green (or another colour) second part. */
export function EyHeadingText({ heading, className = "", accentClass = "ey-accent", as: Tag = "h2" }: { heading: EyHeading; className?: string; accentClass?: string; as?: "h2" | "h3" }) {
  return (
    <Tag className={`ey-h2 ${className}`}>
      {heading.title} <span className={accentClass}>{heading.accent}</span>
    </Tag>
  );
}

/**
 * A photo that fills its (relative, overflow-hidden) parent, optimised at
 * quality 90 (allowed in next.config.ts). `sizes` must be the width the photo is
 * drawn at, which for a landscape photo in a tall frame is wider than the frame. While the file
 * is missing from /public the design's grey placeholder with an image icon is
 * shown instead.
 */
export function EyPhoto({ image, sizes, priority = false }: { image: EyImage; sizes: string; priority?: boolean }) {
  if (!hasPublicFile(image.src)) {
    return (
      <span role="img" aria-label={image.alt} className="ey-photo__placeholder absolute inset-0 flex items-center justify-center bg-ey-photo">
        <ImageIcon className="h-6 w-6 text-[#a7a29b]" strokeWidth={1.5} aria-hidden="true" />
      </span>
    );
  }
  return <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} quality={90} className="ey-photo__img object-cover" style={image.position ? { objectPosition: image.position } : undefined} />;
}

/** The school's logo (public/images/logos/<slug>.svg); its name as a wordmark while the file is missing. */
export function EyLogo({ school, priority = false, className = "" }: { school: School; priority?: boolean; className?: string }) {
  return (
    <a href="#top" className={`ey-logo inline-flex min-w-0 items-center ${className}`} aria-label={school.name}>
      {hasPublicFile(school.logo.src) ? (
        <Image
          src={school.logo.src}
          alt={school.name}
          width={school.logo.width}
          height={school.logo.height}
          priority={priority}
          // A fixed height and the declared ratio: the SVG logos carry only a viewBox, so with h-auto/w-auto they collapsed to 0×0.
          // Near-square logos (Pallavi Kidz on /pk-alwal) get more height than the wide school logos.
          style={{ aspectRatio: `${school.logo.width} / ${school.logo.height}` }}
          className={`ey-logo__img w-auto max-w-full object-contain object-left ${school.logo.width / school.logo.height < 2 ? "h-14 lg:h-[72px]" : "h-11 lg:h-[58px]"}`}
        />
      ) : (
        <span className="ey-logo__wordmark ey-display text-lg leading-tight font-semibold text-ey-green lg:text-xl">{school.name}</span>
      )}
    </a>
  );
}
