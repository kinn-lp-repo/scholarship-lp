/**
 * Copy for Pallavi Model School, Boduppal · CBSE (/boduppal/cbse).
 *
 * From content/PMS Boduppal CBSE.md (Grades I–X, admissions 2027–28), fitted
 * to the CBSE design's sections:
 *
 *   §1 hero                                  → hero
 *   §2 introduction + §6 facilities          → campus block (the "1:25" number; the brief gives no acreage)
 *   §3 academics (Foundation/Build/Apply/Lead) → academics block stages, and the grade ruler's stage labels
 *   §4 programmes and skills                 → academics block features and chips
 *   §5 sports                                → sports
 *   §7 safety + §11 transport and location   → safety; the map carries the 15 km radius
 *   §8 parent–school partnership             → the design's optional band after the results (the `boarding` slot:
 *                                              eyebrow, title, body, two buttons, three photos, four cards)
 *   §9 achievements                          → results (no board percentages or rankings, as the brief asks)
 *   §10 testimonials                         → left out: the brief forbids sample quotes; add approved reviews when they arrive
 *   §12 steps, §13 final CTA                 → steps, cta
 *   SEO metadata                             → meta
 *
 * Contact details come from src/content/schools.ts (the group's contact
 * sheet). The brief's second phone (78159 21476) differs from the sheet's
 * (76600 85000) and its location line says "next to Krishna Temple" where the
 * sheet's address says "near Ambedkar Statue"; the sheet is kept until the
 * school confirms. The Krishna Temple landmark appears in the map legend.
 *
 * Photos: /public/images/boduppal/cbse/<file>, named below; the design's mint
 * placeholder shows until a file is added.
 */
import {
  BadgeCheck,
  Bot,
  Bus,
  CalendarDays,
  Cctv,
  Check,
  Coffee,
  Coins,
  Cross,
  Crosshair,
  FlaskConical,
  Globe,
  Handshake,
  HeartHandshake,
  HeartPulse,
  Library,
  Mail,
  MapPin,
  Megaphone,
  MessagesSquare,
  Monitor,
  PhoneCall,
  Target,
  Trophy,
  Users,
  Waves,
} from "lucide-react";
import type { CbseContent } from "@/content/types";
import { buildCbseContent } from "@/content/template";
import { requirePage } from "@/content/programs";

const page = requirePage("boduppal", "cbse");
const base = buildCbseContent(page);
const img = (file: string) => `/images/boduppal/cbse/${file}`;

export default {
  ...base,

  meta: {
    title: "Pallavi Model School Boduppal | CBSE School in Boduppal",
    description: "Explore Pallavi Model School, Boduppal, a CBSE school offering Grades I–X, strong academics, robotics, swimming, sports and student support. Admissions 2027–28.",
  },

  hero: {
    eyebrow: "CBSE | Grades I–X | Admissions open 2027–28",
    titlePlain: "A school that knows your child ",
    titleAccent: "beyond their marks.",
    body: "Strong academics, individual attention, hands-on learning and opportunities in sports, arts and technology. At Pallavi Model School, Boduppal, every child has room to learn, participate and progress.",
    primary: "Enquire now",
    stats: [
      { value: "1:25", label: "teacher to student" },
      { value: "15 km", label: "school transport radius" },
      { value: "Full-time nurse", label: "and MI room on campus" },
    ],
    slides: [
      { src: img("classroom.jpg"), alt: "Students in a PMS Boduppal smart classroom", tag: "Classroom learning", title: "Smart classrooms and panel boards" },
      { src: img("robotics.jpg"), alt: "Students at a robotics lesson", tag: "Robotics and AI", title: "Coding, robotics and digital skills" },
      { src: img("swimming.jpg"), alt: "Students in the swimming pool", tag: "Swimming", title: "A pool on campus" },
      { src: img("cricket.jpg"), alt: "Students at cricket practice", tag: "Cricket", title: "Coached by the Cricket Academy of Pathans" },
      { src: img("arts.jpg"), alt: "Students performing on stage", tag: "Arts and culture", title: "Stage, music and celebrations" },
      { src: img("campus.jpg"), alt: "The PMS Boduppal campus", tag: "Campus life", title: "Next to Krishna Temple, Boduppal" },
    ],
  },

  book: {
    title: "Book a campus visit",
    subtitle: "Share your details and our admissions team will call you back within one working day to arrange it.",
    badge: "Admissions open 2027–28",
  },

  // The brief names the four stages Foundation, Build, Apply and Lead; the ruler under the form uses the same names.
  gradeRuler: {
    ...base.gradeRuler,
    stages: [
      { label: "Foundation", span: 2 },
      { label: "Build", span: 3 },
      { label: "Apply", span: 3 },
      { label: "Lead", span: 2 },
    ],
  },

  trust: [
    { icon: BadgeCheck, title: "CBSE affiliated", text: `Affiliation No. ${page.school.affiliationNo}` },
    { icon: Users, title: "1:25 ratio", text: "Teacher to student, with continuous feedback" },
    { icon: HeartPulse, title: "Full-time nurse", text: "MI room and regular health check-ups" },
    { icon: Trophy, title: "Cricket Academy of Pathans", text: "Specialised cricket coaching on campus" },
    { icon: Globe, title: "Pallavi Group of Schools", text: "Over 30 years of educational legacy" },
  ],

  acres: {
    number: "1:25",
    unit: "teacher to student",
    title: "The primary years matter. So does every year after.",
    body: "Classrooms for thinking, spaces for doing. At Pallavi Model School, Boduppal, learning begins with strong reading, numeracy and conceptual understanding. As students progress, they take on projects, experiments, discussions, sports, creative activities and skill-based programmes, with experienced teachers, a 1:25 student–teacher ratio and continuous feedback to give each child the attention they need.",
    items: [
      { icon: Monitor, title: "Smart classrooms", text: "Interactive learning spaces supported by digital teaching resources and panel boards." },
      { icon: FlaskConical, title: "Science and computer laboratories", text: "Well-equipped laboratories for experiments, practical learning and digital skills." },
      { icon: Bot, title: "Robotics and AV rooms", text: "Dedicated spaces for technology-enabled lessons, demonstrations and projects." },
      { icon: Library, title: "Library and activity rooms", text: "Spaces for reading, creative work, collaborative learning and co-curricular activities." },
    ],
    gallery: [
      { src: img("classroom.jpg"), alt: "A smart classroom with a panel board", pill: "Smart classrooms", icon: Monitor },
      { src: img("science-lab.jpg"), alt: "Students in the science laboratory", pill: "Science labs", icon: FlaskConical },
      { src: img("library.jpg"), alt: "Students reading in the library", pill: "Library", icon: Library },
    ],
  },

  pedagogy: {
    title: "From learning a concept to knowing how to use it.",
    body: "Learning progresses from strong primary foundations to independent thinking and practical application. What students learn today should help them tomorrow, so practical experiences build skills they can use beyond examinations.",
    image: { src: img("experiential.jpg"), alt: "Students at a hands-on activity with their teacher", pill: "Experiential learning", icon: FlaskConical },
    stages: [
      { grades: "Grades 1–2", title: "Foundation", text: "Reading, numeracy, guided activities and classroom discussions strengthen foundational skills and learning habits." },
      { grades: "Grades 3–5", title: "Build", text: "Reading, numeracy, experiments and collaborative activities strengthen foundational knowledge and conceptual clarity." },
      { grades: "Grades 6–8", title: "Apply", text: "Projects, problem-solving and interdisciplinary activities help students connect classroom learning with real situations." },
      { grades: "Grades 9–10", title: "Lead", text: "Competency-based learning, assessments, feedback and career exposure encourage independent thinking and responsible decision-making." },
    ],
    features: [
      { icon: Bot, title: "Robotics, AI and digital learning", text: "Technology-focused programmes introduce students to coding, robotics, digital skills and analytical thinking." },
      { icon: Coins, title: "Financial literacy and life skills", text: "Age-appropriate activities introduce decision-making, money management, communication and everyday responsibilities." },
      { icon: Megaphone, title: "Leadership and student voice", text: "Student participation, collaborative projects and school activities encourage responsibility, initiative and confident expression." },
      { icon: FlaskConical, title: "Experiential learning", text: "Hands-on experiences, field exposure, panel-board explanations and practical activities strengthen conceptual understanding." },
    ],
    programmes: {
      title: "Programmes and skills",
      sub: "Ask admissions which IIT-focused programmes are active for your child’s grade.",
      chips: ["Robotics and AI", "Coding and digital skills", "Financial literacy", "Life skills", "Student leadership", "DIGI GNAN digital learning", "Cricket Academy of Pathans"],
    },
  },

  sports: {
    number: "5+",
    title: "sports, cultural programmes and creative pursuits. Some lessons are learnt on the field, not from a book.",
    intro: "Students take part in sports, cultural programmes and creative pursuits that develop teamwork, discipline and self-expression. From the swimming pool to the sports field, they have room to discover their interests and develop their abilities.",
    list: ["Swimming", "Cricket", "Football", "Basketball", "Athletics", "Arts and cultural activities"],
    academies: [
      { name: "Cricket Academy of Pathans", role: "Specialised cricket coaching (CAP)" },
      { name: "Teamwork", role: "On the field and on the stage" },
      { name: "Discipline", role: "Regular practice and training" },
      { name: "Self-expression", role: "Arts and cultural programmes" },
    ],
    gallery: [
      { src: img("swimming.jpg"), alt: "Students in the swimming pool", pill: "Swimming", icon: Waves },
      { src: img("cricket.jpg"), alt: "Students at cricket practice", pill: "Cricket", icon: Trophy },
      { src: img("football.jpg"), alt: "Students playing football", pill: "Football", icon: Trophy },
    ],
  },

  safety: {
    title: "When children feel safe, they can focus on learning.",
    body: "Campus safety, emotional well-being and personal support are part of everyday school life. The school is next to Krishna Temple, Boduppal, close to Uppal, Medipally, Chengicherla and Peerzadiguda, with school transport serving areas within a 15 km radius, subject to route availability.",
    items: [
      { icon: Cctv, title: "CCTV and campus security", text: "CCTV surveillance, male and female security personnel and dedicated POCSO, Discipline and Anti-Bullying Committees support campus safety." },
      { icon: HeartHandshake, title: "Wellness counsellor and special educator", text: "Dedicated sessions support students’ emotional, behavioural, learning and developmental needs." },
      { icon: Cross, title: "Medical care on campus", text: "An MI room with a full-time nurse, regular health check-ups and an accessibility ramp for students who need it." },
      { icon: Bus, title: "Transport safety", text: "Female bus attendants and safety measures support students on their daily journeys." },
    ],
    radiusLabel: "15 km radius",
    legend: [
      { icon: Target, iconMobile: Crosshair, label: "15 km transport radius, subject to route availability", labelMobile: "15 km transport radius" },
      { icon: Bus, iconMobile: Bus, label: "Female bus attendants on school transport", labelMobile: "Female bus attendants" },
      { icon: MapPin, iconMobile: MapPin, label: "Next to Krishna Temple, Boduppal", labelMobile: "Next to Krishna Temple" },
    ],
  },

  results: {
    number: "2026",
    caption: "South Zone CBSE Chess Championship. Academic, sporting and cultural participation gives students opportunities to test their abilities and represent their school.",
    title: "Opportunities to participate. Reasons to be proud.",
    rows: [
      { label: "Host", text: "Hosted the CBSE Cluster Chess Championship" },
      { label: "Clusters", text: "CBSE cluster-level participation and achievements" },
      { label: "Culture", text: "DIGI GNAN digital learning initiative, and an original Bathukamma song released on YouTube" },
    ],
    // No board percentages or rankings, as the brief asks; no student scorecards either, so that row is hidden.
  },

  // The brief forbids sample quotes and placeholder review counts, so the section stays off (the template's bracketed quotes must not show). Add it back with approved reviews.
  testimonials: undefined,

  // Parent–school partnership (brief §8), in the design's optional band after the results.
  boarding: {
    eyebrow: "Parent–school partnership",
    title: "You shouldn’t have to wait for a report card to know how your child is doing.",
    body: "Regular conversations keep parents involved in their child’s learning and development.",
    enquire: "Request a callback",
    explore: "Book a campus visit",
    photos: [
      { src: img("principal-connect.jpg"), alt: "The Principal in conversation with parents", pill: "Principal–Parent Connect", icon: Handshake },
      { src: img("coffee-meet.jpg"), alt: "Parents and teachers at a coffee meet", pill: "Coffee meets", icon: Coffee },
      { src: img("ptm.jpg"), alt: "A parent–teacher meeting", pill: "Parent–teacher meetings", icon: MessagesSquare },
    ],
    cards: [
      { icon: Handshake, title: "Principal–Parent Connect", text: "Scheduled interactions to discuss progress, raise concerns and share suggestions directly with the Principal." },
      { icon: Coffee, title: "Coffee meets with parents", text: "Informal meetings that encourage open conversations and strengthen relationships between families and the school." },
      { icon: MessagesSquare, title: "Parent–teacher meetings", text: "Regular PTMs and result-analysis meetings on academics, behaviour, participation and areas for improvement." },
      { icon: PhoneCall, title: "Care calls and feedback", text: "Teachers connect with families through care calls, feedback discussions and regular communication." },
    ],
  },

  steps: {
    title: "Four steps to get started",
    body: "Our admissions team will guide you through the enquiry and admission process, including Grade I–X eligibility, fee details and availability.",
    items: [
      { icon: Mail, title: "Enquire", text: "Submit the enquiry form or contact the admissions team." },
      { icon: CalendarDays, title: "Visit the campus", text: "Explore classrooms, laboratories, sports facilities and learning spaces." },
      { icon: MessagesSquare, title: "Interaction", text: "Meet the admissions team and understand the grade-specific admission requirements." },
      { icon: Check, title: "Confirm admission", text: "Complete the applicable documentation and admission formalities." },
    ],
  },

  cta: {
    title: "Your child’s next school year starts with a conversation.",
    body: "Admissions open 2027–28 | Grades I–X | CBSE. Visit Pallavi Model School, Boduppal, and discover its academic programmes, facilities and student activities.",
    call: `Call ${page.school.contact.phoneDisplay}`,
    form: { title: "Request a callback", subtitle: "Fill in your details and our admissions team will call you back." },
  },
} satisfies CbseContent;
