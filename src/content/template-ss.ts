/**
 * Starting copy for a Senior Secondary landing page (Grades XI–XII), built
 * from the school facts, the same way the CBSE and Early Years pages are.
 *
 * Design and section order: Figma "Landing Pages - DPS & PGOS", frames
 * 26-3780 (1440) and 26-3781 (390), the design of the DPS Nacharam
 * /lp/cbse/ss page, here with each branch's name, logo, contact details and
 * class master. Facts that are DPS Nacharam's in that design (its campus
 * size, coaching partner, boarding) are replaced with Pallavi facts or with a
 * [square-bracket] placeholder to confirm with the school before launch, as
 * the design itself does for results and scholarship terms. Override any
 * section in the school's page file (src/content/pages/<school>/ss.ts).
 *
 * The streams come from the branch's class master: Science (shown as MPC and
 * BiPC), Commerce and Humanities appear only where the CRM has those grades.
 *
 * Photos are the group's shared PGOS images (public/images/cbse/).
 */
import {
  BookOpen,
  CalendarDays,
  ChartLine,
  Compass,
  FlaskConical,
  GraduationCap,
  HeartPulse,
  Lightbulb,
  Trophy,
  Users,
} from "lucide-react";
import type { Page } from "./programs";
import type { SsContent, SsPhoto, SsStream } from "./types";
import { CLASSES, streamCode } from "./classes";

const YEAR = "2027–28";

/** The group's shared PGOS photos used on the Senior Secondary pages. */
export const SS_PHOTOS = {
  seniors: { src: "/images/cbse/learning.webp", alt: "Senior students in a Pallavi classroom" },
  scienceLab: { src: "/images/cbse/pgos_why/science_lab.webp", alt: "Senior students at a physics practical in the science lab" },
  library: { src: "/images/cbse/pgos_hero/library_hero.webp", alt: "A student reading in the school library" },
  libraryActivity: { src: "/images/cbse/pgos_why/library_activity_spaces.webp", alt: "Students in the library and activity spaces" },
  digital: { src: "/images/cbse/pgos_why/digital_classrooms_.webp", alt: "Students learning in a digital classroom" },
  classroom: { src: "/images/cbse/pgos_hero/classroom_hero.webp", alt: "A senior classroom in session" },
  computerLab: { src: "/images/cbse/computer-lab.jpg", alt: "Students coding in the computer lab" },
  stem: { src: "/images/cbse/stem-robotics.jpg", alt: "Students presenting a robotics project" },
  maths: { src: "/images/cbse/maths-activity.jpg", alt: "Students working through a maths activity" },
} satisfies Record<string, SsPhoto>;

const P = SS_PHOTOS;

/** Every stream the design knows, in its order; a page shows those its branch has grades for. */
const ALL_STREAMS: SsStream[] = [
  {
    key: "mpc",
    short: "MPC",
    name: "Science · MPC",
    photo: P.scienceLab,
    core: "Mathematics, Physics, Chemistry",
    electives: "[CONFIRM ELECTIVES, e.g. Computer Science, Physical Education]",
    exams: "JEE Main, JEE Advanced, BITSAT",
    careers: "Engineering, architecture, computing and data science",
    previewExams: "JEE Main, JEE Advanced, BITSAT",
    codes: ["SCI"],
  },
  {
    key: "bipc",
    short: "BiPC",
    name: "Science · BiPC",
    photo: P.library,
    core: "Biology, Physics, Chemistry",
    electives: "[CONFIRM ELECTIVES, e.g. Psychology, Mathematics]",
    exams: "NEET, CUET and relevant university admissions",
    careers: "Medicine, biotechnology, pharmacy and life sciences",
    previewExams: "NEET, CUET",
    codes: ["SCI"],
  },
  {
    key: "commerce",
    short: "Commerce",
    name: "Commerce",
    photo: P.digital,
    core: "Accountancy, Business Studies, Economics",
    electives: "[CONFIRM ELECTIVES, e.g. Mathematics, Informatics Practices]",
    exams: "CUET, CA Foundation, IPMAT",
    careers: "Finance, accounting, business and management",
    previewExams: "CUET, CA Foundation, IPMAT",
    codes: ["COM"],
  },
  {
    key: "humanities",
    short: "Humanities",
    name: "Humanities",
    photo: P.seniors,
    core: "History, Political Science, Economics",
    electives: "[CONFIRM ELECTIVES, e.g. Psychology, Legal Studies, Fine Arts]",
    exams: "CUET, CLAT and design admissions",
    careers: "Law, public policy, design, media and communication and social sciences",
    previewExams: "CUET, CLAT, design entrance tests",
    codes: ["HUM"],
  },
];

/** The streams a branch offers: those with at least one Grade XI or XII class in its class master. */
export function branchStreams(page: Page): SsStream[] {
  const codes = new Set(CLASSES[page.school.slug].filter((c) => page.program.includesClass(c.className, c.kind)).map((c) => streamCode(c.className)));
  return ALL_STREAMS.filter((s) => s.codes.some((code) => codes.has(code)));
}

const NUMBER_WORDS = ["Zero", "One", "Two", "Three", "Four", "Five"];

export function buildSsContent(page: Page): SsContent {
  const { school } = page;
  const streams = branchStreams(page);
  const streamCount = NUMBER_WORDS[streams.length] ?? String(streams.length);
  const streamNames = streams.map((s) => s.short);
  const streamList = streamNames.length > 1 ? `${streamNames.slice(0, -1).join(", ")} or ${streamNames.at(-1)}` : streamNames[0];
  const visitHref = "#ss-visit";

  return {
    contact: { ...school.contact },
    topbar: { tagline: `${school.name} ·` },
    nav: {
      links: [
        { label: "Results", href: "#ss-results" },
        { label: "Streams", href: "#ss-streams" },
        { label: "JEE & NEET", href: "#ss-coaching" },
        { label: "Faculty", href: "#ss-faculty" },
        { label: "Careers", href: "#ss-careers" },
        { label: "Scholarships", href: "#ss-scholarship" },
      ],
      cta: "Book a visit",
    },
    streams,
    hero: {
      eyebrow: `CBSE Senior Secondary · Grades XI–XII · Admissions Open ${YEAR}`,
      titleLine1: "Your future",
      titleLine2: "starts in Grade 11.",
      body: `Choose ${streamList} at ${school.shortName}. Build strong CBSE foundations with subject specialists, competitive-exam preparation and career guidance, backed by 30+ years of Pallavi education.`,
      stats: [
        { value: String(streams.length), label: "streams" },
        { value: "30+", label: "years of Pallavi education" },
        { value: "Since 1994", label: "Pallavi Group of Schools" },
      ],
      slides: [
        { label: "Pallavi seniors", ...P.seniors },
        { label: "Science practicals", ...P.scienceLab },
        { label: "School library", ...P.library },
        { label: "Digital classrooms", ...P.digital },
        { label: "Senior classroom", ...P.classroom },
      ],
      form: {
        title: "Pick your stream",
        subtitle: "Get guidance on subjects, entrance examinations and the right pathway after Grade X.",
        subjects: "Subjects",
        exams: "Exams",
        button: "Get my stream guide",
      },
    },
    discover: {
      label: "Discover",
      links: [
        { label: "Results", href: "#ss-results" },
        { label: "Streams", href: "#ss-streams" },
        { label: "JEE and NEET", href: "#ss-coaching" },
        { label: "Careers", href: "#ss-careers" },
        { label: "Scholarships", href: "#ss-scholarship" },
        { label: "Visit", href: visitHref },
      ],
    },
    results: {
      eyebrow: "Results hall of fame",
      title: "Results that open doors.",
      intro: `${school.shortName} students have earned recognition in CBSE Board examinations and competitive pathways. [CONFIRM THE PATHWAYS TO NAME, e.g. IIT-JEE, NEET, CLAT, CA]`,
      stats: [
        { value: "[VERIFIED CBSE XII TOP SCORE]%", label: "Board topper, CBSE Class XII" },
        { value: "[VERIFIED JEE MAIN QUALIFIERS]", label: "JEE Main qualifiers" },
        { value: "[VERIFIED JEE ADVANCED QUALIFIERS]", label: "JEE Advanced qualifiers" },
        { value: "[VERIFIED NEET QUALIFIERS]", label: "NEET qualifiers" },
      ],
      toppersLabel: "Our toppers · [VERIFIED NUMBER] stories",
      photoTag: "Representative image",
      toppers: [
        { photo: { ...P.seniors, alt: "" }, name: "[Student name]", label: "Board topper · CBSE Class XII", stat: "[XX.X]%" },
        { photo: { ...P.scienceLab, alt: "" }, name: "[Student name]", label: "JEE Main", stat: "[99.X] %ile" },
        { photo: { ...P.classroom, alt: "" }, name: "[Student name]", label: "JEE Advanced", stat: "AIR [XXX]" },
        { photo: { ...P.library, alt: "" }, name: "[Student name]", label: "NEET", stat: "[XXX]/720" },
        { photo: { ...P.digital, alt: "" }, name: "[Student name]", label: "Board topper · Commerce", stat: "[XX.X]%" },
        { photo: { ...P.libraryActivity, alt: "" }, name: "[Student name]", label: "Board topper · Humanities", stat: "[XX.X]%" },
      ],
    },
    edge: {
      eyebrow: `The ${school.shortName} senior school edge`,
      title: "School, coaching and guidance. One campus.",
      intro: "CBSE academics, entrance preparation, subject enrichment and student wellbeing are supported within the school environment, reducing the need to coordinate separate learning arrangements.",
      items: [
        { tone: "green", icon: BookOpen, title: "Preparation within the school day", text: "JEE and NEET preparation alongside CBSE studies supports students pursuing engineering and medical pathways. [CONFIRM PROGRAMME DETAILS]" },
        { tone: "navy", icon: Users, title: "Specialist faculty", text: "Experienced subject specialists use projects, discussions, presentations and technology-enabled instruction to make senior concepts clear and applicable." },
        { tone: "red", icon: ChartLine, title: "Regular academic support", text: "Remedial sessions, regular assessments and individual attention help students identify and close learning gaps." },
        { tone: "gold", icon: HeartPulse, title: "Student wellbeing", text: "Counselling and mentoring support students through the pressure of Board and entrance examination years." },
      ],
      strip: [P.seniors, P.scienceLab, P.library, P.digital, P.classroom],
    },
    streamsSection: {
      eyebrow: "Stream offerings and career pathways",
      title: `${streamCount} streams. Many ways forward.`,
      intro: "Compare indicative subjects, entrance examinations and possible university pathways before choosing your Grade XI combination.",
      rows: { core: "Core subjects", electives: "Electives", exams: "Entrance exams", careers: "Career pathways" },
      guide: "Get the stream guide",
    },
    coaching: {
      eyebrow: "Integrated entrance coaching edge",
      title: "Prepare for JEE and NEET alongside school.",
      intro: "Subject understanding, examination strategy and performance reviews support senior secondary learners with competitive ambitions.",
      integrated: {
        badge: "Integrated JEE & NEET",
        badgeIcon: GraduationCap,
        grades: "Grades XI–XII",
        title: "Integrated JEE & NEET Programme",
        focusLabel: "Focus:",
        focus: "CBSE studies alongside structured engineering and medical entrance preparation.",
        items: [
          { icon: CalendarDays, title: "Planned academic preparation", text: "" },
          { icon: FlaskConical, title: "JEE Main, JEE Advanced and NEET focus", text: "" },
          { icon: ChartLine, title: "Practice and performance reviews", text: "" },
          { icon: Users, title: "Doubt clarification and personalised support", text: "" },
        ],
        partner: { label: "Partner", logo: "[Partner logo]", name: "[CONFIRMED COACHING PARTNER]" },
        closing: "Ideal for students aiming for IIT, NIT or medical colleges, without a separate coaching centre.",
      },
      foundation: {
        badge: "Built on: IIT Foundation",
        badgeIcon: Lightbulb,
        grades: "Grades VI–X",
        title: "Foundation and competitive readiness",
        focusLabel: "Focus:",
        focus: "Conceptual understanding, reasoning and examination exposure in the middle and secondary years, so students reach Grade XI ready for entrance preparation.",
        items: [
          { icon: BookOpen, title: "Maths and science foundations", text: "" },
          { icon: Compass, title: "Problem-solving", text: "" },
          { icon: Trophy, title: "Academic enrichment", text: "" },
          { icon: ChartLine, title: "Progress feedback", text: "" },
        ],
        stats: [
          { value: "[CONFIRMED WEEKLY COACHING HOURS]", label: "hours a week" },
          { value: "[CONFIRMED ANNUAL MOCK TEST COUNT]", label: "mock tests a year" },
        ],
      },
    },
    counsel: {
      eyebrow: `Grade XI admissions open ${YEAR}`,
      title: "Unsure which stream fits? Speak to a senior school counsellor.",
      body: `Discuss subject combinations, entrance examinations and career plans with the ${school.shortName} admissions team.`,
      primary: { label: "Book a counselling session", href: visitHref },
      secondary: { label: "Check scholarship eligibility", href: "#ss-scholarship" },
      photo: { ...P.classroom, alt: "" },
    },
    faculty: {
      eyebrow: "Faculty and mentorship ecosystem",
      title: "Experienced teachers. Guidance that stays with you.",
      intro: "Experienced teachers support core subjects and electives through theory and practical learning, with regular training that keeps subject expertise and classroom practice current.",
      stats: [
        { value: "[VERIFIED NUMBER]", label: "senior PGTs" },
        { value: "[VERIFIED AVERAGE]", label: "years’ experience" },
        { value: "[VERIFIED MENTOR RATIO]", label: "mentor ratio" },
      ],
      cards: [
        { icon: Users, title: "Personal academic guidance", text: "Remedial sessions and individual support help students work on specific needs." },
        { icon: CalendarDays, title: "Parent connect", text: "Parent–teacher meetings and appointment-based discussions encourage regular communication." },
        { icon: Lightbulb, title: "Learning beyond lectures", text: "Project work, practicals, discussions and interactive panels make concepts applicable." },
        { icon: HeartPulse, title: "Wellbeing support", text: "Counsellors and mentors support student wellbeing and a safe learning environment." },
      ],
      photoTag: "Representative image",
      teachers: [
        { photo: { ...P.seniors, alt: "" }, subject: "Physics · PGT", name: "[Teacher name]", meta: "[XX] years · [Qualification]" },
        { photo: { ...P.scienceLab, alt: "" }, subject: "Chemistry · PGT", name: "[Teacher name]", meta: "[XX] years · [Qualification]" },
        { photo: { ...P.maths, alt: "" }, subject: "Mathematics · PGT", name: "[Teacher name]", meta: "[XX] years · [Qualification]" },
        { photo: { ...P.digital, alt: "" }, subject: "Biology · PGT", name: "[Teacher name]", meta: "[XX] years · [Qualification]" },
      ],
    },
    careers: {
      eyebrow: "Career counselling and university pathways",
      title: "A careers cell for what comes after Grade XII.",
      body: "Career guidance helps learners explore higher education in India and abroad, from choosing a course to preparing applications. [CONFIRM COUNSELLING PARTNERS]",
      items: [
        { title: "Career counselling", text: "Individual guidance for course exploration, strengths, interests and long-term academic planning." },
        { title: "Entrance pathways", text: "Support in understanding university entrance routes including CUET, JEE, NEET, CLAT and IPMAT." },
        { title: "Overseas university exploration", text: "Guidance and counselling help students research international higher-education options." },
        { title: "Applications and next steps", text: "Students can seek guidance on shortlisting institutions, planning timelines and preparing for university applications." },
      ],
      photo: { src: P.seniors.src, alt: "Senior students in a classroom discussion" },
      pathwaysLabel: "Pathways we prepare for",
      pathways: ["IITs & NITs", "Medical colleges", "Central universities", "Law schools", "Design schools", "Overseas universities"],
    },
    labs: {
      eyebrow: "Senior labs and learning spaces",
      title: "Labs where theory meets practice.",
      intro: `Practical learning at ${school.shortName} is supported by science laboratories, computer and technology labs and library and activity spaces.`,
      swipe: "Swipe through the labs",
      labs: [
        { photo: { ...P.scienceLab, alt: "" }, title: "Science laboratories", text: "Practical investigations and experiments help students apply scientific principles." },
        { photo: { ...P.computerLab, alt: "" }, title: "Computer lab", text: "Hands-on coding and digital work build technical skills for every stream." },
        { photo: { ...P.stem, alt: "" }, title: "STEM and robotics", text: "Projects with sensors and robotics connect concepts with design and problem-solving." },
        { photo: { ...P.libraryActivity, alt: "" }, title: "Library and activity spaces", text: "Quiet reading, research and group work support independent senior study." },
      ],
    },
    scholarship: {
      eyebrow: "Merit scholarship details",
      title: "Your Grade X achievement, recognised.",
      body: `${school.shortName} recognises merit. Grade XI applicants can enquire about current scholarship eligibility and award terms. [CONFIRM SCHOLARSHIP AVAILABILITY]`,
      tiers: [
        { key: "platinum", name: "Platinum", waiver: "[CONFIRMED WAIVER / ELIGIBILITY]" },
        { key: "gold", name: "Gold", waiver: "[CONFIRMED WAIVER / ELIGIBILITY]" },
        { key: "silver", name: "Silver", waiver: "[CONFIRMED WAIVER / ELIGIBILITY]" },
      ],
      criteriaTitle: "Eligibility criteria",
      criteria: [
        { label: "Who can apply", text: "[CONFIRM BOARD ELIGIBILITY]" },
        { label: "Basis", text: "[CONFIRM GRADE X SCORE CALCULATION]" },
        { label: "Renewal", text: "[CONFIRM GRADE XII CONTINUATION CRITERIA]" },
        { label: "Special awards", text: "[CONFIRM SPORT AND OLYMPIAD AWARDS]" },
        { label: "Documents", text: "Grade X mark sheet (or predicted grades), ID proof and the application form." },
      ],
      checker: {
        eyebrow: "Eligibility checker",
        title: "What could you qualify for?",
        label: "Your Grade X percentage (or expected)",
        placeholder: "Enter your score",
        empty: "Enter your score",
        button: { label: "Talk to a counsellor", href: visitHref },
      },
    },
    talk: {
      eyebrow: "Talk to us",
      title: "Meet your senior school counsellor.",
      body: `Ask about streams, coaching, scholarships or career counselling, and plan a visit to ${school.shortName}.`,
      contacts: [
        { label: "Counsellor", value: "[CONFIRMED COUNSELLOR NAME]", text: "Senior school admissions counsellor" },
        { label: "Call", value: school.contact.phoneDisplay, href: school.contact.phoneHref, text: "Monday to Saturday, 9 am to 5 pm" },
        { label: "Campus", value: `${school.area}, ${school.city}`, text: school.contact.address },
      ],
      form: {
        title: "Book a campus visit",
        steps: { day: "Choose a day", time: "Choose a time", details: "3. Your details" },
        times: ["10:00 am", "12:00 pm", "3:00 pm"],
        button: "Confirm my visit",
        note: "Your details will be used by the admissions team to respond to your enquiry.",
      },
    },
    form: {
      labels: { parentName: "Parent’s name", studentName: "Student’s name", phone: "Parent’s mobile", classId: "Joining grade (XI / XII)", stream: "Stream" },
      placeholders: { parentName: "Full name", studentName: "Full name", phone: "10-digit mobile", classId: "Select grade" },
    },
    footer: {
      affiliation: school.affiliationNo ? `CBSE Affiliation No. ${school.affiliationNo}.` : "",
      legal: `© 2026 ${school.name}.`,
    },
  };
}
