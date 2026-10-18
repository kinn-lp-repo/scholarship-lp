/**
 * Copy for Pallavi International School, Keesara · CBSE (/keesara/cbse).
 *
 * From content/PIS KEESARA  CBSE.md (developer handoff, Grades I–X, admissions
 * 2027–28), fitted to the CBSE design's sections:
 *
 *   §1 hero                                  → hero
 *   §2 introduction + §8 infrastructure      → campus block (the "4.5 acres" number)
 *   §3 primary, §4 academics, §5 programmes  → academics block (stages, features, chips)
 *   §6 sports                                → sports
 *   §9 safety (+ §13 location copy)          → safety; the map legend names the areas served
 *   §10 results                              → results (no student scorecards supplied, so that row is hidden)
 *   §11 testimonials                         → left out: the brief allows approved parent reviews only, and none came with it
 *   §12 steps, §13 final CTA                 → steps, cta
 *   SEO metadata                             → meta
 *
 * The IIT Foundation / JEE & NEET section stays out: the brief says not to
 * imply the programmes are open to every grade, so they are the chips under
 * the academics block, with a line to ask admissions.
 *
 * Contact details come from src/content/schools.ts (the group's contact
 * sheet). The brief spells the email admissions_keesara@…; the sheet has
 * admissionskeesara@…, kept here until the school confirms.
 *
 * Photos: /public/images/keesara/cbse/<file>, named below; the design's mint
 * placeholder shows until a file is added.
 */
import {
  Award,
  BadgeCheck,
  Bot,
  Bus,
  CalendarDays,
  Check,
  Crosshair,
  FlaskConical,
  Globe,
  HeartPulse,
  Leaf,
  Lightbulb,
  Mail,
  MapPin,
  MessagesSquare,
  Microscope,
  Monitor,
  ShieldCheck,
  Target,
  Trophy,
  Users,
  Waves,
} from "lucide-react";
import type { CbseContent } from "@/content/types";
import { buildCbseContent } from "@/content/template";
import { requirePage } from "@/content/programs";

const page = requirePage("keesara", "cbse");
const base = buildCbseContent(page);
const img = (file: string) => `/images/keesara/cbse/${file}`;

export default {
  ...base,

  meta: {
    title: "Pallavi International School Keesara | CBSE Admissions 2027–28",
    description: "Discover Pallavi International School, Keesara. CBSE academics, STEM, robotics, swimming, sports and a 4.5-acre campus. Admissions 2027–28 open.",
  },

  hero: {
    eyebrow: "CBSE Grades I–X | Admissions open 2027–28",
    titlePlain: "Strong academics, and the freedom to explore more. ",
    titleAccent: "At PIS Keesara, that’s every school day.",
    body: "Experienced teachers, practical learning, STEM and robotics, swimming, sports and creative activities. Discover a CBSE learning environment supported by a 4.5-acre campus and over 30 years of educational legacy.",
    primary: "Enquire now",
    stats: [
      { value: "30+ years", label: "of educational legacy" },
      { value: "4.5 acres", label: "of campus in Keesara" },
      { value: "30:1", label: "student–teacher ratio" },
    ],
    slides: [
      { src: img("classroom.jpg"), alt: "Students in a PIS Keesara classroom", tag: "Classroom learning", title: "Concept clarity in every lesson" },
      { src: img("stem-robotics.jpg"), alt: "Students building a robot in the STEM lab", tag: "STEM and robotics", title: "Logical thinking, hands on" },
      { src: img("swimming.jpg"), alt: "Students in the swimming pool", tag: "Swimming", title: "From their first swim" },
      { src: img("sports.jpg"), alt: "Students on the sports ground", tag: "Sports", title: "Practise, participate, compete" },
      { src: img("creative-activities.jpg"), alt: "Students at an art and music activity", tag: "Creative activities", title: "Art, music and the stage" },
      { src: img("campus.jpg"), alt: "The PIS Keesara campus", tag: "Campus life", title: "4.5 acres in Keesara" },
    ],
  },

  book: {
    title: "Book a campus visit",
    subtitle: "Share your details and our admissions team will call you back within one working day to arrange it.",
    badge: "Admissions open 2027–28",
  },

  trust: [
    { icon: BadgeCheck, title: "CBSE affiliated", text: `Affiliation No. ${page.school.affiliationNo}` },
    { icon: Award, title: "30+ years", text: "of educational legacy" },
    { icon: Leaf, title: "4.5-acre campus", text: "Classrooms, labs, pool and grounds" },
    { icon: Users, title: "30:1 ratio", text: "Approachable teachers, individual guidance" },
    { icon: Globe, title: "Pallavi Group of Schools", text: "Over 30 years of educational legacy" },
  ],

  acres: {
    number: "4.5",
    unit: "acres",
    title: "A school day with more to look forward to",
    body: "Pallavi International School, Keesara, combines CBSE academics with experiential learning, modern classrooms and opportunities beyond textbooks, all within one campus. With a 30:1 student–teacher ratio and approachable teachers, students get the guidance to understand concepts, develop their interests and progress with confidence.",
    items: [
      { icon: Monitor, title: "Smart classrooms", text: "Ventilated classrooms with interactive panels and multimedia teaching resources." },
      { icon: FlaskConical, title: "Science and computer laboratories", text: "Well-equipped laboratories for experiments, demonstrations and practical learning." },
      { icon: Bot, title: "STEM and robotics spaces", text: "Facilities that support technology-based activities, analytical thinking and innovation." },
      { icon: Waves, title: "Sports grounds and swimming pool", text: "Dedicated facilities for outdoor sports, swimming and physical development." },
    ],
    gallery: [
      { src: img("classroom.jpg"), alt: "A smart classroom with an interactive panel", pill: "Smart classrooms", icon: Monitor },
      { src: img("science-lab.jpg"), alt: "Students in the science laboratory", pill: "Science labs", icon: FlaskConical },
      { src: img("swimming.jpg"), alt: "The swimming pool", pill: "Swimming pool", icon: Waves },
    ],
  },

  pedagogy: {
    title: "When students understand how something works, they remember more than the answer.",
    body: "CBSE learning at PIS Keesara combines concept clarity, practical experiments, discussions and technology-enabled lessons. Strong reading and numeracy, classroom experiments, creative activities and collaborative projects give students in Grades I–V something new to try every day, and the confidence to build on it.",
    image: { src: img("experiments.jpg"), alt: "Students doing a classroom experiment with their teacher", pill: "Science through experience", icon: Microscope },
    stages: [
      { grades: "Grades 1–2", title: "Foundational", text: "Reading programmes, storytelling and number activities build comprehension, vocabulary and early numeracy." },
      { grades: "Grades 3–5", title: "Preparatory", text: "Puzzles, simple experiments, guided projects and group work strengthen reasoning, observation and teamwork." },
      { grades: "Grades 6–8", title: "Middle", text: "Concept-based lessons, experiments, STEM and robotics connect classroom knowledge with practical situations." },
      { grades: "Grades 9–10", title: "Secondary", text: "Board preparation with timely syllabus completion, manageable assessments and personalised academic support." },
    ],
    features: [
      { icon: Lightbulb, title: "Concept-based learning", text: "Students explore the reasoning behind concepts rather than depending only on memorisation." },
      { icon: FlaskConical, title: "Experiential learning", text: "Experiments, projects and hands-on activities connect classroom knowledge with practical situations." },
      { icon: Bot, title: "STEM and robotics", text: "Interdisciplinary activities develop logical thinking, problem-solving and early technology skills." },
      { icon: Users, title: "Personalised academic support", text: "Approachable teachers, timely syllabus completion and manageable assessments support consistent progress." },
    ],
    programmes: {
      title: "More practice. More challenges. More ways to improve.",
      sub: "Ask admissions which programmes are active for your child’s grade.",
      chips: ["Aakash IIT Foundation", "Mindspark", "First Mile", "Cognospace", "Indfame", "Logiqids"],
    },
  },

  sports: {
    number: "7",
    title: "sports. From their first swim to their first big match.",
    intro: "A 4.5-acre campus with facilities for swimming, cricket, football, basketball, volleyball, skating and Taekwondo gives students opportunities to practise, participate and compete, and school competitions give them the chance to represent their teams.",
    list: ["Swimming", "Cricket", "Football", "Basketball", "Volleyball", "Skating", "Taekwondo"],
    academies: [
      { name: "Coordination", role: "Built through regular physical activity" },
      { name: "Discipline", role: "Training, practice and routine" },
      { name: "Teamwork", role: "Playing for a team, not just yourself" },
      { name: "Resilience", role: "Learning from every match" },
    ],
    gallery: [
      { src: img("swimming.jpg"), alt: "Students in the swimming pool", pill: "Swimming", icon: Waves },
      { src: img("cricket.jpg"), alt: "Students playing cricket", pill: "Cricket", icon: Trophy },
      { src: img("football.jpg"), alt: "Students playing football", pill: "Football", icon: Trophy },
    ],
  },

  safety: {
    title: "A school where your child is known, heard and supported",
    body: "Campus security, caring teachers and individual attention help create a supportive learning environment. Families from ECIL, Dammaiguda, Nagaram, Rampally, Jawaharnagar, Cheeryal and Bogaram can check travel distances and current transport routes with our admissions team.",
    items: [
      { icon: ShieldCheck, title: "Campus safety", text: "School security measures and supervised facilities support student safety throughout the day." },
      { icon: Bus, title: "GPS-tracked transport", text: "School transport with GPS tracking supports organised student travel." },
      { icon: Users, title: "Caring teachers", text: "A 30:1 student–teacher ratio supports regular interaction and individual guidance." },
      { icon: HeartPulse, title: "Emotional well-being", text: "Teachers encourage mutual respect, collaborative learning and a balanced approach to academic progress." },
    ],
    radiusLabel: "Routes across Keesara and nearby areas",
    legend: [
      { icon: Target, iconMobile: Crosshair, label: "GPS tracking on school transport", labelMobile: "GPS-tracked transport" },
      { icon: Bus, iconMobile: Bus, label: "Routes to ECIL, Dammaiguda, Nagaram and Rampally", labelMobile: "ECIL, Dammaiguda, Nagaram, Rampally" },
      { icon: MapPin, iconMobile: MapPin, label: "Ahmedguda, Keesara Mandal", labelMobile: "Ahmedguda, Keesara" },
    ],
  },

  results: {
    number: "100%",
    caption: "CBSE Class X board pass rate. Focused preparation, experienced teachers and regular practice behind it.",
    title: "Strong results. Consistent effort behind them.",
    rows: [
      { label: "100%", text: "Class X CBSE board pass results, with strong student scores" },
      { label: "Olympiads", text: "Student ranks and medals in Science, Mathematics, English and Cyber Olympiads" },
      { label: "State level", text: "District- and state-level achievements in Yoga, sports and student activities" },
    ],
    // No student names or scores in the brief; the row of five scorecards is hidden until they are supplied.
  },

  // The brief asks for approved parent reviews and verified ratings only; none came with it, so the section stays off (the template's bracketed quotes must not show).
  testimonials: undefined,

  steps: {
    title: "Four simple steps to get started",
    body: "Our admissions team will help you understand the programmes, visit the campus and complete the admission process.",
    items: [
      { icon: Mail, title: "Enquire", text: "Complete the enquiry form or contact our admissions team." },
      { icon: CalendarDays, title: "Visit the campus", text: "Explore classrooms, laboratories, sports facilities and learning spaces." },
      { icon: MessagesSquare, title: "Student interaction", text: "Understand the grade-specific interaction and admission requirements." },
      { icon: Check, title: "Confirm admission", text: "Complete the required documentation and admission formalities. Grade-specific fee details are available from the admissions team." },
    ],
  },

  cta: {
    title: "Come see what your child’s school day could look like.",
    body: "Explore academics, STEM and robotics, swimming, sports and creative activities at Pallavi International School, Keesara. Admissions open 2027–28.",
    call: `Call ${page.school.contact.phoneDisplay}`,
    form: { title: "Request a callback", subtitle: "Fill in your details and our admissions team will call you back." },
  },
} satisfies CbseContent;
