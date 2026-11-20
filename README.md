# Pallavi Group of Schools · admissions landing pages

One Next.js project for all nine branches. **Each programme (curriculum) has
its own design**, shared by every school: the CBSE design (from the Figma file
"Landing Pages - DPS & PGOS - 1-10 CBSE/ Cambridge", rebuilt 2026-10-13) and the Cambridge International design (Figma
prototype "Untitled", frame 1:18; first built as the Early Years page by
mistake and moved to `cie` on 2026-10-13) are built; the Early Years and Senior Secondary designs
are not built yet, so those pages show a form-only placeholder and are
`noindex`. What differs per school within a programme is
the copy, the contact details and the grade list. All pages share the enquiry
form and the lead integration.

| Programme | Design | Component | Class prefix | Content type |
| --- | --- | --- | --- | --- |
| `cbse` | built | `src/components/cbse/CbsePage.tsx` | `cbse-` | `CbseContent` |
| `cie` | built | `src/components/cie/CiePage.tsx` | `cie-` | `CieContent` |
| `ey` | built | `src/components/ey/EyPage.tsx` | `ey-` | `EyContent` |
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
Gandipet only), `ey` (Early Years: Nursery to UKG), `ss` (Senior
Secondary, Grades 11–12). `/` is a plain, `noindex` index of every page;
`/<school>` redirects to the branch's first page.

## Where things live

| File | What |
| --- | --- |
| `src/content/schools.ts` | The nine branches: name, brand, locality, contact details, logo, curricula, affiliation number. |
| `src/content/programs.ts` | The four programmes, and `PAGE_LIST`, the school → programmes table that defines every URL. |
| `src/content/classes/<school>.ts` | That branch's CRM ids: branch id, curricula (with the CRM's per-branch curriculum ids), admission type, and `[classId, curriculumId, className]` rows. Generated from the CRM class sheet. |
| `src/content/pages/<school>/<program>.ts` | That page's copy, in the programme's content shape. Starts from the programme's template; override any section. |
| `src/content/types.ts` | Content shapes per programme (`CbseContent`, `EyContent`, and `PlaceholderContent` for the designs not built yet). |
| `src/content/template.ts` | Builds the starting CBSE copy from the school facts, with `[bracketed]` placeholders for branch-specific claims. |
| `src/content/template-cie.ts` | The same for Cambridge International (Grades 1 to 10). |
| `src/content/placeholder.ts` | Builds the form-only placeholder copy for `cie`, `ss`. |
| `src/app/[school]/[program]/page.tsx` | Prerenders every pair in `PAGE_LIST` (anything else is a 404) and picks the programme's page component. |
| `src/components/cbse/*` | The CBSE design. Section components receive `content`; nothing in them is school-specific. |
| `src/components/cie/*` | The Cambridge International design, built the same way. |
| `src/components/lp/useEnquiryForm.ts` | Enquiry-form state, validation and submission, shared by every design's form. |
| `src/lib/submitLead.ts` | Sends the lead to the lead gateway at `/api/enquiry`, which delivers it to the branch's CRM (DigitalCaampus or the branch webhook). |
| `src/components/lp/LpPlaceholder.tsx` | The temporary page for programmes without a design (school logo, title, working form). |

### Adding or changing a page

1. Add the programme to the school's list in `PAGE_LIST` (`src/content/programs.ts`).
2. Create `src/content/pages/<school>/<program>.ts` (copy a neighbour of the same programme) and register it in `src/content/pages/index.ts`.
3. Make sure `src/content/classes/<school>.ts` has rows for the curriculum and grades the page offers; the Grade dropdown is filtered by the programme's `includesClass` rule.

### Building a programme's design (Early Years, Senior Secondary)

Follow the Cambridge build as the example:

1. Define its content shape in `src/content/types.ts` (replace the `PlaceholderContent` alias, e.g. `EyContent`) and a `buildEyContent` template (see `template-cie.ts`).
2. Build `src/components/ey/EyPage.tsx` (and its sections) from the Figma, with every element carrying the `ey-` prefix. A different palette gets its own token file imported from `globals.css` (see `src/app/cie.css`). Use `useEnquiryForm` for the form so the lead flow stays identical.
3. Point the `src/content/pages/<school>/ey.ts` files at the new builder, switch the `case "ey"` in `src/app/[school]/[program]/page.tsx` to `EyPage`, and set `BUILT.ey = true` so the pages are indexed.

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

Every id the CRM wants differs per branch: the branch id, the curriculum ids
(Alwal's CBSE is curriculum 11, Gandipet's CBSE is 14 and its Cambridge is
16, …), the admission type and the class ids. `src/content/classes/<school>.ts`
holds all of them, generated from the CRM class sheet (`class id's.xlsx`,
2026-10-14), and is marked `verified: true`. Rows keep the CRM's own class
names (`"XI - SCI"`, `"CP - I"`, `"NUR"`, `"PP1"`, `"EY - 1"`); the dropdown
labels are derived from them in `src/content/classes.ts`.

What the sheet implied for the pages:

- **Early Years has no curriculum of its own at Pallavi.** Nursery/LKG/UKG
  (or NUR/PP1/PP2) sit under the branch's CBSE curriculum, and at Gandipet
  under Cambridge (`EY - 1/2/3`). A page offers the branch's curricula that
  have grades for its programme, so `/gandipet/ey` offers Cambridge and every
  other `/ey` page offers CBSE, pre-selected.
- **Gandipet's Cambridge classes are `CP - I` to `CP - V`** (Cambridge
  Primary), so `/gandipet/cie` lists Grades I–V only. Senior Secondary at
  Gandipet is CBSE only (no Cambridge XI/XII in the CRM).
- **Not on DigitalCaampus: Boduppal and Keesara.** Their leads go to each
  branch's own webhook (`delivery: "webhook"` in the class file; the gateway's
  `PALLAVI_LEAD_WEBHOOK_URL_BODUPPAL`, `PALLAVI_LEAD_WEBHOOK_URL_KEESARA`) as
  `{ parent_name, student_name, phone, email, curriculum, class, area }`:
  phone with its dialling code (`+919876543210`), curriculum and class by name
  (`CBSE`, `Nursery`, `Grade I`), area = the visitor's locality when they
  allowed location. The ids in those two files are internal and never sent.
- **Gaps in the sheet, kept as they are:** Sagar Road has no Grade X and
  Saroornagar no Nursery; Tirumalagiri has a `CR` class that no page offers.
  Duplicate rows (Gandipet `XII - SCI` 245/265, Thumukunta `VIII` 302/305)
  use the lower id, noted in the file.
- **Admission type:** every Pallavi class is Non-Residential (1), stored per
  branch as `admissionTypeId`; the forms have no admission-type field.

### Contact details, logos, affiliation numbers

Phones, emails and CBSE affiliation numbers in `src/content/schools.ts` come
from the group's school contact sheet (2026-10-15); addresses and map links
from each branch's own website. Tirumalagiri and Sagar Road have no CBSE
affiliation, so their pages leave it out of the trust bar and footer. Logos
are SVGs in `public/images/logos/` (see `public/images/README.md`).

## Enquiry form and leads

The integration follows `ENQUIRY_FORMS_INTEGRATION.md` (the DigitalCaampus
lead API, as built for dpsnacharam.in). The browser posts the lead to
`/api/enquiry` on the page's own domain; nginx passes it to the **lead
gateway** (the `proxy-server` repo, site `pallavi`), which holds the CRM URL,
tokens and webhook URLs, stores the lead and delivers it with retries.

The form asks for parent name, child name, phone, email and grade, plus a
display-only Location (or Campus) select. There is **no admission-type
field**: none of the branches has a residential facility, so the branch's CRM
admission type (1, Non-Residential) goes out with the lead from the class
master. The **Curriculum select appears only where the page offers more
than one curriculum**, which is Gandipet's CBSE page alone (CBSE pre-selected,
Cambridge International as the alternative). Every other page, including the
Cambridge page (`/gandipet/cie`, Cambridge grades only), has a single
curriculum, which is pre-selected and hidden. The Grade options are the
branch's own CRM ids for the page's programme (see "Class ids" above).

**Email domains:** the email field accepts only the common mail providers
(gmail.com, yahoo.com, outlook.com, …) and institutional addresses ending in
`.edu`, `.ac.in`, `.gov.in` or `.nic.in`; anything else shows "Given email
domain is not allowed." The list is `src/lib/emailDomains.ts`, the same as the
DPS sites' `src/lib/lead.ts`.

**Visitor location:** when the page is visited (`LpBootstrap` in the root
layout) the browser asks for location access once. If the visitor allows it,
the latitude, longitude and city are captured automatically and every form
sends them as hidden fields (`leadLatitude`, `leadLongitude`, `leadCity`); if
not, the lead goes out with those fields empty. Nothing is shown either way.

Once the form validates, `src/lib/submitLead.ts` POSTs the form fields, the
page (`school`, `program`), the visitor location and the URL attribution to
`/api/enquiry` (locally: `NEXT_PUBLIC_ENQUIRY_URL`, see `.env.example`). The
gateway validates them again, checks the class against its copy of the class
master (`src/sites/pallavi/data.ts` in the gateway: **when ids change in
`src/content/classes/`, change them there too**), builds the CRM payload below
and sends it to DigitalCaampus, or for Boduppal and Keesara to the branch's
webhook. The site's build holds no CRM URL or token. The gateway answers once
the CRM accepted the lead, or as soon as it has stored it when the CRM is slow
(it retries in the background); a number the CRM already has (409) shows the
success view. The hidden `website` field is a honeypot: when a bot fills it,
the form shows success and sends nothing. An invisible Cloudflare Turnstile check
(`src/components/lp/useTurnstile.ts`) runs on submit; Cloudflare shows a box
only when it needs the visitor to click, and the gateway rejects a lead
whose token does not verify.

Payload the gateway sends to DigitalCaampus:

| Payload key | From |
| --- | --- |
| `AuthToken`, `Source` | gateway environment (shared `DC_LEAD_API_AUTH_TOKEN`, unless `PALLAVI_LEAD_API_AUTH_TOKEN[_<SCHOOL>]` is set; `Source` defaults to "Website") |
| `studentName`, `email`, `fatherName` | Child's name, Email, Parent's name (child's name and email are optional for the short Early Years forms) |
| `mobileNumber` | Phone Number (10 digits for +91; other countries prefixed with the dialling code) |
| `classId`, `curriculumId` | Curriculum → Grade: the branch's CRM ids from `src/content/classes/<school>.ts` |
| `admissionTypeId` | the branch's `admissionTypeId` (1) |
| `leadChannelId` | gateway `PALLAVI_LEAD_CHANNEL_ID` (1) |
| `leadSourceId` | experiment since 2026-10-25: URL `utm_source` (or `leadSourceName`), a number when it is digits (`?utm_source=3` → `3`); `1` when absent. No `leadSourceName` is sent. |
| `leadMedium`, `leadCampaignName` | URL `leadMedium`, `leadCampaignName` (or `utm_medium`, `utm_campaign`); `""` when absent |
| `leadLatitude`, `leadLongitude`, `leadCity` | browser location, if allowed (hidden); `""` when not |
| `customValues.gclid`, `customValues.fbclid`, `customValues.gbraid`, `customValues.wbraid` | URL; `""` when absent |

- **Visitor location:** on page load the browser asks for location once
  (optional). If granted, latitude, longitude and a reverse-geocoded city are
  sent as hidden fields; if declined, the keys are omitted.
- **Attribution:** `leadSourceName`, `leadMedium`, `leadCampaignName`,
  `gclid`, `fbclid`, `gbraid` and `wbraid` are read from the landing URL (standard `utm_*` names
  accepted as fallbacks) and remembered for the session.
- **Tag Manager:** each branch has its own container (`gtmId` in
  `src/content/schools.ts`), loaded on that branch's pages by
  `src/app/[school]/layout.tsx`; the root index page loads none. The events are the group's
  site-wide "PGOS Events System" (same names and fields as the script used on
  the Pallavi websites, so the same GTM triggers work): `eventsSystemLoaded`
  on load; `<program>-pgosFormSubmitted` once the gateway has accepted a new lead
  (pushed on the thank-you page, see below), with
  `formId` (e.g. `cbse-hero-form`), `formType` (`main_enquiry`), `formSource`
  (`hero`, `cta`), `program` and the form's field values (selects send their
  option text); `<program>-mobevenT` and `<program>-emaiLevenT` for phone and
  email clicks, with `phoneNumber`/`emailAddress`, `elementText`, `pageUrl`,
  `pageTitle`, `program`. `<program>` is the page's programme slug, so each
  curriculum fires its own events: `ey-pgosFormSubmitted`, `cbse-mobevenT`,
  `cie-emaiLevenT`, `ss-…` (/pk-alwal fires `ey-`). GTM triggers must use these
  names. Every
  event has a `timestamp`; each push also fires a `customEventTracked` DOM
  event and `window.PGOSEvents.track` is exposed. Pushed from the React
  components (`useEnquiryForm`, `CbseTrackedLink`, `LpBootstrap`) rather than
  by scanning the DOM on load, so re-mounted forms are covered too.
- **Thank-you page:** once the gateway accepts a new lead, the browser opens
  the landing page's thank-you page, `<page>/thank-you/` (e.g.
  `/alwal/cbse/thank-you/`, `/pk-alwal/thank-you/`;
  `src/components/lp/LpThankYou.tsx`, not indexed), with a full page load so
  GTM sees the URL. It loads the branch's container straight away (not on
  first interaction) and pushes `<program>-pgosFormSubmitted` with the data
  read from the form at submit time, once per enquiry (`src/lib/thankYou.ts`;
  nothing on a reload or direct visit). A number the CRM already has, a bot
  submission or a browser that blocks session storage keeps the in-place
  message instead.

## UI

- **Stack:** Next.js 16 (App Router, Turbopack), React 19, Tailwind CSS v4,
  TypeScript, lucide-react icons.
- **Fonts:** CBSE uses Bricolage Grotesque (headings; the full variable font,
  whose optical-size axis the design relies on), Instrument Sans (body) and
  Instrument Serif Italic (the "not just for exams." accent); Cambridge uses Red Hat Display and Red Hat Text
  (`src/components/cie/fonts.ts`). All are subset to Latin and self-hosted
  (`src/fonts/`).
- **CBSE layout:** the 1440 (node 6-2) and 390 (node 6-1669) frames share copy
  and section order, so each section is responsive (`lg` = desktop). The hero
  is a photo slideshow (`CbseHeroSlider`, the shared images in
  `src/lib/cbse-hero-slides.ts`); phones get a Call / Enquire bar. The design's Boarding and IIT Foundation / Integrated JEE & NEET
  sections render only when a page's content has `boarding` / `competitive`;
  the template leaves both out (no branch has a hostel, and the programmes are
  not confirmed). The form shows the design's Admission type ("Day school")
  and Location (the branch) as fixed selects that are not part of the lead.
- **Cambridge layout:** updated 2026-10-13 to the Figma prototype "Landing
  Pages - DPS & PGOS" (node 1-5, 1440 frame; node 1-1054, 390 frame). From `xl`
  up the page follows the 1440 frame; on phones the hero cards stack under the
  photo, the trust strip becomes a list, the road becomes a vertical stage list
  and a Call / WhatsApp / Enquire bar is fixed to the bottom. Grades on the road
  and in the list can be tapped (`CieGradePicker`) to show that grade's stage
  and next milestone. On the road a school bus drives from grade 1 to grade 10 on a
  16-second loop (from the video "Hero view cbse 1-10"; SVG `animateMotion` in
  `CieRoadMap`, held at grade 1 for visitors who prefer reduced motion). The design's IIT Foundation / JEE & NEET and Boarding
  sections render when the page's content has `competitive` / `boarding`;
  Gandipet shows IIT / JEE & NEET and leaves Boarding out (no hostel). The
  design's "Chat on WhatsApp" CTA button is left out on purpose.
- **Class names:** every element carries a semantic `cbse-` (or `cie-`) class
  (BEM style, e.g. `cbse-hero__title`) beside its Tailwind utilities. Colour
  tokens live in `src/app/globals.css` and `src/app/cie.css`.
- **Images:** CBSE photos per branch under `public/images/<school>/cbse/`; Cambridge
  photos default to `public/images/cie/` (see `public/images/README.md`).
  Missing photos show the design's mint placeholder.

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

Two things to know:

- **The host must pass `/api/enquiry` to the lead gateway.** The exported
  pages post there; on the landing-pages EC2 nginx does it (see
  [docs/deploy-ec2.md](docs/deploy-ec2.md)).
- **Images are served as-is** (`images.unoptimized`), and the site uses
  trailing-slash URLs (`/alwal/cbse/`). Point ad campaigns at the slash form.

## Deployment (GitHub Actions → EC2)

The site is the static export, served by nginx from `/var/www/pallavi` on the
shared landing-pages EC2 for `pallavigroupofschools.org`; the same server runs
the lead gateway. Server setup (nginx site, HTTPS, the `/api/enquiry` proxy)
is in [docs/deploy-ec2.md](docs/deploy-ec2.md).

`.github/workflows/deploy.yml` runs on every push to `dev` (and on pull
requests, build only). It type-checks, lints, runs `npm run build:static`,
checks the expected pages are in `out/` and that no CRM URL or token field
ended up in them, then rsyncs `out/` to the server over SSH (removing files
that are no longer in the build) and requests a few pages through nginx.

Repository secrets (Settings → Secrets and variables → Actions):

| Secret | Used for |
| --- | --- |
| `SSH_HOST`, `SSH_PORT`, `SSH_USERNAME`, `SSH_PRIVATE_KEY` | the server |
| `TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key, built into the pages; the invisible bot check's token goes with each lead and the gateway verifies it (`PALLAVI_TURNSTILE_SECRET_KEY` in proxy-server) |
| `EC2_TARGET_DIR` | optional; default `/var/www/pallavi` |

The CRM secrets live in the gateway's repository, not here: the shared
DigitalCaampus `DC_LEAD_API_URL` and `DC_LEAD_API_AUTH_TOKEN` (the same for
every school; `PALLAVI_LEAD_API_URL` / `PALLAVI_LEAD_API_AUTH_TOKEN` override
them for this site only), plus `PALLAVI_LEAD_WEBHOOK_URL_BODUPPAL`,
`PALLAVI_LEAD_WEBHOOK_URL_KEESARA` and `PALLAVI_ALLOWED_ORIGINS`.

`amplify.yml` and [docs/deploy-amplify.md](docs/deploy-amplify.md) describe
the earlier AWS Amplify setup; Amplify cannot pass `/api/enquiry` to the
gateway without an extra rewrite rule, so it is no longer the deployment.

## Before launch

1. Send one test enquiry per lead destination (a DigitalCaampus branch,
   Boduppal, Keesara) and check it arrives with the right branch and grade
   (the gateway's `/admin/leads` lists what it received and delivered).
2. Set the CRM token(s) and the Boduppal and Keesara webhook URLs as the
   gateway's `PALLAVI_*` secrets, then re-run its deploy.
3. Replace every `[bracketed]` placeholder in `src/content/pages/**` with the
   branch's copy; confirm affiliation numbers and contact details.
6. Build the Senior Secondary design (see above); until then the three `/ss`
   pages are form-only placeholders and `noindex`.
7. Replace the Cambridge photos in `public/images/cie/` (cropped from the
   Figma, which used stock and DPS placeholder images) with Gandipet's own,
   and confirm the hero's Saturday visit slots and the `[bracketed]` facts in
   `src/content/pages/gandipet/cie.ts`.
4. Add campus photography per branch and the parent videos.
5. Favicon, icon and apple icon are the Pallavi crest (from `public/images/logos/favicon.png`); regenerate all three if the crest changes.

## Early Years page (`/<school>/ey`)

Built on 2026-10-14 from the Figma prototype "Landing Pages - DPS & PGOS",
page "EY DPS/PGOS" (node 6-1671, desktop 1440; node 6-2727, mobile 390).
Components in `src/components/ey/` (`ey-` prefix, Fredoka + Figtree, tokens in
`src/app/ey.css`); copy per school from `src/content/template-ey.ts`, the same
way the CBSE pages work, overridable in `src/content/pages/<school>/ey.ts`.

- **Per school:** the design is group-branded; each page uses its own school
  logo, name, area, phone and address, and its forms are fixed to
  that campus (Campus select shows e.g. "PMS Alwal"). The campus list section
  keeps the design's group-wide list.
- **Forms:** two, with the same fields: the hero card (three across on
  desktop) and the "Come and see us play" card (two across): Parent's name,
  Child's name, Mobile, Email, Programme, Campus. The design's footer strip
  form was removed on request (2026-10-14). The Programme options
  are the branch's own Early Years classes from the CRM (Nursery / LKG / UKG,
  or PP1 (LKG) / PP2 (UKG) where the school uses those names), and the
  CRM curriculum they belong to (CBSE; Cambridge International at Gandipet)
  is pre-selected and hidden. Campus is display only; there is no admission
  type field. (`submitLead` still treats the child's name and email as
  optional, so a shorter form can be reintroduced without other changes.)
- **No WhatsApp:** the design's "WhatsApp us" button, footer WhatsApp link and mobile-bar WhatsApp cell are left out; the phone bar is Call / Book a visit.
- **Placeholders:** Google rating (`[4.X]`), `[000]+` reviews, `[Mother's name]`,
  `[cut-off date]`, school timings. Photos: drop them into
  `public/images/<school>/ey/` (hero, why, day, safety, parent-1..3,
  classroom-1..5 `.jpg`); the design's grey placeholders show until then.

