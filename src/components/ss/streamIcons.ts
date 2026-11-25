import { Atom, BarChart3, Dna, Globe, type LucideIcon } from "lucide-react";
import type { SsStream } from "@/content/types";

/**
 * Icon per stream (the hero's picker chips and the comparison table's
 * folded-corner tiles). Kept out of the stream data so that data can be
 * passed to the client-side hero and forms.
 */
export const STREAM_ICONS: Record<SsStream["key"], LucideIcon> = {
  mpc: Atom,
  bipc: Dna,
  commerce: BarChart3,
  humanities: Globe,
};
