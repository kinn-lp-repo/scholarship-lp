/**
 * Starting copy for a CBSE landing page, built from the school facts.
 *
 * The section structure is the one from the Figma file "Landing Pages - DPS &
 * PGOS - 1-10 CBSE/ Cambridge" (desktop 1440 / mobile 390 frames, same copy and
 * order), the design every school's /cbse page shares. The school's name,
 * locality, contact details and affiliation are filled in; every figure or
 * claim that belongs to a specific branch is left as a [bracketed] placeholder
 * for the school to replace in its page file (src/content/pages/<school>/cbse.ts).
 *
 * The design's optional Boarding and IIT Foundation / Integrated JEE & NEET
 * sections are left out: no branch has a residential facility, and the
 * programmes are not confirmed. A page can add `boarding` / `competitive`.
 * Testimonials are included here with [bracketed] quotes; a page whose brief
 * has no approved parent reviews yet sets `testimonials: undefined` (Keesara,
 * Boduppal) and the section stays off.
 *
 * The other programmes have their own designs and content shapes: Cambridge
 * International in src/content/template-cie.ts; Early Years and Senior
 * Secondary in src/content/placeholder.ts until those designs are built.
 *
 * Photos are looked up under /public/images/<school>/cbse/; a missing file
 * shows the design's mint placeholder instead (see CbsePhoto).
 */
import {
  Award,
  BadgeCheck,
  Bot,
  Bus,
  CalendarDays,
  Cctv,
  Check,
  ClipboardList,
  Cross,
  Crosshair,
  Drama,
  FlaskConical,
  Globe,
  HeartPulse,
  Image as ImageIcon,
  Leaf,
  Library,
  Mail,
  MapPin,
  MessagesSquare,
  Microscope,
  Monitor,
  Palette,
  ShieldCheck,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import type { Page } from "./programs";
import type { CbseContent } from "./types";

const YEAR = "2027–28";

/* ---- CBSE pieces --------------------------------------------------------- */

const GRADE_RULER: CbseContent["gradeRuler"] = {
  grades: ["Grade 1", "2", "3", "4", "5", "6", "7", "8", "9", "Grade 10"],
  stages: [
    { label: "Foundational", span: 2 },
    { label: "Preparatory", span: 3 },
    { label: "Middle", span: 3 },
    { label: "Secondary", span: 2 },
  ],
};

const STAGES: CbseContent["pedagogy"]["stages"] = [
  { grades: "Grades 1–2", title: "Foundational", text: "Reading, number sense and learning through play and stories." },
  { grades: "Grades 3–5", title: "Preparatory", text: "Projects, experiments and the first steps in coding and debate." },
  { grades: "Grades 6–8", title: "Middle", text: "Research, labs, robotics and role plays across subjects." },
  { grades: "Grades 9–10", title: "Secondary", text: "Board readiness, with [competitive-exam foundation] from Grade 9." },
];

/* ---- Builder ------------------------------------------------------------ */

export function buildCbseContent(page: Page): CbseContent {
  const { school, program } = page;
  const img = (file: string) => `/images/${school.slug}/cbse/${file}`;
  // Tirumalagiri and Sagar Road have no CBSE affiliation: their trust bar and footer leave it out.
  const affiliationNo = school.affiliationNo;
  const digits = school.contact.phoneHref.replace(/\D/g, "");

  return {
    contact: {
      ...school.contact,
      /* The mobile bar's WhatsApp cell; assumed to be the admissions mobile. */
      whatsappHref: `https://wa.me/${digits}`,
    },

    nav: { enquire: "Enquire now" },

    hero: {
      eyebrow: `${program.name} admissions open for ${YEAR}, ${program.gradesLabel}`,
      titlePlain: "Preparing children for life, ",
      titleAccent: "not just for exams.",
      body: `[XX] years of Pallavi teaching in ${school.area}, on a [XX]-acre campus built for labs, libraries and more than [XX] sports.`,
      primary: "Book a campus visit",
      stats: [
        { value: "[XX] years", label: `of ${school.shortName}` },
        { value: "[X,XXX]", label: "families trust us" },
        { value: "1:[XX]", label: "teacher to student" },
      ],
      slides: [
        { src: img("classroom.jpg"), alt: `Students in a ${school.shortName} classroom`, tag: "Learning", title: "Classrooms built for questions" },
        { src: img("science-lab.jpg"), alt: "Students in the science lab", tag: "Labs", title: "Robotics, AI and STEM labs" },
        { src: img("library.jpg"), alt: "Students reading in the library", tag: "Library", title: "A well-stocked library" },
        { src: img("football.jpg"), alt: "Students on the sports ground", tag: "Sports", title: "More than [XX] sports" },
        { src: img("swimming.jpg"), alt: "Students at sport", tag: "Sports", title: "Coached to compete" },
        { src: img("campus.jpg"), alt: `The ${school.shortName} campus`, tag: "Campus life", title: `A campus in ${school.area}` },
      ],
    },

    book: {
      title: "Book your child's seat",
      subtitle: "Takes under a minute. A counsellor will call you back within one working day.",
      badge: `Limited seats in ${program.gradesLabel}`,
    },

    form: { location: school.shortName },

    gradeRuler: GRADE_RULER,

    trust: [
      affiliationNo
        ? { icon: BadgeCheck, title: "CBSE affiliated", text: `Affiliation No. ${affiliationNo}` }
        : { icon: BadgeCheck, title: "Since 1994", text: "Part of the Pallavi Group" },
      { icon: Award, title: "[Accreditation]", text: "[Quality standard or award]" },
      { icon: Trophy, title: "[Ranking or award]", text: "[Who awarded it, which year]" },
      { icon: Leaf, title: "[Campus award]", text: "[Green or safety certification]" },
      { icon: Globe, title: "Pallavi Group of Schools", text: "[XX] campuses across Hyderabad" },
    ],

    acres: {
      number: "[XX]",
      unit: "acres",
      title: `A campus in ${school.area}, with room to grow`,
      body: `Green, clean and walkable, with the facilities children need and a short commute for families across ${school.city}.`,
      items: [
        { icon: Library, title: "A well-stocked library", text: "Quiet study spaces, a large reading collection and desks for independent research." },
        { icon: Bot, title: "Robotics, AI and STEM labs", text: "A tinkering lab and innovation centre, plus maths, physics, chemistry and computer labs." },
        { icon: Monitor, title: "Interactive panels in every classroom", text: "Lessons come alive with visual, hands-on content, not just the textbook." },
        { icon: Palette, title: "Studios for the arts", text: "Dedicated rooms for art, music and dance, and a stage for performances." },
      ],
      gallery: [
        { src: img("library.jpg"), alt: "Students reading in the library", pill: "Library", icon: Library },
        { src: img("science-lab.jpg"), alt: "Students in the science lab", pill: "Science labs", icon: FlaskConical },
        { src: img("campus-greens.jpg"), alt: "Campus greens", pill: "Campus greens", icon: Leaf },
      ],
    },

    pedagogy: {
      title: "Children here research, question and present. They don't just memorise.",
      body: "Our CBSE teaching is built on inquiry. Students look for evidence, argue ideas, and learn to present them with confidence.",
      image: { src: img("small-groups.jpg"), alt: "A teacher working with a small group of students", pill: "Learning in small groups", icon: Users },
      stages: STAGES,
      features: [
        { icon: Microscope, title: "Research-based learning", text: "Students gather and validate evidence before they reach an answer." },
        { icon: Drama, title: "Simulations and role plays", text: "Mock parliaments and simulations turn lessons into lived experience." },
        { icon: ClipboardList, title: "Project-based work", text: "Group projects end in presentations, building confidence and teamwork." },
        { icon: Users, title: "Teachers who keep learning", text: "Regular training from the Pallavi Group and CBSE, plus teacher exchange programmes." },
      ],
      programmes: {
        title: "Signature programmes",
        sub: `Unique to ${school.shortName}`,
        chips: ["[Programme 1]", "[Programme 2]", "[Programme 3]", "[Programme 4]", "[Programme 5]", "[Programme 6]"],
      },
    },

    sports: {
      number: "[XX]+",
      title: "sports, coached by academies that play at the top level",
      intro: "Every child plays. Professional coaches from our partner academies run training on campus, so talent gets spotted early and trained properly, from Grade 1 up.",
      list: ["Cricket", "Football", "Basketball", "Swimming", "Skating", "Tennis", "Badminton", "Athletics", "Volleyball", "Chess", "[More]"],
      academies: [
        { name: "[Academy 1]", role: "[Sport] coaching" },
        { name: "[Academy 2]", role: "[Sport] coaching" },
        { name: "[Academy 3]", role: "[Sport] coaching" },
        { name: "[Academy 4]", role: "[Sport] coaching" },
      ],
      gallery: [
        { src: img("football.jpg"), alt: "Football", pill: "[Sport 1]", icon: ImageIcon },
        { src: img("swimming.jpg"), alt: "Swimming pool", pill: "[Sport 2]", icon: ImageIcon },
        { src: img("sport-3.jpg"), alt: "Sport", pill: "[Sport 3]", icon: ImageIcon },
      ],
    },

    safety: {
      title: "[XX] buses, [XX] km of routes, and one control room watching over all of it",
      body: "You will always know where your child is, on campus and on the way home.",
      items: [
        { icon: Cctv, title: "24/7 CCTV and a monitored control room", text: "Cameras across campus, watched round the clock by a dedicated security team." },
        { icon: Cross, title: "Infirmary with a nurse on campus", text: "On-campus care all day, with a tie-up with [hospital] nearby for emergencies." },
        { icon: HeartPulse, title: "Health and wellness team", text: "Counsellors support students' emotional wellbeing, alongside POCSO-trained staff." },
        { icon: ShieldCheck, title: "Supervised campus", text: "Staff supervision in every block, controlled entry and trained attendants on every bus." },
      ],
      radiusLabel: "[XX] km radius",
      legend: [
        { icon: Target, iconMobile: Crosshair, label: "[XX] km radius GPS on every bus", labelMobile: "GPS on every bus" },
        { icon: Bus, iconMobile: Bus, label: "[XX] buses", labelMobile: "[XX] buses" },
        { icon: MapPin, iconMobile: MapPin, label: "Near [hospital]", labelMobile: "Near [hospital]" },
      ],
    },

    results: {
      number: "[XX]%",
      caption: "Class 10 CBSE pass rate, year after year",
      title: "Results that open doors after school",
      rows: [
        { label: "[XX]%", text: "Class 10 school average, 2025–26" },
        { label: "Top ranks", text: "[Boards, competitive exams and olympiads]" },
        { label: "[XX]", text: "students scored 90% and above" },
      ],
      students: Array.from({ length: 5 }, () => ({ name: "[Student name]", sub: "Class 10, 2025–26", score: "[XX]%" })),
    },

    testimonials: {
      featured: {
        quote: "“[Featured parent quote about how the school has shaped their child.]”",
        name: "[Parent name]",
        meta: "[Parent of a Grade X student]",
      },
      video: { poster: img("parent-video-poster.jpg"), alt: "Parent video testimonial", caption: "Parent video testimonial, 2 min" },
      more: [
        { quote: "“[Short parent quote.]”", by: "[Parent name], Grade [X] parent" },
        { quote: "“[Short student quote.]”", by: "[Student name], Grade [X]" },
      ],
    },

    steps: {
      title: "Four steps to admission",
      body: "Most families complete the process within two weeks.",
      items: [
        { icon: Mail, title: "Enquire", text: "Fill in the form or call us. A counsellor calls you back within one working day." },
        { icon: CalendarDays, title: "Visit the campus", text: "Tour classrooms, labs and grounds with your child on a day that suits you." },
        { icon: MessagesSquare, title: "Interaction", text: "A friendly conversation with your child and a short, age-appropriate assessment." },
        { icon: Check, title: "Confirm admission", text: "Submit documents and fees. We share the joining kit and your bus route." },
      ],
    },

    cta: {
      title: `Admissions for ${YEAR} are open. Let's talk.`,
      body: "Send an enquiry, or reach the admissions desk directly by phone.",
      call: `Call ${school.contact.phoneDisplay}`,
      form: { title: `Enquire for ${program.gradesLabel}`, subtitle: "Fill in your details and we will call you back." },
    },

    footer: {
      text: `${affiliationNo ? `CBSE Affiliation No. ${affiliationNo}. ` : ""}© 2026 ${school.name}.`,
    },

    stickyBar: { call: "Call", whatsapp: "WhatsApp", enquire: "Enquire" },
  };
}
