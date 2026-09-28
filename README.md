# Pallavi Group of Schools · admissions landing pages

One Next.js project for all nine branches. **Each programme (curriculum) has
its own design**, shared by every school: the CBSE design is built (from the
Figma file "DPS Admission - CBSE"); the Cambridge, Early Years and Senior
Secondary designs are not built yet, so those pages show a form-only
placeholder and are `noindex`. What differs per school within a programme is
the copy, the contact details and the grade list. All pages share the enquiry
form and the lead integration.

| Programme | Design | Component | Class prefix | Content type |
| --- | --- | --- | --- | --- |
| `cbse` | built | `src/components/cbse/CbsePage.tsx` | `cbse-` | `CbseContent` |
| `cie` | pending | `src/components/lp/LpPlaceholder.tsx` | `cie-` | `CieContent` (placeholder shape) |
| `ey` | pending | `src/components/lp/LpPlaceholder.tsx` | `ey-` | `EyContent` (placeholder shape) |
| `ss` | pending | `src/components/lp/LpPlaceholder.tsx` | `ss-` | `SsContent` (placeholder shape) |

## URLs

`/<school>/<program>`, exactly as on the URL sheet:

| School | Pages |
| --- | --- |
| PMS Alwal | `/alwal/cbse`, `/alwal/ey`, `/alwal/ss` |
| PMS Boduppal | `/boduppal/cbse`, `/boduppal/ey` |
| PMS Bowenpally | `/bowenpally/cbse`, `/bowenpally/ey`, `/bowenpally/ss` |
| PMS Tirumalagiri | `/tirumalagiri/cbse`, `/tirumalagiri/ey` |
| PIS Keesara | `/keesara/cbse`, `/keesara/ey` |
| PIS Gandipet | `/gandipet/cbse`, `/gandipet/cie`, `/gandipet/ey`, `/gandipet/ss` |
| PAIS Saroornagar | `/saroornagar/cbse`, `/saroornagar/ey` |
| PIS Sagar Road | `/sagarroad/cbse`, `/sagarroad/ey` |
| PIS Thumukunta | `/thumukunta/cbse`, `/thumukunta/ey` |

Programmes: `cbse` (CBSE, Grades 1–10), `cie` (Cambridge, Grades 1–10,
Gandipet only), `ey` (Early Years: Nursery, PP1, PP2), `ss` (Senior
Secondary, Grades 11–12). `/` is a plain, `noindex` index of every page;
`/<school>` redirects to the branch's first page.

## Where things live

| File | What |
| --- | --- |
| `src/content/schools.ts` | The nine branches: name, brand, locality, contact details, logo, curricula, affiliation number. |
| `src/content/programs.ts` | The four programmes, and `PAGE_LIST`, the school → programmes table that defines every URL. |
| `src/content/classes/<school>.ts` | That branch's class master: `[classId, curriculumId, className]` rows, exactly what the CRM expects. |
| `src/content/pages/<school>/<program>.ts` | That page's copy, in the programme's content shape. Starts from the programme's template; override any section. |
| `src/content/types.ts` | Content shapes per programme (`CbseContent`, and `PlaceholderContent` for the designs not built yet). |
| `src/content/template.ts` | Builds the starting CBSE copy from the school facts, with `[bracketed]` placeholders for branch-specific claims. |
| `src/content/placeholder.ts` | Builds the form-only placeholder copy for `cie`, `ey`, `ss`. |
| `src/app/[school]/[program]/page.tsx` | Prerenders every pair in `PAGE_LIST` (anything else is a 404) and picks the programme's page component. |
| `src/components/cbse/*` | The CBSE design. Section components receive `content`; nothing in them is school-specific. |
| `src/components/lp/LpPlaceholder.tsx` | The temporary page for programmes without a design (school logo, title, working form). |
| `src/app/api/enquiry/route.ts` | The lead endpoint, shared by all pages. |

### Adding or changing a page

1. Add the programme to the school's list in `PAGE_LIST` (`src/content/programs.ts`).
2. Create `src/content/pages/<school>/<program>.ts` (copy a neighbour of the same programme) and register it in `src/content/pages/index.ts`.
3. Make sure `src/content/classes/<school>.ts` has rows for the curriculum and grades the page offers; the Grade dropdown is filtered by the programme's `includesClass` rule.

### Building a programme's design (Cambridge, Early Years, Senior Secondary)

1. Define its content shape in `src/content/types.ts` (replace the `PlaceholderContent` alias, e.g. `EyContent`) and a `buildEyContent` template next to `template.ts`.
2. Build `src/components/ey/EyPage.tsx` (and its sections) from the Figma, with every element carrying the `ey-` prefix. Tokens for a different palette go in `globals.css` under the same prefix.
3. Point the nine `src/content/pages/<school>/ey.ts` files at the new builder, switch the `case "ey"` in `src/app/[school]/[program]/page.tsx` to `EyPage`, and set `BUILT.ey = true` so the pages are indexed.

### Copy per page

Each page file exports its programme's content shape. The generated files
currently return the template unchanged; replace sections as the branch's
copy arrives:

```ts
const base = buildCbseContent(requirePage("alwal", "cbse"));

export default {
  ...base,
  hero: { ...base.hero, title: "…", body: "…" },
  results: { ...base.results, number: "98", rows: [...] },
} satisfies CbseContent;
```

Anything in `[square brackets]` is a placeholder and must be replaced before
launch. The template fills in the school name, locality, contact details,
curriculum and grade range automatically.

### Class ids (important)

The `classId` sent to the CRM differs for every branch. **Every
`src/content/classes/<school>.ts` currently holds placeholder ids** (sequential
numbers) and is marked `verified: false`; the API route logs a warning for
each lead from such a branch. When a branch's CRM class list arrives, paste it
into `rows`, set `branchId`, and flip `verified` to `true`.

Curriculum ids follow the DPS CRM (1 CBSE, 5 Cambridge International, 18 Early
Years) and should be confirmed for the Pallavi CRM.

### Contact details, logos, affiliation numbers

Phones, emails, addresses and map links in `src/content/schools.ts` were taken
from each branch's own website on 2026-09-28. Logos in
`public/images/logos/` are the schools' green site logos. Affiliation numbers
come from a third-party CBSE directory matched by address (Alwal, Boduppal,
Bowenpally, Saroornagar; Gandipet's likely match is not entered) and must be
confirmed against CBSE SARAS; the other branches show `[XXXXXXX]`.

## Enquiry form and leads

The form asks for student name, parent name, phone, email, curriculum and
grade. There is **no admission-type field**: none of the branches has a
residential facility, so `admissionTypeId` is sent as a constant
(`LEAD_ADMISSION_TYPE_ID`, default 1 = Non-Residential). On single-curriculum
pages the curriculum is pre-selected.

Both forms POST to `/api/enquiry`, which validates, checks the class against
the branch's class master and the page's curricula, maps the lead to the
admissions system's payload and forwards it server-side. Configure the
endpoint in `.env.local` (see `.env.example`): `LEAD_API_URL`,
`LEAD_API_AUTH_TOKEN` (or a per-branch `LEAD_API_AUTH_TOKEN_<SCHOOL>`),
`LEAD_API_SOURCE`, `LEAD_CHANNEL_ID`, `LEAD_ADMISSION_TYPE_ID`,
`LEAD_SOURCE_NAME`. Without `LEAD_API_URL`, development logs the payload and
production returns an error, so leads are never silently dropped.

Payload mapping:

| Payload key | From |
| --- | --- |
| `AuthToken`, `Source` | environment (token per branch when set) |
| `studentName`, `email`, `fatherName` | Student Name, Email, Parent Name |
| `mobileNumber` | Phone Number (10 digits for +91; other countries prefixed with the dialling code) |
| `classId`, `curriculumId` | Curriculum → Grade (from the branch's class table) |
| `admissionTypeId` | fixed, `LEAD_ADMISSION_TYPE_ID` (1) |
| `leadChannelId` | fixed, `LEAD_CHANNEL_ID` (1) |
| `leadSourceName` | URL `leadSourceName` (or `utm_source`), else `LEAD_SOURCE_NAME` ("Website"); the CRM requires it |
| `leadMedium`, `leadCampaignName` | URL `leadMedium`, `leadCampaignName` (or `utm_medium`, `utm_campaign`), optional |
| `leadLatitude`, `leadLongitude`, `leadCity` | browser location, if allowed (optional, hidden) |
| `customValues.gclid`, `customValues.fbclid` | URL (optional) |

The lead also carries `school` and `program` from the page, which the route
uses for validation and logging (`[alwal/cbse] delivered …`).

- **Visitor location:** on page load the browser asks for location once
  (optional). If granted, latitude, longitude and a reverse-geocoded city are
  sent as hidden fields; if declined, the keys are omitted.
- **Attribution:** `leadSourceName`, `leadMedium`, `leadCampaignName`,
  `gclid` and `fbclid` are read from the landing URL (standard `utm_*` names
  accepted as fallbacks) and remembered for the session.
- **Tag Manager:** one container for the group, loaded once for every route
  from `src/app/layout.tsx`. The id is `GTM_ID` in `src/lib/gtm.ts`
  (currently the DPS Nacharam container, `GTM-W2SMHNC`; set
  `NEXT_PUBLIC_GTM_ID` or change the constant). Events pushed: `reg-button`,
  `dpsFormSubmit`, `dpsFormSubmitted`, `mobevenT`, `emailevenT`. These are the
  trigger names inside the container; rename them together with the container.

## UI

- **Stack:** Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4,
  TypeScript, lucide-react icons.
- **Fonts:** Bricolage Grotesque (headings) and Instrument Sans (body), both
  subset to Latin and self-hosted (`src/fonts/`, `src/app/fonts.css`).
- **Two layouts:** the desktop and mobile frames differ in copy and section
  order below the hero, so `CbseDesktopSections` renders at `lg` and above and
  `CbseMobileSections` below it. The hero, navbar and form are shared.
- **Class names:** every element carries a semantic `cbse-` class (BEM style,
  e.g. `cbse-hero__title`) beside its Tailwind utilities. Colour tokens live
  in `src/app/globals.css`.
- **Images:** per branch under `public/images/<school>/` (see
  `public/images/README.md`). Missing photos show the design's tinted arch.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Static build

`npm run build:static` writes a plain HTML/CSS/JS copy of the site to `out/`
(`scripts/build-static.mjs`, which runs `next build` with `STATIC_EXPORT=1`;
see `next.config.ts`). Upload the contents of `out/` to the root of the web
host: `out/alwal/cbse/index.html` is served at `/alwal/cbse/`,
`out/<school>/index.html` forwards `/<school>/` to its first page, and
`out/404.html` is the not-found page (point the host's 404 rule at it).

A static host has no server, so two things differ from `npm run build`:

- **The enquiry form needs an endpoint.** `/api/enquiry` is not part of the
  export. Set `NEXT_PUBLIC_ENQUIRY_ENDPOINT` in `.env.local` **before**
  building to the URL of a running copy of this app's route. On that host set
  `ENQUIRY_ALLOWED_ORIGINS` to the static site's origin.
- **Images are served as-is** (`images.unoptimized`), and the site uses
  trailing-slash URLs (`/alwal/cbse/`). Point ad campaigns at the slash form.

## Before launch

1. Paste each branch's CRM class list into `src/content/classes/<school>.ts`
   and set `verified: true`; confirm the curriculum ids.
2. Set the lead API token(s) in `.env.local`, and the group's GTM container.
3. Replace every `[bracketed]` placeholder in `src/content/pages/**` with the
   branch's copy; confirm affiliation numbers and contact details.
6. Build the Cambridge, Early Years and Senior Secondary designs (see above);
   until then those 13 pages are form-only placeholders and `noindex`.
4. Add campus photography per branch and the parent videos.
5. Replace `src/app/favicon.ico` and `src/app/apple-icon.png` (still the DPS ones).
