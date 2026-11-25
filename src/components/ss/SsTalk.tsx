import { CbseTrackedLink } from "@/components/cbse/CbseTrackedLink";
import { SsEyebrow, type SsSectionProps } from "./SsShared";
import { SsEnquiryForm } from "./SsEnquiryForm";
import { ssFormData } from "./formData";

/** An email address may break after its "@" when the column is too narrow. */
function breakable(value: string) {
  const at = value.indexOf("@");
  if (at < 0) return value;
  return (
    <>
      {value.slice(0, at + 1)}
      <wbr />
      {value.slice(at + 1)}
    </>
  );
}

/** "Meet your senior school counsellor.": the desks to call and the Book a campus visit card. */
export function SsTalk({ content }: SsSectionProps) {
  const { talk } = content;
  return (
    <section id="ss-visit" className="ss-talk bg-ss-green-dark text-white">
      <div className="ss-container ss-talk__inner grid gap-12 pt-16 pb-20 lg:grid-cols-[minmax(0,544px)_544px] lg:justify-between lg:gap-20 lg:pt-[128px] lg:pb-[120px]">
        <div className="ss-talk__copy">
          <SsEyebrow tone="gold">{talk.eyebrow}</SsEyebrow>
          <h2 className="ss-h2 ss-h2--light mt-6 lg:text-[56px]">{talk.title}</h2>
          <p className="mt-6 text-[18px] leading-[1.5] text-white/80 lg:text-[20px]">{talk.body}</p>
          <dl className="ss-talk__contacts mt-12 border-t border-white/15">
            {talk.contacts.map((c) => (
              <div key={c.label} className="grid gap-2 border-b border-white/15 py-6 sm:grid-cols-[200px_minmax(0,1fr)] sm:items-center sm:gap-4">
                <dt className="ss-caps text-ss-gold-light">{c.label}</dt>
                <dd>
                  {c.href ? (
                    <CbseTrackedLink track={c.href.startsWith("mailto:") ? "email" : "phone"} href={c.href} className="ss-display block text-[22px] leading-tight font-bold [overflow-wrap:break-word] text-white lg:text-[24px] hover:text-ss-gold-light">
                      {breakable(c.value)}
                    </CbseTrackedLink>
                  ) : (
                    <span className="ss-display block text-[22px] leading-tight font-bold [overflow-wrap:break-word] text-white lg:text-[24px]">{breakable(c.value)}</span>
                  )}
                  {c.text && <p className="mt-1 text-[15px] text-white/70">{c.text}</p>}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <SsEnquiryForm variant="visit" data={ssFormData(content)} />
      </div>
    </section>
  );
}
