/**
 * Copy for Pallavi International School, Gandipet · Senior Secondary (/gandipet/ss).
 *
 * From the school's "PIS Gandipet | CBSE Senior Secondary" landing-page copy,
 * mapped section by section. It shares most of its wording with the
 * Bowenpally page, so this file starts from that shared copy
 * (src/content/copy-pms-ss.ts) and overrides only where Gandipet's copy
 * differs. Text in [square brackets] is to be confirmed by the school.
 *
 * Not used from the copy (no slot in the design): the "Other options" stream
 * tab, the streams, coaching and scholarship small print, the labs section's
 * safety and transport lines and the suggested URL slug.
 */
import { Briefcase, Lightbulb } from "lucide-react";
import type { SsContent } from "@/content/types";
import { buildPmsSsContent } from "@/content/copy-pms-ss";
import { SS_PHOTOS } from "@/content/template-ss";

const base = buildPmsSsContent("gandipet", "Gandipet, Hyderabad");

const PHONE = "7093331170 / 7997788843";
const PHONE_HREF = "tel:+917093331170";
const EMAIL = "admissions.gandipet@pallavimodelschools.org";
const BODY = "CBSE Grades XI–XII at PIS Gandipet combine individual mentoring, career guidance, internships, industry visits and opportunities to develop real-world skills.";

/** §05: the copy has one Science line (used for MPC and BiPC); "Elective choices" fills each stream's Electives row. */
const SCIENCE = "Ask admissions to confirm available Mathematics and Biology combinations.";
const STREAM_CORE: Partial<Record<SsContent["streams"][number]["key"], string>> = {
  mpc: SCIENCE,
  bipc: SCIENCE,
  commerce: "Ask admissions to confirm approved Commerce subjects and combinations.",
  humanities: "Ask admissions to confirm whether Humanities subjects are offered in AY 2027–28.",
};
const ELECTIVES = "Final stream and elective availability will be provided by the admissions team.";

export default {
  ...base,

  // §01 Header: the copy gives Gandipet's admissions numbers and email.
  contact: { ...base.contact, phoneDisplay: PHONE, phoneHref: PHONE_HREF, email: EMAIL },

  streams: base.streams.map((s) => ({ ...s, core: STREAM_CORE[s.key] ?? s.core, electives: ELECTIVES })),

  // §02 Hero
  hero: {
    ...base.hero,
    titleLine1: "Beyond Grade 10,",
    titleLine2: "discover what comes next.",
    body: BODY,
  },

  // §03 Results hall of fame
  results: {
    ...base.results,
    intro: "The school reports 100% Board pass results and centums in several subjects. [CONFIRM YEAR, EXACT COUNTS AND APPROVED STUDENT RECORDS]",
  },

  // §04 The senior school edge
  edge: {
    ...base.edge,
    intro: BODY,
    items: [
      { ...base.edge.items[0], title: "Individual academic tracking", text: "No Child Left Behind approach, differentiated worksheets, remedial tracking, flipped classrooms and peer learning." },
      { ...base.edge.items[1], title: "Close student mentoring", text: "Approximately 1:25–30 student–teacher ratio and individualised guidance through senior school." },
      { ...base.edge.items[2], title: "Real-world exposure", text: "Internships, industry visits and masterclasses connect academic learning with practice." },
      { ...base.edge.items[3], title: "Beyond academics", text: "MUN, sports, life-skills learning and global citizenship initiatives." },
    ],
  },

  // §06 Integrated entrance coaching edge
  coaching: {
    ...base.coaching,
    integrated: {
      ...base.coaching.integrated,
      title: "CuriosIITy programme",
      focus: "School-reported IIT/JEE/NEET coaching support through CuriosIITy. [CONFIRM PROGRAMME TIMETABLE AND DELIVERY MODEL]",
      partner: { ...base.coaching.integrated.partner, name: "CuriosIITy" },
    },
    foundation: {
      ...base.coaching.foundation,
      // The design's "Built on: IIT Foundation · Grades VI–X" tag would mislabel this card.
      badge: "Entrepreneurship",
      grades: "",
      title: "Entrepreneurship learning",
      focus: "BOWER School of Entrepreneurship supports enterprise thinking and practical problem-solving.",
      // The copy gives no list for this card; its two points come from the focus line (the shared copy's four are Bowenpally's).
      items: [
        { icon: Briefcase, title: "BOWER School of Entrepreneurship", text: "" },
        { icon: Lightbulb, title: "Enterprise thinking and practical problem-solving", text: "" },
      ],
    },
  },

  // §08 Faculty and mentorship ecosystem
  faculty: {
    ...base.faculty,
    stats: [base.faculty.stats[0], base.faculty.stats[1], { value: "Approx. 1:25–30", label: "student–teacher ratio" }],
    cards: [
      { ...base.faculty.cards[0], title: "Experienced and caring teachers", text: "Dedicated faculty offer academic support and mentoring during Grades XI–XII." },
      { ...base.faculty.cards[1], title: "Targeted improvement", text: "Individual progress monitoring, differentiated practice and structured remedial interventions." },
      { ...base.faculty.cards[2], title: "Family communication", text: "Regular PTMs and feedback on academic, social and emotional development." },
      { ...base.faculty.cards[3], title: "Personal connect", text: "Individual engagement with students and parents supports learning and wellbeing." },
    ],
  },

  // §09 Career counselling and university pathways
  careers: {
    ...base.careers,
    items: [
      { title: "University counselling", text: "Career-guidance sessions have been held with Univariety." },
      { title: "Alumni pathways", text: "The school reports alumni progressing to IITs, NITs, design institutions and National Law Universities. [VERIFY INDIVIDUAL PLACEMENTS]" },
      { title: "Industry engagement", text: "Internships, educational visits and masterclasses introduce real-world career contexts." },
      { title: "Life skills", text: "Counselling and life-skills classes support decisions after Grade XII." },
    ],
  },

  // §10 Senior learning spaces and labs (photos paired to each card)
  labs: {
    ...base.labs,
    labs: [
      { photo: { ...SS_PHOTOS.scienceLab, alt: "" }, title: "Hands-on learning", text: "Experiential tasks, internships and educational visits complement classroom instruction." },
      { photo: { ...SS_PHOTOS.stem, alt: "" }, title: "Industry visits", text: "Structured exposure helps students connect learning with workplace contexts." },
      { photo: { ...SS_PHOTOS.seniors, alt: "" }, title: "Masterclasses", text: "Expert-led sessions expand academic and professional perspectives." },
      { photo: { src: "/images/cbse/pgos_sports/athletics.webp", alt: "" }, title: "Athletics and activities", text: "TAS – The Athletic Society promotes fitness, teamwork, discipline and leadership." },
    ],
  },

  // §12 Talk to us: real numbers and email from the copy
  talk: {
    ...base.talk,
    contacts: base.talk.contacts.map((c) =>
      c.label === "Call" ? { ...c, value: PHONE, href: PHONE_HREF } : c.label === "Email" ? { ...c, value: EMAIL, href: `mailto:${EMAIL}` } : c,
    ),
  },
} satisfies SsContent;
