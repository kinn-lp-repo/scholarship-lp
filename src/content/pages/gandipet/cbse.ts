/**
 * Copy for Pallavi International School, Gandipet · CBSE (/gandipet/cbse).
 *
 * From content/PIS Gandipet CBSE.md (Grades I–X, admissions 2027–28), fitted
 * to the CBSE design's sections without changing the layout:
 *
 *   §1 hero                      → hero (the long H1 is split: the claim is the heading, "At PIS Gandipet,
 *                                  both belong in every school day" opens the body; highlights → the three stats)
 *   §2 form                      → book (heading, subheading, badge; the form's fields are the design's)
 *   §3 trust strip               → trust (four recognitions plus the CBSE affiliation)
 *   §4 campus (5 cards)          → campus block: cards 1–4; card 5 "Skating facilities" is left out because
 *                                  the rink is under development and must not be shown as operational
 *                                  (skating stays in the §7 sports list only)
 *   §5 academics                 → academics block stages and features; the grade ruler's stage labels
 *   §6 signature programmes      → the optional band after the results (eyebrow, title, body, 4 cards,
 *                                  3 photos, two buttons) and the chips under the academics block; no
 *                                  `competitive` section, since the brief gives only "as offered by the school"
 *   §7 sports                    → sports
 *   §8 safety + §10 partnership + §11 location
 *                                → safety: cards from §8; the body carries the parent-partnership line
 *                                  and the location line; the map legend names the areas (no travel times;
 *                                  the §11 search-keyword paragraphs are not used anywhere on the page)
 *   §9 results                   → results (the 100% figure as the brief gives it; verify the year before launch).
 *                                  The named student (Divyam Nilesh Jaiswal) is kept as a commented-out
 *                                  scorecard until the school confirms it may be published
 *   §10 testimonials             → left out: no approved parent reviews came with the brief
 *   §12 steps, §13 CTA, §14 meta → steps, cta, meta
 *
 * Contact details come from src/content/schools.ts (the group's contact
 * sheet). The brief gives 7093331170 / 7997788843 and
 * admissions.gandipet@pallavimodelschools.org; the sheet has 70933 31170
 * (with 70321 22218, 77999 07292) and admissions@pallaviinternationalschool.com.
 * The sheet is kept until the school confirms.
 *
 * Photos: /public/images/gandipet/cbse/<file>, named below; the design's mint
 * placeholder shows until a file is added.
 */
import {
  Award,
  BadgeCheck,
  Bus,
  Calculator,
  CalendarDays,
  Cctv,
  Check,
  Crosshair,
  Flag,
  FlaskConical,
  HeartHandshake,
  HeartPulse,
  Leaf,
  Library,
  Lightbulb,
  Mail,
  MapPin,
  Megaphone,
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

const page = requirePage("gandipet", "cbse");
const base = buildCbseContent(page);
const img = (file: string) => `/images/gandipet/cbse/${file}`;

export default {
  ...base,

  meta: {
    title: "PIS Gandipet | CBSE Grades I–X Admissions 2027–28",
    description: "Pallavi International School, Gandipet offers CBSE Grades I–X with an 11-acre campus, STEM, sports and student wellbeing. Admissions 2027–28.",
  },

  hero: {
    eyebrow: "CBSE | Grades I–X | Admissions open 2027–28",
    titlePlain: "The space to explore and the support ",
    titleAccent: "to excel.",
    body: "At PIS Gandipet, both belong in every school day: an 11-acre campus, CBSE academics, STEM and creative programmes, competitive sports and a student wellbeing department that listens.",
    primary: "Enquire now",
    stats: [
      { value: "Grades I–X", label: "CBSE, admissions 2027–28" },
      { value: "11 acres", label: "academic, arts and sports facilities" },
      { value: "National", label: "Olympiad, mathematics and ideation achievements" },
    ],
    slides: [
      { src: img("cognospace-lab.jpg"), alt: "Students working in the Cognospace Lab", tag: "Academics with practical application", title: "Cognospace Lab, science labs and OMG Lab" },
      { src: img("library.jpg"), alt: "Students reading in one of the school libraries", tag: "Academics with practical application", title: "Two libraries and ICT-enabled lessons" },
      { src: img("sports-arena.jpg"), alt: "Students in the indoor sports arena", tag: "Sports, creativity and student leadership", title: "Indoor sports arena, athletic grounds and archery backfields" },
      { src: img("fashion-lab.jpg"), alt: "Students at work in the Fashion Lab", tag: "Sports, creativity and student leadership", title: "Fashion Lab, arts facilities, NCC and the Student Council" },
      { src: img("wellbeing.jpg"), alt: "A counsellor in conversation with a student", tag: "Caring teachers and personalised support", title: "A Student Wellbeing Department that listens" },
      { src: img("classroom.jpg"), alt: "A teacher guiding a small group of students in class", tag: "Caring teachers and personalised support", title: "Guidance matched to students’ strengths and needs" },
    ],
  },

  book: {
    title: "Plan your child’s next school year",
    subtitle: "PIS Gandipet | CBSE Grades I–X | 2027–28. Share your details and our admissions team will call you back.",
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
    { icon: Leaf, title: "11-acre campus", text: "Academic, arts and sports facilities" },
    { icon: Award, title: "100% results", text: "Reported CBSE board results" },
    { icon: Users, title: "30:1 and 34:1", text: "Student–teacher ratio, Grades I–V and VI–X" },
    { icon: Trophy, title: "National honours", text: "Olympiad, mathematics and ideation achievements" },
  ],

  acres: {
    number: "11",
    unit: "acre campus",
    title: "The right spaces for the way children learn.",
    body: "From focused classroom work to hands-on discovery and active participation, every facility has a purpose. The 11-acre campus has dedicated academic, arts and sports spaces: the Cognospace Lab, science labs and OMG Lab, two libraries, a Fashion Lab and arts facilities, an indoor sports arena, athletic grounds and volleyball and archery backfields.",
    items: [
      { icon: Leaf, title: "Expansive campus", text: "11-acre campus with dedicated academic, arts and sports spaces." },
      { icon: FlaskConical, title: "STEM and science", text: "Cognospace Lab, science labs and OMG Lab." },
      { icon: Library, title: "Libraries and creativity", text: "Two libraries, Fashion Lab and arts facilities." },
      { icon: Trophy, title: "Sports arena", text: "Indoor sports arena, athletic grounds, volleyball and archery backfields." },
    ],
    gallery: [
      { src: img("campus.jpg"), alt: "The 11-acre PIS Gandipet campus", pill: "Expansive campus", icon: Leaf },
      { src: img("science-lab.jpg"), alt: "Students in the science laboratory", pill: "STEM and science", icon: FlaskConical },
      { src: img("library.jpg"), alt: "Students reading in the library", pill: "Libraries and creativity", icon: Library },
    ],
  },

  pedagogy: {
    title: "Learning that grows with every grade.",
    body: "CBSE Grades I–X with age-appropriate academic expectations, practical learning and progressive independence.",
    image: { src: img("competency-learning.jpg"), alt: "Students working through a project with their teacher", pill: "Competency-based learning", icon: Lightbulb },
    stages: [
      { grades: "Grades 1–2", title: "Build foundations", text: "Literacy, numeracy, communication and confident classroom participation." },
      { grades: "Grades 3–5", title: "Strengthen concepts", text: "Projects, collaboration and practical activities deepen understanding." },
      { grades: "Grades 6–8", title: "Apply learning", text: "Inquiry, interdisciplinary tasks, critical thinking and independent problem-solving." },
      { grades: "Grades 9–10", title: "Prepare with purpose", text: "Structured CBSE subject learning, assessments and board-examination readiness." },
    ],
    features: [
      { icon: Lightbulb, title: "Competency-based CBSE", text: "Inquiry, project work, experiential activities and collaborative learning." },
      { icon: HeartHandshake, title: "Personalised support", text: "Differentiated learning and guidance matched to students’ strengths and needs." },
      { icon: Monitor, title: "Technology and STEM", text: "ICT-enabled lessons, Cognospace collaboration and practical science." },
      { icon: Users, title: "Qualified faculty", text: "50+ hours of annual teacher development, CBP, DIKSHA and SWAYAM." },
    ],
    programmes: {
      title: "Signature programmes",
      sub: "Practical, creative and analytical experiences that complement the CBSE curriculum.",
      chips: ["Curiosity Foundation", "Cognospace", "Indfame", "Ek Baat Bolo", "Safety Club", "Student Council", "NCC", "MUN", "SEWA"],
    },
  },

  sports: {
    number: "9",
    title: "sports on offer. Every child deserves a chance to participate.",
    intro: "Cricket, football, swimming, athletics, skating, basketball, yoga, handball and badminton, alongside TAS (The Athletic Society), NCC and structured competition opportunities.",
    list: ["Cricket", "Football", "Swimming", "Athletics", "Skating", "Basketball", "Yoga", "Handball", "Badminton"],
    academies: [
      { name: "TAS", role: "The Athletic Society" },
      { name: "NCC", role: "Cadet training and leadership" },
      { name: "Sports practice", role: "Coaching across nine sports" },
      { name: "Fitness and participation", role: "Structured competition opportunities" },
    ],
    gallery: [
      { src: img("cricket.jpg"), alt: "Students at cricket practice", pill: "Sports practice", icon: Trophy },
      { src: img("handball.jpg"), alt: "Students playing handball", pill: "Teamwork", icon: Users },
      { src: img("swimming.jpg"), alt: "Students in the swimming pool", pill: "Fitness and participation", icon: Waves },
    ],
  },

  safety: {
    title: "A safe place to learn, speak up and grow.",
    body: "A caring school culture is supported by clear safety practices and student guidance. Active parent–teacher collaboration supports academic progress, student interests, wellbeing and meaningful participation in school life. The school is on the Gandipet–Narsingi corridor, with transport coverage reported within approximately 25 km, including parts of Kokapet, Manikonda, Kondapur, Gachibowli, Mokila, Chilkur, Chevella and Banjara Hills; route availability varies.",
    items: [
      { icon: Cctv, title: "Secure campus", text: "CCTV surveillance, controlled access and trained security staff." },
      { icon: Bus, title: "Safe transport", text: "GPS-enabled, CCTV-equipped school buses." },
      { icon: HeartPulse, title: "Student wellbeing", text: "Dedicated Student Wellbeing Department, counselling and teacher guidance." },
      { icon: Megaphone, title: "Student voice", text: "Ek Baat Bolo, student POCSO awareness, Safety Club and Suraksha Kavach." },
    ],
    radiusLabel: "≈25 km coverage",
    legend: [
      { icon: Target, iconMobile: Crosshair, label: "Coverage within approximately 25 km, including parts of Kokapet, Manikonda, Kondapur, Gachibowli, Mokila, Chilkur, Chevella and Banjara Hills; route availability varies", labelMobile: "≈25 km: Kokapet, Manikonda, Kondapur, Gachibowli and more; routes vary" },
      { icon: Bus, iconMobile: Bus, label: "GPS-enabled, CCTV-equipped school buses", labelMobile: "GPS and CCTV on every bus" },
      { icon: MapPin, iconMobile: MapPin, label: "Gandipet–Narsingi corridor; confirm stops with admissions", labelMobile: "Confirm stops with admissions" },
    ],
  },

  results: {
    number: "100%",
    caption: "CBSE board results, as reported by the school.",
    title: "Progress you can see. Opportunities they can use.",
    rows: [
      { label: "Olympiads", text: "National NSO and NMO Olympiad achievements" },
      { label: "Aryabhatta", text: "Three students in the Aryabhatta Mathematics Competition Top 100" },
      { label: "LogIQids", text: "Ideation recognition" },
    ],
    // Goes live once the school confirms the achievement may be published under the student's name.
    // students: [{ name: "Divyam Nilesh Jaiswal", sub: "Grade VIII", score: "National Taekwondo gold medals, 2026" }],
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
      { src: img("curiosity-foundation.jpg"), alt: "Students at a Curiosity Foundation class", pill: "Curiosity Foundation", icon: Calculator },
      { src: img("indfame.jpg"), alt: "Students at an Indfame art and craft session", pill: "Cognospace and Indfame", icon: Palette },
      { src: img("student-council.jpg"), alt: "Student Council members at an assembly", pill: "Leadership and enterprise", icon: Flag },
    ],
    cards: [
      { icon: Calculator, title: "Curiosity Foundation", text: "IIT/NEET foundation and integrated learning as offered by the school." },
      { icon: Palette, title: "Cognospace and Indfame", text: "STEM collaboration through Cognospace and art and craft with Indfame." },
      { icon: ShieldCheck, title: "Student safety and voice", text: "Ek Baat Bolo forum, Safety Club, Suraksha Kavach and student POCSO awareness." },
      { icon: Flag, title: "Leadership and enterprise", text: "Student Council, NCC, MUN, SEWA, ideation and interest-based clubs." },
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
    title: "Come see what learning looks like at PIS Gandipet.",
    body: "CBSE Grades I–X | Admissions 2027–28. Enquire about academics, activities and the school day.",
    call: `Call ${page.school.contact.phoneDisplay}`,
    form: { title: "Request a callback", subtitle: "Fill in your details and our admissions team will call you back." },
  },
} satisfies CbseContent;
