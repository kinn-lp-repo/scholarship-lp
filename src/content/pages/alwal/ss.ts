/**
 * Copy for Pallavi Model School, Alwal · Senior Secondary (/alwal/ss).
 *
 * From the school's "PMS Alwal | CBSE Senior Secondary" landing-page copy,
 * mapped section by section. It shares most of its wording with the
 * Bowenpally page, so this file starts from that shared copy
 * (src/content/copy-pms-ss.ts) and overrides only where Alwal's copy
 * differs. Text in [square brackets] is to be confirmed by the school.
 *
 * Not used from the copy (no slot in the design): the "Other options" stream
 * tab, the streams, coaching and scholarship small print, the labs section's
 * safety and transport lines and the suggested URL slug.
 */
import type { SsContent } from "@/content/types";
import { buildPmsSsContent } from "@/content/copy-pms-ss";
import { SS_PHOTOS } from "@/content/template-ss";

const base = buildPmsSsContent("alwal", "Alwal, Hyderabad");

const BODY = "CBSE Grades XI–XII at PMS Alwal combine subject-specific teaching, continuous academic monitoring, competitive-exam orientation and individual mentoring.";

/** §05: table heading and core line per stream; the chips keep their short labels. */
const STREAMS: Partial<Record<SsContent["streams"][number]["key"], { name: string; core: string }>> = {
  mpc: { name: "Science · MPC", core: "Mathematics, Physics and Chemistry." },
  bipc: { name: "Science · BiPC / MBiPC", core: "Biology-led combinations, including MBiPC, subject to approved subject mapping." },
  commerce: { name: "Commerce · MEC / AEC", core: "Commerce-linked combinations; confirm exact core and elective subjects." },
  humanities: { name: "Humanities · HEC", core: "Humanities and economics-linked combination; confirm the final subject list." },
};

const FOUNDATION_ITEMS = ["Aryabhatta Ganit Challenge", "CBSE Science Exhibition", "Skill Expo", "Innovation and STEM activities"];

export default {
  ...base,

  streams: base.streams.map((s) => ({ ...s, ...STREAMS[s.key] })),

  // §02 Hero
  hero: {
    ...base.hero,
    titleLine1: "Your subjects. Your strengths.",
    titleLine2: "Your next step.",
    body: BODY,
  },

  // §03 Results hall of fame
  results: {
    ...base.results,
    intro: "The school reports a 100% CBSE Board pass percentage, a 98.8% Science-stream city-topper score and IIT, NIT and NEET achievers. [CONFIRM YEAR, NAMES AND EVIDENCE FOR PUBLICATION]",
  },

  // §04 The senior school edge
  edge: {
    ...base.edge,
    intro: BODY,
    items: [
      { ...base.edge.items[0], title: "Choice of senior-secondary combinations", text: "MPC, BiPC, MBiPC, AEC, MEC and HEC provide pathways aligned with students’ interests." },
      { ...base.edge.items[1], title: "Personalised academic support", text: "Approximately 1:30 student–teacher ratio, continuous assessment and individual mentoring." },
      { ...base.edge.items[2], title: "Competitive readiness", text: "Integrated coaching and guidance for Board examinations and competitive entrances." },
      { ...base.edge.items[3], title: "Leadership and values", text: "NCC Certificate B opportunities, student leadership, social initiatives and character development." },
    ],
  },

  // §06 Integrated entrance coaching edge
  coaching: {
    ...base.coaching,
    integrated: {
      ...base.coaching.integrated,
      title: "Integrated competitive-exam preparation",
      focus: "Senior-secondary academics are supported by examination-oriented teaching and mentoring. [CONFIRM PARTNER, HOURS AND TEST COUNTS]",
    },
    foundation: {
      ...base.coaching.foundation,
      title: "Applied learning and competitions",
      focus: "Aryabhatta Ganit Challenge, CBSE Science Exhibition, Skill Expo, innovation and STEM activities.",
      items: base.coaching.foundation.items.map((it, i) => ({ ...it, title: FOUNDATION_ITEMS[i] ?? it.title })),
    },
  },

  // §08 Faculty and mentorship ecosystem
  faculty: {
    ...base.faculty,
    stats: [base.faculty.stats[0], base.faculty.stats[1], { value: "Approx. 1:30", label: "student–teacher ratio" }],
    cards: [
      { ...base.faculty.cards[0], title: "Subject experts", text: "Trained faculty, classroom observations, feedback and individual academic guidance." },
      { ...base.faculty.cards[1], title: "Professional learning", text: "CBSE subject-specific training, Friday workshops and collaborative department meetings." },
      { ...base.faculty.cards[2], title: "Family communication", text: "Monthly class-teacher calls, coordinator follow-ups, PTMs, workshops and academic updates." },
      { ...base.faculty.cards[3], title: "Wellbeing and safety", text: "Wellness counsellors, special educators, health checks and a supportive school culture." },
    ],
  },

  // §09 Career counselling and university pathways
  careers: {
    ...base.careers,
    items: [
      { title: "Career counselling", text: "Workshops and mentoring help students explore higher-education and career options." },
      { title: "Competitive pathways", text: "The school reports alumni achievements in IIT, NIT and NEET routes. [USE VERIFIED PROFILES BEFORE PUBLICATION]" },
      { title: "Leadership and expression", text: "MUN, TED-style talks, student representatives and event coordination." },
      { title: "Entrepreneurial learning", text: "Business ideas, Bal Mela/YUWAA events and student-led initiatives." },
    ],
  },

  // §10 Senior learning spaces and labs (photos paired to each card)
  labs: {
    ...base.labs,
    labs: [
      { photo: { ...SS_PHOTOS.scienceLab, alt: "" }, title: "Physics, Chemistry and Biology labs", text: "Practical spaces support scientific investigation and CBSE laboratory learning." },
      { photo: { ...SS_PHOTOS.computerLab, alt: "" }, title: "Computer labs and digital classrooms", text: "Modern computer facilities and smart boards in classrooms." },
      { photo: { ...SS_PHOTOS.libraryActivity, alt: "" }, title: "Library and STEM exposure", text: "A well-equipped library and opportunities for innovation-based activities." },
      { photo: { src: "/images/cbse/pgos_sports/cricket.webp", alt: "" }, title: "Sports infrastructure", text: "Cricket, football, volleyball, pickleball, basketball, table tennis, chess and carrom." },
    ],
  },
} satisfies SsContent;
