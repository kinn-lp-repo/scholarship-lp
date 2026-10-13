/*
 * The design's smiling doodles (sun, cloud, star, heart, leaf, rainbow, drop),
 * redrawn as inline SVG from the 1440 frame. Decorative only.
 */

export type DoodleName = "sun" | "cloud" | "star" | "heart" | "leaf" | "rainbow" | "drop";

/** A small smiling face: two eyes, a smile and pink cheeks, centred on (cx, cy). */
function Face({ cx, cy, s = 1 }: { cx: number; cy: number; s?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <circle cx="-6" cy="-2" r="2.3" fill="#23302a" />
      <circle cx="6" cy="-2" r="2.3" fill="#23302a" />
      <path d="M-3.5 2.5 q3.5 3.5 7 0" fill="none" stroke="#23302a" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="-11" cy="3" rx="3" ry="2" fill="#f7a9a4" opacity="0.85" />
      <ellipse cx="11" cy="3" rx="3" ry="2" fill="#f7a9a4" opacity="0.85" />
    </g>
  );
}

function Sun() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="h-full w-full">
      <g stroke="#ffc24a" strokeWidth="6" strokeLinecap="round">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => {
          const a = (d * Math.PI) / 180;
          return <line key={d} x1={50 + 33 * Math.cos(a)} y1={50 + 33 * Math.sin(a)} x2={50 + 44 * Math.cos(a)} y2={50 + 44 * Math.sin(a)} />;
        })}
      </g>
      <circle cx="50" cy="50" r="24" fill="#ffd36e" />
      <Face cx={50} cy={52} />
    </svg>
  );
}

function Cloud() {
  return (
    <svg viewBox="0 0 120 64" aria-hidden="true" className="h-full w-full">
      <path d="M14 58 C2 58 2 40 16 38 C14 26 30 20 40 28 C44 8 74 4 82 24 C98 18 112 32 104 44 C116 46 116 58 104 58 Z" fill="#ffffff" />
      <path d="M8 52 C10 58 16 60 24 60 L104 60 C110 60 114 56 114 52 C100 56 30 58 8 52 Z" fill="#e3ecf6" />
      <Face cx={62} cy={40} s={0.9} />
    </svg>
  );
}

function Star() {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true" className="h-full w-full">
      <path
        d="M30 4 C32 4 33 5 34 7 L39 19 L52 20 C56 21 57 24 54 27 L44 36 L47 49 C48 53 45 55 42 53 L30 46 L18 53 C15 55 12 53 13 49 L16 36 L6 27 C3 24 4 21 8 20 L21 19 L26 7 C27 5 28 4 30 4 Z"
        fill="#ffd36e"
      />
      <Face cx={30} cy={31} s={0.75} />
    </svg>
  );
}

function Heart() {
  return (
    <svg viewBox="0 0 56 52" aria-hidden="true" className="h-full w-full">
      <path d="M28 49 C10 36 2 27 2 16 C2 7 9 2 16 2 C21 2 25 5 28 9 C31 5 35 2 40 2 C47 2 54 7 54 16 C54 27 46 36 28 49 Z" fill="#f6a59e" />
      <Face cx={28} cy={22} s={0.7} />
    </svg>
  );
}

function Leaf() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="h-full w-full">
      <path d="M6 58 C2 34 22 8 60 4 C60 34 40 58 6 58 Z" fill="#8fd2a7" />
      <path d="M6 58 L52 12" stroke="#5fb684" strokeWidth="2" strokeLinecap="round" />
      <Face cx={33} cy={30} s={0.6} />
    </svg>
  );
}

function Rainbow() {
  return (
    <svg viewBox="0 0 104 52" aria-hidden="true" className="h-full w-full">
      <path d="M4 50 A48 48 0 0 1 100 50" fill="none" stroke="#f5b8ae" strokeWidth="13" />
      <path d="M17 50 A35 35 0 0 1 87 50" fill="none" stroke="#ffd98a" strokeWidth="13" />
      <path d="M30 50 A22 22 0 0 1 74 50" fill="none" stroke="#a9cff2" strokeWidth="13" />
      <ellipse cx="10" cy="49" rx="12" ry="6" fill="#ffffff" />
      <ellipse cx="94" cy="49" rx="12" ry="6" fill="#ffffff" />
    </svg>
  );
}

function Drop() {
  return (
    <svg viewBox="0 0 44 60" aria-hidden="true" className="h-full w-full">
      <path d="M22 2 C26 12 40 26 40 38 C40 49 32 57 22 57 C12 57 4 49 4 38 C4 26 18 12 22 2 Z" fill="#a8d6f5" />
      <Face cx={22} cy={40} s={0.6} />
    </svg>
  );
}

const DOODLES: Record<DoodleName, () => React.JSX.Element> = { sun: Sun, cloud: Cloud, star: Star, heart: Heart, leaf: Leaf, rainbow: Rainbow, drop: Drop };

export function Doodle({ name, className = "" }: { name: DoodleName; className?: string }) {
  const Svg = DOODLES[name];
  return (
    <span aria-hidden="true" className={`ey-doodle pointer-events-none block ${className}`}>
      <Svg />
    </span>
  );
}
