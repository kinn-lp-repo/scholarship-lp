"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { handleApplyClick, handleEmailClick, handleMobileClick } from "@/lib/gtm";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  /** GTM event to push: "apply" for every Enquire / Book-a-seat CTA, "phone" for tel:, "email" for mailto:. */
  track: "apply" | "phone" | "email";
  children: ReactNode;
};

/**
 * Plain <a> that pushes a GTM event on click and then lets the browser follow
 * the link as usual. The section components stay server components (CbseArch
 * reads the filesystem), so the click handler lives here.
 */
export function CbseTrackedLink({ href, track, onClick, children, ...rest }: Props) {
  return (
    <a
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (track === "phone") handleMobileClick(href.replace(/^tel:/, ""));
        else if (track === "email") handleEmailClick(href.replace(/^mailto:/, ""));
        else handleApplyClick("Apply Now");
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
