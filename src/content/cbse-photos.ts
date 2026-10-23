/**
 * Shared CBSE photos: web-sized copies (1600px long edge) in
 * public/images/cbse/ of the originals in public/images/photos/cbse/.
 *
 * The hero, campus gallery, academics photo and sports gallery use the group's
 * shared PGOS images (src/lib/cbse-hero-slides.ts, src/lib/cbse-why-images.ts,
 * src/content/cbse-sports-images.ts). The remaining branch slots, mostly the
 * signature-programme photos, name their branch's own file
 * (/images/<school>/cbse/<file>). Until that file exists, a slot can fall back
 * to one of these: each page maps its file names to the shared photo that
 * actually shows what the slot's caption says (withCbsePhotos below). A slot
 * with no matching photo keeps the design's placeholder; a branch photo dropped
 * in later wins over the fallback with no code change.
 *
 * The other photos in photos/cbse/ are not used.
 */

export type SharedPhoto = { src: string; alt: string };

const shared = (file: string) => `/images/cbse/${file}`;

export const CBSE_PHOTOS = {
  /** C0145T01 (video still) */
  computerLab: { src: shared("computer-lab.jpg"), alt: "Students coding at computers in the computer lab" },
  /** B44246AD… (designed image) */
  stemRobotics: { src: shared("stem-robotics.jpg"), alt: "Students presenting a robotics and sensors project" },
  /** AADD1148… (designed image) */
  mathsActivity: { src: shared("maths-activity.jpg"), alt: "Two students working through a maths activity with counters" },
} satisfies Record<string, SharedPhoto>;

export type CbsePhotoKey = keyof typeof CBSE_PHOTOS;

/** Branch file name ("science-lab.jpg") → the shared photo it falls back to. */
export type CbsePhotoMap = Record<string, CbsePhotoKey>;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  // Icons (React components) are left alone.
  return typeof value === "object" && value !== null && Object.getPrototypeOf(value) === Object.prototype && !("$$typeof" in value);
}

/**
 * Returns the page content with a `fallback` on every photo (anything with a
 * `src`) whose file name is in `map`.
 */
export function withCbsePhotos<T>(content: T, map: CbsePhotoMap): T {
  const walk = (value: unknown): unknown => {
    if (Array.isArray(value)) return value.map(walk);
    if (!isPlainObject(value)) return value;
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = walk(v);
    if (typeof value.src === "string") {
      const key = map[value.src.split("/").pop() ?? ""];
      if (key) out.fallback = CBSE_PHOTOS[key];
    }
    return out;
  };
  return walk(content) as T;
}
