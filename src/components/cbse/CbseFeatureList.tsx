import type { IconItem } from "@/content/types";

type Props = {
  items: readonly IconItem[];
  /** Icon container style: round mint (desktop lists), small round, or rounded square (mobile). */
  iconStyle?: "circle" | "circle-sm" | "square";
  iconBg?: "mint" | "white";
  /** Draw a line above the first item. */
  topBorder?: boolean;
  className?: string;
  /** Extra classes for each row (padding etc.). */
  rowClassName?: string;
  titleClassName?: string;
  textClassName?: string;
};

export function CbseFeatureList({
  items,
  iconStyle = "circle",
  iconBg = "mint",
  topBorder = true,
  className = "",
  rowClassName = "py-6",
  titleClassName = "",
  textClassName = "",
}: Props) {
  const iconClass =
    iconStyle === "square" ? "cbse-icon-square" : iconStyle === "circle-sm" ? "cbse-icon-circle cbse-icon-circle--sm" : "cbse-icon-circle";
  const bgClass = iconBg === "white" ? "bg-white" : "";
  return (
    <ul className={`cbse-feature-list divide-y divide-cbse-line ${topBorder ? "border-t border-cbse-line" : ""} ${className}`}>
      {items.map(({ icon: Icon, title, text }) => (
        <li key={title} className={`cbse-feature-list__item flex items-start gap-4 lg:gap-5 ${rowClassName}`}>
          <span className={`cbse-feature-list__icon ${iconClass} ${bgClass}`}>
            <Icon className={iconStyle === "circle" ? "h-6 w-6" : "h-5 w-5"} strokeWidth={1.75} aria-hidden="true" />
          </span>
          <div className="cbse-feature-list__body min-w-0">
            <h3 className={`cbse-feature-list__title cbse-h3 ${titleClassName}`}>{title}</h3>
            <p className={`cbse-feature-list__text mt-1.5 text-sm leading-relaxed text-cbse-body lg:text-[15px] ${textClassName}`}>{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
