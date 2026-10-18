"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { ProgramSlug } from "@/content/programs";
import type { SchoolSlug } from "@/content/schools";

/**
 * The current landing page (school + programme), for client components. The
 * enquiry form reads it to build the Curriculum → Grade dropdowns from that
 * branch's class master and to tag the lead. Rendered once per page in
 * src/app/[school]/[program]/page.tsx.
 */
export type PageInfo = {
  school: SchoolSlug;
  program: ProgramSlug;
  /** CRM curriculum ids the form offers on this page, in display order. */
  curriculumIds: number[];
  /** Pre-selected curriculum: the page's own programme's curriculum at this branch (null only when the page has none). */
  defaultCurriculumId: number | null;
};

const PageContext = createContext<PageInfo | null>(null);

export function PageProvider({ page, children }: { page: PageInfo; children: ReactNode }) {
  return <PageContext.Provider value={page}>{children}</PageContext.Provider>;
}

/** The current page, or null outside a landing page. */
export function useOptionalPageInfo(): PageInfo | null {
  return useContext(PageContext);
}

export function usePageInfo(): PageInfo {
  const info = useContext(PageContext);
  if (!info) throw new Error("usePageInfo must be used inside a PageProvider");
  return info;
}
