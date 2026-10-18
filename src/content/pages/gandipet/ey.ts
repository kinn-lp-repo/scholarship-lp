/**
 * Copy for Pallavi International School, Gandipet · Early Years (/gandipet/ey).
 *
 * From content/PIS Gandipet EY.md, fitted to the Early Years design. Gandipet
 * calls its stages EY1, EY2 and EY3, so the programme cards use those names,
 * with points from the brief's FAQ answers. Sections the brief does not cover
 * (safety, "How we teach") keep the template's copy
 * (src/content/template-ey.ts).
 */
import { BookOpen, Calculator, CalendarDays, ClipboardList, HeartHandshake, MessageCircle, Phone, Puzzle, Search, ShieldCheck, Smile, Users } from "lucide-react";
import type { EyContent } from "@/content/types";
import { EY_PHOTOS, buildEyContent } from "@/content/template-ey";
import { requirePage } from "@/content/programs";

const base = buildEyContent(requirePage("gandipet", "ey"));
const [ey1, ey2, ey3] = base.programmes.cards;

export default {
  ...base,

  meta: {
    title: "PIS Gandipet | Best Preschool in Gandipet | EY1–EY3 Admissions",
    description: "Looking for a play school near me or pre school near me? PIS Gandipet offers EY1, EY2 and EY3 with play-based learning, personalised attention, caring teachers and a safe campus near Kokapet and Narsingi.",
  },

  hero: {
    ...base.hero,
    eyebrow: "EY1–EY3 admissions open 2027–28 | Gandipet",
    title: ["Give your child", "the best start "],
    accent: "at PIS Gandipet",
    body: "EY1, EY2 and EY3 at Pallavi International School, Gandipet, with play-based learning, caring teachers, hands-on activities and individual attention to help children develop confidence, communication and early learning skills.",
    tiles: [
      { icon: Puzzle, title: "Play-based", text: "learning every day" },
      { icon: Users, title: "Personalised", text: "attention for every child" },
      { icon: Search, title: "Inquiry-led", text: "activities" },
      { icon: ShieldCheck, title: "Safe campus", text: "safe and supportive" },
    ],
  },

  programmes: {
    ...base.programmes,
    body: "EY1, EY2 and EY3 are progressive early-learning stages; activities grow with your child’s language, numeracy and independence.",
    cards: [
      { ...ey1, name: "EY1", points: ["Songs and stories", "Sensory and creative play", "Simple classroom routines"] },
      { ...ey2, name: "EY2", points: ["Vocabulary and communication", "Number awareness", "Guided, hands-on play"] },
      { ...ey3, name: "EY3", points: ["Early literacy and numeracy", "Problem-solving", "Independence and confidence"] },
    ],
  },

  why: {
    ...base.why,
    title: "Why parents choose PIS Gandipet",
    accent: "for their child’s first school",
    cards: [
      { icon: HeartHandshake, title: "Teachers who understand young children", text: "Caring, qualified teachers provide individual attention and help children feel comfortable as they settle into school." },
      { icon: Puzzle, title: "Learning through play", text: "Stories, songs, games and hands-on activities help children learn naturally while enjoying their school day." },
      { icon: Search, title: "Learning through questions", text: "Children are encouraged to observe, explore, ask questions and discover answers through guided activities." },
      { icon: ShieldCheck, title: "A safe and caring environment", text: "CCTV surveillance, controlled access, trained security personnel and student well-being support help provide a secure school experience." },
    ],
  },

  day: {
    ...base.day,
    eyebrow: "How your child learns",
    title: "Explore. Discover.",
    accent: "Express.",
    body: "Six areas of early learning, woven into every day in EY1, EY2 and EY3.",
    stepLabel: "",
    steps: [
      { icon: BookOpen, title: "Early literacy", text: "Phonics, stories, rhymes, vocabulary and pre-writing activities develop early language skills." },
      { icon: Calculator, title: "Early numeracy", text: "Counting, patterns, shapes, sorting and number concepts are introduced through play." },
      { icon: Search, title: "Inquiry-led learning", text: "Children observe, ask questions, explore materials and discover how things work." },
      { icon: Puzzle, title: "Hands-on activities", text: "Projects, sensory activities and real-life experiences connect learning with their surroundings." },
      { icon: MessageCircle, title: "Communication and creativity", text: "Storytelling, role play, art and group activities encourage children to express their ideas." },
      { icon: Smile, title: "Social and emotional development", text: "Friendships, cooperation, confidence, independence and good habits grow through everyday classroom experiences." },
    ],
  },

  parents: {
    ...base.parents,
    cards: [
      { quote: "“The EY-1 classroom looked like a place to explore, not a place to sit still. Advik stopped asking to go home after day three.”", name: "Meghana Chowdary", meta: "Mother of an EY-1 child" },
      { quote: "“We wanted the Cambridge pathway from the start. What surprised us was how warm and unhurried the early years are.”", name: "Anirudh Menon", meta: "Father of an EY-3 child" },
      { quote: "“Her teacher remembers what she said on Monday and asks about it on Friday. That attention is why we chose Gandipet.”", name: "Nandini Iyer", meta: "Mother of an EY-2 child" },
      { quote: "“Vedanth spends half his day outdoors and comes home tired and happy. That alone is worth the drive to Gandipet.”", name: "Sneha Reddy Gajula", meta: "Mother of an EY-2 child" },
      { quote: "“The teachers talk to our daughter like a person with ideas. At three, she already has opinions and they listen.”", name: "Vikram Sethi", meta: "Father of an EY-1 child" },
      { quote: "“EY-3 prepared her for Grade 1 without a single worksheet drill. She was ready and, more importantly, eager.”", name: "Rukmini Hegde", meta: "Mother of an EY-3 child" },
    ],
  },

  classrooms: {
    ...base.classrooms,
    body: "Child-friendly learning spaces where children can explore, ask questions, play and learn together.",
    photos: [
      { src: EY_PHOTOS.classroomBlocks, position: "84% center", alt: "A boy building a block tower at a classroom table", label: "Interactive classrooms" },
      { src: EY_PHOTOS.blocksPlay, alt: "Children playing with building blocks", label: "Play-based learning" },
      { src: EY_PHOTOS.artDrawing, position: "22% center", alt: "A girl drawing at a classroom table", label: "Creative activities" },
      { src: EY_PHOTOS.tricycles, alt: "Children riding tricycles", label: "Outdoor spaces" },
      { src: EY_PHOTOS.beadsPlay, alt: "Children threading beads on a play mat", label: "Safe campus" },
    ],
  },

  campuses: {
    ...base.campuses,
    eyebrow: "Safe transport",
    title: "Preschool near Manikonda",
    accent: "with safe school transport",
    body: "PIS Gandipet offers GPS-enabled, CCTV-equipped school buses, with supervised student movement and controlled campus access. The school serves families across Gandipet and West Hyderabad, from Kokapet, Narsingi, Manikonda and Nallagandla to Puppalaguda and Mokila. Check available routes with the admissions team.",
    chips: ["Best Preschool in Gandipet", "Play School Near Kokapet", "Nursery School Near Narsingi", "Preschool Near Manikonda", "Preschool Near Mokila"],
  },

  faqs: {
    ...base.faqs,
    items: [
      { q: "Which is the best preschool in Gandipet?", a: "PIS Gandipet offers EY1, EY2 and EY3 with play-based, inquiry-led learning, caring teachers, personalised attention and opportunities for children to develop confidence and independence." },
      { q: "How do I choose the best preschool in Hyderabad?", a: "Compare teacher attention, learning methods, safety, classroom environment, communication and how comfortably children participate in everyday activities." },
      { q: "What should I look for among nursery schools in Hyderabad?", a: "Look for early language and numeracy development, caring teachers, opportunities for play, social interaction and a safe learning environment." },
      { q: "How is PIS Gandipet different from other pre-primary schools in Hyderabad?", a: "The school combines inquiry-led activities, personalised attention, experiential learning and opportunities for creative, social and emotional development." },
      { q: "What is the difference between EY1, EY2 and EY3?", a: "These are progressive early-learning stages. Activities become more advanced as children develop language, numeracy, independence, communication and school-readiness skills." },
      { q: "How do children learn in EY1?", a: "Through songs, stories, sensory activities, creative play, movement and simple classroom routines that help them become comfortable in school." },
    ],
  },

  visit: {
    ...base.visit,
    title: "Come and see us",
    accent: "learn and play",
    body: "Meet our teachers and see how children learn through stories, play, exploration and everyday experiences in EY1, EY2 and EY3.",
    points: [
      { icon: CalendarDays, text: "Visit our EY1, EY2 and EY3 classrooms" },
      { icon: Search, text: "Understand our play-based and inquiry-led approach" },
      { icon: ClipboardList, text: "Discuss age criteria, fees and transport" },
      { icon: Phone, text: "Meet the admissions team" },
    ],
    form: {
      ...base.visit.form,
      title: "PIS Gandipet EY Admissions",
      subtitle: "Enquire for EY1, EY2 and EY3 admissions 2027–28. We will call you back.",
      button: "Request a callback",
    },
  },
} satisfies EyContent;
