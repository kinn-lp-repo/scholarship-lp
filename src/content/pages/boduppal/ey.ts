/**
 * Copy for Pallavi Model School, Boduppal · Early Years (/boduppal/ey).
 *
 * From content/PMS Boduppal EY.md, fitted to the Early Years design. Sections
 * the brief does not cover (programmes, safety, "How we teach")
 * keep the template's copy (src/content/template-ey.ts).
 */
import { BookOpen, Calculator, CalendarDays, ClipboardList, Handshake, HeartPulse, Lightbulb, MessageCircle, Palette, Phone, Puzzle, Smile, Users } from "lucide-react";
import type { EyContent } from "@/content/types";
import { EY_PHOTOS, buildEyContent } from "@/content/template-ey";
import { requirePage } from "@/content/programs";

const base = buildEyContent(requirePage("boduppal", "ey"));

export default {
  ...base,

  meta: {
    title: "PMS Boduppal | Best Preschool in Boduppal | Admissions 2027–28",
    description: "Looking for a pre school near me or play school near Uppal? Explore PMS Boduppal pre-primary: 25:1 attention, play-based CBSE learning, a full-time nurse and parent partnership.",
  },

  hero: {
    ...base.hero,
    eyebrow: "Admissions open 2027–28 | Boduppal",
    title: ["A confident first", "step into school starts with "],
    accent: "care, play and strong foundations.",
    body: "At Pallavi Model School, Boduppal, children learn through play, stories, practical activities and individual guidance. Our CBSE-aligned pre-primary programme develops language, early numeracy, confidence and good learning habits.",
    tiles: [
      { icon: Users, title: "25:1", text: "student–teacher ratio" },
      { icon: Puzzle, title: "Play-based", text: "learning every day" },
      { icon: HeartPulse, title: "Full-time nurse", text: "on campus" },
      { icon: Handshake, title: "Parent–Principal", text: "connect" },
    ],
  },

  why: {
    ...base.why,
    title: "Why parents choose PMS Boduppal",
    accent: "for their child’s first school",
    cards: [
      { icon: Users, title: "Individual attention", text: "A 25:1 student–teacher ratio helps teachers notice how each child learns and where extra support is needed." },
      { icon: BookOpen, title: "Foundations that last", text: "Play-based experiences build early language, number sense, communication and independence." },
      { icon: HeartPulse, title: "Well-being support", text: "A full-time nurse, wellness counsellor and special educator provide support when children need it." },
      { icon: Handshake, title: "Parents are heard", text: "Parent–Principal connects, coffee meets, PTMs and teacher care calls keep families involved." },
    ],
  },

  day: {
    ...base.day,
    eyebrow: "How your child learns",
    title: "Foundational. Activity-based.",
    accent: "Joyful.",
    body: "Six areas of early learning, woven into every day at PMS Boduppal.",
    stepLabel: "",
    steps: [
      { icon: MessageCircle, title: "Language and listening", text: "Rhymes, stories, conversations and vocabulary games build early language." },
      { icon: Calculator, title: "Numbers in everyday life", text: "Counting, sorting, matching and shapes make numeracy practical." },
      { icon: Puzzle, title: "Learning through play", text: "Guided play and discovery help children understand new ideas." },
      { icon: Palette, title: "Creative expression", text: "Art, music and movement build confidence and coordination." },
      { icon: Lightbulb, title: "Thinking and problem-solving", text: "Simple activities invite children to observe, compare and make choices." },
      { icon: Smile, title: "Friendship and independence", text: "Classroom routines encourage sharing, cooperation and self-help skills." },
    ],
  },

  parents: {
    ...base.parents,
    cards: [
      { quote: "“The care call after Vihaan’s first week meant a lot. Somebody actually noticed how he was settling in.”", name: "Lakshmi Prasanna", meta: "Mother of a Nursery child" },
      { quote: "“We drop her off from Peerzadiguda and the gate routine is smooth. She walks in on her own now, bag and water bottle and all.”", name: "Srinivas Chary", meta: "Father of an LKG child" },
      { quote: "“Ananya came home singing a rhyme about shapes and then found triangles all over the house. That is how they teach here.”", name: "Deepa Nair", meta: "Mother of a UKG child" },
      { quote: "“The coffee meet with the principal was informal and honest. We asked everything and got straight answers.”", name: "Ramya Krishnan", meta: "Mother of an LKG child" },
      { quote: "“Aadhya was the youngest in her class and the teacher never let her feel it. She is confident now.”", name: "Kiran Kumar Naidu", meta: "Father of a Nursery child" },
      { quote: "“The PTM is not a report card reading. They tell us what he enjoys, what he avoids and how to help.”", name: "Nusrat Jahan", meta: "Mother of a UKG child" },
    ],
  },

  classrooms: {
    ...base.classrooms,
    body: "Spaces and experiences designed for young children to participate, practise and feel at home.",
    photos: [
      { src: EY_PHOTOS.warmClassroomMoment, alt: "Two teachers with a smiling girl in the classroom", label: "Activity-led classrooms" },
      { src: EY_PHOTOS.whiteboardLesson, alt: "A teacher and children learning shapes and letters at the whiteboard", label: "Interactive panels" },
      { src: EY_PHOTOS.sortingAndBuilding, position: "center 40%", alt: "Three children sorting and building with colourful blocks", label: "Creative activities" },
      { src: EY_PHOTOS.girlWoodenBlocks, alt: "A girl building a tower with wooden blocks", label: "Health and well-being" },
      { src: EY_PHOTOS.learningTogether, alt: "A teacher learning together with two children at a table", label: "Play and movement" },
    ],
  },

  campuses: {
    ...base.campuses,
    eyebrow: "Safe transport",
    title: "A nursery school near Boduppal",
    accent: "with practical travel options",
    body: "School transport is available across a stated 15 km service radius, subject to route and stop confirmation. Female bus attendants and security measures support student safety. Parents searching for a nursery school near them can check the school location and current routes before applying.",
    chips: ["Boduppal", "Uppal", "Peerzadiguda", "Medipally", "Chengicherla"],
  },

  faqs: {
    ...base.faqs,
    items: [
      { q: "What makes PMS Boduppal a preschool option for families in Boduppal?", a: "A 25:1 ratio, CBSE-aligned play-based learning, trained teachers, a full-time nurse and frequent parent communication." },
      { q: "Is PMS Boduppal a CBSE preschool near me?", a: "Its pre-primary learning follows a CBSE- and NEP-aligned foundational approach, preparing children for the primary years." },
      { q: "Does PMS Boduppal have a swimming pool?", a: "A swimming pool is listed among the school facilities. Please ask which age groups may use it and whether supervised sessions are available to pre-primary children." },
      { q: "Is there a preschool with a full-time nurse in Boduppal?", a: "PMS Boduppal reports a full-time nurse on campus and additional wellness and special-educator support." },
      { q: "How are parents kept informed?", a: "Through Parent–Principal connects, coffee meets, PTMs, care calls and regular feedback." },
      { q: "Are there nursery schools near Peerzadiguda or play schools in Uppal?", a: "Families in these areas can enquire about the Boduppal campus and available transport stops." },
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
      title: "PMS Boduppal Pre-Primary Admission",
      subtitle: "Enquire for Pre-Primary (PP) admissions 2027–28. Our team will contact you.",
      button: "Request a callback",
    },
  },
} satisfies EyContent;
