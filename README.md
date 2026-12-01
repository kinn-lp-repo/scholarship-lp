# PULSE 2026 scholarship page

The Pallavi Group of Schools PULSE 2026 scholarship landing page, a Next.js
app with a single route: `/scholarship` (the bare domain redirects there).

The live page is served from the `pallavi-group-lps` repo at
pallavigroupofschools.org/scholarship. That copy has the working registration
form (validation, the lead gateway and the Google Sheet). The form in this
repo is the design version and does not send anything.

## Files

| Path | What |
| --- | --- |
| `src/app/scholarship/page.tsx` | The page: content and layout |
| `src/app/scholarship/scholarship.css` | Page styles (`pulse-` classes) |
| `src/app/scholarship/AcademicForm.tsx` | Registration form |
| `src/app/scholarship/ScrollProgress.tsx` | Scroll progress bar |
| `src/app/globals.css` | Tailwind and the shared design tokens (fonts, colours) |
| `src/lib/geo.ts` | Reads UTMs and click ids from the landing URL |
| `public/images/scholarship/` | Page images (WebP) |

## Commands

```bash
npm ci
npm run dev            # http://localhost:3000/scholarship
npm run lint
npm run typecheck
npm run build:static   # static export to out/
```
