import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { LucideIcon } from "lucide-react";

/** True when the file exists under /public, so placeholders show until real photos are dropped in. */
export function hasPublicFile(src?: string) {
  if (!src) return false;
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src));
  } catch {
    return false;
  }
}

type Props = {
  src?: string;
  alt: string;
  pill?: string;
  icon?: LucideIcon;
  tone?: "light" | "dark";
  /** Pill anchored to the bottom-left corner (default) or centred with an inset. */
  pillPosition?: "left" | "center";
  /** Hide the pill icon (the 390 frame omits it in the campus gallery). */
  showIcon?: boolean;
  className?: string;
  style?: React.CSSProperties;
  sizes?: string;
};

export function CbseArch({ src, alt, pill, icon: Icon, tone = "light", pillPosition = "left", showIcon = true, className = "", style, sizes = "(min-width: 1024px) 30vw, 50vw" }: Props) {
  const showImage = hasPublicFile(src);
  return (
    <figure className={`cbse-arch ${tone === "dark" ? "cbse-arch--dark" : ""} ${className}`} style={style}>
      {showImage ? (
        <Image src={src!} alt={alt} fill sizes={sizes} className="cbse-arch__img object-cover" />
      ) : (
        <span role="img" aria-label={alt} className="cbse-arch__placeholder absolute inset-0" />
      )}
      {pill && (
        <figcaption className={`cbse-arch__pill cbse-pill absolute ${pillPosition === "center" ? "bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap" : "bottom-0 left-0"}`}>
          {Icon && showIcon && <Icon className="cbse-arch__pill-icon h-4 w-4 shrink-0 text-cbse-ink" strokeWidth={1.75} aria-hidden="true" />}
          {pill}
        </figcaption>
      )}
    </figure>
  );
}
