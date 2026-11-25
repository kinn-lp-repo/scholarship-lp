import { instrumentItalic } from "./fonts";
import { SsHeader } from "./SsHeader";
import { SsHero } from "./SsHero";
import { SsDivider, type SsSectionProps } from "./SsShared";
import { SsDiscover } from "./SsDiscover";
import { SsResults } from "./SsResults";
import { SsEdge } from "./SsEdge";
import { SsStreams } from "./SsStreams";
import { SsCoaching } from "./SsCoaching";
import { SsCounsel } from "./SsCounsel";
import { SsFaculty } from "./SsFaculty";
import { SsCareers } from "./SsCareers";
import { SsLabs } from "./SsLabs";
import { SsScholarship } from "./SsScholarship";
import { SsTalk } from "./SsTalk";
import { ssFormData } from "./formData";
import { SsFooter } from "./SsFooter";

/**
 * The Senior Secondary landing page, shared by every school's /ss page
 * (Alwal, Bowenpally, Gandipet). Built from the Figma prototype "Landing
 * Pages - DPS & PGOS" frames 26-3780 (1440) and 26-3781 (390), in the file's
 * order: the same design as the DPS Nacharam /lp/cbse/ss page, with the
 * branch's logo, contacts and class master. Copy comes from `content`
 * (src/content/pages/<school>/ss.ts, built on src/content/template-ss.ts);
 * styles in src/app/ss.css.
 */
export function SsPage({ page, content }: SsSectionProps) {
  const props = { page, content };
  return (
    <div className={`ss-page ${instrumentItalic.variable} flex flex-1 flex-col`}>
      <SsHeader {...props} />
      <main className="ss-main flex-1">
        <SsHero hero={content.hero} formData={ssFormData(content)} />
        <SsDivider className="bg-ss-shade" />
        <SsDiscover {...props} />
        <SsResults {...props} />
        <SsEdge {...props} />
        <SsStreams {...props} />
        <SsCoaching {...props} />
        <SsCounsel {...props} />
        <SsFaculty {...props} />
        <SsCareers {...props} />
        <SsLabs {...props} />
        <SsScholarship scholarship={content.scholarship} />
        <SsDivider />
        <SsTalk {...props} />
      </main>
      <SsFooter {...props} />
    </div>
  );
}
