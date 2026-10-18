import type { Metadata } from "next";
import Link from "next/link";
import { PAGES } from "@/content/programs";
import { SCHOOLS, SCHOOL_SLUGS } from "@/content/schools";

/**
 * Site root: a plain index of every landing page, for QA and for anyone who
 * lands on the bare domain. Not indexed; campaigns link straight to
 * /<school>/<program>.
 */
export const metadata: Metadata = {
  title: "Pallavi Group of Schools | Admissions 2027–28, Hyderabad",
  description: "Admissions landing pages for the Pallavi Group of Schools, Hyderabad.",
  robots: { index: false, follow: true },
};

export default function IndexPage() {
  return (
    <main className="cbse-index cbse-container flex-1 py-12 lg:py-20">
      <p className="cbse-eyebrow">Admissions 2027–28</p>
      <h1 className="cbse-h1 mt-6">Pallavi Group of Schools</h1>
      <p className="cbse-lead mt-6 max-w-[620px]">Choose a branch and programme.</p>
      <ul className="cbse-index__schools mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {SCHOOL_SLUGS.map((slug) => {
          const school = SCHOOLS[slug];
          return (
            <li key={slug} className="cbse-index__school rounded-2xl border border-cbse-line p-6">
              <h2 className="cbse-h3">{school.name}</h2>
              <ul className="cbse-index__pages mt-4 flex flex-wrap gap-2">
                {PAGES.filter((p) => p.school.slug === slug).map((p) => (
                  <li key={p.key}>
                    <a href={p.path} className="cbse-chip cbse-chip--mint hover:bg-cbse-mint-100">
                      {p.program.name}
                    </a>
                  </li>
                ))}
                {slug === "alwal" && (
                  <li>
                    <Link href="/pk-alwal" className="cbse-chip cbse-chip--mint hover:bg-cbse-mint-100">
                      Early Years (/pk-alwal)
                    </Link>
                  </li>
                )}
              </ul>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
