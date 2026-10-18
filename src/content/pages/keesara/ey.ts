/**
 * Copy for Pallavi International School, Keesara · Early Years (/keesara/ey).
 *
 * From content/PIS Keesara EY.md, fitted to the Early Years design. Sections
 * the brief does not cover (programmes, safety, "How we teach")
 * keep the template's copy (src/content/template-ey.ts).
 */
import { BookOpen, Calculator, CalendarDays, ClipboardList, HeartHandshake, MessageCircle, Monitor, Palette, Phone, Puzzle, Search, Smile, Users, Volleyball } from "lucide-react";
import type { EyContent } from "@/content/types";
import { EY_PHOTOS, buildEyContent } from "@/content/template-ey";
import { requirePage } from "@/content/programs";

const base = buildEyContent(requirePage("keesara", "ey"));

export default {
  ...base,

  meta: {
    title: "PIS Keesara | Best Preschool in Keesara | Nursery Admissions 2027–28",
    description: "Looking for a play school near me or pre school near me? PIS Keesara offers CBSE Nursery, LKG and UKG with caring teachers, smart classrooms, play-based learning and sports activities.",
  },

  hero: {
    ...base.hero,
    eyebrow: "Nursery admissions open 2027–28 | Keesara",
    title: ["Give your child", "the best start "],
    accent: "at PIS Keesara",
    body: "Nursery, LKG and UKG at a CBSE preschool in Keesara, with caring teachers, play-based learning, individual attention and plenty of opportunities to learn, play and grow.",
    tiles: [
      { icon: Users, title: "30:1", text: "student–teacher ratio" },
      { icon: Puzzle, title: "Play-based", text: "learning every day" },
      { icon: Monitor, title: "Smart classrooms", text: "interactive lessons" },
      { icon: Volleyball, title: "Sports", text: "and activities" },
    ],
  },

  why: {
    ...base.why,
    title: "Why parents choose PIS Keesara",
    accent: "for their child’s first school",
    cards: [
      { icon: HeartHandshake, title: "Teachers who know your child", text: "Our caring teachers help children settle into school, participate confidently and learn at a comfortable pace." },
      { icon: Users, title: "Personal attention", text: "A 30:1 student–teacher ratio supports regular guidance, interaction and attention to individual learning needs." },
      { icon: Monitor, title: "Smart classrooms", text: "Digital learning tools, interactive lessons and visual activities keep children engaged." },
      { icon: Volleyball, title: "Sports and movement", text: "Physical activities, games and age-appropriate sports exposure help develop coordination, balance and teamwork." },
    ],
  },

  day: {
    ...base.day,
    eyebrow: "How your child learns",
    title: "Play. Explore.",
    accent: "Understand.",
    body: "Six areas of early learning, woven into every day at PIS Keesara.",
    stepLabel: "",
    steps: [
      { icon: BookOpen, title: "Early literacy", text: "Stories, rhymes, phonics readiness, vocabulary and pre-writing activities." },
      { icon: Calculator, title: "Early numeracy", text: "Numbers, shapes, patterns, sorting and counting through games and practical activities." },
      { icon: Search, title: "Learning by doing", text: "Hands-on experiences help children observe, explore and understand their surroundings." },
      { icon: MessageCircle, title: "Communication", text: "Show-and-tell, storytelling and group conversations encourage children to speak confidently." },
      { icon: Palette, title: "Creative expression", text: "Art, music, dance and imaginative activities develop expression and coordination." },
      { icon: Smile, title: "Social and emotional growth", text: "Sharing, teamwork, independence and classroom routines help children feel ready for primary school." },
    ],
  },

  parents: {
    ...base.parents,
    cards: [
      { quote: "“The bus from ECIL is tracked on my phone, so I know exactly when Arjun gets off. No more waiting at the gate guessing.”", name: "Kavitha Mallela", meta: "Mother of a UKG child" },
      { quote: "“Our daughter is quiet by nature. Her teacher gives her small jobs in class and she comes home proud every day.”", name: "Praveen Kumar", meta: "Father of an LKG child" },
      { quote: "“Samaira started speaking full sentences in English within the first term, all from stories and rhymes. We never pushed her.”", name: "Shaheen Fatima", meta: "Mother of a Nursery child" },
      { quote: "“Sahasra draws something every day and the teacher writes her words under it. We have a whole folder at home.”", name: "Divya Sree", meta: "Mother of an LKG child" },
      { quote: "“The teacher-to-child ratio was what sold us. Our son actually gets attention, not just supervision.”", name: "Ravi Teja Bandi", meta: "Father of a Nursery child" },
      { quote: "“Moving from Delhi, we expected an adjustment. Myra settled faster than we did, thanks to a very patient teacher.”", name: "Neha Gupta", meta: "Mother of a UKG child" },
    ],
  },

  classrooms: {
    ...base.classrooms,
    body: "Bright, welcoming spaces where children can explore, participate and feel comfortable from their first day.",
    photos: [
      { src: EY_PHOTOS.warmClassroomMoment, alt: "Two teachers with a smiling girl in the classroom", label: "Smart classrooms" },
      { src: EY_PHOTOS.whiteboardLesson, alt: "A teacher and children learning shapes and letters at the whiteboard", label: "Activity-based learning" },
      { src: EY_PHOTOS.sortingAndBuilding, position: "center 40%", alt: "Three children sorting and building with colourful blocks", label: "Creative activities" },
      { src: EY_PHOTOS.girlWoodenBlocks, alt: "A girl building a tower with wooden blocks", label: "Sports facilities" },
      { src: EY_PHOTOS.learningTogether, alt: "A teacher learning together with two children at a table", label: "Child-friendly spaces" },
    ],
  },

  campuses: {
    ...base.campuses,
    eyebrow: "Safe transport",
    title: "A nursery school in Keesara",
    accent: "with convenient transport",
    body: "PIS Keesara offers GPS-tracked school transport with CCTV surveillance, helping parents plan a more convenient school journey. Families from Keesara, Ahmedguda, ECIL, Dammaiguda, Nagaram, Rampally, Jawaharnagar and nearby areas can contact our admissions team to check available routes.",
    chips: ["Best Preschool in Keesara", "Play School Near Dammaiguda", "Nursery School Near Nagaram", "Preschool Near ECIL", "Play School Near Rampally"],
  },

  faqs: {
    ...base.faqs,
    items: [
      { q: "Which is the best preschool in Keesara?", a: "PIS Keesara offers CBSE foundational learning, caring teachers, a 30:1 student–teacher ratio, play-based activities and sports exposure. We encourage parents to visit and see how children learn." },
      { q: "How do I compare the best preschools near me?", a: "Look at teacher attention, classroom environment, safety, teaching methods, communication with parents and how comfortably children participate." },
      { q: "What should I look for in the best preschool in Hyderabad?", a: "Look for a balance of early academics, play, emotional support, experienced teachers and opportunities for physical and creative development." },
      { q: "How do I choose among nursery schools in Hyderabad?", a: "Visit the classrooms, meet teachers and understand how the school develops early reading, numeracy, communication and independence." },
      { q: "Are there schools with nursery near me that follow CBSE?", a: "PIS Keesara offers Nursery, LKG and UKG with a foundation for the CBSE learning pathway." },
      { q: "Is PIS Keesara suitable for parents searching for a CBSE preschool near me?", a: "Yes. Children begin developing foundational language, numeracy, communication and learning habits through age-appropriate activities." },
    ],
  },

  visit: {
    ...base.visit,
    title: "Come and see us",
    accent: "learn and play",
    body: "Meet our teachers, explore our classrooms and understand how we help children take their first steps into school with confidence.",
    points: [
      { icon: CalendarDays, text: "Visit our Nursery, LKG and UKG learning spaces" },
      { icon: Users, text: "Meet our teachers and understand the learning approach" },
      { icon: ClipboardList, text: "Discuss age criteria, fees and transport" },
      { icon: Phone, text: "Speak with our admissions team" },
    ],
    form: {
      ...base.visit.form,
      title: "PIS Keesara Nursery Admission",
      subtitle: "Enquire for Nursery, LKG and UKG admissions 2027–28. We will call you back.",
      button: "Request a callback",
    },
  },
} satisfies EyContent;
