/* Geometry traced from the 1440 frame (544 × 446 px): mint blocks, white roads, a dashed radius ring (labelled per page) and six stops round the campus. */
const CX = 271;
const CY = 225;
const STOPS = [
  [280, 82],
  [398, 146],
  [388, 320],
  [281, 369],
  [164, 320],
  [145, 155],
] as const;

/** Bus routes round the campus. Desktop shows the full rectangle; mobile clips it to a rounded oval. */
export function CbseRouteMap({ label, className = "" }: { label: string; className?: string }) {
  return (
    <svg viewBox="0 0 544 446" role="img" aria-label={`Bus routes round the campus: ${label}`} className={`cbse-map__svg block h-auto w-full ${className}`}>
      <rect width="544" height="446" fill="var(--color-cbse-mint-100)" />
      {/* roads */}
      <g fill="#ffffff">
        <rect x="157" y="0" width="16" height="446" />
        <rect x="380" y="0" width="16" height="446" />
        <rect x="0" y="108" width="544" height="16" />
        <rect x="0" y="303" width="544" height="16" />
      </g>
      <path d="M306 -2 L -14 448" stroke="#ffffff" strokeWidth="15" />
      {/* 15 km ring */}
      <circle cx={CX} cy={CY} r="145" fill="none" stroke="var(--color-cbse-green)" strokeWidth="1.25" strokeDasharray="4 4" />
      {/* spokes */}
      <g stroke="var(--color-cbse-green)" strokeWidth="3" strokeDasharray="0.1 6.5" strokeLinecap="round" fill="none">
        {STOPS.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${CX} ${CY} L ${x} ${y}`} />
        ))}
      </g>
      {/* stops */}
      <g fill="#ffffff" stroke="var(--color-cbse-green)" strokeWidth="2.5">
        {STOPS.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="9" />
        ))}
      </g>
      {/* campus */}
      <circle cx={CX} cy={CY} r="33" fill="var(--color-cbse-gold)" stroke="var(--color-cbse-ink)" strokeWidth="2" />
      <g transform={`translate(${CX - 11} ${CY - 11}) scale(0.92)`} fill="none" stroke="var(--color-cbse-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21V8l9-5 9 5v13" />
        <path d="M9 21v-6h6v6" />
        <path d="M10 10h.01M14 10h.01" />
      </g>
      <text x={CX + 1} y="397" textAnchor="middle" fill="var(--color-cbse-green)" fontFamily="var(--font-instrument)" fontSize="13" fontWeight="600">
        {label}
      </text>
      {/* bus */}
      <circle cx="437" cy="82" r="22" fill="var(--color-cbse-green)" />
      <g transform="translate(427 72) scale(0.84)" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 6v6M15 6v6M2 12h19.6M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3" />
        <circle cx="7" cy="18" r="2" />
        <path d="M9 18h5" />
        <circle cx="16" cy="18" r="2" />
      </g>
    </svg>
  );
}
