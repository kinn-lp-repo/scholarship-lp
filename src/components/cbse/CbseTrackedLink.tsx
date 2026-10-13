"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackEmailClick, trackPhoneClick } from "@/lib/gtm";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  /**
   * GTM event to push: "phone" for tel: links (mobevenT), "email" for mailto:
   * links (emaiLevenT). "apply" marks the Enquire / Book-a-seat CTAs; the
   * group's event system has no event for those, so they push nothing.
   */
  track: "apply" | "phone" | "email";
  children: ReactNode;
};

/**
 * Plain <a> that pushes a GTM event on click and then lets the browser follow
 * the link as usual. The section components stay server components (CbsePhoto
 * reads the filesystem), so the click handler lives here.
 */
export function CbseTrackedLink({ href, track, onClick, children, ...rest }: Props) {
  return (
    <a
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (track === "phone") trackPhoneClick(event.currentTarget);
        else if (track === "email") trackEmailClick(event.currentTarget);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
