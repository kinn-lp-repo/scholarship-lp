import type { Page } from "@/content/programs";
import type { PlaceholderContent } from "@/content/types";
import { CbseLogo } from "@/components/cbse/CbseLogo";
import { CbseEnquiryForm } from "@/components/cbse/CbseEnquiryForm";

/**
 * Temporary page for programmes whose design is not built yet (Early Years,
 * Senior Secondary). It carries only the shared enquiry form,
 * already wired to this page's curriculum and grades, so the form and CRM
 * mapping can be tested per page before the design lands.
 *
 * Every element carries the programme's class prefix (`ey-`, `ss-`).
 * When the programme's Figma arrives, build src/components/<program>/<Program>Page.tsx
 * with that prefix and switch it in src/app/[school]/[program]/page.tsx.
 * The form and logo are borrowed from the CBSE design for now.
 */
export function LpPlaceholder({ page, content }: { page: Page; content: PlaceholderContent }) {
  const p = page.program.slug;
  return (
    <main className={`${p}-page ${p}-placeholder flex flex-1 flex-col bg-cbse-mint-50`}>
      <header className={`${p}-placeholder__header border-b border-cbse-line bg-white`}>
        <div className="cbse-container flex h-[72px] items-center">
          <CbseLogo school={page.school} priority />
        </div>
      </header>

      <section className={`${p}-placeholder__body cbse-container grid gap-10 py-12 lg:grid-cols-[1fr_548px] lg:gap-14 lg:py-20`}>
        <div className={`${p}-placeholder__copy`}>
          <p className={`${p}-placeholder__eyebrow cbse-eyebrow`}>{content.eyebrow}</p>
          <h1 className={`${p}-placeholder__title cbse-h1 mt-7`}>{content.title}</h1>
          <p className={`${p}-placeholder__note cbse-lead mt-6 max-w-[560px]`}>{content.note}</p>
        </div>
        <div id={`${p}-enquire`} className={`${p}-placeholder__form`}>
          <CbseEnquiryForm id={`${p}-hero-form`} source="hero" title={content.form.title} subtitle={content.form.subtitle} className="shadow-cbse-card" />
        </div>
      </section>

      <footer className={`${p}-placeholder__footer cbse-container mt-auto py-8 text-sm text-cbse-body`}>{content.footer.text}</footer>
    </main>
  );
}
