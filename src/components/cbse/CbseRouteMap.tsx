/* Radius label comes from the page content (safety.radiusLabel). */

/** Circular route map from the desktop frame: mint disc, white roads, dotted rings and spokes, six stops, campus pin. */
export function CbseRouteMap({ radiusLabel }: { radiusLabel: string }) {
  const cx = 280;
  const cy = 280;
  const r = 150;
  const stops = [0, 60, 120, 180, 240, 300].map((deg) => {
    const a = ((deg - 90) * Math.PI) / 180;
    return [Math.round(cx + r * Math.cos(a)), Math.round(cy + r * Math.sin(a))] as const;
  });
  return (
    <svg viewBox="0 0 560 560" role="img" aria-label="Bus routes within a 15 km radius of the campus" className="cbse-map__svg h-auto w-full max-w-[560px]">
      <defs>
        <clipPath id="cbse-map-clip">
          <circle cx="280" cy="280" r="280" />
        </clipPath>
      </defs>
      <circle cx="280" cy="280" r="280" fill="var(--color-cbse-mint-100)" />
      {/* roads */}
      <g clipPath="url(#cbse-map-clip)" stroke="#ffffff" strokeWidth="22" strokeLinecap="round" fill="none">
        <path d="M-20 130 L 600 130" />
        <path d="M-20 430 L 600 430" />
        <path d="M160 -20 L 160 600" />
        <path d="M400 -20 L 400 600" />
        <path d="M40 60 L 520 520" />
        <path d="M520 40 L 60 520" />
      </g>
      {/* rings */}
      <g fill="none" stroke="var(--color-cbse-green)" strokeWidth="1.5" strokeDasharray="3 6" opacity="0.7">
        <circle cx={cx} cy={cy} r="80" />
        <circle cx={cx} cy={cy} r={r} />
      </g>
      {/* spokes */}
      <g stroke="var(--color-cbse-green)" strokeWidth="2" strokeDasharray="3 6" fill="none">
        {stops.map(([x, y]) => (
          <path key={`${x}-${y}`} d={`M${cx} ${cy} L ${x} ${y}`} />
        ))}
      </g>
      {/* stops */}
      <g fill="#ffffff" stroke="var(--color-cbse-green)" strokeWidth="2.5">
        {stops.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="8" />
        ))}
      </g>
      {/* campus pin */}
      <circle cx={cx} cy={cy} r="34" fill="var(--color-cbse-gold-soft)" stroke="var(--color-cbse-green)" strokeWidth="2" />
      <g transform={`translate(${cx - 12} ${cy - 12})`} fill="none" stroke="var(--color-cbse-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 21h18" />
        <path d="M5 21V9l7-5 7 5v12" />
        <path d="M9 21v-6h6v6" />
        <path d="M10 10h4" />
      </g>
      <text x={cx} y={cy + r + 34} textAnchor="middle" fill="var(--color-cbse-green)" fontFamily="var(--font-instrument)" fontSize="14" fontWeight="600">
        {radiusLabel}
      </text>
      {/* bus marker */}
      <circle cx="450" cy="52" r="22" fill="var(--color-cbse-green)" />
      <g transform="translate(438 40)" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 6v6M16 6v6M2 12h20M5 18v2M19 18v2" />
        <rect x="3" y="4" width="18" height="14" rx="3" />
        <circle cx="7.5" cy="15" r="0.8" />
        <circle cx="16.5" cy="15" r="0.8" />
      </g>
    </svg>
  );
}
