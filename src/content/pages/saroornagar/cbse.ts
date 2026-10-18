/**
 * Copy for Pallavi Aware International School, Saroornagar · CBSE (/saroornagar/cbse).
 *
 * From content/PAIS Saroornagar CBSE.md (Grades I–X, admissions 2027–28),
 * fitted to the CBSE design's sections without changing the layout:
 *
 *   §1 hero                      → hero (the three slider captions are the three stats and the slide tags)
 *   §2 form                      → book (heading, subheading, badge; the form's fields are the design's)
 *   §3 trust strip               → trust (four highlights plus the CBSE affiliation)
 *   §4 campus (5 cards)          → campus block: four cards; "Sports Infrastructure" moves to the sports section;
 *                                  the §5 classroom-support ratios (30:1, 35:1) are in the body
 *   §5 academics                 → academics block: four stages (Grades I–III, IV–V, VI–VIII, IX–X) and four
 *                                  features; the grade ruler runs Grade 1 to Grade 10 with the same stages
 *   §6 signature programmes (5)  → the optional band after the results (4 cards: Radio Pallavi, Candicon,
 *                                  Kaushal Bodh and Kaushal Mela, Everyday class assemblies); "Skipping &
 *                                  Surya Namaskar" is folded into the sports section
 *   §7 sports                    → sports (with the §4 sports card: cricket ground, skating rink, Taekwondo and yoga)
 *   §8 safety + §10 partnership + §11 location
 *                                → safety: the §8 list split into four cards; the body carries the
 *                                  parent-partnership practices and the location line; the map legend
 *                                  carries the areas served, school transport and the address landmark.
 *                                  The §11 LOCAL DISCOVERY COPY keyword paragraphs are not shown anywhere.
 *   §9 results                   → results: 100% Class X, SOF Olympiads, CBSE clusters and the medals as a row.
 *                                  The named students stay commented out until the school confirms names,
 *                                  dates and certificates (the brief asks for that before publishing tiles)
 *   §10 testimonials             → left out: no approved parent reviews came with the brief
 *   §12 steps, §13 CTA, §14 meta → steps, cta, meta
 *   §14 FAQ                      → left out: the CBSE design has no FAQ section (the client confirmed to skip it)
 *
 * Contact details come from src/content/schools.ts (the group's contact
 * sheet). The brief's email is infopais@pallavimodelschools.org; the sheet
 * has admissionspais@pallavimodelschools.org, kept until the school confirms.
 * The phone matches.
 *
 * Photos: /public/images/saroornagar/cbse/<file>, named below; the design's
 * mint placeholder shows until a file is added.
 */
import {
  Award,
  BadgeCheck,
  BookOpen,
  Bus,
  CalendarDays,
  Cctv,
  Check,
  ClipboardList,
  Cross,
  Crosshair,
  Drama,
  Flag,
  FlaskConical,
  Leaf,
  Library,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  MessagesSquare,
  Mic,
  Monitor,
  Puzzle,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import type { CbseContent } from "@/content/types";
import { buildCbseContent } from "@/content/template";
import { requirePage } from "@/content/programs";

const page = requirePage("saroornagar", "cbse");
const base = buildCbseContent(page);
const img = (file: string) => `/images/saroornagar/cbse/${file}`;

export default {
  ...base,

  meta: {
    title: "PAIS Saroornagar | CBSE Grades I–X Admissions 2027–28 | Saroornagar",
    description: "PAIS Saroornagar offers CBSE Grades I–X in Saroornagar. Explore academics, learning experiences, facilities and admissions for 2027–28.",
  },

  hero: {
    eyebrow: "CBSE | Grades I–X | Admissions open 2027–28",
    titlePlain: "A place where every child is heard, valued and ",
    titleAccent: "empowered to shine.",
    body: "At PAIS Saroornagar, consistent CBSE academics, everyday class assemblies, student-led radio and individual support help learners build confidence.",
    primary: "Enquire now",
    stats: [
      { value: "100%", label: "Class X board results" },
      { value: "3 acres", label: "of campus" },
      { value: "Radio Pallavi", label: "and Candicon, student-led platforms" },
    ],
    slides: [
      { src: img("classroom.jpg"), alt: "Students in a classroom with an interactive IDP panel", tag: "100% Class X board results", title: "Interactive IDP panels in every classroom from Grades III–X" },
      { src: img("campus.jpg"), alt: "The PAIS Saroornagar campus", tag: "3-acre campus", title: "A spacious, green campus with air-conditioned classrooms" },
      { src: img("radio.jpg"), alt: "Students presenting on Radio Pallavi", tag: "Radio Pallavi & Candicon", title: "Student-led radio and candid conversations" },
      { src: img("science-lab.jpg"), alt: "Students in the composite science lab", tag: "100% Class X board results", title: "A composite science lab and a well-equipped computer lab" },
      { src: img("cricket.jpg"), alt: "Students on the cricket ground", tag: "3-acre campus", title: "Cricket ground, skating rink, Taekwondo and yoga facilities" },
      { src: img("assembly.jpg"), alt: "Students at a class assembly", tag: "Radio Pallavi & Candicon", title: "Everyday class assemblies, library, AV and dance rooms" },
    ],
  },

  book: {
    title: "Begin your child’s admission journey",
    subtitle: "Enquire about CBSE Grades I–X at PAIS Saroornagar. Our admissions team will call you back.",
    badge: "Admissions open 2027–28",
  },

  // The brief's four academic stages are the ruler's bands.
  gradeRuler: {
    ...base.gradeRuler,
    stages: [
      { label: "Foundations", span: 3 },
      { label: "Concepts", span: 2 },
      { label: "Depth", span: 3 },
      { label: "Mastery", span: 2 },
    ],
  },

  trust: [
    { icon: BadgeCheck, title: "CBSE affiliated", text: `Affiliation No. ${page.school.affiliationNo}` },
    { icon: Award, title: "100% Class X", text: "Board results, as reported by the school" },
    { icon: Leaf, title: "3-acre campus", text: "Spacious, green grounds" },
    { icon: Mic, title: "Radio Pallavi and Candicon", text: "Student-led platforms" },
    { icon: Monitor, title: "Technology-enabled", text: "Interactive panels in Grades III–X" },
  ],

  acres: {
    number: "3",
    unit: "acre campus",
    title: "Spaces that make learning active.",
    body: "Explore the learning environments and facilities at PAIS Saroornagar: well-ventilated, air-conditioned classrooms with interactive IDP panels from Grades III–X, a composite science lab, a computer lab, a library, an AV room, a dance room and spaces for co-curricular activities. Classroom support is 30:1 for Grades I–IV and 35:1 from Grade V onwards.",
    items: [
      { icon: Leaf, title: "3-acre campus", text: "A spacious, green campus with well-ventilated, air-conditioned classrooms." },
      { icon: Monitor, title: "Interactive IDP panels", text: "Digital panels in every classroom from Grades III–X." },
      { icon: FlaskConical, title: "Science and computer labs", text: "A composite science lab and well-equipped computer lab." },
      { icon: Library, title: "Library and creative spaces", text: "Library, AV room, dance room and spaces for co-curricular activities." },
    ],
    gallery: [
      { src: img("campus.jpg"), alt: "The green campus", pill: "3-acre campus", icon: Leaf },
      { src: img("classroom.jpg"), alt: "A classroom with an interactive IDP panel", pill: "Interactive IDP panels", icon: Monitor },
      { src: img("science-lab.jpg"), alt: "Students in the composite science lab", pill: "Science and computer labs", icon: FlaskConical },
    ],
  },

  pedagogy: {
    title: "Strong academics. Practical understanding.",
    body: "At PAIS Saroornagar, consistent CBSE academics, everyday class assemblies, student-led radio and individual support help learners build confidence.",
    image: { src: img("learning.jpg"), alt: "Students at a hands-on project with their teacher", pill: "Learning by doing", icon: Puzzle },
    stages: [
      { grades: "Grades 1–3", title: "Foundations", text: "Foundational literacy, numeracy, communication and hands-on exploration." },
      { grades: "Grades 4–5", title: "Concepts", text: "Deeper conceptual learning, projects and independent expression." },
      { grades: "Grades 6–8", title: "Depth", text: "Subject depth, critical thinking, collaboration and applied learning." },
      { grades: "Grades 9–10", title: "Mastery", text: "Stronger subject mastery, disciplined preparation and informed decisions." },
    ],
    features: [
      { icon: BookOpen, title: "Conceptual foundations", text: "Competency-based teaching, mental Maths, reading practice and continuous reinforcement." },
      { icon: Users, title: "Individual progress", text: "Differentiated teaching, remedial and enrichment programmes support varied learning needs." },
      { icon: Puzzle, title: "Learning by doing", text: "Hands-on projects, collaboration, HOTS and critical-thinking activities." },
      { icon: Megaphone, title: "Student voice", text: "Class-wise assemblies, presentations and student-led events encourage participation." },
    ],
    programmes: {
      title: "Distinctive learning experiences",
      sub: "Programmes and platforms within the school routine.",
      chips: ["Radio Pallavi", "Candicon", "Kaushal Bodh", "Kaushal Mela", "Everyday class assemblies", "NCC", "Skipping", "Surya Namaskar"],
    },
  },

  sports: {
    number: "10",
    title: "sports and activities. Movement, teamwork and confidence.",
    intro: "Cricket, football, handball, skating, Taekwondo, kabaddi, kho kho, yoga, NCC and skipping, with a cricket ground, skating rink, Taekwondo and yoga facilities on campus. The school also reports regular coaching and inter-school competition participation, and skipping and Surya Namaskar give structured opportunities for fitness, coordination, mindfulness and discipline.",
    list: ["Cricket", "Football", "Handball", "Skating", "Taekwondo", "Kabaddi", "Kho kho", "Yoga", "NCC", "Skipping"],
    academies: [
      { name: "Regular coaching", role: "Across the school’s sports, as reported by the school" },
      { name: "Inter-school competitions", role: "Participation in inter-school events" },
      { name: "Skipping and Surya Namaskar", role: "Fitness, coordination, mindfulness and discipline" },
      { name: "NCC", role: "Discipline and teamwork" },
    ],
    gallery: [
      { src: img("cricket.jpg"), alt: "Students on the cricket ground", pill: "Cricket ground", icon: Trophy },
      { src: img("skating.jpg"), alt: "Students at the skating rink", pill: "Skating rink", icon: Trophy },
      { src: img("taekwondo.jpg"), alt: "Students at Taekwondo practice", pill: "Taekwondo", icon: Target },
    ],
  },

  safety: {
    title: "A caring environment for every learner.",
    body: "Safety and wellbeing are part of the school day, from CCTV surveillance and controlled entry to a school nurse and counsellor on campus. Parents stay close to it through PTMs, parent orientations, school events, personalised follow-ups and the Digital Campus app. The school is in Saroornagar and serves families from LB Nagar, Kothapet, Dilsukhnagar, Nagole, Chaitanyapuri, Vanasthalipuram, Hastinapuram, Hayathnagar and Saidabad.",
    items: [
      { icon: Cctv, title: "Secure campus", text: "CCTV surveillance, controlled entry and visitor verification, and trained security." },
      { icon: Flag, title: "Drills and fire readiness", text: "Safety drills and fire readiness on campus." },
      { icon: Cross, title: "Health on campus", text: "First-aid support, a school nurse and a counsellor." },
      { icon: ClipboardList, title: "Awareness", text: "POCSO and POSH awareness." },
    ],
    radiusLabel: "Saroornagar, LB Nagar",
    legend: [
      { icon: Target, iconMobile: Crosshair, label: "Saroornagar, LB Nagar, Kothapet, Dilsukhnagar, Nagole, Chaitanyapuri, Vanasthalipuram, Hastinapuram, Hayathnagar and Saidabad", labelMobile: "Saroornagar, LB Nagar, Dilsukhnagar and nearby areas" },
      { icon: Bus, iconMobile: Bus, label: "School transport; confirm routes and stops with admissions", labelMobile: "School transport; confirm routes with admissions" },
      { icon: MapPin, iconMobile: MapPin, label: "Beside Aware Global Hospitals, Bairamalguda", labelMobile: "Beside Aware Global Hospitals" },
    ],
  },

  results: {
    number: "100%",
    caption: "Class X board results, as reported by the school.",
    title: "Participation, progress and achievement.",
    rows: [
      { label: "Olympiads", text: "SOF Olympiad participation" },
      { label: "Clusters", text: "CBSE cluster involvement" },
      { label: "Medals", text: "Archery bronze at CBSE clusters, district yoga gold, 5 km marathon silver and state Kudo karate gold" },
    ],
    // Individual award tiles go live once the school confirms names, dates and certificates (brief §9):
    // students: [
    //   { name: "Lohith Aanand", sub: "Archery, CBSE clusters", score: "Bronze" },
    //   { name: "Vidwan", sub: "District yoga", score: "Gold" },
    //   { name: "Tvisha", sub: "5 km marathon", score: "Silver" },
    //   { name: "Lakshmi Samhitha", sub: "State Kudo karate", score: "Gold" },
    // ],
  },

  // The brief allows approved parent reviews only and none came with it; the section stays off until they do.
  testimonials: undefined,

  // Signature programmes and future skills (brief §6), in the design's optional band after the results.
  boarding: {
    eyebrow: "Signature programmes and future skills",
    title: "Distinctive learning experiences.",
    body: "Platforms and programmes that give every learner a place to speak, make and lead.",
    enquire: "Enquire now",
    explore: "Book a campus visit",
    photos: [
      { src: img("radio.jpg"), alt: "Students presenting on Radio Pallavi", pill: "Radio Pallavi", icon: Mic },
      { src: img("kaushal-mela.jpg"), alt: "Students presenting projects at Kaushal Mela", pill: "Kaushal Mela", icon: Lightbulb },
      { src: img("assembly.jpg"), alt: "Students at a class assembly", pill: "Class assemblies", icon: Drama },
    ],
    cards: [
      { icon: Mic, title: "Radio Pallavi", text: "Student-led radio and communication opportunities." },
      { icon: MessagesSquare, title: "Candicon", text: "A school initiative where students can share candid thoughts." },
      { icon: Lightbulb, title: "Kaushal Bodh and Kaushal Mela", text: "Skill exposure, project-based learning and entrepreneurial thinking." },
      { icon: Drama, title: "Everyday class assemblies", text: "A platform for each learner to speak, perform and take responsibility." },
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
    body: "Explore CBSE Grades I–X at PAIS Saroornagar. Enquire for admissions 2027–28.",
    call: `Call ${page.school.contact.phoneDisplay}`,
    form: { title: "Enquire for admissions 2027–28", subtitle: "Fill in your details and our admissions team will call you back." },
  },
} satisfies CbseContent;
