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
  { src: `${BASE}/cricket.png`, alt: "Students playing cricket", pill: "Cricket" },
  { src: `${BASE}/swimming.png`, alt: "Students swimming in the school pool", pill: "Swimming" },
  { src: `${BASE}/basketball.png`, alt: "Students playing basketball", pill: "Basketball" },
  { src: `${BASE}/athletics.png`, alt: "Students at athletics practice", pill: "Athletics" },
  { src: `${BASE}/volleyball.png`, alt: "Students playing volleyball", pill: "Volleyball" },
  { src: `${BASE}/skating.png`, alt: "Students at skating practice", pill: "Skating" },
  { src: `${BASE}/archery.png`, alt: "Students at archery practice", pill: "Archery" },
  { src: `${BASE}/table_tennis.png`, alt: "Students playing table tennis", pill: "Table tennis" },
  { src: `${BASE}/kabaddi.png`, alt: "Students playing kabaddi", pill: "Kabaddi" },
  { src: `${BASE}/kho-kho.png`, alt: "Students playing kho-kho", pill: "Kho-kho" },
  { src: `${BASE}/chess.png`, alt: "Students playing chess", pill: "Chess" },
  { src: `${BASE}/carroms.png`, alt: "Students playing carrom", pill: "Carrom" },
];
