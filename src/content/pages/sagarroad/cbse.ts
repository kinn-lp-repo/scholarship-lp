/**
 * Copy for Pallavi International School, Sagar Road · CBSE (/sagarroad/cbse).
 *
 * From content/PIS Sagar Road CBSE.md (Grades I–IX, admissions 2027–28),
 * fitted to the CBSE design's sections without changing the layout:
 *
 *   §1 hero                      → hero (the three slider captions are the three stats and the slide tags)
 *   §2 form                      → book (heading, subheading, badge; the form's fields are the design's)
 *   §3 trust strip               → trust (four highlights plus the group's legacy; this branch has no
 *                                  CBSE affiliation number on the contact sheet)
 *   §4 campus (4 cards)          → campus block: the four cards; the number is the classroom-support ratio
 *                                  (the brief gives no acreage)
 *   §5 academics                 → academics block: four stages (Grades I–III, IV–V, VI–VIII, IX) and four
 *                                  features; the grade ruler runs Grade 1 to Grade 9 with the same stages
 *   §6 signature programmes (5)  → the optional band after the results (4 cards: WordsWorth, Eduten,
 *                                  Logiquids, Signature Clubs); "Student Leadership" joins the chips and
 *                                  the sports intro (house roles and competitions)
 *   §7 sports                    → sports (the five named sports; "and other sporting opportunities" is the "5+")
 *   §8 safety + §10 partnership + §11 location
 *                                → safety: the §8 list split into four cards; the body carries the
 *                                  Parent Power Talks line and the location line; the map legend carries
 *                                  the areas served, a transport-enquiry prompt and the address.
 *                                  The brief claims no CCTV or bus-safety specifications, so none appear
 *                                  anywhere on the page (no cameras, guards, GPS or bus attendants), and
 *                                  no journey times or route promises are made.
 *   §9 results                   → results: participation items only (the brief gives no figures and asks
 *                                  for results to be verified before statistics are added)
 *   §10 testimonials             → left out: no approved parent reviews came with the brief
 *   §11 local discovery copy     → left out: keyword paragraphs are not shown on the page
 *   §12 steps, §13 CTA, §14 meta → steps, cta, meta
 *   §14 FAQ                      → left out: the CBSE design has no FAQ section (the client confirmed to skip it)
 *
 * Contact details come from src/content/schools.ts (the group's contact
 * sheet). The brief's phone is 8374290999; the sheet has 73866 34100, kept
 * until the school confirms. The email matches.
 *
 * The grade dropdown in the form comes from the CRM class master, which lists
 * NUR–IX for this branch; the brief covers Grades I–IX.
 *
 * Photos: /public/images/sagarroad/cbse/<file>, named below; the design's
 * mint placeholder shows until a file is added.
 */
import {
  BookOpen,
  Bot,
  Bus,
  Calculator,
  CalendarDays,
  Check,
  Crosshair,
  Drama,
  Flag,
  FlaskConical,
  Globe,
  Handshake,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
  MessagesSquare,
  Mic,
  Monitor,
  Palette,
  Puzzle,
  ShieldCheck,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import type { CbseContent } from "@/content/types";
import { buildCbseContent } from "@/content/template";
import { requirePage } from "@/content/programs";

const page = requirePage("sagarroad", "cbse");
const base = buildCbseContent(page);
const img = (file: string) => `/images/sagarroad/cbse/${file}`;

export default {
  ...base,

  meta: {
    title: "PIS Sagar Road | CBSE Grades I–IX Admissions 2027–28 | Ibrahimpatnam",
    description: "PIS Sagar Road offers CBSE Grades I–IX in Ibrahimpatnam. Explore academics, learning experiences, facilities and admissions for 2027–28.",
  },

  hero: {
    eyebrow: "CBSE | Grades I–IX | Admissions open 2027–28",
    titlePlain: "What if confidence grew ",
    titleAccent: "with every lesson?",
    body: "At PIS Sagar Road, hands-on CBSE learning, stronger communication and opportunities to lead help each child put knowledge into practice.",
    primary: "Enquire now",
    stats: [
      { value: "Activity-based", label: "CBSE learning" },
      { value: "3 programmes", label: "WordsWorth, Eduten and Logiquids" },
      { value: "Student voice", label: "and leadership" },
    ],
    slides: [
      { src: img("classroom.jpg"), alt: "Students in a spacious PIS Sagar Road classroom", tag: "Activity-based CBSE learning", title: "Spacious, well-ventilated classrooms" },
      { src: img("speaking-walls.jpg"), alt: "Students at a speaking wall in a learning corridor", tag: "Activity-based CBSE learning", title: "Speaking walls and bright learning corridors" },
      { src: img("wordsworth.jpg"), alt: "Students at a WordsWorth speaking activity", tag: "WordsWorth, Eduten and Logiquids", title: "English communication, vocabulary and speaking" },
      { src: img("eduten.jpg"), alt: "Students at digital Mathematics practice", tag: "WordsWorth, Eduten and Logiquids", title: "Personalised digital Mathematics and logical reasoning" },
      { src: img("assembly.jpg"), alt: "Students leading a school assembly", tag: "Student voice and leadership", title: "SLC, student-led assemblies and house roles" },
      { src: img("clubs.jpg"), alt: "Students at a signature club session", tag: "Student voice and leadership", title: "Radio Pallavi, MUN and signature clubs" },
    ],
  },

  book: {
    title: "Begin your child’s admission journey",
    subtitle: "Enquire about CBSE Grades I–IX at PIS Sagar Road. Our admissions team will call you back.",
    badge: "Admissions open 2027–28",
  },

  // Grades I–IX; the brief's four academic stages are the ruler's bands.
  gradeRuler: {
    grades: ["Grade 1", "2", "3", "4", "5", "6", "7", "8", "Grade 9"],
    stages: [
      { label: "Foundations", span: 3 },
      { label: "Concepts", span: 2 },
      { label: "Depth", span: 3 },
      { label: "Mastery", span: 1 },
    ],
  },

  trust: [
    { icon: Leaf, title: "Activity-based", text: "CBSE learning" },
    { icon: BookOpen, title: "WordsWorth, Eduten and Logiquids", text: "English, Mathematics and reasoning programmes" },
    { icon: Megaphone, title: "Student voice and leadership", text: "SLC, assemblies and house roles" },
    { icon: Palette, title: "Arts, sports and signature clubs", text: "Beyond the classroom" },
    { icon: Globe, title: "Pallavi Group of Schools", text: "Over 30 years of educational legacy" },
  ],

  acres: {
    number: "30:1",
    unit: "for Grades I–III; 35:1 from Grade IV",
    title: "Spaces that make learning active.",
    body: "Explore the learning environments and facilities at PIS Sagar Road: spacious, well-ventilated classrooms for active, collaborative learning, speaking walls that extend lessons beyond desks, and bright corridors that display student work, creativity and achievements. ICT-supported teaching brings digital projects, coding and robotics experiences into the school day.",
    items: [
      { icon: Users, title: "Spacious classrooms", text: "Well-ventilated rooms support active, collaborative learning." },
      { icon: Lightbulb, title: "Speaking walls", text: "Interactive learning spaces extend lessons beyond desks." },
      { icon: Palette, title: "Bright learning corridors", text: "Student work, creativity and achievements are displayed throughout the campus." },
      { icon: Monitor, title: "Technology-enabled learning", text: "ICT-supported teaching, digital projects, coding and robotics experiences." },
    ],
    gallery: [
      { src: img("classroom.jpg"), alt: "A spacious, well-ventilated classroom", pill: "Spacious classrooms", icon: Users },
      { src: img("speaking-walls.jpg"), alt: "A speaking wall in a learning corridor", pill: "Speaking walls", icon: Lightbulb },
      { src: img("robotics.jpg"), alt: "Students at a coding and robotics session", pill: "Coding and robotics", icon: Bot },
    ],
  },

  pedagogy: {
    title: "Strong academics. Practical understanding.",
    body: "At PIS Sagar Road, hands-on CBSE learning, stronger communication and opportunities to lead help each child put knowledge into practice. Classroom support is 30:1 for Grades I–III and 35:1 for Grades IV–IX.",
    image: { src: img("learning-by-doing.jpg"), alt: "Students at an experiment-based lesson", pill: "Learning by doing", icon: FlaskConical },
    stages: [
      { grades: "Grades 1–3", title: "Foundations", text: "Foundational literacy, numeracy, communication and hands-on exploration." },
      { grades: "Grades 4–5", title: "Concepts", text: "Deeper conceptual learning, projects and independent expression." },
      { grades: "Grades 6–8", title: "Depth", text: "Subject depth, critical thinking, collaboration and applied learning." },
      { grades: "Grade 9", title: "Mastery", text: "Stronger subject mastery, disciplined preparation and informed decisions." },
    ],
    features: [
      { icon: FlaskConical, title: "Learning by doing", text: "Experiments, projects, activities and practical applications strengthen conceptual understanding." },
      { icon: Mic, title: "Language and communication", text: "Listening, speaking, reading and writing skills, vocabulary and confident expression." },
      { icon: Puzzle, title: "Differentiated learning", text: "Skill-based teaching and responsive support across individual learning needs." },
      { icon: HeartHandshake, title: "Thinking and wellbeing", text: "Critical thinking, collaboration, empathy, reflection and social-emotional development." },
    ],
    programmes: {
      title: "Distinctive learning experiences",
      sub: "Programmes, clubs and leadership roles within the school routine.",
      chips: ["WordsWorth", "Eduten", "Logiquids", "Eco Club", "Drama Club", "Radio Pallavi", "Robotics Club", "MUN", "Student leadership"],
    },
  },

  sports: {
    number: "5+",
    title: "sports and more. Movement, teamwork and confidence.",
    intro: "Skating, Taekwondo, shooting, fencing, pickleball and other sporting opportunities, with inter-house and external competition exposure. House roles and competitions give students chances to lead as well as play.",
    list: ["Skating", "Taekwondo", "Shooting", "Fencing", "Pickleball"],
    academies: [
      { name: "Inter-house competitions", role: "Regular competition within the school" },
      { name: "External competitions", role: "Exposure beyond the campus" },
      { name: "Skating and pickleball", role: "Movement, balance and play" },
      { name: "Taekwondo, shooting and fencing", role: "Focus, discipline and control" },
    ],
    gallery: [
      { src: img("skating.jpg"), alt: "Students at skating practice", pill: "Sports practice", icon: Trophy },
      { src: img("pickleball.jpg"), alt: "Students playing pickleball", pill: "Teamwork", icon: Users },
      { src: img("competition.jpg"), alt: "Students at an inter-house competition", pill: "Competitions", icon: Flag },
    ],
  },

  safety: {
    title: "A caring environment for every learner.",
    body: "A caring, supportive learning environment runs through the school day, with student and teacher wellbeing programmes, social-emotional learning, life skills and values in action. Parent Power Talks and opportunities for collaborative school engagement strengthen communication, confidence and the school–home partnership. The school serves Sagar Road and Ibrahimpatnam, including Chintapally Guda, Adibatla, Mangalpally, Kongara Kalan and surrounding Nagarjuna Sagar Highway communities.",
    items: [
      { icon: HeartPulse, title: "Student wellbeing programmes", text: "A caring, supportive environment that looks after each child’s wellbeing." },
      { icon: Handshake, title: "Teacher wellbeing", text: "Wellbeing programmes for teachers, so the adults in the classroom are supported too." },
      { icon: HeartHandshake, title: "Social-emotional learning and life skills", text: "Empathy, reflection, collaboration and everyday life skills within the school routine." },
      { icon: ShieldCheck, title: "Values in action", text: "Values practised through daily school life, not only taught in lessons." },
    ],
    radiusLabel: "Sagar Road, Ibrahimpatnam",
    legend: [
      { icon: Target, iconMobile: Crosshair, label: "Chintapally Guda, Adibatla, Mangalpally, Kongara Kalan and surrounding Nagarjuna Sagar Highway communities", labelMobile: "Chintapally Guda, Adibatla, Mangalpally, Kongara Kalan" },
      { icon: Bus, iconMobile: Bus, label: "Ask admissions about transport routes and stops", labelMobile: "Ask admissions about transport" },
      { icon: MapPin, iconMobile: MapPin, label: "Hyderabad–Nagarjuna Sagar Highway, Chintapally Guda", labelMobile: "Nagarjuna Sagar Highway, Chintapally Guda" },
    ],
  },

  results: {
    number: "9",
    caption: "CBSE grades, I to IX, on this campus. Students take part in Olympiads and academic competitions, with medals and recognition at school and zonal levels.",
    title: "Participation, progress and achievement.",
    rows: [
      { label: "Olympiads", text: "Participation in Olympiads across the grades" },
      { label: "Academic competitions", text: "Participation in academic competitions beyond the classroom" },
      { label: "Recognition", text: "Medals and recognition at school and zonal levels" },
    ],
    // No figures or student scorecards: the brief asks for results to be verified before statistics are added.
  },

  // The brief allows approved parent reviews only and none came with it; the section stays off until they do.
  testimonials: undefined,

  // Signature programmes and future skills (brief §6), in the design's optional band after the results.
  boarding: {
    eyebrow: "Signature programmes and future skills",
    title: "Distinctive learning experiences.",
    body: "Programmes and clubs that give children more ways to communicate, reason and lead.",
    enquire: "Enquire now",
    explore: "Book a campus visit",
    photos: [
      { src: img("wordsworth.jpg"), alt: "Students at a WordsWorth speaking activity", pill: "WordsWorth", icon: BookOpen },
      { src: img("eduten.jpg"), alt: "Students at digital Mathematics practice", pill: "Eduten and Logiquids", icon: Calculator },
      { src: img("clubs.jpg"), alt: "Students at a Drama Club session", pill: "Signature Clubs", icon: Drama },
    ],
    cards: [
      { icon: BookOpen, title: "WordsWorth", text: "English communication, vocabulary, pronunciation, listening and speaking." },
      { icon: Calculator, title: "Eduten", text: "Personalised digital Mathematics practice and problem-solving." },
      { icon: Puzzle, title: "Logiquids", text: "Mathematical thinking, logical reasoning and problem-solving activities." },
      { icon: Drama, title: "Signature Clubs", text: "Eco Club, Master Chef, Drama Club, Inquiry Club, Math Club, Radio Pallavi, Robotics Club and MUN." },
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
    body: "Explore CBSE Grades I–IX at PIS Sagar Road. Enquire for admissions 2027–28.",
    call: `Call ${page.school.contact.phoneDisplay}`,
    form: { title: "Enquire for admissions 2027–28", subtitle: "Fill in your details and our admissions team will call you back." },
  },
} satisfies CbseContent;
