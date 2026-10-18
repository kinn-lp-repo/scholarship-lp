/**
 * Copy for Pallavi Model School, Bowenpally · Early Years (/bowenpally/ey).
 *
 * From content/PMS Bowenpally EY.md, fitted to the Early Years design.
 * Sections the brief does not cover (programmes, safety, "How
 * we teach") keep the template's copy (src/content/template-ey.ts).
 */
import { BookOpen, Calculator, CalendarDays, ClipboardList, Monitor, Palette, Phone, Search, Smile, Trophy, Users, Volleyball, MessageCircle, Award } from "lucide-react";
import type { EyContent } from "@/content/types";
import { EY_PHOTOS, buildEyContent } from "@/content/template-ey";
import { requirePage } from "@/content/programs";

const base = buildEyContent(requirePage("bowenpally", "ey"));

export default {
  ...base,

  meta: {
    title: "PMS Bowenpally Nursery | Preschool in Bowenpally | Admissions 2027–28",
    description: "Looking for a play school near me or a preschool in Bowenpally? PMS Bowenpally offers Nursery, LKG and UKG with experiential learning, smart classrooms, sports and arts.",
  },

  hero: {
    ...base.hero,
    eyebrow: "Admissions open 2027–28 | Bowenpally",
    title: ["Give your child a", "strong first five years, "],
    accent: "starting with Nursery.",
    body: "Nursery, LKG and UKG in Bowenpally, backed by over 30 years of educational experience. Children build early reading, number skills and confidence through guided play, hands-on activities and caring teacher support.",
    tiles: [
      { icon: Trophy, title: "30+ years", text: "of educational experience" },
      { icon: Search, title: "Experiential", text: "learning by doing" },
      { icon: Monitor, title: "Smart classrooms", text: "visual, interactive lessons" },
      { icon: Volleyball, title: "Sports & arts", text: "play, movement and art" },
    ],
  },

  why: {
    ...base.why,
    title: "Why parents choose PMS Bowenpally",
    accent: "for their child’s first school",
    cards: [
      { icon: Award, title: "An established start", text: "Our educational experience since 1994 brings a structured approach to the first years of school." },
      { icon: Search, title: "Learning children can experience", text: "Stories, games, classroom demonstrations and practical activities make early concepts easier to understand." },
      { icon: BookOpen, title: "Early language and number skills", text: "Children develop vocabulary, listening, pre-writing, counting and pattern recognition through age-appropriate practice." },
      { icon: Users, title: "Teachers who encourage participation", text: "Teachers support children as they learn to speak up, try new activities and become comfortable in a group." },
    ],
  },

  day: {
    ...base.day,
    eyebrow: "How your child learns",
    title: "Foundational. Activity-based.",
    accent: "Joyful.",
    body: "Six areas of early learning, woven into every day at PMS Bowenpally.",
    stepLabel: "",
    steps: [
      { icon: BookOpen, title: "Sounds and stories", text: "Rhymes, phonics readiness, vocabulary and listening." },
      { icon: Calculator, title: "Numbers in everyday life", text: "Counting, shapes, sorting and patterns." },
      { icon: Search, title: "Learning through doing", text: "Hands-on activities, observation and classroom discovery." },
      { icon: MessageCircle, title: "Speaking with confidence", text: "Show-and-tell, conversation and group participation." },
      { icon: Palette, title: "Art and movement", text: "Creative work, music and physical coordination." },
      { icon: Smile, title: "Learning to be independent", text: "Sharing, self-help routines and friendships." },
    ],
  },

  parents: {
    ...base.parents,
    cards: [
      { quote: "“Our twins are very different and the teachers treat them as two children, not one. That was my biggest worry, settled in a month.”", name: "Harini Kulkarni", meta: "Mother of LKG twins" },
      { quote: "“Reyansh used to cry at every birthday party. Now he leads the circle time song. We did not expect this much change in one year.”", name: "Mohammed Imran", meta: "Father of a UKG child" },
      { quote: "“The classroom was calm and bright when we visited and it is still like that every morning. The teachers are patient with our daughter.”", name: "Sunitha Rao", meta: "Mother of a Nursery child" },
      { quote: "“Our son has a nut allergy and the staff know it, the attendant knows it, even the snack routine respects it.”", name: "Pooja Bhatia", meta: "Mother of a Nursery child" },
      { quote: "“We moved from Pune and he started mid-year. Within two weeks he had a best friend and a favourite teacher.”", name: "Santosh Pawar", meta: "Father of an LKG child" },
      { quote: "“Sports day was a revelation. Every child got a turn, every child got a cheer. Nobody was left on the side.”", name: "Anjali Deshmukh", meta: "Mother of a UKG child" },
    ],
  },

  classrooms: {
    ...base.classrooms,
    body: "Every space gives young children a chance to listen, participate, move or make something of their own.",
    photos: [
      { src: EY_PHOTOS.warmClassroomMoment, alt: "Two teachers with a smiling girl in the classroom", label: "Smart classrooms" },
      { src: EY_PHOTOS.whiteboardLesson, alt: "A teacher and children learning shapes and letters at the whiteboard", label: "Story and reading" },
      { src: EY_PHOTOS.sortingAndBuilding, position: "center 40%", alt: "Three children sorting and building with colourful blocks", label: "Creative activities" },
      { src: EY_PHOTOS.girlWoodenBlocks, alt: "A girl building a tower with wooden blocks", label: "Play and movement" },
      { src: EY_PHOTOS.learningTogether, alt: "A teacher learning together with two children at a table", label: "Hands-on discovery" },
    ],
  },

  campuses: {
    ...base.campuses,
    eyebrow: "Safe transport",
    title: "Finding a nursery school",
    accent: "near Bowenpally",
    body: "PMS Bowenpally lists GPS-tracked school buses with CCTV surveillance. Families from Secunderabad, Hasmathpet, Old Bowenpally and Diamond Point can confirm route availability, journey time and age-group arrangements directly with admissions.",
    chips: ["Bowenpally", "Secunderabad", "Hasmathpet", "Old Bowenpally", "Diamond Point"],
  },

  faqs: {
    ...base.faqs,
    items: [
      { q: "Why consider PMS Bowenpally for Nursery?", a: "The school combines a long-standing educational legacy with hands-on learning, smart classrooms, arts, sports and an emphasis on early foundational skills." },
      { q: "Is it a CBSE preschool near me?", a: "PMS Bowenpally offers Nursery, LKG and UKG as the beginning of its CBSE school pathway." },
      { q: "How does the school support children who are new to school?", a: "Guided routines, group activities, teacher encouragement and opportunities to practise independence help children adjust." },
      { q: "Is this the best preschool in Hyderabad?", a: "The right choice depends on your child. Visit PMS Bowenpally to assess the teachers, daily routine, learning environment and commute." },
      { q: "What if I am looking for an international preschool near me?", a: "Compare the programme rather than the label. PMS Bowenpally offers a CBSE pathway with experiential teaching and broad co-curricular exposure." },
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
      title: "PMS Bowenpally Nursery Admission",
      subtitle: "Enquire for Nursery, LKG and UKG admissions 2027–28. Our team will contact you.",
      button: "Request a callback",
    },
  },
} satisfies EyContent;
