import { notFound } from "next/navigation";
import { getSchool, SCHOOL_SLUGS } from "@/content/schools";
import { BranchGtm } from "@/components/lp/BranchGtm";

/**
 * Every page of a branch (/<school>/<program>) loads that branch's own Google
 * Tag Manager container (`gtmId` in src/content/schools.ts).
 */

export const dynamicParams = false;

export function generateStaticParams() {
  return SCHOOL_SLUGS.map((school) => ({ school }));
}

export default async function SchoolLayout({ children, params }: { children: React.ReactNode; params: Promise<{ school: string }> }) {
  const { school: slug } = await params;
  const school = getSchool(slug);
  if (!school) notFound();

  return <BranchGtm gtmId={school.gtmId}>{children}</BranchGtm>;
}
