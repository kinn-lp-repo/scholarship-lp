"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { getAttribution, type Attribution } from "@/lib/geo";

/** Hidden field name for each attribution value read from the landing URL (src/lib/geo.ts). */
const ATTRIBUTION_FIELDS: [name: string, key: keyof Attribution][] = [
  ["utm_source", "source"],
  ["utm_medium", "medium"],
  ["utm_campaign", "campaign"],
  ["utm_term", "term"],
  ["utm_content", "content"],
  ["gclid", "gclid"],
  ["fbclid", "fbclid"],
  ["gbraid", "gbraid"],
  ["wbraid", "wbraid"],
];

type Props = { label: string; title: string; thanks: string; privacyUrl?: string };

/** Registration form (design version: it shows the thank-you line and sends nothing). Copy comes from content.tsx. */
export default function AcademicForm({ label, title, thanks, privacyUrl }: Props) {
  const [checked, setChecked] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  // Filled after mount: the page is statically exported, so the URL is only known in the browser.
  useEffect(() => {
    const attribution = getAttribution();
    for (const [name, key] of ATTRIBUTION_FIELDS) {
      const input = formRef.current?.elements.namedItem(name);
      if (input instanceof HTMLInputElement) input.value = attribution[key];
    }
  }, []);

  return (
    <form ref={formRef} id="academic-registration" className="pulse-form" aria-labelledby="registration-title"
      onChange={() => setChecked(false)}
      onSubmit={(event) => { event.preventDefault(); setChecked(true); }}>
      <p className="pulse-label">{label}</p>
      <h2 id="registration-title">{title}</h2>
      <div className="pulse-fields">
        <label className="wide">Student’s full name<input name="childName" type="text" autoComplete="off" placeholder="Full name" required maxLength={120} pattern={String.raw`.*\S.*`} /></label>
        <label>Parent’s mobile number<input name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" required pattern="[0-9]{10}" maxLength={10} title="Enter a 10-digit mobile number" placeholder="10-digit number" /></label>
        <label>City<input name="city" type="text" autoComplete="address-level2" required maxLength={80} placeholder="City" pattern={String.raw`.*\S.*`} /></label>
      </div>
      {ATTRIBUTION_FIELDS.map(([name]) => <input key={name} type="hidden" name={name} defaultValue="" />)}
      <label className="pulse-consent"><input required type="checkbox" /><span>I am the parent or guardian and have read the {privacyUrl ? <a href={privacyUrl} target="_blank" rel="noreferrer">Privacy Policy</a> : "Privacy Policy"}.</span></label>
      <button className="pulse-btn" type="submit">Register now <ArrowRight size={16} aria-hidden /></button>
      <p role="status" className="pulse-feedback">{checked && thanks}</p>
    </form>
  );
}
