import type { Metadata } from "next";
import { requirePage } from "@/content/programs";
import { getContent } from "@/content/pages";
import { PageProvider } from "@/components/lp/PageProvider";
import { BranchGtm } from "@/components/lp/BranchGtm";
import { EyPage } from "@/components/ey/EyPage";

/**
 * /pk-alwal: the Alwal Early Years page (/alwal/ey) at its own short address.
 * Same content, design and form; its enquiries go to Alwal's admissions (the
 * lead carries school "alwal", program "ey", and this page's URL), and it
 * loads Alwal's Tag Manager container. A static route, so it wins over the
 * [school] segment; change the copy in src/content/pages/alwal/ey.ts.
 */

const PATH = "/pk-alwal";
const alwalEy = requirePage("alwal", "ey");
/** Alwal's page with the PK Alwal logo (public/images/logos/pk-alwal.svg; size from its viewBox). */
const page = { ...alwalEy, school: { ...alwalEy.school, logo: { src: "/images/logos/pk-alwal.svg", width: 727, height: 569 } } };
const content = getContent("alwal", "ey");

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
