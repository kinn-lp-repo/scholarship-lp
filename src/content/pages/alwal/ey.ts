/**
 * Copy for Pallavi Model School, Alwal · Early Years (/alwal/ey).
 *
 * From content/PMS Alwal EY.md, fitted to the Early Years design. Sections
 * the brief does not cover (programmes, safety, "How we teach")
 * keep the template's copy (src/content/template-ey.ts).
 */
import { BookOpen, Calculator, CalendarDays, ClipboardList, Handshake, MessageCircle, Monitor, Palette, Phone, Search, Smile, Trophy, Users } from "lucide-react";
import type { EyContent } from "@/content/types";
import { EY_PHOTOS, buildEyContent } from "@/content/template-ey";
import { requirePage } from "@/content/programs";

const base = buildEyContent(requirePage("alwal", "ey"));

export default {
  ...base,

  meta: {
    title: "PMS Alwal Nursery | Best Preschool in Alwal | Admissions 2027–28",
    description: "Looking for a pre school near me or play school near Kompally? PMS Alwal offers Nursery, LKG and UKG with interactive classrooms, creative learning and sports.",
  },

  hero: {
    ...base.hero,
    eyebrow: "Admissions open 2027–28 | Alwal",
    title: ["A happy first", "school day. A stronger "],
    accent: "start to learning.",
    body: "Nursery, LKG and UKG at PMS Alwal combine guided play, interactive classrooms, creative activities and caring teachers. Children build language, early numeracy, friendships and independence at a pace suited to their age.",
    tiles: [
      { icon: Trophy, title: "30+ years", text: "of Pallavi Group legacy" },
      { icon: Monitor, title: "Smart classes", text: "interactive teaching" },
      { icon: Palette, title: "Arts & sports", text: "creative, active days" },
      { icon: Handshake, title: "Parents as partners", text: "parent–teacher collaboration" },
    ],
  },

  why: {
    ...base.why,
    title: "Why parents choose PMS Alwal",
    accent: "for their child’s first school",
    cards: [
      { icon: Smile, title: "A child-centred first experience", text: "Young learners are encouraged to explore, participate and settle into a daily school routine." },
      { icon: BookOpen, title: "A strong start in language", text: "Rhymes, stories, conversations and pre-writing activities build vocabulary and expression." },
      { icon: Monitor, title: "Interactive teaching", text: "Smart classrooms and visual aids help make concepts clear and engaging." },
      { icon: Handshake, title: "Parents as partners", text: "Parent–teacher collaboration helps families stay involved in their child’s learning." },
    ],
  },

  day: {
    ...base.day,
    eyebrow: "How your child learns",
    title: "Foundational. Activity-based.",
    accent: "Joyful.",
    body: "Six areas of early learning, woven into every day at PMS Alwal.",
    stepLabel: "",
    steps: [
      { icon: MessageCircle, title: "Listen and speak", text: "Stories, rhymes, vocabulary and classroom conversations." },
      { icon: BookOpen, title: "Readiness for reading and writing", text: "Sound awareness, fine-motor practice and pre-writing." },
      { icon: Calculator, title: "Numbers and patterns", text: "Counting, sorting, shapes and everyday comparisons." },
      { icon: Search, title: "Explore and investigate", text: "Simple practical activities and observation." },
      { icon: Palette, title: "Create and perform", text: "Art, music, role play and movement." },
      { icon: Users, title: "Make friends and grow", text: "Cooperation, self-help skills and emotional expression." },
    ],
  },

  parents: {
    ...base.parents,
    cards: [
      { quote: "“We live near Kompally and tried two play schools before this one. Aarav now wakes us up asking if it is a school day.”", name: "Sravanthi Reddy", meta: "Mother of a Nursery child" },
      { quote: "“The teachers send a small note or photo most days, so I know what Ishita did and we talk about it at dinner.”", name: "Rakesh Agarwal", meta: "Father of a UKG child" },
      { quote: "“My son joined Play Group at two and a half. The settling-in weeks were gentle and nobody rushed him.”", name: "Farhana Begum", meta: "Mother of a Play Group child" },
      { quote: "“Manvi is in LKG and already ‘reads’ her picture books to her little brother. The reading corner did that.”", name: "Manasa Vemula", meta: "Mother of an LKG child" },
      { quote: "“I was worried about a two-year-old in a school. The classroom is small, warm and the nap time is respected.”", name: "Abhishek Jain", meta: "Father of a Nursery child" },
      { quote: "“Her teacher noticed she holds the pencil differently and showed us simple exercises at home. Small thing, big help.”", name: "Tabassum Sultana", meta: "Mother of a UKG child" },
    ],
  },

  classrooms: {
    ...base.classrooms,
    body: "Every space gives young children a chance to listen, participate, move or make something of their own.",
    photos: [
      { src: EY_PHOTOS.warmClassroomMoment, alt: "Two teachers with a smiling girl in the classroom", label: "Smart classrooms" },
      { src: EY_PHOTOS.whiteboardLesson, alt: "A teacher and children learning shapes and letters at the whiteboard", label: "Reading resources" },
      { src: EY_PHOTOS.sortingAndBuilding, position: "center 40%", alt: "Three children sorting and building with colourful blocks", label: "Creative experiences" },
      { src: EY_PHOTOS.girlWoodenBlocks, alt: "A girl building a tower with wooden blocks", label: "Sports and play" },
      { src: EY_PHOTOS.learningTogether, alt: "A teacher learning together with two children at a table", label: "Hands-on activities" },
    ],
  },

  campuses: {
    ...base.campuses,
    eyebrow: "Safe transport",
    title: "Finding a nursery school",
    accent: "near Alwal",
    body: "PMS Alwal offers GPS-enabled school transport. Families comparing preschools in Alwal, Kompally, Suchitra, Sainikpuri, Old Alwal or Yapral can ask the admissions team about current routes, pickup points and age-group arrangements.",
    chips: ["Alwal", "Old Alwal", "Kompally", "Suchitra", "Sainikpuri", "Yapral"],
  },

  faqs: {
    ...base.faqs,
    items: [
      { q: "Why choose PMS Alwal for a child’s first school?", a: "Its Nursery-to-UKG programme combines interactive teaching, early language and number development, creative experiences, physical activity and a focus on confidence." },
      { q: "Is PMS Alwal a CBSE preschool near me?", a: "Yes. Nursery, LKG and UKG introduce the foundational skills that prepare children for CBSE primary schooling." },
      { q: "Does PMS Alwal have a swimming pool?", a: "The school lists a swimming pool among its wider campus facilities. Ask admissions whether swimming access or instruction is available for Nursery, LKG or UKG before relying on this facility." },
      { q: "How can I find the best preschool in Hyderabad for my child?", a: "Visit the campus, observe the learning environment and ask how teachers support early learning, friendships, safety and daily routines." },
      { q: "What if I am looking for an international preschool near me?", a: "Compare the learning experience and curriculum directly. PMS Alwal offers a CBSE school pathway with play-based early learning and interactive teaching." },
      { q: "How do I compare nursery schools in Hyderabad?", a: "Visit the classrooms, speak with teachers and ask how early reading, number skills, confidence and safety are addressed every day." },
    ],
  },

  visit: {
    ...base.visit,
    title: "Come and see us",
    accent: "learn and play",
    body: "Meet the teachers, see the learning spaces and understand how the Nursery, LKG and UKG programme works in practice.",
    points: [
      { icon: CalendarDays, text: "Visit the classrooms and activity spaces" },
      { icon: Users, text: "Ask about learning, routines and teacher support" },
      { icon: ClipboardList, text: "Discuss admission eligibility, fees and transport" },
      { icon: Phone, text: "Request a callback from the admissions team" },
    ],
    form: {
      ...base.visit.form,
      title: "PMS Alwal Nursery Admission",
      // /pk-alwal (Play Group to Grade II) replaces this line with its own; see src/app/pk-alwal/pkAlwalPage.ts.
      subtitle: "Enquire for Nursery, LKG and UKG admissions 2027–28. Our team will contact you.",
      button: "Request a callback",
    },
  },
} satisfies EyContent;
