# Images

## Logos

`logos/<school>.svg` is each branch's logo; logos are SVG only (Sagar Road
and Thumukunta have none yet, so their pages show the school name as text). The file name and its size (the
SVG viewBox) are recorded in `LOGOS` in `src/content/schools.ts`; update both
when a logo changes. `logos/pk-alwal.svg` is the logo of the /pk-alwal page.
While a file is missing the navbar shows the school name as text instead.

## CBSE photos

CBSE photos are per branch: drop them into `<school>/cbse/` (e.g.
`alwal/cbse/library.jpg`). Every photo on the page renders the design's mint
placeholder until the file exists, then switches to it automatically (no code
change).

| File | Used in |
| --- | --- |
| `classroom.jpg`, `science-lab.jpg`, `library.jpg`, `football.jpg`, `swimming.jpg`, `campus.jpg` | Hero slideshow, in that order (captions in the page's `hero.slides`) |
| `library.jpg`, `science-lab.jpg`, `campus-greens.jpg` | Gallery after the campus-size block |
| `small-groups.jpg` | Academics section arch |
| `football.jpg`, `swimming.jpg`, `sport-3.jpg` | Sports section (captions in `sports.gallery`) |
| `parent-video-poster.jpg` | Testimonial video poster |

The table is the template's set. A page whose copy names other photos lists
its own files in its `src` fields: `keesara/cbse/` and `boduppal/cbse/` use
e.g. `stem-robotics.jpg`, `cricket.jpg`, `experiments.jpg`,
`principal-connect.jpg` (see `src/content/pages/<school>/cbse.ts`).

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
