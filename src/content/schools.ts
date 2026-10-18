/**
 * School registry for the Pallavi Group of Schools landing pages.
 *
 * One entry per branch. Each branch gets a folder of landing pages under
 * /<school>/<program> (see ./programs.ts for the programme list and
 * ./classes/<school>.ts for that branch's CRM class ids).
 *
 * Contact details and facts in [square brackets] are placeholders until the
 * school confirms them.
 */

export const SCHOOL_SLUGS = ["alwal", "boduppal", "bowenpally", "tirumalagiri", "keesara", "gandipet", "saroornagar", "sagarroad", "thumukunta"] as const;

export type SchoolSlug = (typeof SCHOOL_SLUGS)[number];

/** Pallavi Model School · Pallavi International School · Pallavi Aware International School */
export type Brand = "PMS" | "PIS" | "PAIS";

export const BRAND_NAMES: Record<Brand, string> = {
  PMS: "Pallavi Model School",
  PIS: "Pallavi International School",
  PAIS: "Pallavi Aware International School",
};

export type Contact = {
  phoneDisplay: string;
  phoneHref: string;
  /** Second number shown beside the first in the CTA card (optional). */
  phone2Display?: string;
  email: string;
  address: string;
  mapsHref: string;
};

export type School = {
  slug: SchoolSlug;
  /** The branch's own Google Tag Manager container, loaded on its pages by src/app/[school]/layout.tsx. */
  gtmId: string;
  /** Internal code used by the group (pmsalwal, pisgandipet, ...). */
  code: string;
  brand: Brand;
  /** "Pallavi Model School, Alwal" */
  name: string;
  /** "PMS Alwal" */
  shortName: string;
  /** Locality, used in copy ("in Alwal"). */
  area: string;
  city: string;
  path: `/${SchoolSlug}`;
  contact: Contact;
  /** Under /public (public/images/logos/, see LOGOS below). When the file is missing the navbar shows a text wordmark instead. */
  logo: { src: string; width: number; height: number };
  /** Official website, if known. */
  website?: string;
  /** CBSE affiliation number; shown in the trust bar and footer. Unset for a branch without CBSE affiliation. */
  affiliationNo?: string;
};

/** The curricula a branch runs, and their CRM ids, come from its class master (./classes/<slug>.ts). */
type SchoolSeed = Pick<School, "slug" | "gtmId" | "code" | "brand" | "area" | "city" | "contact" | "website" | "affiliationNo">;

/**
 * Phones, emails and CBSE affiliation numbers are from the group's school
 * contact sheet (2026-10-15); addresses and map links from each school's own
 * website. Tirumalagiri and Sagar Road have no CBSE affiliation, so their
 * pages leave the affiliation out.
 */
const SEEDS: Record<SchoolSlug, SchoolSeed> = {
  alwal: {
    slug: "alwal",
    gtmId: "GTM-MX3NN8M",
    code: "pmsalwal",
    brand: "PMS",
    area: "Alwal",
    city: "Hyderabad",
    website: "https://pmsalwal.com/",
    affiliationNo: "3630045",
    contact: {
      phoneDisplay: "72860 94427",
      phoneHref: "tel:+917286094427",
      email: "admissions_alwal@pallavimodelschools.org",
      address: "Near Alwal City, Father Balaiah Nagar, Alwal, Secunderabad, Telangana 500010",
      mapsHref: "https://maps.app.goo.gl/sGZSTgZ6Uv7gP2ULA",
    },
  },
  boduppal: {
    slug: "boduppal",
    gtmId: "GTM-N3PFN5B",
    code: "pmsboduppal",
    brand: "PMS",
    area: "Boduppal",
    city: "Hyderabad",
    website: "https://pmsboduppal.com/",
    affiliationNo: "3630212",
    contact: {
      phoneDisplay: "76600 02469",
      phoneHref: "tel:+917660002469",
      phone2Display: "76600 85000",
      email: "admissions_bdpl@pallavimodelschools.org",
      address: "Road No. 3, near Ambedkar Statue, West Hanuman Nagar, Boduppal, Hyderabad, Telangana 500092",
      mapsHref: "https://maps.app.goo.gl/yU3HCrfsb9dvuvxh6",
    },
  },
  bowenpally: {
    slug: "bowenpally",
    gtmId: "GTM-5H4HH5ZN",
    code: "pmsbowenpally",
    brand: "PMS",
    area: "Bowenpally",
    city: "Hyderabad",
    website: "https://pmsbowenpally.com/",
    affiliationNo: "130145",
    contact: {
      phoneDisplay: "70329 93299",
      phoneHref: "tel:+917032993299",
      phone2Display: "87907 40044",
      email: "grievance_bwp@pallavimodelschools.org",
      address: "9-1-51/5, Arevalli Enclave, Parkview Enclave, Bowenpally, Secunderabad, Telangana 500009",
      mapsHref: "https://maps.app.goo.gl/iVkpUFRKTaRS3285A",
    },
  },
  tirumalagiri: {
    slug: "tirumalagiri",
    gtmId: "GTM-56VWNVH",
    code: "pmstirumalagiri",
    brand: "PMS",
    area: "Tirumalagiri",
    city: "Hyderabad",
    website: "https://pmstirumalagiri.com/",
    contact: {
      phoneDisplay: "90148 58950",
      phoneHref: "tel:+919014858950",
      phone2Display: "72888 20006",
      email: "admissions_tmlg@pallavimodelschools.org",
      address: "Ward No. 7, Lal Bazaar, Tirumalagiri, Secunderabad, Telangana 500015",
      mapsHref: "https://maps.app.goo.gl/RPQijY2GewYgw1W3A",
    },
  },
  keesara: {
    slug: "keesara",
    gtmId: "GTM-MW9DHGP",
    code: "piskeesara",
    brand: "PIS",
    area: "Keesara",
    city: "Hyderabad",
    website: "https://piskeesara.com/",
    affiliationNo: "3630444",
    contact: {
      phoneDisplay: "76600 02459",
      phoneHref: "tel:+917660002459",
      phone2Display: "76600 02460",
      email: "admissionskeesara@pallavimodelschools.org",
      address: "Plot No. 4-98, Ahmedguda, Keesara Mandal, Hyderabad, Telangana 501301",
      mapsHref: "https://maps.app.goo.gl/7Zn9dDtgwxrFmSwu7",
    },
  },
  gandipet: {
    slug: "gandipet",
    gtmId: "GTM-KLVV6ZCR",
    code: "pisgandipet",
    brand: "PIS",
    area: "Gandipet",
    city: "Hyderabad",
    website: "https://pallaviinternationalschool.com/",
    affiliationNo: "3630333",
    contact: {
      phoneDisplay: "70933 31170",
      phoneHref: "tel:+917093331170",
      phone2Display: "70321 22218, 77999 07292",
      email: "admissions@pallaviinternationalschool.com",
      address: "786, Himayath Nagar, Gandipet X Road, Moinabad Mandal, Hyderabad, Telangana 500075",
      mapsHref: "https://maps.google.com/?q=Pallavi+International+School+Gandipet",
    },
  },
  saroornagar: {
    slug: "saroornagar",
    gtmId: "GTM-5J3BX2KV",
    code: "paissaroornagar",
    brand: "PAIS",
    area: "Saroornagar",
    city: "Hyderabad",
    website: "https://pallaviawareschools.org/",
    affiliationNo: "3630290",
    contact: {
      phoneDisplay: "91001 88822",
      phoneHref: "tel:+919100188822",
      email: "admissionspais@pallavimodelschools.org",
      address: "Beside Aware Global Hospitals, Bairamalguda, Saroornagar, Hyderabad, Telangana 500035",
      mapsHref: "https://maps.app.goo.gl/K8sM9W3dHBUHAMmA9",
    },
  },
  sagarroad: {
    slug: "sagarroad",
    gtmId: "GTM-TG2RZ6VX",
    code: "pissagarroad",
    brand: "PIS",
    area: "Sagar Road",
    city: "Hyderabad",
    website: "https://pissagarroad.org/",
    contact: {
      phoneDisplay: "73866 34100",
      phoneHref: "tel:+917386634100",
      email: "admissions_sagarroad@pallaviinternationalschool.com",
      address: "Hyderabad–Nagarjuna Sagar Highway, Chintapally Guda, Ibrahimpatnam, Hyderabad, Telangana 501510",
      mapsHref: "https://maps.app.goo.gl/FFRsKxsYLpE4ji8T7",
    },
  },
  thumukunta: {
    slug: "thumukunta",
    gtmId: "GTM-MMHPCXZZ",
    code: "pisthumukunta",
    brand: "PIS",
    area: "Thumukunta",
    city: "Hyderabad",
    website: "https://pisthumukunta.com/",
    affiliationNo: "3630212",
    contact: {
      phoneDisplay: "80191 96363",
      phoneHref: "tel:+918019196363",
      email: "admissions_shamirpet@pallavimodelschools.org",
      address: "Survey No. 129, Boston House, Shamirpet Road, Thumukunta, Telangana 500078",
      mapsHref: "https://maps.app.goo.gl/W2fJT1KkVnA2JV2f8",
    },
  },
};

/**
 * Each branch's logo under public/images/logos/, with its intrinsic size (the
 * SVG viewBox), which sets the logo's aspect ratio. Logos are SVG only. Each
 * viewBox is cropped to the artwork plus a 3-unit margin, so the logo fills
 * the navbar height instead of carrying the file's empty edges.
 * Sagar Road and Thumukunta have no SVG yet: their pages show the school name
 * as text until the file is added (then set its viewBox size here).
 */
const LOGOS: Record<SchoolSlug, [file: string, width: number, height: number]> = {
  alwal: ["alwal.svg", 703, 141],
  boduppal: ["boduppal.svg", 703, 141],
  bowenpally: ["bowenpally.svg", 703, 141],
  tirumalagiri: ["tirumalagiri.svg", 703, 141],
  keesara: ["keesara.svg", 734, 116],
  gandipet: ["gandipet.svg", 748, 89],
  saroornagar: ["saroornagar.svg", 740, 118],
  sagarroad: ["sagarroad.svg", 720, 150],
  thumukunta: ["thumukunta.svg", 720, 150],
};

export const SCHOOLS: Record<SchoolSlug, School> = Object.fromEntries(
  SCHOOL_SLUGS.map((slug) => {
    const seed = SEEDS[slug];
    const [file, width, height] = LOGOS[slug];
    const school: School = {
      ...seed,
      name: `${BRAND_NAMES[seed.brand]}, ${seed.area}`,
      shortName: `${seed.brand} ${seed.area}`,
      path: `/${slug}`,
      logo: { src: `/images/logos/${file}`, width, height },
    };
    return [slug, school];
  }),
) as Record<SchoolSlug, School>;

export function isSchoolSlug(slug: string): slug is SchoolSlug {
  return (SCHOOL_SLUGS as readonly string[]).includes(slug);
}

export function getSchool(slug: string | undefined): School | undefined {
  return slug && isSchoolSlug(slug) ? SCHOOLS[slug] : undefined;
}
