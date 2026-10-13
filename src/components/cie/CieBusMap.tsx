import type { CieContent } from "@/content/types";

/*
 * Live-tracking map inside the dark bus card, redrawn from the 1440 frame.
 * Coordinates are the frame's own; the viewBox covers the map area
 * (x 776-1276, y 238-526).
 */
export function CieBusMap({ buses }: { buses: CieContent["safety"]["buses"] }) {
  return (
    <svg viewBox="776 238 500 288" className="cie-busmap h-auto w-full" role="img" aria-label={`${buses.title}: ${buses.text}`}>
      {/* Street grid */}
      <g stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1.2">
        {[814, 913, 1014, 1113, 1213].map((x) => (
          <line key={x} x1={x} y1="238" x2={x} y2="526" />
        ))}
        {[288, 343, 378, 473].map((y) => (
          <line key={y} x1="776" y1={y} x2="1276" y2={y} />
        ))}
        <line x1="790" y1="526" x2="1010" y2="238" />
        <line x1="925" y1="526" x2="1112" y2="238" />
        <line x1="1110" y1="526" x2="1276" y2="400" />
        <line x1="1180" y1="370" x2="1276" y2="300" />
      </g>
      {/* Main roads */}
      <g fill="none" stroke="#ffffff" strokeOpacity="0.13" strokeWidth="7" strokeLinecap="round">
        <path d="M857 238 C850 320 848 420 862 526" />
        <path d="M1150 238 C1152 320 1158 420 1166 526" />
        <path d="M776 432 C860 424 960 446 1066 432 C1140 422 1210 414 1276 418" />
      </g>

      {/* Route: travelled part bright, the rest muted */}
      <path d="M826 482 C850 466 885 446 913 425 C935 408 960 398 988 389" fill="none" stroke="var(--color-cie-mint-300)" strokeWidth="5" strokeLinecap="round" />
      <path d="M988 389 C1030 370 1070 352 1103 343 C1140 330 1165 318 1188 302" fill="none" stroke="#3f8086" strokeWidth="3.5" strokeLinecap="round" />
      <g fill="var(--color-cie-ink)" stroke="var(--color-cie-mint-300)" strokeWidth="2.5">
        <circle cx="826" cy="482" r="6" />
        <circle cx="913" cy="425" r="6" />
        <circle cx="1103" cy="343" r="6" />
      </g>

      {/* Bus */}
      <circle cx="988" cy="389" r="22" fill="var(--color-cie-yellow)" fillOpacity="0.16" />
      <circle cx="988" cy="389" r="13" fill="var(--color-cie-yellow)" stroke="var(--color-cie-ink)" strokeWidth="2.5" />
      <path d="M982 395 L995 382 L990 397 L988 391 Z" fill="var(--color-cie-ink)" />

      {/* School pin */}
      <path d="M1188 306 C1180 296 1176 290 1176 284 a12 12 0 0 1 24 0 c0 6 -4 12 -12 22 Z" fill="var(--color-cie-red)" />
      <circle cx="1188" cy="284" r="4.5" fill="#ffffff" />
      <text x="1206" y="296" fill="#ffffff" fontFamily="var(--font-cie-text)" fontSize="12.5" fontWeight="600">
        {buses.pin}
      </text>

      {/* Live pill */}
      <g>
        <rect x="796" y="258" width="72" height="27" rx="13.5" fill="#ffffff" fillOpacity="0.06" stroke="#ffffff" strokeOpacity="0.25" />
        <circle cx="813" cy="271.5" r="6" fill="var(--color-cie-red)" fillOpacity="0.25" />
        <circle cx="813" cy="271.5" r="3.5" fill="var(--color-cie-red)" />
        <text x="826" y="276" fill="#ffffff" fontFamily="var(--font-cie-display)" fontSize="12.5" fontWeight="700">
          {buses.live}
        </text>
      </g>

      {/* Scale */}
      <text x="796" y="507" fill="#ffffff" fillOpacity="0.7" fontFamily="var(--font-cie-text)" fontSize="11.5">
        {buses.scale}
      </text>
      <g stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.2">
        <line x1="796" y1="515" x2="876" y2="515" />
        <line x1="796" y1="511" x2="796" y2="519" />
        <line x1="836" y1="512" x2="836" y2="518" />
        <line x1="876" y1="511" x2="876" y2="519" />
      </g>
    </svg>
  );
}
