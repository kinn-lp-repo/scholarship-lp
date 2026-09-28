/**
 * Copy shapes, one per programme (curriculum).
 *
 * Each programme has its own design and therefore its own content shape:
 * the CBSE design (Figma "DPS Admission - CBSE") consumes `CbseContent`;
 * the Cambridge, Early Years and Senior Secondary designs are not built yet,
 * so their pages carry the minimal `PlaceholderContent` (school facts and the
 * enquiry form) until their Figma files arrive. Every page
 * (src/content/pages/<school>/<program>.ts) supplies the shape its programme
 * expects, so one design renders different information per school.
 */
import type { LucideIcon } from "lucide-react";

export type IconItem = { icon: LucideIcon; title: string; text: string };
export type ArchItem = { src: string; alt: string; pill: string; icon: LucideIcon };
export type Stat = { value: string; label: string };
export type Stage = { grades: string; title: string; text: string };

export type ContactContent = {
  phoneDisplay: string;
  phoneHref: string;
  phone2Display?: string;
  email: string;
  address: string;
  mapsHref: string;
};

/* ---- CBSE design ---------------------------------------------------------- */

export type CbseContent = {
  contact: ContactContent;
  nav: { enquire: string };
  hero: {
    eyebrow: string;
    title: string;
    body: string;
    stats: Stat[];
    form: { title: string; subtitle: string };
  };

  /* ---- Desktop frame (>= lg) ---- */
  campusGallery: { images: ArchItem[]; aside: { title: string; body: string } };
  gradeRuler: { grades: string[]; stages: { label: string; span: number }[] };
  trustDesktop: IconItem[];
  acres: { number: string; unit: string; title: string; body: string; items: IconItem[] };
  facilityGallery: ArchItem[];
  pedagogy: {
    title: string;
    body: string;
    image: ArchItem;
    imageMobile: ArchItem;
    stages: Stage[];
    featuresDesktop: IconItem[];
    featuresMobile: IconItem[];
    programmes: { title: string; sub: string; chips: string[] };
  };
  sports: {
    number: string;
    unit: string;
    intro: string;
    list: string;
    academies: { name: string; role: string }[];
    gallery: ArchItem[];
  };
  safety: {
    title: string;
    body: string;
    items: IconItem[];
    radiusLabel: string;
    legend: { icon: LucideIcon; label: string }[];
  };
  results: {
    number: string;
    suffix: string;
    caption: string;
    title: string;
    rows: { label: string; text: string }[];
    students: { initials: string; name: string; sub: string; score: string }[];
  };
  testimonials: {
    featured: { quote: string; avatar: string; name: string; meta: string };
    video: { src: string; alt: string; caption: string };
    rating: { value: string; source: string };
    more: { quote: string; by: string }[];
  };
  steps: { title: string; body: string; items: IconItem[] };
  ctaDesktop: { title: string; body: string; call: string; form: { title: string; subtitle: string } };
  footer: { text: string };

  /* ---- Mobile frame (< lg) ---- */
  mobileGallery: ArchItem[];
  trustMobile: IconItem[];
  campusMobile: { title: string; body: string; image: ArchItem; items: IconItem[] };
  sportsMobile: { title: string; body: string; gallery: ArchItem[]; chips: string[] };
  safetyMobile: { title: string; body: string; items: IconItem[]; mapCta: string };
  resultsMobile: { title: string; body: string; tiles: Stat[]; items: IconItem[] };
  testimonialsMobile: { title: string; body: string; cards: { quote: string; name: string; meta: string }[] };
  ctaMobile: { title: string; body: string; button: string; copyright: string; privacy: string };
  stickyBar: { call: string; enquire: string };
};

/* ---- Designs not built yet (Cambridge, Early Years, Senior Secondary) ---- */

/**
 * What the temporary form-only page needs. Replace with the programme's own
 * content type (e.g. `EyContent`) once its design is built.
 */
export type PlaceholderContent = {
  contact: ContactContent;
  eyebrow: string;
  title: string;
  note: string;
  form: { title: string; subtitle: string };
  footer: { text: string };
};

export type CieContent = PlaceholderContent;
export type EyContent = PlaceholderContent;
export type SsContent = PlaceholderContent;

/** Content shape per programme slug. */
export type ContentByProgram = {
  cbse: CbseContent;
  cie: CieContent;
  ey: EyContent;
  ss: SsContent;
};
