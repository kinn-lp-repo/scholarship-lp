import type { Page } from "@/content/programs";
import { CbseLogo } from "@/components/cbse/CbseLogo";
import { ThankYouBody } from "@/components/lp/ThankYouBody";
import { ThankYouEvent } from "@/components/lp/ThankYouEvent";

/**
 * The thank-you page every enquiry form on a landing page opens once the
 * gateway has accepted a new lead (src/lib/thankYou.ts), the same for every
 * programme: the branch's logo over ThankYouBody, whose "Go to Site" button
 * leads back to `backHref`, the landing page the visitor came from.
 * `<program>-pgosFormSubmitted` fires here, once per enquiry.
 */
export function LpThankYou({ page, backHref }: { page: Page; backHref: string }) {
  const p = page.program.slug;
  return (
    <main className={`${p}-page ${p}-thank-you lp-thank-you flex flex-1 flex-col items-center px-4 pt-8 pb-14 text-center lg:pt-10 lg:pb-20`}>
      <ThankYouEvent school={page.school.slug} program={page.program.slug} />
      <CbseLogo school={page.school} priority />
      <ThankYouBody backHref={backHref} />
    </main>
  );
}
