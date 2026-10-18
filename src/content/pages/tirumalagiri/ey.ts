/**
 * Copy for Pallavi Model School, Tirumalagiri · Early Years (/tirumalagiri/ey).
 *
 * From content/PMS Tirumalagiri EY.md, fitted to the Early Years design.
 * Sections the brief does not cover (programmes, safety, "How
 * we teach") keep the template's copy (src/content/template-ey.ts).
 */
import { BookOpen, CalendarDays, ClipboardList, Lightbulb, Palette, Phone, Puzzle, Search, Sparkles, Sprout, Users, HeartPulse, HeartHandshake } from "lucide-react";
import type { EyContent } from "@/content/types";
import { EY_PHOTOS, buildEyContent } from "@/content/template-ey";
import { requirePage } from "@/content/programs";

const base = buildEyContent(requirePage("tirumalagiri", "ey"));

export default {
  ...base,

  meta: {
    title: "PMS Tirumalagiri | Best Preschool in Tirumalagiri | Nursery 2027–28",
    description: "Searching for a pre school near me or play school near Malkajgiri? PMS Tirumalagiri offers CBSE Nursery–UKG, 25:1 attention, 6D learning, caring teachers and a full-time nurse.",
  },

  hero: {
    ...base.hero,
    eyebrow: "Admissions open 2027–28 | Tirumalagiri",
    title: ["The first school", "years should give children "],
    accent: "reasons to love learning.",
    body: "At Pallavi Model School, Tirumalagiri, Nursery, LKG and UKG children learn through play, exploration, creative experiences and individual guidance. Our CBSE-aligned approach builds early literacy, numeracy, communication and confidence.",
    tiles: [
      { icon: Users, title: "25:1", text: "student–teacher ratio" },
      { icon: Sparkles, title: "6D learning", text: "learn, play, create, grow" },
      { icon: HeartHandshake, title: "Caring teachers", text: "trained and encouraging" },
      { icon: HeartPulse, title: "Full-time nurse", text: "on campus" },
    ],
  },

  why: {
    ...base.why,
    title: "Why parents choose PMS Tirumalagiri",
    accent: "for their child’s first school",
    cards: [
      { icon: Sparkles, title: "Six ways to learn", text: "Our 6D approach brings together Learn, Play, Create, Innovate, Experience and Grow in age-appropriate ways." },
      { icon: Users, title: "Attention to every learner", text: "A 25:1 student–teacher ratio supports teacher guidance and personalised classroom support." },
      { icon: BookOpen, title: "Strong first skills", text: "Stories, language games, number activities and hands-on learning build early literacy and numeracy." },
      { icon: HeartPulse, title: "Health and well-being", text: "A full-time nurse, wellness counsellor and special educator help support children’s needs." },
    ],
  },

  day: {
    ...base.day,
    eyebrow: "How your child learns",
    title: "Foundational. Activity-based.",
    accent: "Joyful.",
    body: "Our 6D Learning Experience, in age-appropriate ways for Nursery, LKG and UKG.",
    stepLabel: "",
    steps: [
      { icon: BookOpen, title: "Learn", text: "Stories, rhymes and number games develop early language and numeracy." },
      { icon: Puzzle, title: "Play", text: "Guided games build coordination, cooperation and understanding." },
      { icon: Palette, title: "Create", text: "Art, music and imaginative activities encourage self-expression." },
      { icon: Lightbulb, title: "Innovate", text: "Simple challenges help children try ideas and solve everyday problems." },
      { icon: Search, title: "Experience", text: "Hands-on activities connect new ideas with familiar surroundings." },
      { icon: Sprout, title: "Grow", text: "Daily routines build confidence, friendships and independence." },
    ],
  },

  parents: {
    ...base.parents,
    cards: [
      { quote: "“Diya had a fall in the play area and the teacher called me before she even reached the sick room. That is the care we wanted.”", name: "Padmaja Yadav", meta: "Mother of an LKG child" },
      { quote: "“He counts the steps to the car, the spoons on the table, everything. Numbers came to him through games, not worksheets.”", name: "Venkatesh Goud", meta: "Father of a UKG child" },
      { quote: "“We chose PMS Tirumalagiri because it is close to home. We stayed because our son loves his teacher.”", name: "Ritu Sharma", meta: "Mother of a Nursery child" },
      { quote: "“Ishaan tells me the days of the week in order and knows which day is ‘music day’. Routine has made him calm.”", name: "Sandhya Rani", meta: "Mother of a UKG child" },
      { quote: "“Drop-off used to be ten minutes of tears. His teacher waits at the door for him now and it is a wave and gone.”", name: "Imtiaz Ahmed", meta: "Father of a Nursery child" },
      { quote: "“Her speech was delayed and the teachers worked with our therapist’s suggestions. She talks non-stop now.”", name: "Geetha Murthy", meta: "Mother of an LKG child" },
    ],
  },

  classrooms: {
    ...base.classrooms,
    body: "Spaces and experiences designed for young children to participate, practise and feel at home.",
    photos: [
      { src: EY_PHOTOS.warmClassroomMoment, alt: "Two teachers with a smiling girl in the classroom", label: "Smart classrooms" },
      { src: EY_PHOTOS.whiteboardLesson, alt: "A teacher and children learning shapes and letters at the whiteboard", label: "Creative activities" },
      { src: EY_PHOTOS.sortingAndBuilding, position: "center 40%", alt: "Three children sorting and building with colourful blocks", label: "Sports and movement" },
      { src: EY_PHOTOS.girlWoodenBlocks, alt: "A girl building a tower with wooden blocks", label: "Health support" },
      { src: EY_PHOTOS.learningTogether, alt: "A teacher learning together with two children at a table", label: "Hands-on experiences" },
    ],
  },

  campuses: {
    ...base.campuses,
    eyebrow: "Safe transport",
    title: "A nursery school near Tirumalagiri",
    accent: "with practical travel options",
    body: "The school offers organised bus routes with female attendants. Parents can check pickup points, journey time and route availability with admissions before applying.",
    chips: ["Tirumalagiri", "Malkajgiri", "Karkhana", "Secunderabad", "Safilguda", "Neredmet"],
  },

  faqs: {
    ...base.faqs,
    items: [
      { q: "Why consider PMS Tirumalagiri for Nursery?", a: "It combines a 25:1 student–teacher ratio, a 6D learning approach, caring teachers and early literacy and numeracy development." },
      { q: "What is the 6D Learning Experience?", a: "Learn, Play, Create, Innovate, Experience and Grow. For young children, this means stories, games, creative work, exploration and practical activities." },
      { q: "Is PMS Tirumalagiri a CBSE preschool near me?", a: "The school offers Nursery, LKG and UKG through a CBSE-aligned foundational learning approach." },
      { q: "How is it different from other nursery schools in Hyderabad?", a: "Its 6D approach connects learning with play, creativity, hands-on experiences and individual support." },
      { q: "Is this a play-based CBSE preschool in Secunderabad?", a: "Play-based, experiential learning is central to the pre-primary programme, with planned language, number and social development." },
      { q: "Is there a full-time nurse?", a: "Yes. The school lists a full-time nurse, as well as wellness counsellor and special educator support." },
    ],
  },

  visit: {
    ...base.visit,
    title: "Come and see us",
    accent: "learn and play",
    body: "Meet the teachers, see the learning spaces and discuss how your child will settle into school.",
    points: [
      { icon: CalendarDays, text: "Explore the pre-primary classrooms" },
      { icon: Users, text: "Understand daily activities and teacher support" },
      { icon: ClipboardList, text: "Ask about age eligibility, fees and transport" },
      { icon: Phone, text: "Arrange a campus visit or request a callback" },
    ],
    form: {
      ...base.visit.form,
      title: "PMS Tirumalagiri Pre-Primary Admission",
      subtitle: "Enquire for Nursery, LKG and UKG admissions 2027–28. Our team will contact you.",
      button: "Request a callback",
    },
  },
} satisfies EyContent;
