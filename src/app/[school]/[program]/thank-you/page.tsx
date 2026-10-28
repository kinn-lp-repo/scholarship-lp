import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PAGES, getPage } from "@/content/programs";
import { PageProvider } from "@/components/lp/PageProvider";
import { LpThankYou } from "@/components/lp/LpThankYou";

/**
 * /<school>/<program>/thank-you/: where the page's enquiry forms land once
 * the gateway has accepted a new lead (src/lib/thankYou.ts). It sits under
 * src/app/[school], so it loads the branch's own GTM container. Not indexed.
 */

type Params = Promise<{ school: string; program: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
  return PAGES.map((p) => ({ school: p.school.slug, program: p.program.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { school, program } = await params;
  const page = getPage(school, program);
  if (!page) return {};
  return { title: `Thank you | ${page.school.name}`, robots: { index: false, follow: false } };
}

export default async function ThankYouPage({ params }: { params: Params }) {
  const { school, program } = await params;
  const page = getPage(school, program);
  if (!page) notFound();

  return (
    <PageProvider page={{ school: page.school.slug, program: page.program.slug, curriculumIds: page.curriculumIds, defaultCurriculumId: page.defaultCurriculumId }}>
      <LpThankYou page={page} backHref={page.path} />
    </PageProvider>
  );
}
