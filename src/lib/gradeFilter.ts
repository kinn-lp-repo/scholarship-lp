import { useMemo, useSyncExternalStore } from "react";
import { gradeNumber } from "@/content/classes";

/**
 * Optional grade filter for the enquiry form, read from the page address:
 * /alwal/cbse?g=1to5 limits the Grade dropdown to Grades I–V, on every
 * branch and for every curriculum. The page content is unchanged. With no
 * `g`, or a value that doesn't parse, the form shows the page's usual grades.
 *
 * Accepted values: "1to5", "1-5" (a range, either order) or "6" (one grade).
 * Grades run 1–12 (gradeNumber reads "VI", "XI - SCI" and "CP - III" alike);
 * Early Years classes have no grade number, so any filter leaves them out.
 */

export type GradeRange = { from: number; to: number };

/** "1to5" / "1-5" → { from: 1, to: 5 }, "6" → { from: 6, to: 6 }, anything else → null. */
export function parseGradeRange(value: string | null | undefined): GradeRange | null {
  const m = value?.trim().toLowerCase().match(/^(\d{1,2})(?:\s*(?:to|-)\s*(\d{1,2}))?$/);
  if (!m) return null;
  const a = Number(m[1]);
  const b = m[2] ? Number(m[2]) : a;
  const from = Math.max(1, Math.min(a, b));
  const to = Math.min(12, Math.max(a, b));
  return from <= to ? { from, to } : null;
}

/** True when the CRM class falls inside the range; every class passes when there is no range. */
export function inGradeRange(className: string, range: GradeRange | null): boolean {
  if (!range) return true;
  const grade = gradeNumber(className);
  return grade >= range.from && grade <= range.to;
}

const noSubscribe = () => () => {};

/**
 * The `g` filter from the current address. Null while prerendering and on the
 * first (hydration) render, so the static HTML always carries the full list.
 */
export function useGradeRange(): GradeRange | null {
  const param = useSyncExternalStore(
    noSubscribe,
    () => new URLSearchParams(window.location.search).get("g"),
    () => null,
  );
  return useMemo(() => parseGradeRange(param), [param]);
}
