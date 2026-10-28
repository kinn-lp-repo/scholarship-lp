import type { CSSProperties } from "react";
import { ArrowRight, CircleCheck, ClipboardCheck, PhoneCall, School, type LucideIcon } from "lucide-react";
import { ThankYouArt } from "@/components/lp/ThankYouArt";

const STEPS: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: ClipboardCheck, title: "We review your enquiry", text: "Our admissions team has your details." },
  { icon: PhoneCall, title: "We call you back", text: "Within one working day." },
  { icon: School, title: "You visit the campus", text: "Meet our teachers and see the school." },
];

/** Delay for the staggered fade-up (see .lp-thank-you__rise in globals.css). */
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/**
 * The content of the thank-you page under the school's logo, after the
 * reference design: "Thank You!", the envelope illustration, the confirmation,
 * what happens next and a "Go to Site" button back to `backHref`. No hooks, so
 * it renders in server and client pages alike.
 */
export function ThankYouBody({ backHref }: { backHref: string }) {
  return (
    <section className="lp-thank-you__body flex w-full flex-1 flex-col items-center justify-center pt-8 lg:pt-10">
      <p className="lp-thank-you__badge lp-thank-you__rise inline-flex items-center gap-1.5 rounded-full bg-cbse-mint-100 px-3.5 py-1.5 text-[13px] font-semibold text-cbse-green" style={delay(0)}>
        <CircleCheck className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
        Enquiry received
      </p>
      <h1 className="lp-thank-you__title lp-thank-you__rise cbse-display mt-5 text-[46px] leading-none font-bold tracking-[-0.03em] text-black lg:text-[64px]" style={delay(80)}>
        Thank You!
      </h1>
      <p className="lp-thank-you__subtitle lp-thank-you__rise mt-2.5 text-[16px] text-neutral-700 lg:text-[19px]" style={delay(160)}>
        for choosing us
      </p>

      <ThankYouArt className="mt-5 h-auto w-[290px] lg:mt-6 lg:w-[380px]" />

      <p className="lp-thank-you__text lp-thank-you__rise mt-5 text-[16px] leading-[1.7] text-neutral-800 lg:mt-6 lg:text-[18px]" style={delay(500)}>
        Your submission has been received.
        <br />
        We will be in touch and contact you soon!
      </p>

      <ol className="lp-thank-you__steps lp-thank-you__rise mt-8 grid w-full max-w-[360px] gap-3 text-left sm:max-w-[860px] sm:grid-cols-3 lg:mt-10" style={delay(620)} aria-label="What happens next">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="lp-thank-you__step flex items-start gap-3 rounded-2xl border border-cbse-line bg-white/80 p-4 backdrop-blur-sm">
            <span className="lp-thank-you__step-icon flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cbse-mint-100 text-cbse-green">
              <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span className="min-w-0">
              <span className="lp-thank-you__step-title block text-[15px] font-semibold text-black">
                <span className="sr-only">Step {i + 1}: </span>
                {title}
              </span>
              <span className="lp-thank-you__step-text mt-0.5 block text-[13.5px] leading-snug text-neutral-600">{text}</span>
            </span>
          </li>
        ))}
      </ol>

      <a
        href={backHref}
        className="lp-thank-you__button lp-thank-you__rise group mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-black px-8 text-[16px] font-medium text-white shadow-[0_10px_24px_-10px_rgba(0,0,0,0.55)] transition hover:-translate-y-0.5 hover:bg-neutral-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 lg:mt-10 lg:h-[52px]"
        style={delay(740)}
      >
        Go to Site
        <ArrowRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5" strokeWidth={2} aria-hidden="true" />
      </a>
    </section>
  );
}
