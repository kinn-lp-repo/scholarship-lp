import type { CbseContent } from "@/content/types";

type Ruler = CbseContent["gradeRuler"];

/** One column per grade; stage labels span their grades. Works for 10 grades (CBSE) as well as 2 or 3 (Senior Secondary, Early Years). */
const columns = (ruler: Ruler): React.CSSProperties => ({ gridTemplateColumns: `repeat(${ruler.grades.length}, minmax(0, 1fr))` });
const span = (n: number): React.CSSProperties => ({ gridColumn: `span ${n} / span ${n}` });

/** Desktop frame: gold segmented bar, ticks, grade numbers and stage labels. */
export function CbseGradeRulerDesktop({ ruler }: { ruler: Ruler }) {
  const last = ruler.grades.length - 1;
  return (
    <div className="cbse-ruler cbse-ruler--desktop">
      <div className="cbse-ruler__segments grid gap-x-1.5" style={columns(ruler)}>
        {ruler.stages.map((s) => (
          <span key={s.label} className="cbse-ruler__segment h-[3px] bg-cbse-gold" style={span(s.span)} />
        ))}
      </div>
      <div className="cbse-ruler__ticks grid" style={columns(ruler)}>
        {ruler.grades.map((g) => (
          <span key={g} className="cbse-ruler__tick mx-auto h-2.5 w-px bg-cbse-ink" />
        ))}
      </div>
      <ol className="cbse-ruler__grades mt-3 grid text-center text-sm text-cbse-body" style={columns(ruler)}>
        {ruler.grades.map((g, i) => (
          <li key={g} className={`cbse-ruler__grade ${i === 0 || i === last ? "font-semibold text-cbse-ink" : ""}`}>
            {g}
          </li>
        ))}
      </ol>
      <ol className="cbse-ruler__stages mt-2 grid text-center text-sm font-semibold text-cbse-green" style={columns(ruler)}>
        {ruler.stages.map((s) => (
          <li key={s.label} className="cbse-ruler__stage" style={span(s.span)}>
            {s.label}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Mobile frame: dark top rule, ticks, short gold segments, first and last grade only. */
export function CbseGradeRulerMobile({ ruler }: { ruler: Ruler }) {
  const last = ruler.grades.length - 1;
  return (
    <div className="cbse-ruler cbse-ruler--mobile border-t-2 border-cbse-ink pt-2">
      <div className="cbse-ruler__ticks grid" style={columns(ruler)}>
        {ruler.grades.map((g) => (
          <span key={g} className="cbse-ruler__tick mx-auto h-3 w-0.5 bg-cbse-ink" />
        ))}
      </div>
      <div className="cbse-ruler__segments mt-3 grid" style={columns(ruler)}>
        {ruler.stages.map((s) => (
          <span key={s.label} className="cbse-ruler__segment mx-auto h-1 w-11 max-w-[80%] rounded-sm bg-cbse-gold-soft/80" style={span(s.span)} />
        ))}
      </div>
      <div className="cbse-ruler__grades mt-3 flex justify-between text-xs text-cbse-body">
        <span>{ruler.grades[0]}</span>
        <span>{ruler.grades[last]}</span>
      </div>
    </div>
  );
}
