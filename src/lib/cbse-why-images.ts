/** Shared campus-gallery photos for every CBSE landing page. */
import type { Photo } from "@/content/types";

const BASE = "/images/cbse/pgos_why";

export const PGOS_WHY_GALLERY: Photo[] = [
  {
    src: `${BASE}/digital_classrooms_.webp`,
    alt: "Students learning in a digital classroom",
    pill: "Digital classrooms",
  },
  {
    src: `${BASE}/science_lab.webp`,
    alt: "Students working in a science lab",
    pill: "Science lab",
  },
  {
    src: `${BASE}/library_activity_spaces.webp`,
    alt: "Students using the library and activity spaces",
    pill: "Library & activity spaces",
  },
];

/** Shared photo for the Academics/Pedagogy section on every CBSE page. */
export const PGOS_LEARNING_IMAGE_SRC = "/images/cbse/learning.webp";
