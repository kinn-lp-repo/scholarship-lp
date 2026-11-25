import type { SsContent } from "@/content/types";

/** What the two enquiry cards need from the page's content: plain data only, so it can be passed to the client-side form. */
export type SsFormData = {
  streams: SsContent["streams"];
  labels: SsContent["form"]["labels"];
  placeholders: SsContent["form"]["placeholders"];
  hero: SsContent["hero"]["form"];
  visit: SsContent["talk"]["form"];
};

export function ssFormData(content: SsContent): SsFormData {
  return {
    streams: content.streams,
    labels: content.form.labels,
    placeholders: content.form.placeholders,
    hero: content.hero.form,
    visit: content.talk.form,
  };
}
