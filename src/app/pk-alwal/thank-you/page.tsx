import type { Metadata } from "next";
import { PageProvider } from "@/components/lp/PageProvider";
import { BranchGtm } from "@/components/lp/BranchGtm";
import { LpThankYou } from "@/components/lp/LpThankYou";
import { pkAlwalPage } from "../pkAlwalPage";

/** /pk-alwal/thank-you/: the thank-you page of /pk-alwal (Alwal Early Years, PK Alwal logo, Kids branch grades, Alwal's GTM container). Not indexed. */

const page = pkAlwalPage;

export const metadata: Metadata = { title: `Thank you | ${page.school.name}`, robots: { index: false, follow: false } };

export default function PkAlwalThankYouPage() {
  return (
    <BranchGtm gtmId={page.school.gtmId}>
      <PageProvider page={{ school: page.school.slug, program: page.program.slug, curriculumIds: page.curriculumIds, defaultCurriculumId: page.defaultCurriculumId }}>
        <LpThankYou page={page} backHref="/pk-alwal" />
      </PageProvider>
    </BranchGtm>
  );
}
