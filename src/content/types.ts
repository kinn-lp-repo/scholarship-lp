/**
 * Copy shapes, one per programme (curriculum).
 *
 * Each programme has its own design and therefore its own content shape:
 * the CBSE design (Figma "Landing Pages - DPS & PGOS") consumes `CbseContent`, the
 * Cambridge International design consumes `CieContent`, the Early Years
 * design `EyContent` and the Senior Secondary design `SsContent`. Every page
 * (src/content/pages/<school>/<program>.ts) supplies the shape its programme
 * expects, so one design renders different information per school.
 */
import type { LucideIcon } from "lucide-react";
import type { SharedPhoto } from "./cbse-photos";

export type IconItem = { icon: LucideIcon; title: string; text: string };
export type Stat = { value: string; label: string; compact?: boolean };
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

/**
 * A photo under /public with its caption pill. A missing file shows `fallback`
 * (a shared photo, see src/content/cbse-photos.ts) when there is one, else the
 * design's mint placeholder.
 */
export type Photo = { src: string; alt: string; pill: string; icon?: LucideIcon; fallback?: SharedPhoto };

/** IIT Foundation / Integrated JEE & NEET card. */
export type CbseProgramme = {
  tag: string;
  tagIcon: LucideIcon;
  grades: string;
  title: string;
  body: string;
  items: IconItem[];
  ideal: string;
};

/**
 * Copy for the CBSE design (Figma "Landing Pages - DPS & PGOS - 1-10 CBSE/
 * Cambridge", nodes 6-2 desktop and 6-1669 mobile). Both frames share copy and
 * section order. `competitive`, `testimonials` and `boarding` are optional
 * sections: leave them out for a branch that does not offer them (or, for
 * testimonials, has no approved parent reviews yet).
 */
export type CbseContent = {
  /** Page title and meta description; without it the page uses the default built in src/content/programs.ts. */
  meta?: { title: string; description: string };
  contact: ContactContent & { whatsappHref: string };
  nav: { enquire: string };
  hero: {
    eyebrow: string;
    titlePlain: string;
    titleAccent: string;
    body: string;
    primary: string;
    stats: Stat[];
  };
  book: { title: string; subtitle: string; badge: string };
  /** Display-only Campus select in the form (not part of the lead; the branch is known from the page). */
  form: { location: string };
  gradeRuler: { grades: string[]; stages: { label: string; span: number }[] };
  trust: IconItem[];
  acres: { number: string; unit: string; title: string; body: string; items: IconItem[]; gallery: Photo[] };
  pedagogy: {
    title: string;
    body: string;
    image: Photo;
    stages: Stage[];
    features: IconItem[];
    programmes: { title: string; sub: string; chips: string[] };
  };
  competitive?: {
    eyebrow: string;
    title: string;
    body: string;
    image: Photo;
    next: string;
    note: string;
    programmes: [CbseProgramme, CbseProgramme];
  };
  sports: {
    number: string;
    title: string;
    intro: string;
    list: string[];
    academies: { name: string; role: string }[];
    gallery: Photo[];
  };
  safety: {
    title: string;
    body: string;
    items: IconItem[];
    radiusLabel: string;
    legend: { icon: LucideIcon; iconMobile: LucideIcon; label: string; labelMobile: string }[];
  };
  results: {
    number: string;
    caption: string;
    title: string;
    rows: { label: string; text: string }[];
    /** Five student scorecards under the rows. Leave out (or empty) to hide the row until names and scores are confirmed. */
    students?: { name: string; sub: string; score: string }[];
  };
  testimonials?: {
    featured: { quote: string; name: string; meta: string };
    video: { poster: string; alt: string; caption: string };
    more: { quote: string; by: string }[];
  };
  boarding?: {
    eyebrow: string;
    title: string;
    body: string;
    enquire: string;
    explore: string;
    photos: [Photo, Photo, Photo];
    cards: IconItem[];
  };
  steps: { title: string; body: string; items: IconItem[] };
  cta: { title: string; body: string; call: string; form: { title: string; subtitle: string } };
  footer: { text: string };
  stickyBar: { call: string; whatsapp: string; enquire: string };
};

/* ---- Cambridge International design --------------------------------------- */

/** A photo under /public. A missing file shows the design's tinted placeholder. */
export type CieImage = { src: string; alt: string };

/** Heading with a coloured second half, e.g. "Learning that" + "sparks curiosity". */
export type CieHeading = { title: string; accent: string };

/**
 * One page of the Cambridge International design (Figma "Untitled", frame
 * 1:18, 1440 wide; first built as the Early Years page by mistake). Sections in page order; arrays have the length the design shows
 * (noted per field), and the colours of icons and tiles follow their position.
 */
/** IIT Foundation / Integrated JEE & NEET card in the Cambridge design. */
export type CieProgramme = {
  tag: string;
  grades: string;
  title: string;
  /** "Focus:" line under the title. */
  focus: string;
  items: { title: string; text: string }[];
  ideal: string;
};

/** A stretch of the journey road outside the three Cambridge stages, with its own stops. */
export type JourneyExtraStage = {
  title: string;
  /** Shown beside the ages in the phone list, e.g. "Nursery to UKG". */
  pill: string;
  ages: string;
  legend: string;
  milestone: string;
  icon: LucideIcon;
  /** The hover card on the desktop road: a line of text and a round photo. */
  text: string;
  photo: CieImage;
  /** One stop per class: `key` is unique on the road, `label` fits in the circle ("LKG", "11"), `name` is read out and shown when picked ("LKG", "Grade 11"). */
  stops: { key: string; label: string; name: string }[];
};

export type CieContent = {
  contact: ContactContent & { whatsappHref: string };
  nav: {
    /** Two short lines beside the logo, e.g. ["Cambridge", "International School"]. */
    label: [string, string];
    links: { label: string; href: string }[];
    enquire: string;
  };
  hero: {
    eyebrow: string;
    title: [string, string];
    body: string;
    primaryCta: string;
    secondaryCta: string;
    /** 4 stat cards. */
    stats: Stat[];
    photo: CieImage;
    photoBadge: string;
    visit: { title: string; text: string; slots: string[]; cta: string };
    form: { title: string; subtitle: string; note: string };
  };
  /** Display-only Campus select in both forms (not part of the lead). */
  form: { location: string; button?: string };
  /** 5 items in the strip under the hero. */
  trust: { icon: LucideIcon; text: string }[];
  journey: CieHeading & {
    eyebrow: string;
    body: string;
    /** 3 stages along the road (Primary, Lower Secondary, IGCSE); the road has one stop per grade. `legend` names the stage under the road. */
    stages: {
      pill: string;
      ages: string;
      title: string;
      text: string;
      legend: string;
      /** Icon beside the stage in the mobile list. */
      icon: LucideIcon;
      /** Grades on the road in this stage, e.g. [1, 2, 3, 4, 5]. */
      grades: number[];
      /** The milestone that ends the stage, e.g. "Checkpoint at the end of Grade 5". */
      milestone: string;
      photo: CieImage;
    }[];
    /** Flags at the end of each stage (two Checkpoints, then IGCSE exams). */
    flags: [string, string, string];
    /** Labels at the two ends of the road. Left out on the Early Years pages. */
    start?: { label: string; value: string };
    end?: { label: string; value: string };
    /** Extra stops before Grade 1 (the branch's Early Years classes) and after Grade 10 (Grades 11 and 12). Early Years pages only. */
    before?: JourneyExtraStage;
    after?: JourneyExtraStage;
    legend: { flags: string; stops: string };
    /** `text` shows until a grade is picked on the road. */
    join: { title: string; text: string };
  };
  /** IIT Foundation and Integrated JEE & NEET. Leave out for a branch that does not run them. */
  competitive?: CieHeading & {
    eyebrow: string;
    body: string;
    programmes: [CieProgramme, CieProgramme];
    next: string;
    note: string;
  };
  learning: CieHeading & {
    eyebrow: string;
    /** 3 cards. */
    cards: { icon: LucideIcon; title: string; text: string; photo: CieImage }[];
    traits: CieHeading & { items: { icon: LucideIcon; label: string }[] };
  };
  milestones: CieHeading & {
    eyebrow: string;
    body: string;
    /** 3 light tiles; the dark fourth tile carries `highlight`. */
    tiles: Stat[];
    highlight: string;
    /** 4 photos with a caption each. */
    moments: { photo: CieImage; title: string; text: string }[];
  };
  campus: CieHeading & {
    eyebrow: string;
    /** 5 photos: tall left, wide top, two small, tall right. */
    gallery: (CieImage & { label: string })[];
    chips: string[];
  };
  safety: CieHeading & {
    eyebrow: string;
    /** 4 cards. */
    items: { icon: LucideIcon; label: string }[];
    buses: { value: string; title: string; text: string; live: string; pin: string; scale: string; route: string; eta: string; etaUnit: string };
  };
  testimonial: {
    eyebrow: string;
    quote: string;
    cards?: { quote: string; name: string; meta: string }[];
    name: string;
    meta: string;
    photo: CieImage;
    /** Optional link for the play button (e.g. a YouTube video). Without it the button is decorative. */
    videoHref?: string;
  };
  /** Boarding. Leave out for a branch without a residential facility. */
  boarding?: CieHeading & {
    eyebrow: string;
    body: string;
    enquire: string;
    explore: string;
    /** 4 cards. */
    cards: { icon: LucideIcon; title: string; text: string }[];
  };
  cta: CieHeading & {
    eyebrow: string;
    /** 4 admission steps. */
    steps: { when: string; title: string }[];
    whatsapp?: { label: string; href: string };
    /** Optional email line shown below the campus address. */
    email?: { label: string; href: string };
    form: { title: string; subtitle: string };
  };
  /** Hides the results section for a page that does not publish results. */
  hideResults?: boolean;
  hideCampus?: boolean;
  footer: { text: string };
  stickyBar: { call: string; whatsapp: string; enquire: string };
};

/* ---- Early Years design --------------------------------------------------- */

/** A photo under /public. A missing file shows the design's grey placeholder with an image icon. */
export type EyImage = {
  src: string;
  alt: string;
  /** Which part of the photo to keep when it is cropped to its frame (CSS object-position, e.g. "right center"). Default: centre. */
  position?: string;
};

/** Heading with a green (or blue) second half, e.g. "Loved by" + "parents". */
export type EyHeading = { title: string; accent: string };

/**
 * One school's Early Years page (Figma "Landing Pages - DPS & PGOS", page
 * "EY DPS/PGOS": node 6-1671, desktop 1440; node 6-2727, mobile 390). Sections
 * in page order; arrays have the length the design shows, and colours follow
 * position. Built per school by src/content/template-ey.ts.
 */
export type EyContent = {
  /** Page title and meta description; without it the page uses the default built in src/content/programs.ts. */
  meta?: { title: string; description: string };
  contact: ContactContent;
  nav: { links: { label: string; href: string }[]; cta: string };
  hero: {
    eyebrow: string;
    /** First line, then the dark start of the second line; `accent` is green. */
    title: [string, string];
    accent: string;
    body: string;
    stats: Stat[];
    form: { title: string; subtitle: string; button: string; note: string };
    photo: EyImage;
    photoPill: string;
    ageBadge: string;
    safeCard: { title: string; text: string };
    /** 4 tiles under the hero. */
    tiles: { icon: LucideIcon; title: string; text: string }[];
  };
  programmes: EyHeading & {
    eyebrow: string;
    body: string;
    /** 3 cards: Nursery, LKG, UKG. */
    cards: { name: string; age: string; tagline: string; points: string[] }[];
  };
  /** "The Cambridge pathway" after "Our programmes" (for now the /cie page's copy on every branch). Leave out to hide it. */
  pathway?: CieContent["journey"];
  why: EyHeading & {
    eyebrow: string;
    body: string;
    photo: EyImage;
    photoPill: string;
    /** 4 cards. */
    cards: { icon: LucideIcon; title: string; text: string }[];
  };
  day: EyHeading & {
    eyebrow: string;
    body: string;
    photo: EyImage;
    photoPill: string;
    badge: string;
    /** Label above each step, numbered ("Step 1"). An empty string hides it, for steps that are not a sequence. */
    stepLabel?: string;
    /** 6 steps. */
    steps: { icon: LucideIcon; title: string; text: string }[];
    teach: { title: string; cards: { icon: LucideIcon; title: string; text: string }[] };
  };
  safety: EyHeading & {
    eyebrow: string;
    body: string;
    photo: EyImage;
    photoPill: string;
    /** 6 cards. */
    items: { icon: LucideIcon; title: string; text: string }[];
  };
  parents: EyHeading & {
    eyebrow: string;
    body: string;
    /** Parent voices, text only, shown as a carousel (at least 5): quote, parent's name, and their child's class (`meta`). */
    cards: { quote: string; name: string; meta: string }[];
  };
  classrooms: EyHeading & {
    eyebrow: string;
    body: string;
    /** 5 photos: tall left, two on top, two below. */
    photos: (EyImage & { label: string })[];
  };
  campuses: EyHeading & { eyebrow: string; body: string; chips: string[] };
  faqs: EyHeading & { eyebrow: string; body: string; items: { q: string; a: string }[] };
  visit: EyHeading & {
    eyebrow: string;
    body: string;
    points: { icon: LucideIcon; text: string }[];
    call: string;
    form: { title: string; subtitle: string; button: string; note: string };
  };
  /** The forms' fixed Campus select (display only, not part of the lead). Curriculum and Programme options come from the branch's class master. */
  form: { campus: string };
  footer: { contacts: { phone: string; location: string }; text: string };
  mobileBar: { call: string; book: string };
};

/* ---- Designs not built yet (Senior Secondary) ----------------------------- */

/**
 * What the temporary form-only page needs. Replace with the programme's own
 * content type (e.g. `SsContent`) once its design is built.
 */
export type PlaceholderContent = {
  contact: ContactContent;
  eyebrow: string;
  title: string;
  note: string;
  form: { title: string; subtitle: string };
  footer: { text: string };
};

/* ---- Senior Secondary design ---------------------------------------------- */

/** A photo under /public (the Senior Secondary design shows no caption pill). */
export type SsPhoto = { src: string; alt: string };

/** Colour of a folded-corner icon tile in the "edge" section, by position in the design. */
export type SsTileTone = "green" | "navy" | "red" | "gold";

/**
 * One stream of the Senior Secondary design: the hero's picker chip, a column
 * of the comparison table and an option of the visit form's Stream select.
 * `codes` are the CRM stream suffixes this stream's grades carry ("XI - SCI"
 * → "SCI"); the form narrows its Grade select to them.
 */
export type SsStream = {
  key: "mpc" | "bipc" | "commerce" | "humanities";
  /** Picker chip. */
  short: string;
  /** Table column heading. The stream's icon is keyed by `key` in src/components/ss/streamIcons.ts, so the list can go to client components. */
  name: string;
  photo: SsPhoto;
  core: string;
  electives: string;
  exams: string;
  careers: string;
  /** Shown under "Exams" in the hero card while this stream is picked. */
  previewExams: string;
  codes: string[];
};

/** IIT Foundation / Integrated JEE & NEET card in the Senior Secondary design. */
type SsProgramme = {
  badge: string;
  badgeIcon: LucideIcon;
  grades: string;
  title: string;
  focusLabel: string;
  focus: string;
  items: IconItem[];
};

/**
 * Copy for the Senior Secondary design (Figma "Landing Pages - DPS & PGOS",
 * frames 26-3780 desktop and 26-3781 mobile; the same design as the DPS
 * Nacharam /lp/cbse/ss page). Sections in page order. Text in [square
 * brackets] is a placeholder to confirm with the school before launch.
 */
export type SsContent = {
  meta?: { title: string; description: string };
  contact: ContactContent;
  topbar: { tagline: string };
  nav: { links: { label: string; href: string }[]; cta: string };
  /** Only the streams this branch offers (from its class master), in the design's order. */
  streams: SsStream[];
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    body: string;
    stats: Stat[];
    /** The slide tabs along the foot of the hero, in order. */
    slides: (SsPhoto & { label: string })[];
    form: { title: string; subtitle: string; subjects: string; exams: string; button: string };
  };
  discover: { label: string; links: { label: string; href: string }[] };
  results: {
    eyebrow: string;
    title: string;
    intro: string;
    stats: Stat[];
    toppersLabel: string;
    photoTag: string;
    toppers: { photo: SsPhoto; name: string; label: string; stat: string }[];
  };
  edge: {
    eyebrow: string;
    title: string;
    intro: string;
    /** 4 points; tiles are green, navy, red, gold. */
    items: (IconItem & { tone: SsTileTone })[];
    /** 5 photos. */
    strip: SsPhoto[];
  };
  streamsSection: {
    eyebrow: string;
    title: string;
    intro: string;
    rows: { core: string; electives: string; exams: string; careers: string };
    guide: string;
  };
  coaching: {
    eyebrow: string;
    title: string;
    intro: string;
    integrated: SsProgramme & { partner: { label: string; logo: string; name: string }; closing: string };
    foundation: SsProgramme & { stats: Stat[] };
  };
  counsel: {
    eyebrow: string;
    title: string;
    body: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
    photo: SsPhoto;
  };
  faculty: {
    eyebrow: string;
    title: string;
    intro: string;
    stats: Stat[];
    cards: IconItem[];
    photoTag: string;
    /** `name` and `meta` are optional: a card can carry just its caption (`subject`). */
    teachers: { photo: SsPhoto; subject: string; name?: string; meta?: string }[];
  };
  careers: {
    eyebrow: string;
    title: string;
    body: string;
    items: { title: string; text: string }[];
    photo: SsPhoto;
    pathwaysLabel: string;
    pathways: string[];
  };
  labs: { eyebrow: string; title: string; intro: string; swipe: string; labs: { photo: SsPhoto; title: string; text: string }[] };
  scholarship: {
    eyebrow: string;
    title: string;
    body: string;
    tiers: { key: "platinum" | "gold" | "silver"; name: string; waiver: string }[];
    criteriaTitle: string;
    criteria: { label: string; text: string }[];
    checker: { eyebrow: string; title: string; label: string; placeholder: string; empty: string; button: { label: string; href: string } };
  };
  talk: {
    eyebrow: string;
    title: string;
    body: string;
    contacts: { label: string; value: string; href?: string; text: string }[];
    form: { title: string; steps: { day: string; time: string; details: string }; times: string[]; button: string; note: string };
  };
  /** Labels and placeholders of the two enquiry cards. */
  form: {
    labels: { parentName: string; studentName: string; phone: string; classId: string; stream: string };
    placeholders: { parentName: string; studentName: string; phone: string; classId: string };
  };
  footer: { affiliation: string; legal: string };
};

/** Content shape per programme slug. */
export type ContentByProgram = {
  cbse: CbseContent;
  cie: CieContent;
  ey: EyContent;
  ss: SsContent;
};
