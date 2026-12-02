# Scholarship landing page

A Next.js app with a single route, `/scholarship` (the bare domain redirects
there). One branch per school group, each showing that group's page:

| Branch | Page |
| --- | --- |
| `pallavi` | Pallavi Group of Schools · PULSE 2026 |
| `dps` | Delhi Public Group of Schools · Merit Assessment 2026 (Mahendra Hills, Nacharam, Nadergul, Aerocity, Santoshnagar) |

The live Pallavi page is served from the `pallavi-group-lps` repo at
pallavigroupofschools.org/scholarship. That copy has the working registration
form (validation, the lead gateway and the Google Sheet). The form in this
repo is the design version and does not send anything.

## How the branches differ

Only the school's content and logo. Everything a school group owns (names,
logo, contacts, copy, dates, FAQs, photo descriptions) is in
`src/app/scholarship/content.tsx`, typed in `types.ts`. The page, styles, form
and photos are the same files on every branch, so a design change made on one
branch can be cherry-picked to the other without conflicts. Keep school
details out of those shared files.

Optional parts (helpline, website, privacy link, dates, FAQs, pool figure,
photo caption) are left off the page when `content.tsx` doesn't set them.

## Files

| Path | What |
| --- | --- |
| `src/app/scholarship/content.tsx` | The school group's content (differs per branch) |
| `src/app/scholarship/types.ts` | Shape of that content |
| `src/app/scholarship/page.tsx` | The page layout |
| `src/app/scholarship/scholarship.css` | Page styles (`pulse-` classes) |
| `src/app/scholarship/AcademicForm.tsx` | Registration form |
| `src/app/scholarship/ScrollProgress.tsx` | Scroll progress bar |
| `src/app/globals.css` | Tailwind and the shared design tokens (fonts, colours) |
| `src/lib/geo.ts` | Reads UTMs and click ids from the landing URL |
| `public/images/scholarship/` | Page images (WebP), plus the branch's logo |

## Commands

```bash
npm ci
npm run dev            # http://localhost:3000/scholarship
npm run lint
npm run typecheck
npm run build:static   # static export to out/
```
