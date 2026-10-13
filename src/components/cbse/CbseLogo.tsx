import Image from "next/image";
import type { School } from "@/content/schools";
import { hasPublicFile } from "@/lib/public-file";

type Props = { school: School; className?: string; priority?: boolean };

/**
 * The branch's logo (public/images/logos/<slug>.png) at the navbar height
 * from the design (32px mobile, 42px desktop). While the file is missing the
 * school name is shown as a wordmark so the layout does not change.
 */
export function CbseLogo({ school, className = "", priority = false }: Props) {
  const hasLogo = hasPublicFile(school.logo.src);
  return (
    <a href="#top" className={`cbse-logo inline-flex min-w-0 items-center ${className}`} aria-label={school.name}>
      {hasLogo ? (
        <Image src={school.logo.src} alt={school.name} width={school.logo.width} height={school.logo.height} priority={priority} className="cbse-logo__img h-8 w-auto max-w-full object-contain object-left lg:h-[42px]" />
      ) : (
        <span className="cbse-logo__wordmark cbse-display text-lg font-bold leading-tight tracking-[-0.02em] text-cbse-green lg:text-xl">{school.name}</span>
      )}
    </a>
  );
}
