/**
 * The Pallavi Model School Senior Secondary copy ("PMS Bowenpally | CBSE
 * Senior Secondary" landing-page copy), mapped section by section onto the
 * Senior Secondary design (src/components/ss/SsPage.tsx). Written for
 * Bowenpally and reused on Alwal (with its own overrides) and Gandipet, with the branch's name and
 * locality swapped in; the streams follow each branch's class master.
 * Slots the copy does not cover keep the template's text
 * (src/content/template-ss.ts). Text in [square brackets] is to be confirmed
 * by the school before launch.
 *
 * Not used from the copy (no slot in the design): the Humanities and "Other
 * options" streams in the hero tabs, the streams and coaching small print,
 * the labs section's safety and transport lines, the scholarship note and
 * the suggested URL slug.
 */
import type { SsContent } from "./types";
import type { SchoolSlug } from "./schools";
import { SS_PHOTOS, buildSsContent } from "./template-ss";
import { requirePage } from "./programs";

const PHONE = "[CONFIRM ADMISSIONS NUMBER]";
const EMAIL = "[CONFIRM ADMISSIONS EMAIL]";
const body = (shortName: string) =>
  `Explore CBSE Grades XI–XII at ${shortName}, with experienced faculty, integrated coaching, a dedicated senior wing and balanced academic and co-curricular learning.`;

/** §05: one line per stream; the table's other rows keep the template's text. */
const STREAM_CORE: Partial<Record<SsContent["streams"][number]["key"], string>> = {
  mpc: "Mathematics, Physics and Chemistry; subject combinations to be confirmed.",
  bipc: "Biology, Physics and Chemistry; subject combinations to be confirmed.",
  commerce: "Commerce-related subjects and combinations to be confirmed.",
  // Not in the Bowenpally copy (that branch has no Humanities grades); same pattern, for branches that offer it.
  humanities: "History, Political Science and Economics; subject combinations to be confirmed.",
};

const relabel = (links: { label: string; href: string }[]) => links.map((l) => (l.href === "#ss-coaching" ? { ...l, label: "Coaching" } : l));

const achiever = { name: "[STUDENT NAME]", label: "[EXAM / ACHIEVEMENT]", stat: "[VERIFIED SCORE / RANK]" };

/** `locality`: the campus line in Talk to us and the meta description, e.g. "Bowenpally, Secunderabad". */
export function buildPmsSsContent(slug: SchoolSlug, locality: string): SsContent {
  const page = requirePage(slug, "ss");
  const { school } = page;
  const { shortName, area } = school;
  const base = buildSsContent(page);

  return {
    ...base,

    // §13 SEO metadata
    meta: {
      title: `CBSE Grade 11 Admissions in ${area} | ${shortName} XI–XII`,
      description: `CBSE Grades XI–XII admissions open 2027–28 at ${school.name}. Explore senior-school subjects, academic support and career guidance in ${locality}.`,
    },

    // §01 Header / navigation
    contact: { ...base.contact, phoneDisplay: PHONE, phoneHref: "", email: EMAIL },
    nav: { ...base.nav, links: relabel(base.nav.links) },

    streams: base.streams.map((s) => ({ ...s, core: STREAM_CORE[s.key] ?? s.core })),

    // §02 Hero / stream guide form
    hero: {
      ...base.hero,
      titleLine1: "Your ambitions deserve",
      titleLine2: "the right foundation.",
      body: body(shortName),
      stats: [
        { value: "[CONFIRMED STREAM COUNT]", label: "streams" },
        { value: "[CONFIRMED ACADEMIC RESULT]", label: "academic result" },
        { value: "[CONFIRMED FACILITY METRIC]", label: "facility" },
      ],
      slides: base.hero.slides.map((s, i) => ({ ...s, label: ["Senior students", "Practical learning", "Library", "Mentoring", "Campus"][i] ?? s.label })),
      form: {
        ...base.hero.form,
        title: "Explore your Grade XI options",
        subtitle: "Speak with our admissions team about available subject combinations and career pathways.",
        button: "Get my stream guide",
      },
    },
    discover: { ...base.discover, links: relabel(base.discover.links) },

    // §03 Results hall of fame
    results: {
      ...base.results,
      eyebrow: "Results hall of fame",
      title: "Achievements that point to what is possible.",
      intro: "The school reports a 100% pass percentage and alumni success in competitive examinations; approved year-wise results and student profiles are required for display.",
      stats: [
        { value: "[VERIFIED CLASS XII PASS %]", label: "Class XII pass percentage" },
        { value: "[VERIFIED BOARD TOP SCORE]", label: "Board top score" },
        { value: "[VERIFIED ENTRANCE QUALIFIERS]", label: "Entrance qualifiers" },
        { value: "[VERIFIED UNIVERSITY ADMISSIONS]", label: "University admissions" },
      ],
      toppersLabel: "Our achievers · [VERIFIED NUMBER] stories",
      toppers: base.results.toppers.map((t) => ({ ...t, ...achiever })),
    },

    // §04 The senior school edge
    edge: {
      ...base.edge,
      eyebrow: `${shortName} senior school edge`,
      title: "Strong academics. Support for every next step.",
      intro: body(shortName),
      items: [
        { ...base.edge.items[0], title: "Three-decade academic legacy", text: "More than 30 years of academic experience, trained faculty and a cosmopolitan school community." },
        { ...base.edge.items[1], title: "Dedicated senior wing", text: "A focused learning environment with subject guidance and a student–teacher ratio of approximately 1:30, depending on subject choice." },
        { ...base.edge.items[2], title: "Learning and leadership", text: "Competency-based lessons, experiential projects, student council, TED-style talks, MUN and entrepreneurial activities." },
        { ...base.edge.items[3], title: "Learning support", text: "Additional classes, NIOS support and a resource room are available as described by the school." },
      ],
      strip: base.edge.strip.map((p, i) => ({ ...p, alt: ["Classroom", "Laboratory", "Library", "Student activity", "Mentoring"][i] ?? p.alt })),
    },

    // §05 Stream offerings and career pathways
    streamsSection: {
      ...base.streamsSection,
      eyebrow: "Stream offerings and career pathways",
      title: "Explore the right combination for your goals.",
      intro: "Compare subject options and possible university pathways with a senior-school counsellor.",
      guide: "Get the stream guide",
    },

    // §06 Integrated entrance coaching edge
    coaching: {
      ...base.coaching,
      eyebrow: "Competitive preparation and future readiness",
      title: "Prepare for competitive pathways alongside CBSE studies.",
      intro: "Academic support, practice and guidance help students work towards their next stage.",
      integrated: {
        ...base.coaching.integrated,
        title: "Integrated coaching",
        focus: "Experienced faculty support competitive-exam readiness alongside CBSE studies. [CONFIRM EXAMINATIONS, TIMETABLE AND PARTNER DETAILS]",
      },
      foundation: {
        ...base.coaching.foundation,
        title: "Foundations and life skills",
        focus: "Integrated foundation learning, financial literacy, spoken English and career and life-skills programmes.",
        items: base.coaching.foundation.items.map((it, i) => ({ ...it, title: ["Integrated foundation learning", "Financial literacy", "Spoken English", "Career and life-skills programmes"][i] ?? it.title })),
        stats: [
          { ...base.coaching.foundation.stats[0], value: "[CONFIRMED WEEKLY HOURS]" },
          { ...base.coaching.foundation.stats[1], value: "[CONFIRMED ANNUAL TEST COUNT]" },
        ],
      },
    },

    // §07 Counselling CTA band
    counsel: {
      ...base.counsel,
      eyebrow: "Grade XI admissions open 2027–28",
      title: "Unsure which subjects fit? Talk to our senior-school team.",
      body: "Discuss available subject combinations, examination preparation, career goals and campus visits.",
      primary: { ...base.counsel.primary, label: "Book a counselling session" },
      secondary: { ...base.counsel.secondary, label: "Enquire about scholarships" },
    },

    // §08 Faculty and mentorship ecosystem
    faculty: {
      ...base.faculty,
      eyebrow: "Faculty and mentorship ecosystem",
      title: "Teachers who guide. Support that continues.",
      intro: "Subject expertise, professional learning and personal attention underpin senior-secondary teaching.",
      stats: [
        { value: "[VERIFIED SENIOR FACULTY COUNT]", label: "senior faculty" },
        { value: "[VERIFIED YEARS OF EXPERIENCE]", label: "years’ experience" },
        { value: "Approx. 1:30", label: "student–teacher ratio (subject dependent)" },
      ],
      cards: [
        { ...base.faculty.cards[0], title: "Faculty development", text: "CBP, in-house and Friday training, subject cafés, microteaching and department meetings." },
        { ...base.faculty.cards[1], title: "Student voice", text: "Leadership, public speaking, student council, Talk Over Cookies and entrepreneurial club activities." },
        { ...base.faculty.cards[2], title: "Parent partnership", text: "SAMVAAD principal–parent connect, PTMs, feedback calls, parent webinars and parent sports meets." },
        { ...base.faculty.cards[3], title: "Student wellbeing", text: "Health checks, counselling, life-skills sessions and teacher-led monitoring." },
      ],
      // Captions only: no teacher names or years on these cards.
      teachers: base.faculty.teachers.map((t, i) => {
        const caption = ["Faculty guidance", "Student discussion", "Counselling", "Classroom learning"][i] ?? t.subject;
        return { photo: { ...t.photo, alt: caption }, subject: caption };
      }),
    },

    // §09 Career counselling and university pathways
    careers: {
      ...base.careers,
      eyebrow: "Career counselling and university pathways",
      title: "A clearer plan for life after Grade XII.",
      body: "Career conversations, exposure and mentoring help students explore university and professional routes.",
      items: [
        { title: "Career planning", text: "Career and life-skills programmes help learners evaluate higher-education and professional pathways." },
        { title: "Career possibilities", text: "Alumni have pursued defence services, medicine, engineering, fine arts and civil and administrative services." },
        { title: "Real-world exposure", text: "Entrepreneurship activities, field exposure and student projects support applied learning." },
        { title: "Student guidance", text: "Teachers and mentors provide ongoing academic and personal support." },
      ],
      pathways: ["Engineering", "Medicine", "Commerce", "Design", "Law", "Higher education"],
    },

    // §10 Senior learning spaces and labs (photos re-paired so each still shows its card)
    labs: {
      ...base.labs,
      eyebrow: "Senior learning spaces and labs",
      title: "Spaces that connect knowledge with experience.",
      intro: "Facilities and experiential activities support subject learning and student development.",
      labs: [
        { photo: { ...SS_PHOTOS.scienceLab, alt: "" }, title: "Science and computer laboratories", text: "Well-equipped laboratories and smart classrooms support practical learning." },
        { photo: { ...SS_PHOTOS.stem, alt: "" }, title: "Atal Tinkering Lab", text: "Innovation and technology-focused learning opportunities." },
        { photo: { ...SS_PHOTOS.libraryActivity, alt: "" }, title: "Resource room and library", text: "Learning resources and additional support for differing student needs." },
        { photo: { src: "/images/cbse/pgos_sports/swimming.webp", alt: "" }, title: "Sports and activity facilities", text: "Swimming pool, activity room, yoga, martial arts, cricket, volleyball, kabaddi, athletics and indoor games." },
      ],
    },

    // §11 Merit scholarship details
    scholarship: {
      ...base.scholarship,
      eyebrow: "Merit scholarship details",
      title: "Explore scholarship opportunities for Grade XI.",
      body: "Contact the admissions team to confirm whether merit scholarships or fee concessions are offered for AY 2027–28.",
      tiers: base.scholarship.tiers.map((t) => ({ ...t, waiver: "[CONFIRM OFFER]" })),
      criteria: [
        { label: "Who can apply", text: "[CONFIRM]" },
        { label: "Basis", text: "[CONFIRM]" },
        { label: "Renewal", text: "[CONFIRM]" },
      ],
    },

    // §12 Talk to us / campus visit
    talk: {
      ...base.talk,
      eyebrow: "Talk to us",
      title: "Meet the senior-school admissions team.",
      body: "Ask about streams, academic support, campus facilities and career guidance.",
      contacts: [
        { label: "Counsellor", value: "[CONFIRMED COUNSELLOR NAME]", text: "Senior-school admissions" },
        { label: "Call", value: PHONE, text: "" },
        { label: "Email", value: EMAIL, text: "" },
        { label: "Campus", value: locality, text: "[CONFIRM COMPLETE POSTAL ADDRESS]" },
      ],
    },
  };
}
