import { ClipboardList } from "lucide-react";
import type { SectionProps } from "./CbsePage";
import { CbseTrackedLink } from "./CbseTrackedLink";

/** Mobile enquiry action floating above the device's bottom safe area. */
export function CbseMobileBar({ content }: SectionProps) {
  const { nav: NAV } = content;
  return (
    <CbseTrackedLink track="apply" href="#cbse-enquire" className="cbse-mobile-enquire">
      <ClipboardList className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
      {NAV.enquire}
    </CbseTrackedLink>
  );
}
