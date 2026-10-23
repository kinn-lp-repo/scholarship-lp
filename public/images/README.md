# Images

## Logos

`logos/<school>.svg` is each branch's logo; logos are SVG only (Sagar Road
and Thumukunta have none yet, so their pages show the school name as text). The file name and its size (the
SVG viewBox) are recorded in `LOGOS` in `src/content/schools.ts`; update both
when a logo changes. `logos/pk-alwal.svg` is the logo of the /pk-alwal page.
While a file is missing the navbar shows the school name as text instead.

## CBSE photos

Most CBSE photos are shared by every branch (the group's PGOS images, in
`cbse/`):

| Files | Used in | Listed in |
| --- | --- | --- |
| `cbse/pgos_hero/*.webp` | Hero slideshow | `src/lib/cbse-hero-slides.ts` |
| `cbse/pgos_why/*.png` | Gallery after the campus-size block | `src/lib/cbse-why-images.ts` |
| `cbse/learning.png` | Academics section arch | `src/lib/cbse-why-images.ts` |
| `cbse/pgos_sports/*.png` | Sports slider | `src/content/cbse-sports-images.ts` |

The other photo slots (mostly the signature-programme photos, and the
template's `parent-video-poster.jpg`) are per branch: drop them into
`<school>/cbse/` under the file names in `src/content/pages/<school>/cbse.ts`.
Each switches to the branch's file automatically once it exists (no code
change). Until then a slot shows a **shared fallback** when one shows what its
caption says, else the design's mint placeholder. The fallbacks are web-sized
copies (1600px long edge) of originals in `photos/cbse/`, listed in
`CBSE_PHOTOS` (`src/content/cbse-photos.ts`); each page that uses one ends
with its map of branch file name → fallback.

| Fallback | Original | Shows | Used for |
| --- | --- | --- | --- |
| `cbse/computer-lab.jpg` | `C0145T01.jpeg` (video still) | Students coding at computers | Eduten (Tirumalagiri, Sagar Road) |
| `cbse/stem-robotics.jpg` | `B44246AD….png` (designed) | Students presenting a robotics project | Robotics / EduKnox (Alwal, Tirumalagiri, Thumukunta), Kaushal Mela (Saroornagar) |
| `cbse/maths-activity.jpg` | `AADD1148….png` (designed) | A maths activity with counters | Foundation Course (Bowenpally), LogIQids (Tirumalagiri), Curiosity Foundation (Gandipet) |

The other originals in `photos/cbse/` are not used.

## Cambridge photos

The Cambridge pages (`/<school>/cie`, today only Gandipet) share the photos in
`cie/`, cropped from the Cambridge Figma file. They are the design's placeholder images (stock
and DPS photos), so replace them with the branch's own before launch: either
overwrite the files here (every branch changes), or put a branch's files under
`<school>/` and point that page's content file at them, e.g.

```ts
hero: { ...base.hero, photo: { src: "/images/gandipet/cie-hero.jpg", alt: "…" } },
```

| File | Used in | Shape |
| --- | --- | --- |
| `hero-children.jpg` | Hero photo card | 544 × 600 |
| `avatar-1.jpg` … `avatar-3.jpg` | Faces in the hero's Google-rating card | small circles |
| `stage-1.jpg` … `stage-3.jpg` | Nursery, PP1, PP2 cards on the journey road | circles |
| `learning-1.jpg` … `learning-3.jpg` | "Learning that sparks curiosity" cards | 376 × 230 |
| `moment-1.jpg` … `moment-4.jpg` | Milestones photos | 280 × 259 |
| `campus-1.jpg` … `campus-5.jpg` | Campus gallery: tall left, wide, two small, tall right | 339 × 496, 537 × 240, 260 × 240, 260 × 240, 260 × 496 |
| `parent-video.jpg` | Parent testimonial poster | 584 × 430 |

Sizes are in CSS pixels at 1440 wide; supply them at twice that for sharp
screens. Parts of `hero-children.jpg`, the campus photos and `parent-video.jpg`
were retouched where the design's overlay cards and labels covered them.

## Early Years photos

The Early Years pages (`/<school>/ey` and `/pk-alwal`) share the photos in
`ey/`: web-sized copies (1600px long edge, about 150–220 KB) of the originals
in `photos/`. They are listed by what they show in `EY_PHOTOS`
(`src/content/template-ey.ts`), which sets the hero, "Why parents choose",
"How your child learns" and safety photos for every school; each school's page
file (`src/content/pages/<school>/ey.ts`) picks the five classroom photos to
match its own tile labels.

To add or replace a photo, put the original in `photos/`, save a 1600px copy
in `ey/` and point `EY_PHOTOS` (or the school's page file) at it. The
originals are 5–15 MB each and are not used by the pages.
