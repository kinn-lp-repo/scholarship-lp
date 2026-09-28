/**
 * Starting copy for a CBSE landing page, built from the school facts.
 *
 * The section structure is the one from the Figma file "DPS Admission - CBSE"
 * (desktop 1440 / mobile 390 frames), the design every school's /cbse page
 * shares. The school's name, locality, contact details and affiliation are
 * filled in; every figure or claim that belongs to a specific branch is left
 * as a [bracketed] placeholder for the school to replace in its page file
 * (src/content/pages/<school>/cbse.ts).
 *
 * The other programmes (Cambridge, Early Years, Senior Secondary) have their
 * own designs and content shapes; see src/content/placeholder.ts until those
 * designs are built.
 *
 * Photos are looked up under /public/images/<school>/; a missing file shows
 * the design's tinted arch instead (see CbseArch).
 */
import {
  Ambulance,
  Award,
  BarChart3,
  Bot,
  BookOpen,
  Building2,
  Bus,
  Calendar,
  Cctv,
  Check,
  CircleDot,
  Drama,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Hospital,
  Layers,
  Leaf,
  Library,
  Mail,
  MapPin,
  Medal,
  MessageCircle,
  Microscope,
  Monitor,
  Music,
  Palette,
  Search,
  ShieldCheck,
  Star,
  Sun,
  Swords,
  Trees,
  Trophy,
  User,
  Users,
  Utensils,
  Waves,
} from "lucide-react";
import type { Page } from "./programs";
import type { ArchItem, CbseContent } from "./types";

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
  { grades: "Grades 1-2", title: "Foundational", text: "Reading, number sense and learning through play and stories." },
  { grades: "Grades 3-5", title: "Preparatory", text: "Projects, experiments and the first steps in coding and debate." },
  { grades: "Grades 6-8", title: "Middle", text: "Research, labs, robotics and role plays across subjects." },
  { grades: "Grades 9-10", title: "Secondary", text: "Board readiness, with [competitive-exam foundation] from Grade 9." },
];

/* ---- Builder ------------------------------------------------------------ */

export function buildCbseContent(page: Page): CbseContent {
  const { school, program } = page;
  const img = (file: string) => `/images/${school.slug}/${file}`;
  const affiliation = `CBSE Affiliation No. ${school.affiliationNo ?? "[XXXXXXX]"}`;

  const campusImages: ArchItem[] = [
    { src: img("students-classroom.jpg"), alt: "Students in a classroom", pill: "Students in a classroom", icon: Users },
    { src: img("science-lab.jpg"), alt: "Science lab", pill: "Science lab", icon: FlaskConical },
    { src: img("morning-assembly.jpg"), alt: "Morning assembly", pill: "Morning assembly", icon: Sun },
  ];

  return {
    contact: { ...school.contact },

    nav: { enquire: "Enquire now" },

    hero: {
      eyebrow: `${program.name} admissions open for ${YEAR}, ${program.gradesLabel}`,
      title: "Preparing children for life, not just for exams",
      body: `[XX] years of Pallavi teaching in ${school.area}, on a [XX]-acre campus built for labs, libraries and more than [XX] sports.`,
      stats: [
        { value: "[XX] years", label: `of ${school.shortName}` },
        { value: "[X,XXX]", label: "families trust us" },
        { value: "1:[XX]", label: "teacher to student" },
      ],
      form: {
        title: "Book your child's seat",
        subtitle: "Takes under a minute. A counsellor will call you back.",
      },
    },

    /* ---- Desktop frame ---- */

    campusGallery: {
      images: campusImages,
      aside: {
        title: `One school, ${program.gradesLabel}`,
        body: "A CBSE journey through all four NEP stages, on one campus.",
      },
    },

    gradeRuler: GRADE_RULER,

    trustDesktop: [
      { icon: Award, title: "CBSE affiliated", text: affiliation.replace("CBSE ", "") },
      { icon: Medal, title: "[Accreditation]", text: "[Quality standard or award]" },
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
    },

    facilityGallery: [
      { src: img("library.jpg"), alt: "Library", pill: "Library", icon: BookOpen },
      { src: img("robotics-lab.jpg"), alt: "Robotics and AI lab", pill: "Robotics and AI lab", icon: Bot },
      { src: img("campus-greens.jpg"), alt: "Campus greens", pill: "Campus greens", icon: Trees },
    ],

    pedagogy: {
      title: "Children here research, question and present. They don't just memorise.",
      body: "Our CBSE teaching is built on inquiry. Students look for evidence, argue ideas, and learn to present them with confidence.",
      image: { src: img("students-presenting.jpg"), alt: "Students presenting a project", pill: "Students presenting a project", icon: User },
      imageMobile: campusImages[0],
      stages: STAGES,
      featuresDesktop: [
        { icon: Microscope, title: "Research-based learning", text: "Students gather and validate evidence before they reach an answer." },
        { icon: BookOpen, title: "Project-based work", text: "Group projects end in presentations, building confidence and teamwork." },
        { icon: Drama, title: "Simulations and role plays", text: "Mock parliaments and simulations turn lessons into lived experience." },
        { icon: Users, title: "Teachers who keep learning", text: "Regular training from the Pallavi Group and CBSE, plus teacher exchange programmes." },
      ],
      featuresMobile: [
        { icon: Search, title: "Research-based learning", text: "Students gather and validate evidence before they reach an answer." },
        { icon: Drama, title: "Simulations and role plays", text: "Mock parliaments and simulations turn lessons into lived experience." },
        { icon: Layers, title: "Project-based work", text: "Group projects end in presentations, building confidence and communication alongside subject knowledge." },
        { icon: GraduationCap, title: "Teachers who keep learning", text: "Regular training from the Pallavi Group and CBSE keeps every classroom current." },
      ],
      programmes: {
        title: "Signature programmes",
        sub: `Unique to ${school.shortName}`,
        chips: ["[Programme 1]", "[Programme 2]", "[Programme 3]", "[Programme 4]", "[Programme 5]", "[Programme 6]"],
      },
    },

    sports: {
      number: "[XX]+",
      unit: "sports, coached by academies that play at the top level",
      intro: "Every child plays. Professional coaches from our partner academies run training on campus, so talent gets spotted early and trained properly.",
      list: "Cricket / Football / Basketball / Swimming / Skating / Tennis / Badminton / Athletics / Volleyball / Chess / [More]",
      academies: [
        { name: "[Academy 1]", role: "[Sport] coaching" },
        { name: "[Academy 2]", role: "[Sport] coaching" },
        { name: "[Academy 3]", role: "[Sport] coaching" },
        { name: "[Academy 4]", role: "[Sport] coaching" },
      ],
      gallery: [
        { src: img("cricket-nets.jpg"), alt: "Cricket nets", pill: "Cricket nets", icon: CircleDot },
        { src: img("swimming-pool.jpg"), alt: "Swimming pool", pill: "Swimming pool", icon: CircleDot },
        { src: img("skating-rink.jpg"), alt: "Skating rink", pill: "Skating rink", icon: CircleDot },
      ],
    },

    safety: {
      title: "[XX] buses, [XX] km of routes, and one control room watching over all of it",
      body: "You will always know where your child is, on campus and on the way home.",
      items: [
        { icon: Cctv, title: "24/7 CCTV and a monitored control room", text: "Cameras across campus, watched round the clock by a dedicated security team." },
        { icon: Ambulance, title: "Infirmary with a nurse on campus", text: "On-campus care all day, with a tie-up with [hospital] nearby for emergencies." },
        { icon: HeartPulse, title: "Health and wellness team", text: "Counsellors support students' emotional wellbeing, alongside POCSO-trained staff." },
        { icon: ShieldCheck, title: "Supervised campus", text: "Staff supervision in every block, controlled entry and trained attendants on every bus." },
      ],
      radiusLabel: "[XX] km radius",
      legend: [
        { icon: MapPin, label: "GPS on every bus" },
        { icon: Bus, label: "[XX] buses" },
        { icon: Hospital, label: "Near [hospital]" },
      ],
    },

    results: {
      number: "[XX]",
      suffix: "%",
      caption: "Class 10 CBSE pass rate, year after year",
      title: "Results that open doors after school",
      rows: [
        { label: "[XX]%", text: `School average, ${YEAR.replace("2027–28", "2025–26")}` },
        { label: "Top ranks", text: "[Boards, competitive exams and olympiads]" },
        { label: "[XX]", text: "students scored 90% and above" },
      ],
      students: Array.from({ length: 5 }, (_, i) => ({ initials: "[XX]", name: `[Student name ${i + 1}]`, sub: "[Class, year]", score: "[XX]%" })),
    },

    testimonials: {
      featured: {
        quote: "“[Featured parent quote about how the school has shaped their child.]”",
        avatar: "[P]",
        name: "[Parent name]",
        meta: "[Parent of a Grade X student]",
      },
      video: { src: img("parent-video-poster.jpg"), alt: "Parent video testimonial", caption: "Parent video testimonial, 2 min" },
      rating: { value: "[4.X]", source: "[000]+ reviews on Google" },
      more: [
        { quote: "“[Short parent quote.]”", by: "— [Parent name], Grade [X] parent" },
        { quote: "“[Short student quote.]”", by: "— [Student name], Grade [X]" },
      ],
    },

    steps: {
      title: "Four steps to admission",
      body: "Most families complete the process within two weeks.",
      items: [
        { icon: Mail, title: "Enquire", text: "Fill in the form or call us. A counsellor calls you back within one working day." },
        { icon: Calendar, title: "Visit the campus", text: "Tour classrooms, labs and grounds with your child on a day that suits you." },
        { icon: MessageCircle, title: "Interaction", text: "A friendly conversation with your child and a short, age-appropriate assessment." },
        { icon: Check, title: "Confirm admission", text: "Submit documents and fees. We share the joining kit and your bus route." },
      ],
    },

    ctaDesktop: {
      title: `Admissions for ${YEAR} are open. Let's talk.`,
      body: "Send an enquiry, or reach the admissions desk directly by phone.",
      call: `Call ${school.contact.phoneDisplay}`,
      form: { title: `Enquire for ${program.gradesLabel}`, subtitle: "Fill in your details and we will call you back." },
    },

    footer: {
      text: `${affiliation}. © 2026 ${school.name}.`,
    },

    /* ---- Mobile frame ---- */

    mobileGallery: [campusImages[0], campusImages[1]],

    trustMobile: [
      { icon: Award, title: "CBSE affiliated", text: affiliation.replace("CBSE ", "") },
      { icon: Medal, title: "[Accreditation]", text: "[Quality standard or award]" },
      { icon: Trophy, title: "[Ranking or award]", text: "[Who awarded it, which year]" },
      { icon: Leaf, title: "[Campus award]", text: "[Green or safety certification]" },
      { icon: Globe, title: "Pallavi Group of Schools", text: "[XX] campuses across Hyderabad" },
      { icon: Star, title: "[Recognition]", text: "[Recognised by]" },
    ],

    campusMobile: {
      title: "A campus built for every kind of learner.",
      body: `[XX] acres in ${school.area} with labs, libraries, performance spaces and more than [XX] sports facilities.`,
      image: { src: img("main-building.jpg"), alt: "Main building", pill: "Main building", icon: Building2 },
      items: [
        { icon: BookOpen, title: "Library and reading centre", text: "Quiet study spaces, a large reading collection and desks for independent research." },
        { icon: Bot, title: "Robotics, AI and STEM labs", text: "A tinkering lab and innovation centre, plus maths, physics, chemistry and computer labs." },
        { icon: Music, title: "Arts and performance", text: "Dedicated studios for music, dance, drama and visual arts, with a stage for performances." },
        { icon: Utensils, title: "Dining and nutrition", text: "A hygienic kitchen serving balanced meals in a supervised dining hall." },
      ],
    },

    sportsMobile: {
      title: "More than [XX] sports. Coached to compete.",
      body: `From swimming and cricket to athletics and chess, every child finds their sport on our ${school.area} campus.`,
      gallery: [
        { src: img("swimming-pool.jpg"), alt: "Swimming", pill: "Swimming", icon: Waves },
        { src: img("cricket-nets.jpg"), alt: "Cricket", pill: "Cricket", icon: CircleDot },
        { src: img("fencing.jpg"), alt: "Fencing", pill: "Fencing", icon: Swords },
      ],
      chips: ["Swimming", "Cricket", "Football", "Basketball", "Badminton", "Skating", "Athletics", "Volleyball", "Chess", "Table Tennis", "Yoga", "[More]"],
    },

    safetyMobile: {
      title: "Safe travel and a watched campus, every day.",
      body: "GPS-tracked buses, CCTV across campus, trained attendants and a dedicated security team mean you always know your child is safe.",
      items: [
        { icon: Bus, title: "GPS-tracked fleet", text: `Live bus tracking shared with parents. Routes cover ${school.area} and the surrounding areas.` },
        { icon: Cctv, title: "CCTV across campus", text: "Classrooms, corridors, entry points and grounds covered 24 hours a day." },
        { icon: ShieldCheck, title: "Trained attendants", text: "Every bus has a trained attendant from boarding to drop. First-aid certified." },
        { icon: MapPin, title: "Campus location", text: `${school.name}, ${school.contact.address}.` },
      ],
      mapCta: "View on Google Maps",
    },

    resultsMobile: {
      title: `Where ${school.shortName} students go after Grade 10.`,
      body: "Our alumni are in engineering, medicine, design and the arts. Every path is represented.",
      tiles: [
        { value: "[XX]%", label: "[Headline result 1]" },
        { value: "[XX]", label: "[Headline result 2]" },
        { value: "[XX]", label: "[Headline result 3]" },
        { value: "[XX]%", label: "[Headline result 4]" },
      ],
      items: [
        { icon: GraduationCap, title: "[Competitive-exam foundation]", text: "[Integrated coaching partner and the grade it begins in.]" },
        { icon: BarChart3, title: "Regular assessments and feedback", text: "Regular progress reports and parent-teacher meetings keep families informed throughout the year." },
        { icon: HeartHandshake, title: "Counselling and career guidance", text: "Dedicated counsellors help students discover strengths and chart their path." },
      ],
    },

    testimonialsMobile: {
      title: `What ${school.shortName} families say.`,
      body: `[X,XXX] families across ${school.city} trust us with their children's education.`,
      cards: [
        { quote: "\"[Parent testimonial 1]\"", name: "[Parent name 1]", meta: "Parent, Grade [X] student" },
        { quote: "\"[Parent testimonial 2]\"", name: "[Parent name 2]", meta: "Parent, Grade [X] student" },
        { quote: "\"[Parent testimonial 3]\"", name: "[Parent name 3]", meta: "Parent, Grade [X] student" },
      ],
    },

    ctaMobile: {
      title: `Admissions for ${YEAR} are open now.`,
      body: "Seats fill quickly. Submit your enquiry today and we will call you back within one working day.",
      button: "Book your child's seat",
      copyright: `© 2026 ${school.name}`,
      privacy: "Privacy Policy",
    },

    stickyBar: { call: "Call", enquire: "Enquire" },
  };
}
