import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Everything on the scholarship page that belongs to one school group: names,
 * logo, contacts, copy, dates and photo descriptions. page.tsx renders it;
 * content.tsx holds the values. Each git branch has its own content.tsx
 * (pallavi, dps) and shares every other file, so a design change made on one
 * branch can be copied to the other without touching its content.
 *
 * Optional parts (marked ?) are left out of the page when they are missing.
 */
export type ScholarshipContent = {
  meta: { title: string; description: string };
  school: {
    /** Used in aria-labels, e.g. "Pallavi Group of Schools home". */
    name: string;
    /** The school group's website; the logo links to it. Without it the logo is not a link. */
    site?: string;
    logo: {
      src: string;
      width: number;
      height: number;
      alt: string;
      /** CSS widths for the logo in the navbar and the footer. */
      navWidth: string;
      footerWidth: string;
    };
    helpline?: { label: string; href: string };
    /** Shown in the footer next to the map pin. */
    location: string;
    /** Linked from the form's consent line. Without it "Privacy Policy" is plain text. */
    privacyUrl?: string;
    footerText: ReactNode;
  };
  /** Navbar links: [label, "#section-id"]. */
  nav: [label: string, href: string][];
  hero: {
    label: string;
    /** The big title: main word plus the smaller gold accent after it. */
    headline: string;
    accent: ReactNode;
    /** The accent stacks on two lines (a long programme name); the title is sized down on phones. */
    stackedAccent?: boolean;
    /** Tagline beside the heartbeat line. */
    tag: ReactNode;
    portraitAlt: string;
    badge: string;
    pitchStrong: string;
    /** pitchStrong is a phrase, not a figure: set smaller so it fits two lines. */
    pitchCompact?: boolean;
    pitchText: ReactNode;
    pitchLine?: string;
    keyDates?: ReactNode[];
  };
  form: { label: string; title: string; thanks: string };
  highlights: {
    title: string;
    items: [term: ReactNode, description: string][];
    /** The terms are words, not figures: smaller type, stacked on phones. */
    textTerms?: boolean;
  };
  about: { title: string; text: string };
  categories: { title: string; pathways: Pathway[] };
  eligibility: {
    title: string;
    intro?: string;
    photoAlt: string;
    caption?: [small: string, big: string];
    tiles: { icon: LucideIcon; tone: "mint" | "blue"; title: string; text: string }[];
    cta: { label: string; title: ReactNode; note?: ReactNode };
  };
  assessment: { title: string; steps: [title: string, text: string][] };
  benefits: {
    imageAlt: string;
    pool?: { label: string; amount: string; note: string };
    title: string;
    lead: string;
    terms: { icon: LucideIcon; title: string; text: string }[];
  };
  dates?: {
    title: string;
    note: string;
    milestones: [title: string, date: string, dateTime?: string][];
  };
  faqs?: { intro: ReactNode; items: [question: string, answer: ReactNode][] };
  register: { label: string; title: string; text?: ReactNode };
};

export type Pathway = {
  name: string;
  slug: string;
  icon: LucideIcon;
  image: string;
  alt: string;
  tagline: string;
  description: string;
  assessImage: string;
  assessAlt: string;
  assessTitle: string;
  assessNote: string;
};
