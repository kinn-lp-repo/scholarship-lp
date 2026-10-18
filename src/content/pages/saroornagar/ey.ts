/**
 * Copy for Pallavi Aware International School, Saroornagar · Early Years
 * (/saroornagar/ey).
 *
 * From content/PAIS Saroornagar EY.md, fitted to the Early Years design.
 * Sections the brief does not cover (programmes, safety, "How
 * we teach") keep the template's copy (src/content/template-ey.ts).
 */
import { BookOpen, Calculator, CalendarDays, ClipboardList, HeartHandshake, Megaphone, MessageCircle, Palette, Phone, Puzzle, Repeat, ShieldCheck, Smartphone, Smile, Users } from "lucide-react";
import type { EyContent } from "@/content/types";
import { EY_PHOTOS, buildEyContent } from "@/content/template-ey";
import { requirePage } from "@/content/programs";

const base = buildEyContent(requirePage("saroornagar", "ey"));

export default {
  ...base,

  meta: {
    title: "PAIS Saroornagar | Best Preschool in Saroornagar | Nursery Admissions",
    description: "Looking for a play school near me or nursery school near LB Nagar? PAIS Saroornagar offers CBSE Nursery, LKG and UKG with caring teachers, air-conditioned classrooms, activity-based learning and a safe campus.",
  },

  hero: {
    ...base.hero,
    eyebrow: "Nursery admissions open 2027–28 | Saroornagar",
    title: ["Give your child", "the best start "],
    accent: "at PAIS Saroornagar",
    body: "Nursery, LKG and UKG at a CBSE preschool in Saroornagar, with caring teachers, hands-on learning, early reading and number skills, and individual attention to help every child settle, learn and grow.",
    tiles: [
      { icon: HeartHandshake, title: "Caring teachers", text: "experienced and welcoming" },
      { icon: Puzzle, title: "Activity-based", text: "learning every day" },
      { icon: ShieldCheck, title: "Safe campus", text: "CCTV and controlled entry" },
      { icon: Palette, title: "Creative & physical", text: "activities" },
    ],
  },

  why: {
    ...base.why,
    title: "Why parents choose PAIS Saroornagar",
    accent: "for their child’s first school",
    cards: [
      { icon: HeartHandshake, title: "Caring teachers", text: "Our teachers help children feel welcome, comfortable and confident as they begin their school journey." },
      { icon: Users, title: "Individual attention", text: "Children receive guidance and support according to their learning needs and pace." },
      { icon: Megaphone, title: "Opportunities for every child", text: "Class-wise assemblies and student-led activities encourage participation, expression and confidence." },
      { icon: Smartphone, title: "Connected parents", text: "Regular PTMs, individual interactions and updates through the Digital Campus app keep parents involved." },
    ],
  },

  day: {
    ...base.day,
    eyebrow: "How your child learns",
    title: "Learn. Practise.",
    accent: "Grow.",
    body: "Six areas of early learning, woven into every day at PAIS Saroornagar.",
    stepLabel: "",
    steps: [
      { icon: BookOpen, title: "Early literacy", text: "Rhymes, storytelling, vocabulary, phonics readiness and pre-writing activities." },
      { icon: Calculator, title: "Early numeracy", text: "Counting, shapes, patterns and number recognition through games and hands-on learning." },
      { icon: Repeat, title: "Concept reinforcement", text: "Regular practice and age-appropriate activities help children remember and apply what they learn." },
      { icon: MessageCircle, title: "Communication", text: "Storytelling, classroom conversations, show-and-tell and assemblies encourage children to speak." },
      { icon: Palette, title: "Creative learning", text: "Drawing, music, movement and imaginative play develop expression and coordination." },
      { icon: Smile, title: "Social and emotional growth", text: "Friendship, sharing, independence, discipline and positive classroom habits." },
    ],
  },

  parents: {
    ...base.parents,
    cards: [
      { quote: "“The Digital Campus app shows me what Tanvi did that day. I check it on the way home and she loves that I already know.”", name: "Bhavana Pillai", meta: "Mother of a PP1 child" },
      { quote: "“Our son has asthma and the school took it seriously from the first meeting. The teachers know what to watch for.”", name: "Suresh Babu", meta: "Father of a PP2 child" },
      { quote: "“Kabir learned to tie his shoelaces, share his snack and wait his turn in one year. Small things, but they matter at this age.”", name: "Ayesha Siddiqui", meta: "Mother of a PP2 child" },
      { quote: "“Aarna comes home with paint on her elbows and a story about why. That is exactly the preschool we wanted.”", name: "Madhavi Latha", meta: "Mother of a PP1 child" },
      { quote: "“The air-conditioned rooms matter more than I expected in May. He stays fresh and focused through the day.”", name: "Arun Prakash", meta: "Father of a PP1 child" },
      { quote: "“The individual interaction with the class teacher every term is detailed. She knows my daughter well.”", name: "Sumaiya Parveen", meta: "Mother of a PP2 child" },
    ],
  },

  classrooms: {
    ...base.classrooms,
    body: "Comfortable, well-ventilated and air-conditioned classrooms where children feel welcome and ready to learn.",
    photos: [
      { src: EY_PHOTOS.warmClassroomMoment, alt: "Two teachers with a smiling girl in the classroom", label: "Air-conditioned classrooms" },
      { src: EY_PHOTOS.whiteboardLesson, alt: "A teacher and children learning shapes and letters at the whiteboard", label: "Activity-based learning" },
      { src: EY_PHOTOS.sortingAndBuilding, position: "center 40%", alt: "Three children sorting and building with colourful blocks", label: "Library" },
      { src: EY_PHOTOS.girlWoodenBlocks, alt: "A girl building a tower with wooden blocks", label: "Creative activities" },
      { src: EY_PHOTOS.learningTogether, alt: "A teacher learning together with two children at a table", label: "Safe campus" },
    ],
  },

  campuses: {
    ...base.campuses,
    eyebrow: "Safe transport",
    title: "Nursery school near LB Nagar",
    accent: "with safe transport",
    body: "PAIS Saroornagar offers school bus transportation, controlled campus access, CCTV surveillance and trained security personnel. The school is accessible to families from Saroornagar, LB Nagar, Dilsukhnagar, Kothapet, Chaitanyapuri, Nagole, Vanasthalipuram and Hastinapuram; ask about transport routes and pickup arrangements.",
    chips: ["Best Preschool in Saroornagar", "Play School Near LB Nagar", "Nursery School Near Vanasthalipuram", "Play Schools in Dilsukhnagar", "Preschool Near Hastinapuram"],
  },

  faqs: {
    ...base.faqs,
    items: [
      { q: "Which is the best preschool in Saroornagar?", a: "PAIS Saroornagar offers caring teachers, activity-based learning, individual attention, early academic foundations and opportunities for children to participate in creative and physical activities." },
      { q: "How do I choose the best preschool in Hyderabad?", a: "Compare the classroom environment, teacher attention, safety, learning methods, communication and how the school helps children settle in." },
      { q: "What should I look for in the best pre-primary schools in Hyderabad?", a: "A strong pre-primary programme should build language, numeracy, confidence, independence and social skills through planned, age-appropriate experiences." },
      { q: "How can I compare nursery schools in Hyderabad?", a: "Visit the school, meet teachers and understand how children learn, play, communicate and develop early skills." },
      { q: "Are there schools with nursery near me that offer CBSE education?", a: "PAIS Saroornagar offers Nursery, LKG and UKG with a foundation for CBSE primary education." },
      { q: "Is PAIS Saroornagar suitable for parents searching for a CBSE preschool near me?", a: "Yes. The school combines foundational learning with activities, creative experiences and individual guidance." },
    ],
  },

  visit: {
    ...base.visit,
    title: "Come and see us",
    accent: "learn and play",
    body: "Visit our classrooms, meet our teachers and see how children develop their first learning skills in a caring environment.",
    points: [
      { icon: CalendarDays, text: "Visit our Nursery, LKG and UKG classrooms" },
      { icon: Users, text: "Understand our teaching and learning approach" },
      { icon: ClipboardList, text: "Discuss age criteria, fees and transport" },
      { icon: Phone, text: "Speak with our admissions team" },
    ],
    form: {
      ...base.visit.form,
      title: "PAIS Saroornagar Nursery Admission",
      subtitle: "Enquire for Nursery, LKG and UKG admissions 2027–28. We will call you back.",
      button: "Request a callback",
    },
  },
} satisfies EyContent;
