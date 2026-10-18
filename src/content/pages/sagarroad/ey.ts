/**
 * Copy for Pallavi International School, Sagar Road · Early Years (/sagarroad/ey).
 *
 * From content/PIS Sagar Road EY.md, fitted to the Early Years design.
 * Sections the brief does not cover (programmes, safety, "How
 * we teach") keep the template's copy (src/content/template-ey.ts).
 */
import { BookOpen, CalendarDays, ClipboardList, Lightbulb, MessageCircle, Palette, Phone, Puzzle, Search, Smile, Users } from "lucide-react";
import type { EyContent } from "@/content/types";
import { EY_PHOTOS, buildEyContent } from "@/content/template-ey";
import { requirePage } from "@/content/programs";

const base = buildEyContent(requirePage("sagarroad", "ey"));

export default {
  ...base,

  meta: {
    title: "PIS Sagar Road Nursery | Best Preschool in Ibrahimpatnam | Admissions",
    description: "Looking for a play school near me or pre school near me? PIS Sagar Road offers CBSE Nursery, LKG and UKG near Ibrahimpatnam, with personal attention, activity-based learning and early skill development.",
  },

  hero: {
    ...base.hero,
    eyebrow: "Nursery admissions open 2027–28 | Sagar Road",
    title: ["Give your child", "the best start "],
    accent: "at PIS Sagar Road",
    body: "Nursery, LKG and UKG at a CBSE preschool near Ibrahimpatnam, with activity-based learning, caring teachers, early language and number skills, and opportunities for every child to participate and grow.",
    tiles: [
      { icon: Users, title: "25:1", text: "pre-primary student–teacher ratio" },
      { icon: Puzzle, title: "Activity-based", text: "learning every day" },
      { icon: MessageCircle, title: "Communication", text: "skills from the start" },
      { icon: Palette, title: "Creative", text: "activities" },
    ],
  },

  why: {
    ...base.why,
    title: "Why parents choose PIS Sagar Road",
    accent: "for their child’s first school",
    cards: [
      { icon: Users, title: "Personal attention", text: "A 25:1 student–teacher ratio in pre-primary helps teachers guide children and support their individual learning needs." },
      { icon: BookOpen, title: "Strong foundations", text: "Children develop early literacy, numeracy, vocabulary and communication skills through planned, age-appropriate activities." },
      { icon: MessageCircle, title: "Language development", text: "Listening, speaking, vocabulary-building and classroom conversations help children express their thoughts." },
      { icon: Smile, title: "Confidence through participation", text: "Storytelling, speaking activities, group work and classroom responsibilities encourage every child to take part." },
    ],
  },

  day: {
    ...base.day,
    eyebrow: "How your child learns",
    title: "Understand. Express.",
    accent: "Participate.",
    body: "Six areas of early learning, woven into every day at PIS Sagar Road.",
    stepLabel: "",
    steps: [
      { icon: BookOpen, title: "Literacy and numeracy", text: "Early reading, pre-writing, counting and number skills through stories, games and practical activities." },
      { icon: MessageCircle, title: "Listening and speaking", text: "Rhymes, storytelling, vocabulary games and group conversations develop language skills." },
      { icon: Search, title: "Experiential learning", text: "Children observe, experiment and explore new concepts through hands-on experiences." },
      { icon: Lightbulb, title: "Thinking skills", text: "Sorting, matching, patterns and simple problem-solving activities develop early reasoning." },
      { icon: Palette, title: "Creative expression", text: "Art, music, dance and imaginative play encourage children to express their ideas." },
      { icon: Smile, title: "Social and emotional growth", text: "Children learn to share, cooperate, follow routines and develop independence." },
    ],
  },

  parents: {
    ...base.parents,
    cards: [
      { quote: "“Saanvi reads the speaking walls aloud in the corridor every morning. She thinks she is teaching me.”", name: "Jyothi Lakshmi", meta: "Mother of a PP1 child" },
      { quote: "“We moved from Karmanghat and worried about the change. His teacher met us before the first day and that made all the difference.”", name: "Naveen Reddy", meta: "Father of a Nursery child" },
      { quote: "“The classrooms are big and the children are not crowded. My daughter has space to move, which she needs.”", name: "Priya Venkatesan", meta: "Mother of a PP2 child" },
      { quote: "“Our twins settled in different sections and the teachers coordinate so neither feels left out. Thoughtful.”", name: "Haritha Nalla", meta: "Mother of Nursery twins" },
      { quote: "“Daksh has a big playground and uses every inch of it. He sleeps better since he started here.”", name: "Sandeep Verma", meta: "Father of a PP2 child" },
      { quote: "“When she was unwell the teacher called, then called again in the evening to ask how she was. That is care.”", name: "Lalitha Devi", meta: "Mother of a PP1 child" },
    ],
  },

  classrooms: {
    ...base.classrooms,
    body: "Spacious, well-ventilated and welcoming classrooms where children can learn through activities, interaction and exploration.",
    photos: [
      { src: EY_PHOTOS.warmClassroomMoment, alt: "Two teachers with a smiling girl in the classroom", label: "Spacious classrooms" },
      { src: EY_PHOTOS.whiteboardLesson, alt: "A teacher and children learning shapes and letters at the whiteboard", label: "Speaking walls" },
      { src: EY_PHOTOS.sortingAndBuilding, position: "center 40%", alt: "Three children sorting and building with colourful blocks", label: "Interactive learning" },
      { src: EY_PHOTOS.girlWoodenBlocks, alt: "A girl building a tower with wooden blocks", label: "Creative activities" },
      { src: EY_PHOTOS.learningTogether, alt: "A teacher learning together with two children at a table", label: "Sports and play" },
    ],
  },

  campuses: {
    ...base.campuses,
    eyebrow: "Getting here",
    title: "A nursery school near Ibrahimpatnam",
    accent: "with convenient access",
    body: "Families can explore PIS Sagar Road for its learning approach, location and daily travel convenience. Parents from Ibrahimpatnam, Adibatla, Mangalpally, Sheriguda and nearby areas can contact the school to check the location, transport options and travel distance.",
    chips: ["Best Preschool in Ibrahimpatnam", "Play School Near Adibatla", "Play School Near Mangalpally", "Preschool Near Sheriguda", "Nursery School on Sagar Road"],
  },

  faqs: {
    ...base.faqs,
    items: [
      { q: "Which is the best preschool in Ibrahimpatnam?", a: "PIS Sagar Road offers a 25:1 pre-primary student–teacher ratio, activity-based learning, early language and numeracy development, and opportunities for children to participate in classroom activities." },
      { q: "How do I choose the best preschool in Hyderabad?", a: "Look for caring teachers, individual attention, early learning foundations, safe classrooms and a teaching approach that helps children enjoy learning." },
      { q: "What should I look for among nursery schools in Hyderabad?", a: "Check how the school teaches early reading, numbers, communication, social skills and independence, rather than focusing only on worksheets." },
      { q: "How is PIS Sagar Road different from other pre-primary schools in Hyderabad?", a: "Its approach emphasises conceptual understanding, communication, activity-based learning and support for individual learning needs." },
      { q: "Are there schools with nursery near me that follow CBSE?", a: "PIS Sagar Road offers Nursery, LKG and UKG with foundational learning that prepares children for the CBSE primary curriculum." },
      { q: "Is PIS Sagar Road a CBSE preschool near me?", a: "Yes. The school’s pre-primary programme builds early literacy, numeracy, communication and classroom readiness." },
    ],
  },

  visit: {
    ...base.visit,
    title: "Come and see us",
    accent: "learn and play",
    body: "Meet our teachers, explore the classrooms and understand how we help children build early skills through activities and everyday experiences.",
    points: [
      { icon: CalendarDays, text: "Visit our Nursery, LKG and UKG learning spaces" },
      { icon: Puzzle, text: "Understand our activity-based teaching approach" },
      { icon: ClipboardList, text: "Discuss age criteria, fees and transport" },
      { icon: Phone, text: "Request a callback from admissions" },
    ],
    form: {
      ...base.visit.form,
      title: "PIS Sagar Road Nursery Admission",
      subtitle: "Enquire for Nursery, LKG and UKG admissions 2027–28. We will call you back.",
      button: "Request a callback",
    },
  },
} satisfies EyContent;
