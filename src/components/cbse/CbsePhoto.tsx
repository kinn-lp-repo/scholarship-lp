import Image from "next/image";
import type { Photo } from "@/content/types";
import { hasPublicFile } from "@/lib/public-file";

type Props = {
  photo: Photo;
  /** "arch": fully round top (the radius follows the width); "rounded": 24px corners. */
  shape?: "arch" | "rounded";
  className?: string;
  sizes?: string;
  style?: React.CSSProperties;
};

/** A photo from the design; a mint placeholder shows until the file is added under /public. */
export function CbsePhoto({ photo, shape = "rounded", className = "", sizes = "(min-width: 1024px) 420px, 100vw", style }: Props) {
  const img = hasPublicFile(photo.src) ? (
    <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="cbse-photo__img object-cover" />
  ) : (
    <span role="img" aria-label={photo.alt} className="cbse-photo__placeholder absolute inset-0" />
  );
  return (
    <figure className={`${shape === "arch" ? "cbse-arch" : "cbse-photo"} ${className}`} style={style}>
      {shape === "arch" ? <div className="cbse-arch__frame">{img}</div> : img}
    </figure>
  );
}
