import type { Metadata } from "next";
import { PageProvider } from "@/components/lp/PageProvider";
import { BranchGtm } from "@/components/lp/BranchGtm";
import { EyPage } from "@/components/ey/EyPage";
import { pkAlwalContent, pkAlwalPage } from "./pkAlwalPage";

/**
 * /pk-alwal: the Alwal Early Years page (/alwal/ey) at its own short address,
 * for the Pallavi Kids branch. Same content and design, but its form offers
 * the Kids branch's grades (Play Group to Grade II), not /alwal/ey's Nursery
 * to UKG (see ./pkAlwalPage.ts). Its enquiries go to Alwal's admissions (the
 * lead carries school "alwal", program "ey", and this page's URL), and it
 * loads Alwal's Tag Manager container. A static route, so it wins over the
 * [school] segment; change the copy in src/content/pages/alwal/ey.ts.
 */

const PATH = "/pk-alwal";
const page = pkAlwalPage;
const content = pkAlwalContent;

export const metadata: Metadata = {
  title: content.meta?.title ?? page.meta.title,
  description: content.meta?.description ?? page.meta.description,
  alternates: { canonical: PATH },
  openGraph: {
    title: content.meta?.title ?? page.meta.title,
    description: content.meta?.description ?? page.meta.description,
    type: "website",
    locale: "en_IN",
    url: PATH,
    siteName: page.school.name,
  },
  robots: { index: true, follow: true },
};

export default function PkAlwalPage() {
  return (
    <BranchGtm gtmId={page.school.gtmId}>
      <PageProvider page={{ school: page.school.slug, program: page.program.slug, curriculumIds: page.curriculumIds, defaultCurriculumId: page.defaultCurriculumId }}>
        <EyPage page={page} content={content} />
      </PageProvider>
    </BranchGtm>
  );
}
