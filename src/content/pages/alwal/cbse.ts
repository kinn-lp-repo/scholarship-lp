/**
 * Copy for Pallavi Model School, Alwal · CBSE (/alwal/cbse).
 *
 * From content/PMS Alwal CBSE.md (Grades I–X, admissions 2027–28), fitted to
 * the CBSE design's sections without changing the layout:
 *
 *   §1 hero                      → hero (the long H1 is split: the claim is the heading, "At PMS Alwal,
 *                                  both are part of the plan" opens the body; highlights → the three stats)
 *   §2 form                      → book (heading, subheading, badge; the form's fields are the design's)
 *   §3 trust strip               → trust (four recognitions plus the CBSE affiliation)
 *   §4 campus (5 cards)          → campus block: four cards; "Sports facilities" moves to the sports section
 *   §5 academics                 → academics block stages and features; the grade ruler's stage labels
 *   §6 signature programmes      → the optional band after the results (eyebrow, title, body, 4 cards,
 *                                  3 photos, two buttons) and the chips under the academics block
 *   §7 sports                    → sports
 *   §8 safety + §10 partnership + §11 location
 *                                → safety: cards from §8; the body carries the parent-partnership
 *                                  practices and the location line; the map legend names the areas
 *   §9 results                   → results (the 100% figure as the brief gives it; verify the year before launch)
 *   §10 testimonials             → left out: no approved parent reviews came with the brief
 *   §12 steps, §13 CTA, §14 meta → steps, cta, meta
 *
 * Contact details come from src/content/schools.ts (the group's contact
 * sheet); the brief says to use the admissions office's current details.
 *
 * Photos: /public/images/alwal/cbse/<file>, named below; the design's mint
 * placeholder shows until a file is added.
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
  Crosshair,
  Flag,
  FlaskConical,
  HeartPulse,
  Library,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  MessagesSquare,
  Monitor,
  Puzzle,
  ShieldCheck,
  Target,
  Trophy,
  Users,
  Waves,
} from "lucide-react";
import type { CbseContent } from "@/content/types";
import { buildCbseContent } from "@/content/template";
import { requirePage } from "@/content/programs";

const page = requirePage("alwal", "cbse");
const base = buildCbseContent(page);
const img = (file: string) => `/images/alwal/cbse/${file}`;

export default {
  ...base,

  meta: {
    title: "PMS Alwal | CBSE Grades I–X Admissions 2027–28",
    description: "Pallavi Model School, Alwal offers CBSE Grades I–X with strong academics, practical learning, sports and student support. Admissions 2027–28.",
  },

  hero: {
    eyebrow: "CBSE | Grades I–X | Admissions open 2027–28",
    titlePlain: "Strong academics and future-ready skills, ",
    titleAccent: "in the same school day.",
    body: "At PMS Alwal, both are part of the plan: concept-based CBSE learning, personalised mentoring, EduKnox AI and Robotics, LogIQids, NCC, student leadership and active sports participation.",
    primary: "Enquire now",
    stats: [
      { value: "Grades I–X", label: "CBSE, admissions 2027–28" },
      { value: "100%", label: "CBSE board pass percentage" },
      { value: "1:30", label: "approx. student–teacher ratio" },
    ],
    slides: [
      { src: img("classroom.jpg"), alt: "Students at a smart board in a PMS Alwal classroom", tag: "Academics with practical application", title: "Digital classrooms with smart boards" },
      { src: img("science-lab.jpg"), alt: "Students in the science laboratory", tag: "Academics with practical application", title: "Physics, Chemistry, Biology and computer labs" },
      { src: img("ncc.jpg"), alt: "NCC cadets on parade", tag: "Sports, creativity and student leadership", title: "NCC, clubs and student representatives" },
      { src: img("cricket.jpg"), alt: "Students at cricket practice", tag: "Sports, creativity and student leadership", title: "Cricket, football, swimming and eight more sports" },
      { src: img("mentoring.jpg"), alt: "A teacher working with a small group of students", tag: "Caring teachers and personalised support", title: "Individualised mentoring and support classes" },
      { src: img("library.jpg"), alt: "Students in the library", tag: "Caring teachers and personalised support", title: "Library, STEM projects and innovation" },
    ],
  },

  book: {
    title: "Plan your child’s next school year",
    subtitle: "PMS Alwal | CBSE Grades I–X | 2027–28. Share your details and our admissions team will call you back.",
    badge: "Admissions open 2027–28",
  },

  // The brief's four academic stages, shortened to fit the ruler's bands.
  gradeRuler: {
    ...base.gradeRuler,
    stages: [
      { label: "Foundations", span: 2 },
      { label: "Concepts", span: 3 },
      { label: "Apply", span: 3 },
      { label: "Prepare", span: 2 },
    ],
  },

  trust: [
    { icon: BadgeCheck, title: "CBSE affiliated", text: `Affiliation No. ${page.school.affiliationNo}` },
    { icon: Award, title: "100% board pass", text: "CBSE board pass percentage" },
    { icon: Trophy, title: "Olympiad ranks", text: "National and international, in Mathematics and Science" },
    { icon: FlaskConical, title: "CBSE exhibitions", text: "Aryabhatta Ganit Challenge, Science Exhibition and Skill Expo" },
    { icon: Users, title: "1:30 ratio", text: "Approximate student–teacher ratio" },
  ],

  acres: {
    number: "1:30",
    unit: "approx. student–teacher ratio",
    title: "The right spaces for the way children learn.",
    body: "From focused classroom work to hands-on discovery and active participation, every facility at PMS Alwal has a purpose: smart boards in the classrooms, Physics, Chemistry and Biology laboratories, computer labs, a well-equipped library and grounds for eleven sports.",
    items: [
      { icon: Monitor, title: "Digital classrooms", text: "Smart boards in classrooms for interactive, technology-enabled lessons." },
      { icon: FlaskConical, title: "Science and computer labs", text: "Physics, Chemistry and Biology laboratories and computer labs." },
      { icon: Library, title: "Library and innovation", text: "A well-equipped library and opportunities for STEM projects and innovation." },
      { icon: Megaphone, title: "Student leadership", text: "Platforms for NCC, clubs, student representatives and community initiatives." },
    ],
    gallery: [
      { src: img("classroom.jpg"), alt: "A digital classroom with a smart board", pill: "Digital classrooms", icon: Monitor },
      { src: img("science-lab.jpg"), alt: "Students in the science laboratory", pill: "Science labs", icon: FlaskConical },
      { src: img("library.jpg"), alt: "Students reading in the library", pill: "Library", icon: Library },
    ],
  },

  pedagogy: {
    title: "Learning that grows with every grade.",
    body: "CBSE Grades I–X with age-appropriate academic expectations, practical learning and progressive independence.",
    image: { src: img("concept-learning.jpg"), alt: "Students working through a hands-on activity with their teacher", pill: "Concept-based learning", icon: Lightbulb },
    stages: [
      { grades: "Grades 1–2", title: "Build foundations", text: "Literacy, numeracy, communication and confident classroom participation." },
      { grades: "Grades 3–5", title: "Strengthen concepts", text: "Projects, collaboration and practical activities deepen understanding." },
      { grades: "Grades 6–8", title: "Apply learning", text: "Inquiry, interdisciplinary tasks, critical thinking and independent problem-solving." },
      { grades: "Grades 9–10", title: "Prepare with purpose", text: "Structured CBSE subject learning, assessments and board-examination readiness." },
    ],
    features: [
      { icon: Lightbulb, title: "Concept-based learning", text: "Competency-focused teaching connects concepts to practical application." },
      { icon: ClipboardList, title: "Assessment and mentoring", text: "Continuous assessment, gap analysis, additional support classes and individualised mentoring." },
      { icon: MessagesSquare, title: "Critical thinking", text: "Presentations, debates, projects and competitions build analytical and communication skills." },
      { icon: Users, title: "Faculty development", text: "Subject-specific CBSE training, Friday workshops and collaborative departmental reviews." },
    ],
    programmes: {
      title: "Signature programmes",
      sub: "Practical, creative and analytical experiences that complement the CBSE curriculum.",
      chips: ["EduKnox AI and Robotics", "LogIQids", "NCC", "MUN", "TED-style talks", "Ideathon", "Inspire MANAK", "PM Prerana"],
    },
  },

  sports: {
    number: "11",
    title: "sports on offer. Every child deserves a chance to participate.",
    intro: "Cricket, football, volleyball, pickleball, basketball, kho-kho, swimming, skating, table tennis, chess and carrom. Students take part in house, inter-school and CBSE cluster competitions.",
    list: ["Cricket", "Football", "Volleyball", "Pickleball", "Basketball", "Kho-kho", "Swimming", "Skating", "Table tennis", "Chess", "Carrom"],
    academies: [
      { name: "Sports practice", role: "Coaching across eleven sports" },
      { name: "Teamwork", role: "House and inter-school events" },
      { name: "Fitness and participation", role: "Every child gets a turn" },
      { name: "CBSE clusters", role: "Competition at cluster level" },
    ],
    gallery: [
      { src: img("cricket.jpg"), alt: "Students at cricket practice", pill: "Sports practice", icon: Trophy },
      { src: img("football.jpg"), alt: "Students playing football", pill: "Teamwork", icon: Users },
      { src: img("swimming.jpg"), alt: "Students in the swimming pool", pill: "Fitness and participation", icon: Waves },
    ],
  },

  safety: {
    title: "A safe place to learn, speak up and grow.",
    body: "A caring school culture is supported by clear safety practices and student guidance. Parents stay involved through regular PTMs, academic progress updates, parent workshops and orientations, monthly class-teacher calls and coordinator follow-up calls. The school is in Alwal, Secunderabad, with road connections towards Kompally, Suchitra, Yapral and Sainikpuri.",
    items: [
      { icon: Cctv, title: "Campus monitoring", text: "24×7 CCTV surveillance, fire safety equipment and a medical room." },
      { icon: Bus, title: "School transport", text: "GPS-tracked school buses. Confirm the current route and stop availability with admissions." },
      { icon: ShieldCheck, title: "Student protection", text: "Discipline, POCSO and anti-bullying committees." },
      { icon: HeartPulse, title: "Well-being", text: "Wellness counsellors, student educators, health check-ups and supportive staff." },
    ],
    radiusLabel: "Alwal, Secunderabad",
    legend: [
      { icon: Target, iconMobile: Crosshair, label: "Road connections towards Kompally, Suchitra, Yapral and Sainikpuri", labelMobile: "Kompally, Suchitra, Yapral, Sainikpuri" },
      { icon: Bus, iconMobile: Bus, label: "GPS-tracked school buses", labelMobile: "GPS-tracked buses" },
      { icon: MapPin, iconMobile: MapPin, label: "Confirm bus routes and stops with admissions", labelMobile: "Confirm stops with admissions" },
    ],
  },

  results: {
    number: "100%",
    caption: "CBSE board pass percentage, as reported by the school.",
    title: "Progress you can see. Opportunities they can use.",
    rows: [
      { label: "Olympiads", text: "National and international Mathematics and Science Olympiad ranks" },
      { label: "Aryabhatta", text: "Participation in the Aryabhatta Ganit Challenge" },
      { label: "CBSE events", text: "CBSE Science Exhibition and Skill Expo" },
    ],
    // No named student scorecards: the brief asks for figures and years to be verified before launch.
  },

  // The brief allows approved parent reviews only and none came with it; the section stays off until they do.
  testimonials: undefined,

  // Signature programmes and future skills (brief §6), in the design's optional band after the results.
  boarding: {
    eyebrow: "Signature programmes and future skills",
    title: "Opportunities that build skills beyond textbooks.",
    body: "Practical, creative and analytical experiences that complement the CBSE curriculum.",
    enquire: "Enquire now",
    explore: "Book a campus visit",
    photos: [
      { src: img("robotics.jpg"), alt: "Students at an EduKnox robotics session", pill: "EduKnox", icon: Bot },
      { src: img("ncc.jpg"), alt: "NCC cadets at the school", pill: "NCC", icon: Flag },
      { src: img("innovation.jpg"), alt: "Students presenting a project", pill: "Student innovation", icon: Lightbulb },
    ],
    cards: [
      { icon: Bot, title: "EduKnox", text: "AI, robotics and future-skills learning." },
      { icon: Puzzle, title: "LogIQids", text: "Logical reasoning, critical thinking and problem-solving." },
      { icon: Flag, title: "NCC", text: "Discipline, leadership, social initiatives and certificate pathways, including Certificate B." },
      { icon: Lightbulb, title: "Student innovation", text: "MUN, TED-style talks, Ideathon, Inspire MANAK, PM Prerana and entrepreneurial activities." },
    ],
  },

  steps: {
    title: "Four steps to get started",
    body: "Our admissions team will guide you through the enquiry and admission process for Grades I–X.",
    items: [
      { icon: Mail, title: "Enquire", text: "Share your child’s grade and contact details." },
      { icon: CalendarDays, title: "Visit", text: "Explore the campus and speak with the admissions team." },
      { icon: MessagesSquare, title: "Interact", text: "Understand the applicable grade-level admission process." },
      { icon: Check, title: "Confirm", text: "Complete the required documents and formalities." },
    ],
  },

  cta: {
    title: "Come see what learning looks like at PMS Alwal.",
    body: "CBSE Grades I–X | Admissions 2027–28. Enquire about academics, activities and the school day.",
    call: `Call ${page.school.contact.phoneDisplay}`,
    form: { title: "Request a callback", subtitle: "Fill in your details and our admissions team will call you back." },
  },
} satisfies CbseContent;
