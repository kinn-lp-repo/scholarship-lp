import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { Page } from "@/content/programs";
import type { SsContent, SsTileTone } from "@/content/types";

/** Props every section of the Senior Secondary page takes. */
export type SsSectionProps = { page: Page; content: SsContent };

type Tone = "red" | "gold";

/** The short rule + small-caps line above every heading. */
export function SsEyebrow({ tone, className = "", children }: { tone: Tone; className?: string; children: ReactNode }) {
  return <p className={`ss-eyebrow ss-eyebrow--${tone} ${className}`}>{children}</p>;
}

type HeadProps = { eyebrow: string; title: string; intro?: string; tone: Tone; light?: boolean; className?: string };

/** Eyebrow, heading and (optionally) the intro beside it (from lg). */
export function SsSectionHead({ eyebrow, title, intro, tone, light = false, className = "" }: HeadProps) {
  return (
    <div className={`ss-head ${className}`}>
      <div>
        <SsEyebrow tone={tone}>{eyebrow}</SsEyebrow>
        <h2 className={`ss-h2 mt-5 ${light ? "ss-h2--light" : ""}`}>{title}</h2>
      </div>
      {intro && <p className={`ss-head__intro ss-lead ${light ? "text-white/80" : ""}`}>{intro}</p>}
    </div>
  );
}

/** The gold rule between the hero and Discover, and before Talk to us. */
export function SsDivider({ className = "" }: { className?: string }) {
  return <div className={`ss-divider ${className}`} aria-hidden="true" />;
}

/** Folded-corner icon tile with its pale halo (the Edge section). */
export function SsTile({ tone, icon: Icon }: { tone: SsTileTone; icon: LucideIcon }) {
  return (
    <span className="ss-tile-halo">
      <span className={`ss-tile ss-tile--${tone}`}>
        <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
      </span>
    </span>
  );
}
