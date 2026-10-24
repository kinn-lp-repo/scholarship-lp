/**
 * Shared sports gallery for every CBSE landing page (CbseSportsSlider: three
 * per slide on desktop, one per slide on mobile).
 *
 * Stand-in: commit 967cdb2 imports this module but did not include it (the
 * old `.gitignore` entry `content` ignored every new file under src/content/).
 * Rebuilt from the photos that commit added in public/images/cbse/pgos_sports/;
 * replace it with the original if it differs.
 */
import type { Photo } from "./types";

const BASE = "/images/cbse/pgos_sports";

export const PGOS_SPORTS_GALLERY: Photo[] = [
  { src: `${BASE}/cricket.webp`, alt: "Students playing cricket", pill: "Cricket" },
  { src: `${BASE}/swimming.webp`, alt: "Students swimming in the school pool", pill: "Swimming" },
  { src: `${BASE}/basketball.webp`, alt: "Students playing basketball", pill: "Basketball" },
  { src: `${BASE}/athletics.webp`, alt: "Students at athletics practice", pill: "Athletics" },
  { src: `${BASE}/volleyball.webp`, alt: "Students playing volleyball", pill: "Volleyball" },
  { src: `${BASE}/skating.webp`, alt: "Students at skating practice", pill: "Skating" },
  { src: `${BASE}/archery.webp`, alt: "Students at archery practice", pill: "Archery" },
  { src: `${BASE}/table_tennis.webp`, alt: "Students playing table tennis", pill: "Table tennis" },
  { src: `${BASE}/kabaddi.webp`, alt: "Students playing kabaddi", pill: "Kabaddi" },
  { src: `${BASE}/kho-kho.webp`, alt: "Students playing kho-kho", pill: "Kho-kho" },
  { src: `${BASE}/chess.webp`, alt: "Students playing chess", pill: "Chess" },
  { src: `${BASE}/carroms.webp`, alt: "Students playing carrom", pill: "Carrom" },
];
