import Image from "next/image";
import type { ReactNode } from "react";
import type { School } from "@/content/schools";
import type { CieHeading as CieHeadingContent, CieImage } from "@/content/types";
import { hasPublicFile } from "@/lib/public-file";

/** Colours of icon tiles, chips and cards, in the order the design uses them. */
export const TONES = ["mint", "yellow", "sky", "blush", "aqua"] as const;
export type Tone = (typeof TONES)[number];
export const toneAt = (i: number): Tone => TONES[i % TONES.length];

/**
 * A photo that fills its (relative, overflow-hidden) parent. While the file is
 * missing from /public the design's tinted placeholder is shown instead.
 */
export function CiePhoto({ image, sizes, priority = false, className = "" }: { image: CieImage; sizes: string; priority?: boolean; className?: string }) {
  if (!hasPublicFile(image.src)) {
    return <span role="img" aria-label={image.alt} className={`cie-photo__placeholder absolute inset-0 bg-cie-mint-100 ${className}`} />;
  }
  return <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className={`cie-photo__img object-cover ${className}`} />;
}

export function CieEyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <p className={`cie-eyebrow ${className}`}>{children}</p>;
}

/** Section heading: dark first half, teal second half. */
export function CieHeading({ heading, as: Tag = "h2", className = "" }: { heading: CieHeadingContent; as?: "h2" | "h3"; className?: string }) {
  return (
    <Tag className={`cie-h2 ${className}`}>
      {heading.title} <span className="cie-accent">{heading.accent}</span>
    </Tag>
  );
}

/** The branch logo (public/images/logos/<slug>.png); the school name as a wordmark while the file is missing. */
export function CieLogo({ school, priority = false }: { school: School; priority?: boolean }) {
  return (
    <a href="#top" className="cie-logo inline-flex shrink-0 items-center" aria-label={school.name}>
      {hasPublicFile(school.logo.src) ? (
        <Image
          src={school.logo.src}
          alt={school.name}
          width={school.logo.width}
          height={school.logo.height}
          priority={priority}
          className="cie-logo__img h-auto max-h-[34px] w-auto max-w-[170px] object-contain object-left sm:max-w-[220px] lg:max-h-[46px] lg:max-w-[260px]"
        />
      ) : (
        <span className="cie-logo__wordmark cie-display text-lg leading-tight font-extrabold tracking-[-0.02em] text-cie-teal lg:text-xl">{school.name}</span>
      )}
    </a>
  );
}

export function CieStars({ className = "" }: { className?: string }) {
  return (
    <span className={`cie-stars inline-flex gap-[3px] text-cie-yellow ${className}`} aria-hidden="true">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 20 20" className="cie-stars__star h-full w-auto fill-current">
          <path d="M10 1.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L10 14.9l-5.2 2.8 1-5.9L1.5 7.7l5.9-.8z" />
        </svg>
      ))}
    </span>
  );
}
