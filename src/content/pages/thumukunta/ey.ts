/**
 * Copy for Pallavi International School, Thumukunta · Early Years
 * (/thumukunta/ey).
 *
 * From content/PIS Thumukunta EY.md, fitted to the Early Years design.
 * Sections the brief does not cover (programmes, safety, "How
 * we teach") keep the template's copy (src/content/template-ey.ts).
 */
import { Award, BookOpen, Calculator, CalendarDays, ClipboardList, FlaskConical, MessageCircle, Music, Palette, Phone, Search, Smile, Users, Volleyball } from "lucide-react";
import type { EyContent } from "@/content/types";
import { EY_PHOTOS, buildEyContent } from "@/content/template-ey";
import { requirePage } from "@/content/programs";

const base = buildEyContent(requirePage("thumukunta", "ey"));

export default {
  ...base,

  meta: {
    title: "PIS Thumukunta | Best Preschool in Shamirpet | Nursery Admissions",
    description: "Looking for a pre school near me or play school near Hakimpet? PIS Thumukunta offers CBSE Nursery, LKG and UKG with 20:1 attention, EduKnox learning, clay activities and sports.",
  },

  hero: {
    ...base.hero,
    eyebrow: "Nursery admissions open 2027–28 | Thumukunta",
    title: ["Give your child", "the best start "],
    accent: "at PIS Thumukunta",
    body: "Nursery, LKG and UKG at a CBSE preschool in Thumukunta, with a 20:1 student–teacher ratio, hands-on learning, creative activities and personal attention for every child.",
    tiles: [
      { icon: Users, title: "20:1", text: "student–teacher ratio" },
      { icon: FlaskConical, title: "EduKnox", text: "experiential learning" },
      { icon: Music, title: "Clay & music", text: "sculpting, music, art" },
      { icon: Volleyball, title: "Sports coaching", text: "with Acharya Academy" },
    ],
  },

  why: {
    ...base.why,
    title: "Why parents choose PIS Thumukunta",
    accent: "for their child’s first school",
    cards: [
      { icon: Users, title: "More attention for every child", text: "Our 20:1 student–teacher ratio gives teachers opportunities to understand each child’s learning needs and provide individual guidance." },
      { icon: Award, title: "A trusted educational legacy", text: "Backed by over 30 years of Pallavi Group’s educational experience, with an emphasis on strong foundations and overall development." },
      { icon: FlaskConical, title: "EduKnox learning experiences", text: "Hands-on activities introduce children to concepts in engaging, practical ways." },
      { icon: Palette, title: "Creative learning", text: "Clay sculpting, music, flute activities and art provide opportunities for self-expression and fine-motor development." },
    ],
  },

  day: {
    ...base.day,
    eyebrow: "How your child learns",
    title: "Hands-on. Creative.",
    accent: "Confident.",
    body: "Six areas of early learning, woven into every day at PIS Thumukunta.",
    stepLabel: "",
    steps: [
      { icon: BookOpen, title: "Early literacy", text: "Stories, phonics readiness, rhymes, vocabulary and pre-writing activities." },
      { icon: Calculator, title: "Early numeracy", text: "Counting, patterns, shapes and number recognition through games and practical experiences." },
      { icon: Search, title: "Learning through activities", text: "EduKnox and classroom activities help children understand concepts by doing." },
      { icon: Palette, title: "Creative development", text: "Clay sculpting, drawing and music encourage expression, coordination and concentration." },
      { icon: MessageCircle, title: "Language and communication", text: "Storytelling, speaking activities and group interactions develop confidence." },
      { icon: Smile, title: "Social and emotional learning", text: "Sharing, making friends, following routines and becoming more independent." },
    ],
  },

  parents: {
    ...base.parents,
    cards: [
      { quote: "“Rohan brings home a clay animal almost every week. His hands are always busy and his tantrums have almost gone.”", name: "Swathi Goud", meta: "Mother of an LKG child" },
      { quote: "“Music class is her favourite. She knows every rhyme and taught them to her grandparents over the holidays.”", name: "Karthik Rajan", meta: "Father of a UKG child" },
      { quote: "“We live towards Shamirpet and the school transport has been reliable. The attendant knows each child by name.”", name: "Zeenat Khan", meta: "Mother of a Nursery child" },
      { quote: "“Living near Thumukunta, we did not expect this kind of preschool nearby. The classrooms are bright and digital.”", name: "Mounika Pasham", meta: "Mother of a Nursery child" },
      { quote: "“Arnav explains the EduKnox activities to me like a teacher. He is proud of what he learns and shows it off.”", name: "Shiva Kumar Reddy", meta: "Father of an LKG child" },
      { quote: "“She was a fussy eater. Snack time with friends fixed what months of coaxing at home could not.”", name: "Fathima Noor", meta: "Mother of a UKG child" },
    ],
  },

  classrooms: {
    ...base.classrooms,
    body: "Child-friendly spaces designed for hands-on activities, creative expression and comfortable learning.",
    photos: [
      { src: EY_PHOTOS.warmClassroomMoment, alt: "Two teachers with a smiling girl in the classroom", label: "Digital classrooms" },
      { src: EY_PHOTOS.whiteboardLesson, alt: "A teacher and children learning shapes and letters at the whiteboard", label: "EduKnox learning" },
      { src: EY_PHOTOS.sortingAndBuilding, position: "center 40%", alt: "Three children sorting and building with colourful blocks", label: "Clay sculpting" },
      { src: EY_PHOTOS.girlWoodenBlocks, alt: "A girl building a tower with wooden blocks", label: "Music" },
      { src: EY_PHOTOS.learningTogether, alt: "A teacher learning together with two children at a table", label: "Sports and play" },
    ],
  },

  campuses: {
    ...base.campuses,
    eyebrow: "Safe transport",
    title: "Nursery school in Thumukunta",
    accent: "with tracked transport",
    body: "PIS Thumukunta offers dedicated school transport on 5 routes, with CCTV-equipped buses, RFID-based boarding and drop-off tracking, and real-time vehicle tracking. It serves families from Thumukunta, Shamirpet, Hakimpet, Kowkoor, Turkapally, Yapral, Alwal and nearby areas; check routes and pickup points with admissions.",
    chips: ["Best Preschool in Shamirpet", "Nursery School in Thumukunta", "Play School Near Hakimpet", "Preschool Near Turkapally", "Play School Near Kowkoor"],
  },

  faqs: {
    ...base.faqs,
    items: [
      { q: "Which is the best preschool in Shamirpet?", a: "PIS Thumukunta offers a 20:1 student–teacher ratio, experiential learning, caring teachers, creative activities and sports exposure. Parents can visit the campus to understand the learning environment." },
      { q: "What makes PIS Thumukunta different from other nursery schools in Hyderabad?", a: "Its combination of individual attention, EduKnox learning experiences, clay sculpting, music, sports and regular parent communication." },
      { q: "How do I choose the best preschool in Hyderabad?", a: "Compare class size, teacher support, learning methods, safety, communication and opportunities for children to explore their interests." },
      { q: "What should I expect from the best pre-primary schools in Hyderabad?", a: "A good pre-primary programme should develop early literacy, numeracy, communication, independence and social skills through age-appropriate learning." },
      { q: "Are there schools with a nursery near me that offer activity-based learning?", a: "PIS Thumukunta offers Nursery, LKG and UKG with play-based and experiential learning." },
      { q: "Is there a preschool with clay play and music in Shamirpet?", a: "PIS Thumukunta integrates creative experiences such as clay sculpting, art and music into its wider learning programme. Parents can enquire about the activities available to each age group." },
    ],
  },

  visit: {
    ...base.visit,
    title: "Come and see us",
    accent: "learn and play",
    body: "Meet our teachers and see how classroom activities, creative experiences and individual attention support your child’s first years at school.",
    points: [
      { icon: CalendarDays, text: "Visit our Nursery, LKG and UKG classrooms" },
      { icon: FlaskConical, text: "Learn about EduKnox and creative activities" },
      { icon: ClipboardList, text: "Discuss age criteria, fees and transport" },
      { icon: Phone, text: "Meet the admissions team" },
    ],
    form: {
      ...base.visit.form,
      title: "PIS Thumukunta Nursery Admission",
      subtitle: "Enquire for Nursery, LKG and UKG admissions 2027–28. We will call you back.",
      button: "Request a callback",
    },
  },
} satisfies EyContent;
