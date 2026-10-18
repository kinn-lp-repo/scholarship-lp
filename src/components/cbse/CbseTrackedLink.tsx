"use client";

import type { AnchorHTMLAttributes, ReactNode } from "react";
import { trackEmailClick, trackPhoneClick } from "@/lib/gtm";
import { useOptionalPageInfo } from "@/components/lp/PageProvider";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  /**
   * GTM event to push: "phone" for tel: links (<program>-mobevenT), "email"
   * for mailto: links (<program>-emaiLevenT), e.g. ey-mobevenT on an Early
   * Years page. "apply" marks the Enquire / Book-a-seat CTAs; the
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
  // The page's programme prefixes the event name; "lp" only if a link is ever used outside a landing page.
  const program = useOptionalPageInfo()?.program ?? "lp";
  return (
    <a
      href={href}
      onClick={(event) => {
        onClick?.(event);
        if (track === "phone") trackPhoneClick(event.currentTarget, program);
        else if (track === "email") trackEmailClick(event.currentTarget, program);
      }}
      {...rest}
    >
      {children}
    </a>
  );
}
