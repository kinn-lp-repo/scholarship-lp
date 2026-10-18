/**
 * Copy for Pallavi International School, Thumukunta · CBSE (/thumukunta/cbse).
 *
 * From content/PIS Thumukunta CBSE.md (Grades I–VIII, admissions 2027–28),
 * fitted to the CBSE design's sections without changing the layout:
 *
 *   §1 hero                      → hero (the three slider captions are the three stats and the slide tags)
 *   §2 form                      → book (heading, subheading, badge; the form's fields are the design's)
 *   §3 trust strip               → trust (four highlights plus the CBSE affiliation)
 *   §4 campus (5 cards)          → campus block: four cards; "Sports & Swimming" moves to the sports section
 *   §5 academics                 → academics block: three stages (Grades I–III, IV–V, VI–VIII) and four
 *                                  features; the grade ruler runs Grade 1 to Grade 8 with the same stages
 *   §6 signature programmes (5)  → the optional band after the results (4 cards: EduKnox, Eduten, Clay and
 *                                  flute, Acharya Academy); "Leadership & Communication" joins the chips
 *   §7 sports                    → sports
 *   §8 safety + §10 partnership + §11 location
 *                                → safety: the §8 list split into four cards; the body carries the
 *                                  parent-partnership practices and the location line; the map legend
 *                                  carries the five routes and the bus safety kit
 *   §9 results                   → results: participation items only (the brief claims no percentages or medals)
 *   §10 testimonials             → left out: no approved parent reviews came with the brief
 *   §12 steps, §13 CTA, §14 meta → steps, cta, meta
 *   §14 FAQ                      → left out: the CBSE design has no FAQ section
 *
 * Contact details come from src/content/schools.ts (the group's contact
 * sheet). The brief's email is admissions_thumukunta@pallaviinternationalschool.com;
 * the sheet has admissions_shamirpet@pallavimodelschools.org, kept until the
 * school confirms. The phone matches.
 *
 * The grade dropdown in the form comes from the CRM class master, which lists
 * Grade IX for this branch although the brief covers Grades I–VIII.
 *
 * Photos: /public/images/thumukunta/cbse/<file>, named below; the design's
 * mint placeholder shows until a file is added.
 */
import {
  BadgeCheck,
  Bot,
  Bus,
  Calculator,
  CalendarDays,
  Check,
  Crosshair,
  Cross,
  HeartHandshake,
  Leaf,
  Library,
  Mail,
  MapPin,
  MessagesSquare,
  Monitor,
  Palette,
  ShieldCheck,
  Target,
  Trophy,
  Users,
  Waves,
} from "lucide-react";
import type { CbseContent } from "@/content/types";
import { buildCbseContent } from "@/content/template";
import { requirePage } from "@/content/programs";

const page = requirePage("thumukunta", "cbse");
const base = buildCbseContent(page);
const img = (file: string) => `/images/thumukunta/cbse/${file}`;

export default {
  ...base,

  meta: {
    title: "PIS Thumukunta | CBSE Grades I–VIII Admissions 2027–28 | Thumukunta",
    description: "PIS Thumukunta offers CBSE Grades I–VIII in Thumukunta. Explore academics, learning experiences, facilities and admissions for 2027–28.",
  },

  hero: {
    eyebrow: "CBSE | Grades I–VIII | Admissions open 2027–28",
    titlePlain: "What if a school day included clay, academics and ",
    titleAccent: "team sports?",
    body: "At PIS Thumukunta, a 3-acre green campus brings together CBSE academics, personalised learning, creative practice and structured sports coaching.",
    primary: "Enquire now",
    stats: [
      { value: "3 acres", label: "of green campus" },
      { value: "20:1", label: "student–teacher ratio" },
      { value: "Clay & flute", label: "classes in the school routine" },
    ],
    slides: [
      { src: img("campus.jpg"), alt: "The green grounds of the PIS Thumukunta campus", tag: "3-acre green campus", title: "Open grounds for learning and movement" },
      { src: img("classroom.jpg"), alt: "Students in a digital classroom", tag: "20:1 student–teacher ratio", title: "Digital classrooms, personal attention" },
      { src: img("clay.jpg"), alt: "Students at a clay sculpting session", tag: "Clay sculpting & flute classes", title: "Creative practice inside the timetable" },
      { src: img("basketball.jpg"), alt: "Students at basketball coaching", tag: "Acharya Academy coaching", title: "Basketball, football, skating, cricket and throwball" },
      { src: img("swimming.jpg"), alt: "Students in the swimming pool", tag: "Competition-standard pool", title: "Swimming on campus" },
      { src: img("robotics.jpg"), alt: "Students at a robotics activity", tag: "EduKnox and Eduten", title: "Robotics, AI, STEM and digital Mathematics" },
    ],
  },

  book: {
    title: "Begin your child’s admission journey",
    subtitle: "Enquire about CBSE Grades I–VIII at PIS Thumukunta. Our admissions team will call you back.",
    badge: "Admissions open 2027–28",
  },

  // Grades I–VIII only; the brief's three academic stages are the ruler's bands.
  gradeRuler: {
    grades: ["Grade 1", "2", "3", "4", "5", "6", "7", "Grade 8"],
    stages: [
      { label: "Foundations", span: 3 },
      { label: "Concepts", span: 2 },
      { label: "Depth", span: 3 },
    ],
  },

  trust: [
    { icon: BadgeCheck, title: "CBSE affiliated", text: `Affiliation No. ${page.school.affiliationNo}` },
    { icon: Leaf, title: "3-acre campus", text: "Green, open grounds" },
    { icon: Users, title: "20:1 ratio", text: "Student to teacher" },
    { icon: Palette, title: "Clay and flute", text: "Creative classes in the school routine" },
    { icon: Trophy, title: "Acharya Academy", text: "Sports coaching collaboration" },
  ],

  acres: {
    number: "3",
    unit: "acre green campus",
    title: "Spaces that make learning active.",
    body: "Explore the learning environments at PIS Thumukunta: open grounds for movement and outdoor experiences, digital classrooms, creative spaces for clay sculpting and flute, science and library areas, and a competition-standard swimming pool. A 20:1 student–teacher ratio keeps every class personal.",
    items: [
      { icon: Leaf, title: "3-acre green campus", text: "Open, welcoming grounds support learning, movement and outdoor experiences." },
      { icon: Monitor, title: "Digital classrooms", text: "Technology-enabled teaching and hands-on activities." },
      { icon: Palette, title: "Creative learning spaces", text: "Clay sculpting, flute classes and artistic expression." },
      { icon: Library, title: "Science and library spaces", text: "Science learning areas, a library and practical academic experiences." },
    ],
    gallery: [
      { src: img("campus.jpg"), alt: "The green campus", pill: "Green campus", icon: Leaf },
      { src: img("classroom.jpg"), alt: "A digital classroom", pill: "Digital classrooms", icon: Monitor },
      { src: img("clay.jpg"), alt: "Students sculpting with clay", pill: "Clay sculpting", icon: Palette },
    ],
  },

  pedagogy: {
    title: "Strong academics. Practical understanding.",
    body: "At PIS Thumukunta, a 3-acre green campus brings together CBSE academics, personalised learning, creative practice and structured sports coaching, with a 20:1 student–teacher ratio.",
    image: { src: img("hands-on.jpg"), alt: "Students at an activity-based lesson", pill: "Hands-on academics", icon: Leaf },
    stages: [
      { grades: "Grades 1–3", title: "Foundations", text: "Foundational literacy, numeracy, communication and hands-on exploration." },
      { grades: "Grades 4–5", title: "Concepts", text: "Deeper conceptual learning, projects and independent expression." },
      { grades: "Grades 6–8", title: "Depth", text: "Subject depth, critical thinking, collaboration and applied learning." },
    ],
    features: [
      { icon: Leaf, title: "Hands-on academics", text: "Experiential, activity-based, skill-focused CBSE learning." },
      { icon: Users, title: "Personalised attention", text: "A 20:1 student–teacher ratio supports participation and individual guidance." },
      { icon: Bot, title: "Technology and robotics", text: "EduKnox experiences, robotics, AI and STEM activities; Eduten for Mathematics." },
      { icon: Palette, title: "Learning through creativity", text: "Clay sculpting, flute, dance, music, visual arts and cultural activities." },
    ],
    programmes: {
      title: "Distinctive learning experiences",
      sub: "Programmes and collaborations within the school routine.",
      chips: ["EduKnox", "Eduten", "Clay sculpting", "Flute", "Acharya Academy", "Student council", "MUN", "Debates and storytelling"],
    },
  },

  sports: {
    number: "11",
    title: "sports and games. Movement, teamwork and confidence.",
    intro: "Basketball, football, volleyball, kho kho, cricket, skating, Taekwondo, yoga, throwball, chess and carrom, supported by Acharya Academy coaching, on-campus facilities and a competition-standard swimming pool.",
    list: ["Basketball", "Football", "Volleyball", "Kho kho", "Cricket", "Skating", "Taekwondo", "Yoga", "Throwball", "Chess", "Carrom"],
    academies: [
      { name: "Acharya Academy", role: "Coaching in basketball, football, skating, cricket and throwball" },
      { name: "Swimming pool", role: "Competition-standard, on campus" },
      { name: "Teamwork", role: "House and inter-school competitions" },
      { name: "Fitness", role: "Yoga, skating and Taekwondo" },
    ],
    gallery: [
      { src: img("basketball.jpg"), alt: "Students at basketball coaching", pill: "Acharya Academy", icon: Trophy },
      { src: img("swimming.jpg"), alt: "Students in the swimming pool", pill: "Swimming", icon: Waves },
      { src: img("football.jpg"), alt: "Students playing football", pill: "Teamwork", icon: Users },
    ],
  },

  safety: {
    title: "A caring environment for every learner.",
    body: "Safety and wellbeing are part of the school day, and parents stay close to it through PTMs, Coffee Meets, parent-connect calls, orientations and individual meetings. The school is on Shamirpet Road, Thumukunta, and serves Shamirpet, Hakimpet, Kowkoor, Yapral, Alwal, Kompally, Suchitra, Turkapally, Genome Valley, Mandaipally and Potaipally.",
    items: [
      { icon: ShieldCheck, title: "Secure campus", text: "Controlled access, CCTV surveillance and trained security personnel." },
      { icon: Cross, title: "Emergency preparedness", text: "Emergency procedures and first-aid support on campus." },
      { icon: HeartHandshake, title: "Counselling", text: "Counselling support for students’ emotional and learning needs." },
      { icon: Bus, title: "Safe transport", text: "Buses with CCTV, RFID boarding records and Neo Tracker monitoring." },
    ],
    radiusLabel: "Five transport routes",
    legend: [
      { icon: Target, iconMobile: Crosshair, label: "Five dedicated transport routes with 35-seater buses", labelMobile: "Five routes, 35-seater buses" },
      { icon: Bus, iconMobile: Bus, label: "CCTV, RFID boarding records and Neo Tracker on every bus", labelMobile: "CCTV, RFID and tracking on buses" },
      { icon: MapPin, iconMobile: MapPin, label: "Shamirpet Road, Thumukunta; confirm stops with admissions", labelMobile: "Shamirpet Road, Thumukunta" },
    ],
  },

  results: {
    number: "20:1",
    caption: "Student–teacher ratio: the attention behind every child’s participation and progress.",
    title: "Participation, progress and achievement.",
    rows: [
      { label: "Olympiads", text: "Participation in Olympiads and academic competitions" },
      { label: "Sports", text: "Inter-school competitions and Acharya Academy coaching" },
      { label: "Learning", text: "A growing record of activity-based learning and parent engagement" },
    ],
    // No board percentages or individual medals: the brief claims none for this grade range.
  },

  // The brief allows approved parent reviews only and none came with it; the section stays off until they do.
  testimonials: undefined,

  // Signature programmes and future skills (brief §6), in the design's optional band after the results.
  boarding: {
    eyebrow: "Signature programmes and future skills",
    title: "Distinctive learning experiences.",
    body: "Programmes and collaborations that give children more ways to learn, make and lead.",
    enquire: "Enquire now",
    explore: "Book a campus visit",
    photos: [
      { src: img("robotics.jpg"), alt: "Students at an EduKnox robotics activity", pill: "EduKnox", icon: Bot },
      { src: img("clay.jpg"), alt: "Students sculpting with clay", pill: "Clay and flute", icon: Palette },
      { src: img("basketball.jpg"), alt: "Students at basketball coaching", pill: "Acharya Academy", icon: Trophy },
    ],
    cards: [
      { icon: Bot, title: "EduKnox", text: "Hands-on and experiential learning, including robotics exposure." },
      { icon: Calculator, title: "Eduten", text: "Digital Mathematics learning and practice." },
      { icon: Palette, title: "Clay sculpting and flute", text: "Distinctive creative experiences within the school routine." },
      { icon: Trophy, title: "Acharya Academy", text: "Sports coaching collaboration in basketball, football, skating, cricket and throwball." },
    ],
  },

  steps: {
    title: "Four steps to admission",
    body: "A simple enquiry journey; the admissions team confirms grade availability and the school’s procedure.",
    items: [
      { icon: Mail, title: "Enquire", text: "Complete the online enquiry form." },
      { icon: MessagesSquare, title: "Connect", text: "Speak with the admissions team about grade availability and requirements." },
      { icon: CalendarDays, title: "Visit and interact", text: "Arrange a campus visit and any applicable student interaction." },
      { icon: Check, title: "Complete admission", text: "Follow the school’s registration and confirmation instructions." },
    ],
  },

  cta: {
    title: "Find the right start for the next stage.",
    body: "Explore CBSE Grades I–VIII at PIS Thumukunta. Enquire for admissions 2027–28.",
    call: `Call ${page.school.contact.phoneDisplay}`,
    form: { title: "Enquire for admissions 2027–28", subtitle: "Fill in your details and our admissions team will call you back." },
  },
} satisfies CbseContent;
