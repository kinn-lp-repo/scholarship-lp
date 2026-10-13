/*
 * The "road" illustration of the journey section, redrawn from the 1440 frame.
 * Coordinates are the frame's own (the viewBox starts at x 136, y 300), so
 * the overlay cards in CieJourney can be placed with the same numbers.
 *
 * Three Cambridge stages share the road: Primary (Grades 1 to 5), Lower
 * Secondary (6 to 8) and IGCSE (9 and 10), one numbered stop per grade, with
 * a Checkpoint flag after Grades 5 and 8 and the IGCSE exams after Grade 10.
 */

export const ROAD_VIEWBOX = { x: 136, y: 300, width: 1168, height: 560 };

/* Road centre line, traced through the frame's stops. */
const ROAD_A = "M242 635 C252.5 636.2 284 639.9 305 642 C326 644.1 347 646.8 368 647.6 C389 648.4 410 648 431 646.7 C452 645.4 473 643.1 494 639.8 C515 636.5 546.5 629.1 557 627";
const ROAD_B = "M557 627 C567.8 624.5 600.3 617.4 622 612.2 C643.7 607.1 665.3 601.7 687 596.1 C708.7 590.5 730.3 583.8 752 578.7 C773.7 573.6 795.3 569 817 565.5 C838.7 562 871.2 558.9 882 557.6";
const ROAD_C = "M882 557.6 C892.6 557.4 924.4 555.9 945.6 556.5 C966.8 557 988 558.8 1009.2 561.2 C1030.4 563.6 1051.6 566.9 1072.8 570.9 C1094 574.9 1115.2 580.3 1136.4 585.1 C1157.6 590 1189.4 597.5 1200 600";

const ROAD = `${ROAD_A} ${ROAD_B.replace(/^M[\d. ]+/, "")} ${ROAD_C.replace(/^M[\d. ]+/, "")}`;

/** One stop per grade, as placed in the frame. */
const STOPS: [number, number][] = [
  [286, 639],
  [382, 647],
  [479, 642],
  [575, 623],
  [672, 599],
  [768, 575],
  [865, 559],
  [961, 557],
  [1057, 568],
  [1153, 589],
];

/*
 * The bus loop from the "Hero view cbse 1-10" video: every 16 s the bus fades
 * in just before grade 1, drives the road and eases into each grade stop
 * (1.6 s per grade), then fades out at grade 10. STOP_AT is how far along the
 * road (0 to 1) each stop sits; re-measure it if the road or the stops move.
 */
const BUS_CYCLE = 16;
const STOP_AT = [0.0452, 0.1445, 0.2448, 0.3455, 0.4484, 0.5497, 0.651, 0.7497, 0.8495, 0.9502];
const BUS_START = 0.01;
const BUS_IN = 0.4 / BUS_CYCLE; // reaches grade 1
const BUS_STEP = 1.6 / BUS_CYCLE; // grade to grade
const BUS_TIMES = [0, ...STOP_AT.map((_, i) => BUS_IN + i * BUS_STEP), 1];
const BUS_POINTS = [BUS_START, ...STOP_AT, STOP_AT[STOP_AT.length - 1]];
const EASE_INTO_STOP = "0.35 0.1 0.65 0.9";
const BUS_SPLINES = ["0 0 1 1", ...STOP_AT.slice(1).map(() => EASE_INTO_STOP), "0 0 1 1"];
const BUS_ARRIVED = BUS_TIMES[BUS_TIMES.length - 2];

/** Stage of each grade's stop: Primary (1-5), Lower Secondary (6-8), IGCSE (9-10). */
const stageOf = (i: number) => (i < 5 ? 0 : i < 8 ? 1 : 2);

/** Where each stage's stretch of road ends (x), for colouring it. */
const STAGE_BREAKS = [136, 720, 1009, 1304];

const STAGE_COLORS = [
  { road: "var(--color-cie-mint-200)", ring: "var(--color-cie-mint-400)" },
  { road: "var(--color-cie-mint-300)", ring: "var(--color-cie-aqua-600)" },
  { road: "var(--color-cie-yellow-200)", ring: "var(--color-cie-yellow-600)" },
];

/** Flag poles: x, top of the pole, bottom of the pole (just above the road), flag colour. */
const FLAGS = [
  { x: 699, top: 471, bottom: 566, dark: false },
  { x: 988, top: 461, bottom: 534, dark: false },
  { x: 1181.5, top: 471, bottom: 565, dark: true },
];

/** Grass tufts along the road edges. */
const GRASS: [number, number][] = [
  [280, 608], [350, 615], [420, 615], [490, 608], [606, 590], [665, 632], [595, 650], [525, 666], [455, 677], [385, 680],
  [315, 677], [245, 665], [770, 541], [840, 530], [960, 526], [1050, 534], [1120, 549], [1230, 572], [1225, 640], [1155, 622],
  [1085, 605], [1015, 593], [945, 588], [875, 591], [805, 599], [735, 614],
];

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  // (x, y) is the foot of the trunk.
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-2.5" y="-24" width="5" height="24" rx="2" fill="#7a5a3a" />
      <circle cx="-8" cy="-30" r="11" fill="var(--color-cie-mint-300)" />
      <circle cx="4" cy="-38" r="14" fill="var(--color-cie-mint-400)" />
      <circle cx="10" cy="-28" r="9" fill="var(--color-cie-mint-400)" />
      <circle cx="-1" cy="-44" r="4.5" fill="#80e0ce" />
    </g>
  );
}

function Pine({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-2" y="-12" width="4" height="12" rx="1.5" fill="#7a5a3a" />
      <path d="M0 -48 L15 -24 H8 L18 -10 H-18 L-8 -24 H-15 Z" fill="var(--color-cie-aqua-600)" />
    </g>
  );
}

function Grass({ x, y }: { x: number; y: number }) {
  return <path d={`M${x - 6} ${y} q1.5 -7 3 -1 q1.5 -7 3 0 q1.5 -7 3 0 q1.5 -7 3 1`} fill="none" stroke="var(--color-cie-aqua-600)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />;
}

function Flag({ x, top, bottom, dark, label }: { x: number; top: number; bottom: number; dark: boolean; label: string }) {
  // Ribbon width follows the label (Red Hat Display bold 15px, about 8.6px a character).
  const w = Math.round(label.length * 8.6 + 32);
  const y = top + 7;
  return (
    <g className="cie-road__flag">
      <line x1={x} y1={top} x2={x} y2={bottom} stroke="var(--color-cie-ink)" strokeWidth="3" strokeLinecap="round" />
      <circle cx={x} cy={top} r="4.5" fill="var(--color-cie-ink)" />
      <path d={`M${x + 1} ${y} H${x + w + 10} L${x + w} ${y + 14} L${x + w + 10} ${y + 28} H${x + 1} Z`} fill={dark ? "var(--color-cie-ink)" : "var(--color-cie-red)"} />
      <text x={x + 15} y={y + 19.5} fill={dark ? "var(--color-cie-yellow-200)" : "#ffffff"} fontFamily="var(--font-cie-display)" fontSize="15" fontWeight="700">
        {label}
      </text>
    </g>
  );
}

type Props = {
  flags: [string, string, string];
  start: { label: string; value: string };
  end: { label: string; value: string };
  className?: string;
};

export function CieRoadMap({ flags, start, end, className = "" }: Props) {
  const { x, y, width, height } = ROAD_VIEWBOX;
  return (
    <svg viewBox={`${x} ${y} ${width} ${height}`} className={`cie-road h-auto w-full ${className}`} role="img" aria-label="The Cambridge road: Primary for Grades 1 to 5, Lower Secondary for Grades 6 to 8 and IGCSE for Grades 9 and 10, with a Checkpoint after Grades 5 and 8 and the IGCSE exams after Grade 10">
      <defs>
        {STAGE_COLORS.map((_, i) => (
          <clipPath key={i} id={`cie-road-stage-${i}`}>
            <rect x={STAGE_BREAKS[i]} y={y} width={STAGE_BREAKS[i + 1] - STAGE_BREAKS[i]} height={height} />
          </clipPath>
        ))}
      </defs>
      {/* Ground: one soft blob per stage */}
      <path d="M166 702 C160 620 260 562 420 552 C580 542 760 560 790 640 C815 712 690 790 470 791 C290 792 172 768 166 702 Z" fill="#f1fcf9" />
      <path d="M540 640 C520 520 620 446 735 442 C850 438 930 520 918 610 C906 690 800 702 700 700 C600 698 548 690 540 640 Z" fill="#ecfaf7" />
      <path d="M868 620 C860 540 960 492 1100 496 C1240 500 1304 540 1304 600 L1304 700 C1260 735 1150 742 1040 737 C930 732 874 690 868 620 Z" fill="#fff9e2" />

      {/* Clouds and sun */}
      <g fill="#ffffff" stroke="#ddefec" strokeWidth="1.5">
        <ellipse cx="205.5" cy="387.5" rx="27.5" ry="11.5" />
        <ellipse cx="695.5" cy="369.5" rx="30.5" ry="12.5" />
        <ellipse cx="905.5" cy="415.5" rx="25.5" ry="10.5" />
      </g>
      <g className="cie-road__sun">
        <circle cx="791" cy="380" r="30" fill="var(--color-cie-yellow-200)" />
        <circle cx="791" cy="380" r="22" fill="var(--color-cie-yellow)" />
        <g stroke="var(--color-cie-yellow)" strokeWidth="3.5" strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
            const a = (deg * Math.PI) / 180;
            return <line key={deg} x1={791 + 37 * Math.cos(a)} y1={380 + 37 * Math.sin(a)} x2={791 + 47 * Math.cos(a)} y2={380 + 47 * Math.sin(a)} />;
          })}
        </g>
      </g>

      {/* Grey road before and after */}
      <path d="M136 596 C170 588 205 604 242 612 L242 658 C205 650 170 640 136 640 Z" fill="#e7eef0" />
      <path d="M1200 578 C1236 592 1268 606 1304 606 L1304 652 C1266 650 1234 638 1200 622 Z" fill="#e7eef0" />

      {/* School house where the road starts */}
      <g className="cie-road__house">
        <line x1="214" y1="486" x2="214" y2="507" stroke="var(--color-cie-ink)" strokeWidth="2" />
        <path d="M215 486 L232 492 L215 498 Z" fill="var(--color-cie-yellow)" />
        <rect x="166" y="541" width="96" height="56" rx="2" fill="#ffffff" stroke="#cfe3e0" strokeWidth="1.5" />
        <path d="M160 542 L214 506 L268 542 Z" fill="var(--color-cie-red)" />
        <circle cx="214" cy="527" r="8" fill="var(--color-cie-yellow-200)" />
        <g fill="var(--color-cie-mint-300)">
          <rect x="175" y="550" width="14" height="13" rx="1.5" />
          <rect x="199" y="550" width="14" height="13" rx="1.5" />
          <rect x="223" y="550" width="14" height="13" rx="1.5" />
          <rect x="247" y="550" width="14" height="13" rx="1.5" />
        </g>
        <path d="M205 597 V577 a9 9 0 0 1 18 0 V597 Z" fill="var(--color-cie-ink)" />
      </g>

      {/* The road: one colour per stage, then the dashed centre line */}
      <g fill="none" strokeLinecap="round" strokeWidth="44">
        {STAGE_COLORS.map((c, i) => (
          <path key={i} d={ROAD} stroke={c.road} clipPath={`url(#cie-road-stage-${i})`} />
        ))}
      </g>
      <path id="cie-road-path" d={ROAD} fill="none" stroke="#ffffff" strokeWidth="2.5" strokeDasharray="10 11" strokeLinecap="round" />

      {/* Trees */}
      <Tree x={304} y={736} />
      <Pine x={336} y={742} />
      <Tree x={436} y={739} s={1.15} />
      <Tree x={636} y={571} />
      <Tree x={1285} y={590} />
      <Pine x={1016} y={657} s={1.1} />

      {/* Books and pencil */}
      <g className="cie-road__books">
        <rect x="519" y="670" width="74" height="14" rx="3" fill="var(--color-cie-yellow)" />
        <rect x="523" y="686" width="74" height="14" rx="3" fill="var(--color-cie-aqua-600)" />
        <rect x="519" y="702" width="82" height="14" rx="3" fill="var(--color-cie-red)" />
        <g transform="translate(600 712) rotate(-58)">
          <rect x="0" y="-5" width="50" height="10" rx="2" fill="var(--color-cie-yellow-200)" />
          <path d="M50 -5 L60 0 L50 5 Z" fill="#f2c9a0" />
          <rect x="-4" y="-5" width="5" height="10" rx="1.5" fill="var(--color-cie-red)" />
        </g>
      </g>

      {/* Globe */}
      <g className="cie-road__globe">
        <circle cx="743" cy="664" r="24" fill="var(--color-cie-mint-300)" />
        <path d="M728 652 c8 -6 14 2 8 9 c-6 7 2 14 10 10 M752 650 c-4 6 4 10 8 6 M736 680 c4 -4 12 -2 14 4" fill="none" stroke="var(--color-cie-mint-400)" strokeWidth="5" strokeLinecap="round" />
        <path d="M758 642 a30 30 0 0 1 -8 50" fill="none" stroke="var(--color-cie-yellow)" strokeWidth="4" strokeLinecap="round" />
        <line x1="743" y1="692" x2="743" y2="703" stroke="var(--color-cie-ink)" strokeWidth="4" />
        <line x1="728" y1="704" x2="758" y2="704" stroke="var(--color-cie-ink)" strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Flask and microscope */}
      <g className="cie-road__lab" strokeLinejoin="round" transform="translate(130 0)">
        <path d="M733 471 V488 L716 520 a4 4 0 0 0 4 6 H762 a4 4 0 0 0 4 -6 L749 488 V471" fill="#ffffff" stroke="var(--color-cie-ink)" strokeWidth="3" />
        <path d="M722 510 H760 L765 520 a3 3 0 0 1 -3 4 H720 a3 3 0 0 1 -3 -4 Z" fill="var(--color-cie-aqua-600)" />
        <line x1="728" y1="470" x2="754" y2="470" stroke="var(--color-cie-ink)" strokeWidth="3" strokeLinecap="round" />
        <circle cx="741" cy="500" r="3" fill="var(--color-cie-mint-400)" />
        <circle cx="746" cy="491" r="2" fill="var(--color-cie-mint-400)" />
        <g transform="translate(782 462)">
          <rect x="2" y="0" width="10" height="26" rx="4" transform="rotate(-28 7 13)" fill="var(--color-cie-yellow)" stroke="var(--color-cie-ink)" strokeWidth="2.5" />
          <path d="M14 26 c12 4 14 22 2 28" fill="none" stroke="var(--color-cie-ink)" strokeWidth="3" strokeLinecap="round" />
          <line x1="4" y1="38" x2="16" y2="38" stroke="var(--color-cie-ink)" strokeWidth="3" strokeLinecap="round" />
          <line x1="2" y1="58" x2="30" y2="58" stroke="var(--color-cie-ink)" strokeWidth="3" strokeLinecap="round" />
        </g>
      </g>

      {/* Graduation cap and sparkles */}
      <g className="cie-road__cap">
        <path d="M1045 633 L1081 619 L1117 633 L1081 647 Z" fill="var(--color-cie-ink)" />
        <path d="M1062 640 V655 c0 5 38 5 38 0 V640 L1081 647 Z" fill="var(--color-cie-ink)" />
        <line x1="1110" y1="636" x2="1110" y2="656" stroke="var(--color-cie-yellow)" strokeWidth="2" />
        <circle cx="1110" cy="658" r="3" fill="var(--color-cie-yellow)" />
        <path d="M1041 607 l2 6 6 2 -6 2 -2 6 -2 -6 -6 -2 6 -2 Z" fill="var(--color-cie-yellow)" />
        <path d="M1126 618 l2.5 7 7 2.5 -7 2.5 -2.5 7 -2.5 -7 -7 -2.5 7 -2.5 Z" fill="var(--color-cie-red)" />
        <line x1="1036" y1="626" x2="1040" y2="623" stroke="var(--color-cie-aqua-600)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="1100" y1="597" x2="1102" y2="601" stroke="var(--color-cie-red)" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="1137" y1="592" x2="1141" y2="589" stroke="var(--color-cie-aqua-600)" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Next school, at the end of the road */}
      <g className="cie-road__next" fill="#d6dfdc">
        <path d="M1197 672 L1248.5 650 L1300 672 Z" />
        <rect x="1201" y="674" width="95" height="5" />
        <rect x="1207" y="681" width="9" height="34" />
        <rect x="1227" y="681" width="9" height="34" />
        <rect x="1247" y="681" width="9" height="34" />
        <rect x="1267" y="681" width="9" height="34" />
        <rect x="1283" y="681" width="9" height="34" />
        <rect x="1199" y="717" width="99" height="7" rx="2" />
      </g>

      {GRASS.map(([gx, gy]) => (
        <Grass key={`${gx}-${gy}`} x={gx} y={gy} />
      ))}

      {/* Lines to the overlay cards, which CieJourney shows from xl up */}
      <g className="cie-road__connectors hidden xl:inline" stroke="#c3d3d7" strokeWidth="1.5">
        <line className="cie-road__connector" data-stage-card="0" x1="478.5" y1="442" x2="478.5" y2="614" />
        <line className="cie-road__connector" data-stage-card="1" x1="816" y1="594" x2="816" y2="736" />
        <line className="cie-road__connector" data-stage-card="2" x1="1105.5" y1="442" x2="1105.5" y2="551" />
      </g>

      {/* Stage-end flags */}
      {FLAGS.map((flag, i) => (
        <Flag key={flag.x} {...flag} label={flags[i]} />
      ))}

      {/* Stops, one per grade */}
      {STOPS.map(([sx, sy], i) => (
        <g key={i} className="cie-road__stop cie-grade cursor-pointer" data-grade={i + 1} data-stage={stageOf(i)} role="button" tabIndex={0} aria-label={`Grade ${i + 1}`}>
          <circle className="cie-grade__ring" cx={sx} cy={sy} r="21" fill="#ffffff" stroke={STAGE_COLORS[stageOf(i)].ring} strokeWidth="4" />
          <text x={sx} y={sy + 6} textAnchor="middle" fill="var(--color-cie-ink)" fontFamily="var(--font-cie-display)" fontSize="17" fontWeight="700">
            {i + 1}
          </text>
        </g>
      ))}

      {/* The bus, driving the road (drawn over the stops) */}
      <g className="cie-road__bus" opacity="0" pointerEvents="none">
        <animateMotion
          dur={`${BUS_CYCLE}s`}
          repeatCount="indefinite"
          rotate="auto"
          calcMode="spline"
          keyPoints={BUS_POINTS.join(";")}
          keyTimes={BUS_TIMES.map((t) => t.toFixed(4)).join(";")}
          keySplines={BUS_SPLINES.join(";")}
        >
          <mpath href="#cie-road-path" />
        </animateMotion>
        <animate
          attributeName="opacity"
          dur={`${BUS_CYCLE}s`}
          repeatCount="indefinite"
          values="0;1;1;0;0"
          keyTimes={[0, BUS_IN, BUS_ARRIVED, BUS_ARRIVED + 0.025, 1].map((t) => t.toFixed(4)).join(";")}
        />
        {/* Drawn facing along the road, centred on the road line. */}
        <g transform="translate(-25 -14)">
          <rect x="0" y="0" width="50" height="22" rx="6" fill="var(--color-cie-yellow)" />
          <g fill="var(--color-cie-mint-100)">
            <rect x="5" y="4" width="9" height="7" rx="1.5" />
            <rect x="17" y="4" width="9" height="7" rx="1.5" />
            <rect x="29" y="4" width="9" height="7" rx="1.5" />
            <rect x="41" y="4" width="6" height="7" rx="1.5" />
          </g>
          <circle cx="12" cy="23" r="4.5" fill="var(--color-cie-ink)" stroke="#ffffff" strokeWidth="1.5" />
          <circle cx="39" cy="23" r="4.5" fill="var(--color-cie-ink)" stroke="#ffffff" strokeWidth="1.5" />
        </g>
      </g>

      {/* Where the road comes from and leads to */}
      <text x="136" y="663" fill="var(--color-cie-muted)" fontFamily="var(--font-cie-display)" fontSize="14" fontWeight="600">
        {start.label}
      </text>
      <text x="136" y="682" fill="var(--color-cie-body)" fontFamily="var(--font-cie-display)" fontSize="16" fontWeight="700">
        {start.value}
      </text>
      <text x="1304" y="748" textAnchor="end" fill="var(--color-cie-muted)" fontFamily="var(--font-cie-display)" fontSize="14" fontWeight="600">
        {end.label}
      </text>
      <text x="1304" y="767" textAnchor="end" fill="var(--color-cie-body)" fontFamily="var(--font-cie-display)" fontSize="16" fontWeight="700">
        {end.value}
      </text>
    </svg>
  );
}
