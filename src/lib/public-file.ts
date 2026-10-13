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
