import type { IconItem } from "@/content/types";

type Props = { items: readonly IconItem[]; className?: string };

/** Ruled list with a mint icon circle, a title and a line of text (campus and safety sections). */
export function CbseIconList({ items, className = "" }: Props) {
  return (
    <ul className={`cbse-icon-list divide-y divide-cbse-line border-y border-cbse-line ${className}`}>
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className="cbse-icon-list__item flex items-start gap-7 py-[25px] lg:gap-[18px] lg:pt-[18px] lg:pb-[20px]">
          <span className="cbse-icon-list__icon cbse-icon-circle">
            <Icon className="h-[22px] w-[22px]" strokeWidth={1.5} aria-hidden="true" />
          </span>
          <div className="cbse-icon-list__body min-w-0 lg:pt-[3px]">
            <h3 className="cbse-icon-list__title cbse-h3 text-[22px] lg:text-[19px]">{title}</h3>
            <p className="cbse-icon-list__text cbse-text mt-2 lg:mt-1.5">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
