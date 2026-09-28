/**
 * Copy registry: one content object per landing page, grouped by programme
 * (each programme has its own design and content shape). Generated from
 * PAGE_LIST in src/content/programs.ts; add an import here when a new page
 * is added there (getContent throws on a missing entry, which fails the build).
 */
import type { ProgramSlug } from "@/content/programs";
import type { SchoolSlug } from "@/content/schools";
import type { ContentByProgram } from "@/content/types";
import alwal_cbse from "./alwal/cbse";
import alwal_ey from "./alwal/ey";
import alwal_ss from "./alwal/ss";
import boduppal_cbse from "./boduppal/cbse";
import boduppal_ey from "./boduppal/ey";
import bowenpally_cbse from "./bowenpally/cbse";
import bowenpally_ey from "./bowenpally/ey";
import bowenpally_ss from "./bowenpally/ss";
import tirumalagiri_cbse from "./tirumalagiri/cbse";
import tirumalagiri_ey from "./tirumalagiri/ey";
import keesara_cbse from "./keesara/cbse";
import keesara_ey from "./keesara/ey";
import gandipet_cbse from "./gandipet/cbse";
import gandipet_cie from "./gandipet/cie";
import gandipet_ey from "./gandipet/ey";
import gandipet_ss from "./gandipet/ss";
import saroornagar_cbse from "./saroornagar/cbse";
import saroornagar_ey from "./saroornagar/ey";
import sagarroad_cbse from "./sagarroad/cbse";
import sagarroad_ey from "./sagarroad/ey";
import thumukunta_cbse from "./thumukunta/cbse";
import thumukunta_ey from "./thumukunta/ey";

type Registry = { [P in ProgramSlug]: Partial<Record<SchoolSlug, ContentByProgram[P]>> };

export const CONTENT: Registry = {
  cbse: {
    alwal: alwal_cbse,
    boduppal: boduppal_cbse,
    bowenpally: bowenpally_cbse,
    tirumalagiri: tirumalagiri_cbse,
    keesara: keesara_cbse,
    gandipet: gandipet_cbse,
    saroornagar: saroornagar_cbse,
    sagarroad: sagarroad_cbse,
    thumukunta: thumukunta_cbse,
  },
  cie: {
    gandipet: gandipet_cie,
  },
  ey: {
    alwal: alwal_ey,
    boduppal: boduppal_ey,
    bowenpally: bowenpally_ey,
    tirumalagiri: tirumalagiri_ey,
    keesara: keesara_ey,
    gandipet: gandipet_ey,
    saroornagar: saroornagar_ey,
    sagarroad: sagarroad_ey,
    thumukunta: thumukunta_ey,
  },
  ss: {
    alwal: alwal_ss,
    bowenpally: bowenpally_ss,
    gandipet: gandipet_ss,
  },
};

export function getContent<P extends ProgramSlug>(school: SchoolSlug, program: P): ContentByProgram[P] {
  const content = CONTENT[program][school];
  if (!content) throw new Error(`No content for landing page ${school}/${program}; add src/content/pages/${school}/${program}.ts and register it in src/content/pages/index.ts`);
  return content as ContentByProgram[P];
}
