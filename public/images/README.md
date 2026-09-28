# Images

## Logos

`logos/<school>.png` is each branch's own green logo, taken from the school's
website, trimmed and scaled to 128px high (sizes are recorded in
`src/content/schools.ts`). While a file is missing the navbar shows the school
name as text instead.

## Photos

Photos are per branch: drop them into `<school>/` (e.g. `alwal/library.jpg`).
Every arch on the page renders the design's tinted placeholder until the file
exists, then switches to the photo automatically (no code change). The same
photos are used on every programme page of that branch unless the page's
content file points elsewhere.

| File | Used in |
| --- | --- |
| `students-classroom.jpg`, `science-lab.jpg`, `morning-assembly.jpg` | Campus gallery under the hero (desktop and mobile) |
| `library.jpg`, `robotics-lab.jpg`, `campus-greens.jpg` | Facility gallery after the campus-size block (desktop) |
| `students-presenting.jpg` | Academics section arch (desktop) |
| `main-building.jpg` | Campus section arch (mobile) |
| `cricket-nets.jpg`, `swimming-pool.jpg`, `skating-rink.jpg` | Sports section (desktop) |
| `fencing.jpg` | Sports section (mobile, with swimming and cricket) |
| `parent-video-poster.jpg` | Testimonial video poster (desktop) |

Portrait photos work best for the arches; 16:9 for the video poster.
