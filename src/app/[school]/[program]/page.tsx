import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES, getPage, type Page } from "@/content/programs";
import { getContent } from "@/content/pages";
import { PageProvider } from "@/components/lp/PageProvider";
import { LpPlaceholder } from "@/components/lp/LpPlaceholder";
import { CbsePage } from "@/components/cbse/CbsePage";

/**
 * Landing pages: /<school>/<program>, e.g. /alwal/cbse or /gandipet/cie.
 * Every pair listed in PAGE_LIST (src/content/programs.ts) is prerendered at
 * build time; anything else is a 404.
 *
 * Each programme (curriculum) has its own design, shared by every school:
 *   cbse  src/components/cbse/CbsePage.tsx   (built)
 *   cie   Cambridge design, not built yet    → LpPlaceholder
 *   ey    Early Years design, not built yet  → LpPlaceholder
 *   ss    Senior Secondary, not built yet    → LpPlaceholder
 * The copy comes from src/content/pages/<school>/<program>.ts and the grades
 * from src/content/classes/<school>.ts.
 */

type Params = Promise<{ school: string; program: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map((p) => ({ school: p.school.slug, program: p.program.slug }));
}

/** Only programmes whose design is built are indexed; placeholder pages stay out of search. */
const BUILT: Record<Page["program"]["slug"], boolean> = { cbse: true, cie: false, ey: false, ss: false };

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { school, program } = await params;
  const page = getPage(school, program);
  if (!page) return {};
  const built = BUILT[page.program.slug];
  return {
    title: page.meta.title,
    description: page.meta.description,
    alternates: { canonical: page.path },
    openGraph: {
      title: page.meta.title,
      description: page.meta.description,
      type: "website",
      locale: "en_IN",
      url: page.path,
      siteName: page.school.name,
    },
    robots: built ? { index: true, follow: true } : { index: false, follow: false },
  };
}

function renderPage(page: Page) {
  switch (page.program.slug) {
    case "cbse":
      return <CbsePage page={page} content={getContent(page.school.slug, "cbse")} />;
    case "cie":
    case "ey":
    case "ss":
      return <LpPlaceholder page={page} content={getContent(page.school.slug, page.program.slug)} />;
  }
}

export default async function LandingPage({ params }: { params: Params }) {
  const { school, program } = await params;
  const page = getPage(school, program);
  if (!page) notFound();

  return <PageProvider page={{ school: page.school.slug, program: page.program.slug, curriculumIds: page.curriculumIds }}>{renderPage(page)}</PageProvider>;
}
