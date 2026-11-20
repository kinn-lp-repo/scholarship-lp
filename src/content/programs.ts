/**
 * Programme registry and the landing-page list.
 *
 * A landing page is one (school, programme) pair, served at /<school>/<program>
 * (e.g. /alwal/cbse). The UI is the same on every page; the copy comes from
 * src/content/pages/<school>/<program>.ts and the grades from
 * src/content/classes/<school>.ts.
 *
 * PAGE_LIST below is the URL sheet supplied by the group: which programmes
 * each branch advertises.
 *
 * A programme names the kinds of curriculum it draws grades from; the CRM's
 * ids for those curricula differ per branch and live in the class master.
 */
import { eyStage, gradeNumber, pageCurricula, type CurriculumKind } from "./classes";
import { SCHOOLS, getSchool, type School, type SchoolSlug } from "./schools";

export const PROGRAM_SLUGS = ["cbse", "cie", "ey", "ss"] as const;

export type ProgramSlug = (typeof PROGRAM_SLUGS)[number];

export type Program = {
  slug: ProgramSlug;
  /** "CBSE", "Cambridge International (CIE)", ... */
  name: string;
  /** Short label for copy, e.g. "CBSE" or "Cambridge". */
  label: string;
  /**
   * Kinds of curriculum the enquiry form may offer on this page, the
   * programme's own kind first (it is pre-selected). The page gets the
   * branch's CRM ids for those kinds that actually have grades in the
   * programme's range, so a single-curriculum branch never shows a choice and
   * Gandipet (CBSE and Cambridge) offers both on its pages.
   */
  curriculumKinds: CurriculumKind[];
  /** "Grades 1 to 10": used in the hero, CTA and metadata. */
  gradesLabel: string;
  /**
   * Only class rows that pass are shown in the Grade dropdown, by CRM class
   * name and the kind of curriculum they sit under. A curriculum of kind "ey"
   * is an Early Years school's own list (Alwal's Pallavi Kids branch), which
   * the Early Years page offers in full, Play Group to Grade II.
   */
  includesClass: (className: string, kind: CurriculumKind) => boolean;
};

export { gradeNumber } from "./classes";

export const PROGRAMS: Record<ProgramSlug, Program> = {
  cbse: {
    slug: "cbse",
    name: "CBSE",
    label: "CBSE",
    curriculumKinds: ["cbse", "cie"],
    gradesLabel: "Grades 1 to 10",
    includesClass: (c) => gradeNumber(c) >= 1 && gradeNumber(c) <= 10,
  },
  cie: {
    slug: "cie",
    name: "Cambridge International (CIE)",
    label: "Cambridge",
    // Cambridge only: the page shows no Curriculum select and lists the Cambridge grades straight away.
    curriculumKinds: ["cie"],
    gradesLabel: "Grades 1 to 10",
    includesClass: (c) => gradeNumber(c) >= 1 && gradeNumber(c) <= 10,
  },
  ey: {
    slug: "ey",
    name: "Early Years",
    label: "Early Years",
    curriculumKinds: ["cbse", "cie", "ey"],
    gradesLabel: "Nursery to UKG",
    includesClass: (c, kind) => kind === "ey" || eyStage(c) > 0,
  },
  ss: {
    slug: "ss",
    name: "Senior Secondary",
    label: "Senior Secondary",
    curriculumKinds: ["cbse", "cie"],
    gradesLabel: "Grades 11 and 12",
    includesClass: (c) => gradeNumber(c) >= 11,
  },
};

/** Landing pages per school, in the order of the URL sheet. */
export const PAGE_LIST: Record<SchoolSlug, ProgramSlug[]> = {
  alwal: ["cbse", "ey", "ss"],
  boduppal: ["cbse", "ey"],
  bowenpally: ["cbse", "ey", "ss"],
  tirumalagiri: ["cbse", "ey"],
  keesara: ["cbse", "ey"],
  gandipet: ["cbse", "cie", "ey", "ss"],
  saroornagar: ["cbse", "ey"],
  sagarroad: ["cbse", "ey"],
  thumukunta: ["cbse", "ey"],
};

export type PageKey = `${SchoolSlug}/${ProgramSlug}`;

export type Page = {
  school: School;
  program: Program;
  /** "/alwal/cbse" */
  path: `/${SchoolSlug}/${ProgramSlug}`;
  /** "alwal/cbse" */
  key: PageKey;
  /** CRM curriculum ids offered in this page's form: the branch's curricula that have grades for this programme. */
  curriculumIds: number[];
  /** The one pre-selected in the form: the programme's own kind at this branch, else the first offered. */
  defaultCurriculumId: number | null;
  meta: { title: string; description: string };
};

/**
 * Pages whose form offers only some of the curricula that have grades for the
 * programme (CRM curriculum ids). Alwal has two Early Years lists: branch 8's
 * Nursery–UKG under CBSE 11 for /alwal/ey, and the Pallavi Kids branch's PG–II
 * under CBSE 32, which only /pk-alwal offers (src/app/pk-alwal/pkAlwalPage.ts).
 * The gateway accepts either list for alwal/ey.
 */
const PAGE_CURRICULA: Partial<Record<PageKey, number[]>> = {
  "alwal/ey": [11],
};

function buildPage(school: School, program: Program): Page {
  const only = PAGE_CURRICULA[`${school.slug}/${program.slug}`];
  const curricula = pageCurricula(school.slug, program).filter((c) => !only || only.includes(c.id));
  const defaultCurriculum = curricula.find((c) => c.kind === program.curriculumKinds[0]) ?? curricula[0];
  return {
    school,
    program,
    path: `/${school.slug}/${program.slug}`,
    key: `${school.slug}/${program.slug}`,
    curriculumIds: curricula.map((c) => c.id),
    defaultCurriculumId: defaultCurriculum?.id ?? null,
    meta: {
      title: `${school.name} | ${program.name} Admissions 2027–28 | ${program.gradesLabel}, ${school.city}`,
      description: `${program.name} admissions open for 2027–28, ${program.gradesLabel}, at ${school.name}, ${school.city}. Book your child's seat.`,
    },
  };
}

export const PAGES: Page[] = (Object.keys(PAGE_LIST) as SchoolSlug[]).flatMap((slug) => PAGE_LIST[slug].map((program) => buildPage(SCHOOLS[slug], PROGRAMS[program])));

export function isProgramSlug(slug: string): slug is ProgramSlug {
  return (PROGRAM_SLUGS as readonly string[]).includes(slug);
}

/** The page for a school + programme, or undefined when that pair is not on the URL sheet. */
export function getPage(school: string | undefined, program: string | undefined): Page | undefined {
  const s = getSchool(school);
  if (!s || !program || !isProgramSlug(program) || !PAGE_LIST[s.slug].includes(program)) return undefined;
  return PAGES.find((p) => p.school.slug === s.slug && p.program.slug === program);
}

/** Same as getPage, for places where the pair is known to exist (content files, build scripts). */
export function requirePage(school: SchoolSlug, program: ProgramSlug): Page {
  const page = getPage(school, program);
  if (!page) throw new Error(`No landing page for ${school}/${program}; add it to PAGE_LIST in src/content/programs.ts`);
  return page;
}
