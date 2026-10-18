/**
 * Copy for Pallavi Model School, Tirumalagiri · CBSE (/tirumalagiri/cbse).
 *
 * From content/PMS Tirumalagiri CBSE.md (Grades I–VIII, admissions 2027–28),
 * fitted to the CBSE design's sections without changing the layout:
 *
 *   §1 hero                      → hero (the three slider captions are the three stats and the slide tags)
 *   §2 form                      → book (heading, subheading, badge; the form's fields are the design's)
 *   §3 trust strip               → trust (four highlights plus the group's legacy; this branch has no
 *                                  CBSE affiliation number on the contact sheet)
 *   §4 campus (5 cards)          → campus block: four cards; "Sports Facilities" moves to the sports section
 *   §5 academics                 → academics block: three stages (Grades I–III, IV–V, VI–VIII) and four
 *                                  features; the grade ruler runs Grade 1 to Grade 8 with the same stages
 *   §6 signature programmes (5)  → the optional band after the results (4 cards: Eduten, EduKnox, LogIQids,
 *                                  Signature skills); "Acharya University Collaboration" joins the sports
 *                                  academies and the chips
 *   §7 sports + §4 card 4        → sports
 *   §8 safety + §10 partnership + §11 location
 *                                → safety: the §8 list split into four cards; the body carries the
 *                                  parent-partnership practices and the location line; the map legend
 *                                  carries the served areas and the bus attendants. The §11 LOCAL
 *                                  DISCOVERY COPY keyword paragraphs are not shown anywhere.
 *   §9 results                   → results: the five achievements described without names; the named
 *                                  scorecards wait, commented out, for the school's confirmation
 *   §10 testimonials             → left out: no approved parent reviews came with the brief
 *   §12 steps, §13 CTA, §14 meta → steps, cta, meta
 *   §14 FAQ                      → left out: the CBSE design has no FAQ section (confirmed with the client)
 *
 * Contact details come from src/content/schools.ts (the group's contact
 * sheet). The brief's phone is 7288820006; the sheet lists 90148 58950 first
 * and 72888 20006 as the second number, and is kept as is. The email matches.
 *
 * The grade dropdown in the form comes from the CRM class master, which lists
 * Grade IX for this branch although the brief covers Grades I–VIII.
 *
 * Photos: /public/images/tirumalagiri/cbse/<file>, named below; the design's
 * mint placeholder shows until a file is added.
 */
import {
  Award,
  BadgeCheck,
  Bot,
  Bus,
  Calculator,
  CalendarDays,
  Cctv,
  Check,
  Coins,
  Crosshair,
  Flag,
  FlaskConical,
  Globe,
  HeartPulse,
  Library,
  Lightbulb,
  Mail,
  MapPin,
  MessagesSquare,
  Monitor,
  Puzzle,
  ShieldCheck,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import type { CbseContent } from "@/content/types";
import { buildCbseContent } from "@/content/template";
import { requirePage } from "@/content/programs";

const page = requirePage("tirumalagiri", "cbse");
const base = buildCbseContent(page);
const img = (file: string) => `/images/tirumalagiri/cbse/${file}`;

export default {
  ...base,

  meta: {
    title: "PMS Tirumalagiri | CBSE Grades I–VIII Admissions 2027–28 | Tirumalagiri",
    description: "PMS Tirumalagiri offers CBSE Grades I–VIII in Tirumalagiri. Explore academics, learning experiences, facilities and admissions for 2027–28.",
  },

  hero: {
    eyebrow: "CBSE | Grades I–VIII | Admissions open 2027–28",
    titlePlain: "What if every school day offered ",
    titleAccent: "six ways to grow?",
    body: "Our 6D Learning Experience invites children to Learn, Play, Create, Innovate, Experience and Grow, backed by experienced educators and personalised attention.",
    primary: "Enquire now",
    stats: [
      { value: "30+ years", label: "of group educational experience" },
      { value: "6D", label: "Learning Experience: Learn, Play, Create, Innovate, Experience, Grow" },
      { value: "1:25", label: "student–teacher ratio" },
    ],
    slides: [
      { src: img("classroom.jpg"), alt: "Students in a PMS Tirumalagiri smart classroom", tag: "30+ years of group educational experience", title: "Smart classrooms for blended, collaborative learning" },
      { src: img("labs.jpg"), alt: "Students in the science laboratory", tag: "6D Learning Experience", title: "Science and computer labs" },
      { src: img("library.jpg"), alt: "Students in the library", tag: "1:25 student–teacher ratio", title: "A library and spaces for arts and robotics" },
      { src: img("basketball.jpg"), alt: "Students playing basketball", tag: "30+ years of group educational experience", title: "Basketball, skating, Taekwondo, table tennis, chess and carrom" },
      { src: img("nurse.jpg"), alt: "The school nurse with a student", tag: "6D Learning Experience", title: "A full-time nurse and access to wellbeing support" },
      { src: img("eduten.jpg"), alt: "Students at a digital Mathematics session", tag: "1:25 student–teacher ratio", title: "Eduten, EduKnox and LogIQids" },
    ],
  },

  book: {
    title: "Begin your child’s admission journey",
    subtitle: "Enquire about CBSE Grades I–VIII at PMS Tirumalagiri. Our admissions team will call you back.",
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
    { icon: BadgeCheck, title: "30+ years", text: "Of group educational experience" },
    { icon: Lightbulb, title: "6D Learning Experience", text: "Learn, Play, Create, Innovate, Experience, Grow" },
    { icon: Users, title: "1:25 ratio", text: "Student to teacher" },
    { icon: Bot, title: "Eduten, EduKnox and LogIQids", text: "AI, robotics and reasoning programmes" },
    { icon: Globe, title: "Pallavi Group of Schools", text: "Over 30 years of educational legacy" },
  ],

  acres: {
    number: "1:25",
    unit: "student–teacher ratio",
    title: "Spaces that make learning active.",
    body: "Explore the learning environments and facilities at PMS Tirumalagiri: smart classrooms for blended and collaborative learning, science and computer labs, a well-stocked library and spaces for arts, robotics and experiential learning. A full-time nurse and access to wellbeing support look after student health, and a 1:25 student–teacher ratio keeps every class personal.",
    items: [
      { icon: Monitor, title: "Smart classrooms", text: "Technology-enabled, engaging classrooms support blended and collaborative learning." },
      { icon: FlaskConical, title: "Science and computer labs", text: "Well-equipped laboratories develop practical and digital skills." },
      { icon: Library, title: "Library and activity spaces", text: "A well-stocked library and spaces for arts, robotics and experiential learning." },
      { icon: HeartPulse, title: "Student health", text: "Full-time nurse and access to wellbeing support." },
    ],
    gallery: [
      { src: img("classroom.jpg"), alt: "A smart classroom", pill: "Smart classrooms", icon: Monitor },
      { src: img("labs.jpg"), alt: "Students in the science laboratory", pill: "Science and computer labs", icon: FlaskConical },
      { src: img("library.jpg"), alt: "Students in the library", pill: "Library and activity spaces", icon: Library },
    ],
  },

  pedagogy: {
    title: "Strong academics. Practical understanding.",
    body: "Our 6D Learning Experience invites children to Learn, Play, Create, Innovate, Experience and Grow, backed by experienced educators and personalised attention. A 1:25 student–teacher ratio supports every class.",
    image: { src: img("six-d.jpg"), alt: "Students at a hands-on 6D learning activity", pill: "6D learning", icon: Lightbulb },
    stages: [
      { grades: "Grades 1–3", title: "Foundations", text: "Foundational literacy, numeracy, communication and hands-on exploration." },
      { grades: "Grades 4–5", title: "Concepts", text: "Deeper conceptual learning, projects and independent expression." },
      { grades: "Grades 6–8", title: "Depth", text: "Subject depth, critical thinking, collaboration and applied learning." },
    ],
    features: [
      { icon: Target, title: "Concept to application", text: "Competency-based, inquiry-led, project-based and problem-solving learning." },
      { icon: Users, title: "Learning for individuals", text: "Differentiated instruction, formative assessment and personalised enrichment or intervention." },
      { icon: Bot, title: "AI-enabled teaching", text: "AI-augmented, flipped and blended learning supported by reflective practice." },
      { icon: Lightbulb, title: "6D in action", text: "Learning experiences built around Learn, Play, Create, Innovate, Experience and Grow." },
    ],
    programmes: {
      title: "Distinctive learning experiences",
      sub: "Programmes and collaborations within the school routine.",
      chips: ["Eduten", "EduKnox", "LogIQids", "Financial literacy", "Entrepreneurship", "Communication", "Creative expression", "Leadership", "Acharya University collaboration"],
    },
  },

  sports: {
    number: "6",
    title: "sports and games. Movement, teamwork and confidence.",
    intro: "Basketball, skating, Taekwondo, table tennis, chess and carrom; student participation is supported by structured sports experiences and the Acharya University collaboration.",
    list: ["Basketball", "Skating", "Taekwondo", "Table tennis", "Chess", "Carrom"],
    academies: [
      { name: "Acharya University", role: "Sports training, skill development and exposure through the named collaboration" },
      { name: "Structured sports experiences", role: "Supporting every student’s participation" },
      { name: "Court and rink", role: "Basketball and skating" },
      { name: "Focus and discipline", role: "Taekwondo, table tennis, chess and carrom" },
    ],
    gallery: [
      { src: img("basketball.jpg"), alt: "Students playing basketball", pill: "Basketball", icon: Trophy },
      { src: img("skating.jpg"), alt: "Students at skating practice", pill: "Skating", icon: Flag },
      { src: img("taekwondo.jpg"), alt: "Students at a Taekwondo session", pill: "Taekwondo", icon: Award },
    ],
  },

  safety: {
    title: "A caring environment for every learner.",
    body: "Safety and wellbeing run through the school day, from CCTV surveillance and security guards to regular health checks, counselling and special-educator support. Parents stay close to it through Parent–Principal Connect, open-door meetings, PTMs, individual progress conversations, parent-led talks, workshops, digital updates and feedback-informed improvements. The school is at Lal Bazaar, Tirumalagiri, with connections to Malkajgiri, East Marredpally, Karkhana, Picket, JJ Nagar, Vikrampuri, Safilguda and Neredmet, and runs organised bus routes.",
    items: [
      { icon: Cctv, title: "Campus security", text: "CCTV surveillance with male and female security guards on campus." },
      { icon: Bus, title: "Safe transport", text: "Female bus attendants on the school’s organised bus routes." },
      { icon: ShieldCheck, title: "Student protection", text: "POCSO, Discipline and Anti-Bullying Committees." },
      { icon: HeartPulse, title: "Health and support", text: "Regular health checks, counselling, special-educator support and a full-time nurse." },
    ],
    radiusLabel: "Lal Bazaar, Tirumalagiri",
    legend: [
      { icon: Target, iconMobile: Crosshair, label: "Tirumalagiri and Lal Bazaar, with connections to Malkajgiri, East Marredpally, Karkhana, Picket, JJ Nagar, Vikrampuri, Safilguda and Neredmet", labelMobile: "Tirumalagiri, Lal Bazaar and connected areas" },
      { icon: Bus, iconMobile: Bus, label: "Organised bus routes with female bus attendants", labelMobile: "Bus routes with female attendants" },
      { icon: MapPin, iconMobile: MapPin, label: "Lal Bazaar, Tirumalagiri; confirm stops with admissions", labelMobile: "Lal Bazaar, Tirumalagiri" },
    ],
  },

  results: {
    number: "5",
    caption: "Student achievements at state, national and international level, as reported by the school.",
    title: "Participation, progress and achievement.",
    rows: [
      { label: "National", text: "Third place in snooker and first place in music at national competitions" },
      { label: "State", text: "Silver in skating, and third place at a state/national competition in Dehradun" },
      { label: "International", text: "Junior model recognition at international level" },
    ],
    // The brief names the five achievers but asks for grade and award documentation to be confirmed before
    // individual profiles are published. Uncomment once the school confirms.
    // students: [
    //   { name: "G. Avibhav", sub: "State/national competition, Dehradun", score: "3rd" },
    //   { name: "Saireyansh", sub: "International junior model recognition", score: "Intl." },
    //   { name: "Mokshita Balasaria", sub: "National snooker", score: "3rd" },
    //   { name: "Sushanth Mehta", sub: "State skating", score: "Silver" },
    //   { name: "Divijay", sub: "National music", score: "1st" },
    // ],
  },

  // The brief allows approved parent reviews only and none came with it; the section stays off until they do.
  testimonials: undefined,

  // Signature programmes and future skills (brief §6), in the design's optional band after the results.
  boarding: {
    eyebrow: "Signature programmes and future skills",
    title: "Distinctive learning experiences.",
    body: "Programmes and collaborations that give children more ways to think, make and lead.",
    enquire: "Enquire now",
    explore: "Book a campus visit",
    photos: [
      { src: img("eduten.jpg"), alt: "Students at a digital Mathematics session", pill: "Eduten", icon: Calculator },
      { src: img("robotics.jpg"), alt: "Students at an EduKnox robotics activity", pill: "EduKnox", icon: Bot },
      { src: img("logiqids.jpg"), alt: "Students solving a reasoning puzzle", pill: "LogIQids", icon: Puzzle },
    ],
    cards: [
      { icon: Calculator, title: "Eduten", text: "AI-powered personalised Mathematics practice and progress." },
      { icon: Bot, title: "EduKnox", text: "AI, robotics and future-skills experiences." },
      { icon: Puzzle, title: "LogIQids", text: "Logical reasoning, problem-solving and computational thinking." },
      { icon: Coins, title: "Signature skills", text: "Financial literacy, entrepreneurship, communication, creative expression and leadership." },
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
    body: "Explore CBSE Grades I–VIII at PMS Tirumalagiri. Enquire for admissions 2027–28.",
    call: `Call ${page.school.contact.phoneDisplay}`,
    form: { title: "Enquire for admissions 2027–28", subtitle: "Fill in your details and our admissions team will call you back." },
  },
} satisfies CbseContent;
