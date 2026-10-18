import { MapPin } from "lucide-react";
import type { EyProps } from "./EyPage";
import { EyEyebrow, EyHeadingText } from "./EyShared";

/** House with a red pin above it; (x, y) is the foot of the house. */
function Home({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-14 0 V-14 L0 -26 L14 -14 V0 Z" fill="#ffffff" stroke="#23302a" strokeWidth="2.2" strokeLinejoin="round" />
      <rect x="-3.5" y="-9" width="7" height="9" fill="#ffd36e" />
      <g transform="translate(0 -44)">
        <path d="M0 13 C-6 6 -8 3 -8 -1 a8 8 0 0 1 16 0 c0 4 -2 7 -8 14 z" fill="#f08c85" />
        <circle cx="0" cy="-1" r="3" fill="#ffffff" />
      </g>
    </g>
  );
}

/** The design's doorstep-pickup map: mint blocks, white roads, homes, a dotted route and the school bus heading to school. */
function CampusMap() {
  return (
    <svg viewBox="0 0 556 320" role="img" aria-label="Map of the doorstep pickup route from homes to the school" className="ey-campuses__map h-auto w-full">
      <rect width="556" height="320" rx="32" fill="#eef7f1" />
      <g fill="#d6eedf">
        <rect x="19" y="17" width="128" height="74" rx="10" />
        <rect x="182" y="17" width="139" height="74" rx="10" />
        <rect x="19" y="127" width="128" height="88" rx="10" />
        <rect x="353" y="127" width="184" height="88" rx="10" />
        <rect x="19" y="250" width="128" height="64" rx="10" />
        <rect x="182" y="250" width="139" height="64" rx="10" />
      </g>
      <g fill="#ffffff">
        <rect x="0" y="98" width="556" height="22" />
        <rect x="0" y="220" width="556" height="22" />
        <rect x="156" y="0" width="20" height="320" />
        <rect x="327" y="0" width="20" height="320" />
      </g>
      <g fill="none" stroke="#23302a" strokeWidth="3" strokeDasharray="0.1 7" strokeLinecap="round">
        <path d="M75 101 Q78 109 98 109 H166 V230 H186" />
        <path d="M58 202 Q66 230 110 230 H186" />
        <path d="M268 230 H338 V109 H440" />
      </g>
      <Home x={75} y={85} />
      <Home x={267} y={77} />
      <Home x={56} y={198} />
      <Home x={188} y={243} />
      {/* Pin over the bus */}
      <g transform="translate(252 158)">
        <circle r="20" fill="#f9d7d3" />
        <path d="M0 11 C-7 4 -9 1 -9 -3 a9 9 0 0 1 18 0 c0 4 -2 7 -9 14 z" fill="#f08c85" />
        <circle cx="0" cy="-3" r="3.4" fill="#ffffff" />
      </g>
      {/* School bus */}
      <g transform="translate(213 190)">
        <rect x="0" y="0" width="84" height="38" rx="8" fill="#ffd36e" stroke="#23302a" strokeWidth="2.5" />
        <g fill="#ffffff" stroke="#23302a" strokeWidth="2">
          <rect x="8" y="7" width="15" height="12" rx="2" />
          <rect x="28" y="7" width="15" height="12" rx="2" />
          <rect x="48" y="7" width="15" height="12" rx="2" />
        </g>
        <circle cx="18" cy="39" r="6" fill="#23302a" />
        <circle cx="66" cy="39" r="6" fill="#23302a" />
      </g>
      {/* School */}
      <g transform="translate(398 14)">
        <line x1="58" y1="6" x2="58" y2="30" stroke="#23302a" strokeWidth="2.5" />
        <path d="M59 6 L74 11 L59 16 Z" fill="#f08c85" />
        <path d="M2 64 L56 30 L110 64 Z" fill="#23302a" />
        <rect x="8" y="62" width="96" height="44" rx="4" fill="#23302a" />
        <rect x="19" y="72" width="16" height="12" rx="2" fill="#7fb6e8" />
        <rect x="77" y="72" width="16" height="12" rx="2" fill="#7fb6e8" />
        <rect x="47" y="76" width="18" height="30" rx="3" fill="#ffd36e" />
      </g>
    </svg>
  );
}

export function EyCampuses({ content }: EyProps) {
  const c = content.campuses;
  return (
    <section id="ey-campuses" className="ey-campuses bg-ey-cream py-16 lg:pt-[107px] lg:pb-[107px]">
      <div className="ey-container grid gap-10 lg:grid-cols-[minmax(0,1fr)_556px] lg:items-start lg:gap-x-[30px]">
        <div className="ey-campuses__copy">
          <EyEyebrow>{c.eyebrow}</EyEyebrow>
          <EyHeadingText heading={c} className="mt-3 lg:mt-[10px]" />
          <p className="ey-lead mt-3 lg:mt-[17px]">{c.body}</p>
        </div>
        <div className="ey-campuses__media order-3 lg:order-none lg:mt-[-6px]">
          <CampusMap />
        </div>
        {/* Location chips span the full container width (both columns) on desktop; on phones they sit between the text and the map. */}
        <ul className="ey-campuses__chips order-2 -mt-2 flex flex-wrap gap-x-2 gap-y-[9px] lg:order-none lg:col-span-2 lg:mt-[17px]">
          {c.chips.map((chip) => (
            <li key={chip} className="inline-flex h-10 items-center gap-2 rounded-full bg-white px-[14px] text-[14px] text-ey-ink shadow-[0_6px_16px_-10px_rgb(35_48_42/0.25)]">
              <MapPin className="h-4 w-4 text-[#f08c85]" strokeWidth={1.75} aria-hidden="true" />
              {chip}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
