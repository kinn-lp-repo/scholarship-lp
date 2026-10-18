/**
 * Copy for Pallavi Model School, Bowenpally · CBSE (/bowenpally/cbse).
 *
 * From content/PMS Bowenpally CBSE.md (Grades I–X, admissions 2027–28), fitted
 * to the CBSE design's sections without changing the layout:
 *
 *   §1 hero                      → hero (the long H1 is split: the claim is the heading, "At PMS Bowenpally,
 *                                  academics and opportunity go together" opens the body; highlights → the three stats)
 *   §2 form                      → book (heading, subheading, badge; the form's fields are the design's)
 *   §3 trust strip               → trust (four recognitions plus the CBSE affiliation)
 *   §4 campus (5 cards)          → campus block: four cards; "Sports and Swimming" moves to the sports section
 *   §5 academics                 → academics block stages and features; the grade ruler's stage labels
 *   §6 signature programmes      → the optional band after the results (eyebrow, title, body, 4 cards,
 *                                  3 photos, two buttons) and the chips under the academics block
 *   §7 sports                    → sports
 *   §8 safety + §10 partnership + §11 location
 *                                → safety: cards from §8; the body carries the parent-partnership
 *                                  practices and the location line; the map legend names the areas.
 *                                  The search-keyword paragraphs of §11 are not shown anywhere.
 *   §9 results                   → results (the 100% and 99.2% figures as the brief gives them; verify before launch)
 *   §10 testimonials             → left out: no approved parent reviews came with the brief
 *   §12 steps, §13 CTA, §14 meta → steps, cta, meta
 *
 * Contact details come from src/content/schools.ts (the group's contact
 * sheet); the brief says to use the admissions office's current details. The
 * sheet's Bowenpally email (grievance_bwp@…) is a grievance address, not an
 * admissions one: confirm with the school before launch.
 *
 * Photos: /public/images/bowenpally/cbse/<file>, named below; the design's mint
 * placeholder shows until a file is added.
 */
import {
  Award,
  BadgeCheck,
  BookOpen,
  Bus,
  Calculator,
  CalendarDays,
  Cctv,
  Check,
  Crosshair,
  FlaskConical,
  Globe,
  Handshake,
  HeartHandshake,
  HeartPulse,
  Lightbulb,
  Mail,
  MapPin,
  MessagesSquare,
  Mic,
  Monitor,
  Palette,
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

const page = requirePage("bowenpally", "cbse");
const base = buildCbseContent(page);
const img = (file: string) => `/images/bowenpally/cbse/${file}`;

export default {
  ...base,

  meta: {
    title: "PMS Bowenpally | CBSE Grades I–X Admissions 2027–28",
    description: "Pallavi Model School, Bowenpally offers CBSE Grades I–X with strong academics, practical learning, sports and student support. Admissions 2027–28.",
  },

  hero: {
    eyebrow: "CBSE | Grades I–X | Admissions open 2027–28",
    titlePlain: "Strong board results and room for ",
    titleAccent: "every talent.",
    body: "At PMS Bowenpally, academics and opportunity go together: three decades of educational experience, trained teachers, an integrated foundation course, swimming, student leadership and individual learning support.",
    primary: "Enquire now",
    stats: [
      { value: "Grades I–X", label: "CBSE, admissions 2027–28" },
      { value: "Since 1994", label: "established educational legacy" },
      { value: "1:30", label: "approx. student–teacher ratio" },
    ],
    slides: [
      { src: img("classroom.jpg"), alt: "Students in a PMS Bowenpally smart classroom", tag: "Academics with practical application", title: "Smart classrooms with interactive and AI-enabled learning" },
      { src: img("science-lab.jpg"), alt: "Students in the science laboratory", tag: "Academics with practical application", title: "Science and computer labs, library and activity spaces" },
      { src: img("swimming.jpg"), alt: "Students in the swimming pool", tag: "Sports, creativity and student leadership", title: "Swimming pool, cricket, volleyball, kabaddi and athletics" },
      { src: img("student-council.jpg"), alt: "Student Council members addressing an assembly", tag: "Sports, creativity and student leadership", title: "MUN, Student Council, SLC and entrepreneurial club" },
      { src: img("resource-room.jpg"), alt: "A teacher working with a student in the Resource Room", tag: "Caring teachers and personalised support", title: "Resource Room and NIOS-linked learning support" },
      { src: img("foundation-course.jpg"), alt: "A teacher guiding students through a problem", tag: "Caring teachers and personalised support", title: "Integrated Foundation Course with experienced faculty" },
    ],
  },

  book: {
    title: "Plan your child’s next school year",
    subtitle: "PMS Bowenpally | CBSE Grades I–X | 2027–28. Share your details and our admissions team will call you back.",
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
    { icon: Globe, title: "Since 1994", text: "Established educational legacy" },
    { icon: Award, title: "100% board pass", text: "Highest reported AISSE 2025–26 score: 99.2%" },
    { icon: Trophy, title: "Olympiad ranks", text: "At state and national levels" },
    { icon: Users, title: "1:30 ratio", text: "Approximate student–teacher ratio" },
  ],

  acres: {
    number: "30+",
    unit: "years of educational experience, since 1994",
    title: "The right spaces for the way children learn.",
    body: "From focused classroom work to hands-on discovery and active participation, every facility at PMS Bowenpally has a purpose: smart classrooms with interactive and AI-enabled learning, science and computer laboratories, a library and activity spaces, a dedicated Resource Room, and an arts and activity room and Rumpus Room for creative work.",
    items: [
      { icon: Monitor, title: "Smart classrooms", text: "Technology-supported teaching, including interactive and AI-enabled learning." },
      { icon: FlaskConical, title: "Science and computer labs", text: "Well-equipped laboratories, library and activity spaces for applied learning." },
      { icon: BookOpen, title: "Resource Room", text: "Dedicated resource-room support and NIOS-linked learning support." },
      { icon: Palette, title: "Creative learning", text: "Arts, activity room and Rumpus Room for student participation." },
    ],
    gallery: [
      { src: img("classroom.jpg"), alt: "A smart classroom with an interactive board", pill: "Smart classrooms", icon: Monitor },
      { src: img("science-lab.jpg"), alt: "Students in the science laboratory", pill: "Science labs", icon: FlaskConical },
      { src: img("activity-room.jpg"), alt: "Students at work in the activity room", pill: "Creative learning", icon: Palette },
    ],
  },

  pedagogy: {
    title: "Learning that grows with every grade.",
    body: "CBSE Grades I–X with age-appropriate academic expectations, practical learning and progressive independence.",
    image: { src: img("inquiry-learning.jpg"), alt: "Students working through a project with their teacher", pill: "Project and inquiry learning", icon: Lightbulb },
    stages: [
      { grades: "Grades 1–2", title: "Build foundations", text: "Literacy, numeracy, communication and confident classroom participation." },
      { grades: "Grades 3–5", title: "Strengthen concepts", text: "Projects, collaboration and practical activities deepen understanding." },
      { grades: "Grades 6–8", title: "Apply learning", text: "Inquiry, interdisciplinary tasks, critical thinking and independent problem-solving." },
      { grades: "Grades 9–10", title: "Prepare with purpose", text: "Structured CBSE subject learning, assessments and board-examination readiness." },
    ],
    features: [
      { icon: Puzzle, title: "Project and inquiry learning", text: "Project-based, inquiry-driven and case-based lessons encourage application and analysis." },
      { icon: Users, title: "Differentiated teaching", text: "Collaborative, interdisciplinary and art-integrated methods support different learners." },
      { icon: Target, title: "Academic foundation", text: "Experienced teachers provide integrated foundation guidance and competitive-exam preparation." },
      { icon: Mic, title: "Communication and leadership", text: "Debates, TED-style talks, MUN, SLC, Student Council and entrepreneurial club." },
    ],
    programmes: {
      title: "Signature programmes",
      sub: "Practical, creative and analytical experiences that complement the CBSE curriculum.",
      chips: ["Integrated Foundation Course", "MUN", "Asia Pacific Decarbonisation Student Conference", "TED-style talks", "Student Council", "SLC", "Entrepreneurial club", "Community service", "Resource Room and NIOS support"],
    },
  },

  sports: {
    number: "8",
    title: "sports and activities. Every child deserves a chance to participate.",
    intro: "Swimming, cricket, volleyball, kabaddi, athletics, martial arts, yoga and indoor games. Regular sports and co-curricular activities are part of the timetable, with inter-school and cluster participation.",
    list: ["Swimming", "Cricket", "Volleyball", "Kabaddi", "Athletics", "Martial arts", "Yoga", "Indoor games"],
    academies: [
      { name: "Sports practice", role: "Regular sessions in the timetable" },
      { name: "Teamwork", role: "Cricket, volleyball and kabaddi" },
      { name: "Fitness and participation", role: "Every child gets a turn" },
      { name: "Inter-school and clusters", role: "Competition beyond the campus" },
    ],
    gallery: [
      { src: img("cricket.jpg"), alt: "Students at cricket practice", pill: "Sports practice", icon: Trophy },
      { src: img("volleyball.jpg"), alt: "Students playing volleyball", pill: "Teamwork", icon: Users },
      { src: img("swimming.jpg"), alt: "Students in the swimming pool", pill: "Fitness and participation", icon: Waves },
    ],
  },

  safety: {
    title: "A safe place to learn, speak up and grow.",
    body: "A caring school culture is supported by clear safety practices and student guidance. Parents stay involved through SAMVAAD Principal–Parent Connect, PTMs, parent feedback calls, parent sports meets, Talk Over Cookies and invitations to contribute as guests or webinar speakers. The school is in Bowenpally, Secunderabad, with access from surrounding neighbourhoods; confirm exact transport stops with the admissions office.",
    items: [
      { icon: Cctv, title: "Security", text: "CCTV, male and female guards, female bus attendants and supervised access." },
      { icon: ShieldCheck, title: "Student protection", text: "POCSO, discipline and anti-bullying committees." },
      { icon: HeartPulse, title: "Health and wellness", text: "Health check-ups, counselling, life-skills and wellness sessions." },
      { icon: HeartHandshake, title: "Inclusive learning", text: "Resource Room, approachable teachers and student voice." },
    ],
    radiusLabel: "Bowenpally, Secunderabad",
    legend: [
      { icon: Target, iconMobile: Crosshair, label: "Bowenpally and Secunderabad, with access from surrounding neighbourhoods", labelMobile: "Bowenpally and Secunderabad" },
      { icon: Bus, iconMobile: Bus, label: "Female bus attendants on school transport", labelMobile: "Female bus attendants" },
      { icon: MapPin, iconMobile: MapPin, label: "Confirm bus routes and stops with admissions", labelMobile: "Confirm stops with admissions" },
    ],
  },

  results: {
    number: "100%",
    caption: "Board pass percentage, as reported by the school; highest AISSE 2025–26 score 99.2%.",
    title: "Progress you can see. Opportunities they can use.",
    rows: [
      { label: "99.2%", text: "Highest reported AISSE 2025–26 score" },
      { label: "Centums", text: "Full marks in board subjects, as reported by the school" },
      { label: "Olympiads", text: "Olympiad ranks at state and national levels" },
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
      { src: img("foundation-course.jpg"), alt: "Students in an Integrated Foundation Course session", pill: "Integrated Foundation Course", icon: Calculator },
      { src: img("mun.jpg"), alt: "Students speaking at a Model United Nations session", pill: "Global and student voice", icon: Globe },
      { src: img("community.jpg"), alt: "Students at a community service activity", pill: "Community and enterprise", icon: Handshake },
    ],
    cards: [
      { icon: Calculator, title: "Integrated Foundation Course", text: "Experienced faculty support conceptual depth and competitive-exam readiness." },
      { icon: Globe, title: "Global and student voice", text: "Asia Pacific Decarbonisation Student Conference, MUN and student-led presentations." },
      { icon: Handshake, title: "Community and enterprise", text: "Community service, entrepreneurial club, group discussions and lab projects." },
      { icon: BookOpen, title: "Inclusive support", text: "Resource Room and NIOS support where applicable." },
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
    title: "Come see what learning looks like at PMS Bowenpally.",
    body: "CBSE Grades I–X | Admissions 2027–28. Enquire about academics, activities and the school day.",
    call: `Call ${page.school.contact.phoneDisplay}`,
    form: { title: "Request a callback", subtitle: "Fill in your details and our admissions team will call you back." },
  },
} satisfies CbseContent;
