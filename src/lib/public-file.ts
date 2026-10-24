import fs from "node:fs";
import path from "node:path";

/** True when the file exists under /public, so design placeholders show until real photos are dropped in. Server only. */
export function hasPublicFile(src?: string) {
  if (!src) return false;
  try {
    return fs.existsSync(path.join(process.cwd(), "public", src));
  } catch {
    return false;
  }
}

/**
 * The photo to show for a slot: its own file when it exists, else its
 * fallback (with the fallback's alt text) when that exists, else null (the
 * design's placeholder). Server only.
 */
export function resolvePhoto(photo: { src?: string; alt: string; fallback?: { src: string; alt: string } }): { src: string; alt: string } | null {
  if (photo.src && hasPublicFile(photo.src)) return { src: photo.src, alt: photo.alt };
  if (photo.fallback && hasPublicFile(photo.fallback.src)) return photo.fallback;
  return null;
}

/** The small copy of a photo for thumbnails: /images/a/b.webp → /images/a/thumbs/b.webp (made for the hero photos). */
export function thumbOf(src?: string) {
  if (!src) return undefined;
  const i = src.lastIndexOf("/");
  return `${src.slice(0, i)}/thumbs/${src.slice(i + 1)}`;
}
