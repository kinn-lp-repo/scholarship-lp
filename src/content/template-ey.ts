/**
 * Starting copy for an Early Years landing page (Nursery, LKG, UKG), built
 * from the school facts, the same way the CBSE pages are.
 *
 * The section structure and copy are the Early Years Figma file's ("Landing
 * Pages - DPS & PGOS", page "EY DPS/PGOS": node 6-1671 desktop, 6-2727
 * mobile), the design every school's /ey page shares. The design is written
 * for the Pallavi Group; here each page carries its school's name, area,
 * logo and contact details, and its form is fixed to that campus. Group facts
 * (since 1994, 30+ years, 25+ schools, the campus list) stay as in the design;
 * the per-school rating is a [bracketed] placeholder. Override any section in
 * the school's page file (src/content/pages/<school>/ey.ts).
 *
 * Photos are looked up under /public/images/<school>/ey/; a missing file shows
 * the design's grey placeholder instead.
 */
import {
  BookOpen,
  Bus,
  CalendarDays,
  Cctv,
  ClipboardList,
  HeartPulse,
  IdCard,
  Leaf,
  Lock,
  Music,
  Phone,
  Star,
  Users,
} from "lucide-react";
import type { Page } from "./programs";
import type { EyContent } from "./types";

const YEAR = "2027–28";

/** The Pallavi campuses listed in the design's "A Pallavi campus near you" section. */
const CAMPUSES = ["Bowenpally", "Alwal", "Boduppal", "Tirumalagiri", "Gandipet", "Bachupally", "Keesara", "Saroornagar", "Singapore Township", "Sagar Road", "Thumukunta"];

export function buildEyContent(page: Page): EyContent {
  const { school } = page;
  const img = (file: string) => `/images/${school.slug}/ey/${file}`;

  return {
    contact: { ...school.contact },

    nav: {
      links: [
        { label: "Programmes", href: "#ey-programmes" },
        { label: "Our day", href: "#ey-day" },
        { label: "Safety", href: "#ey-safety" },
        { label: "Parents", href: "#ey-parents" },
        { label: "FAQs", href: "#ey-faqs" },
      ],
      cta: "Book a visit",
    },

    hero: {
      eyebrow: `Nursery, LKG and UKG admissions ${YEAR}`,
      title: ["A happy, safe start", "for "],
      accent: "your little one",
      body: `Play-way learning with caring teachers, on our safe campus in ${school.area}. Part of the Pallavi Group, trusted by families since 1994.`,
      rating: { value: "[4.X]", text: "[000]+ Google reviews" },
      stats: [
        { value: "30+", label: "years of trust" },
        { value: "25+", label: "schools" },
      ],
      form: {
        title: "Book a campus visit",
        subtitle: "A friendly counsellor will call you within one working day.",
        button: "Book my visit",
        note: "Your details are safe and only shared with our admissions team.",
      },
      photo: { src: img("hero.jpg"), alt: "Children playing with their teacher" },
      photoPill: "Children playing with their teacher",
      ageBadge: "3–6years",
      safeCard: { title: "Safe every step of the way", text: "CCTV, secure entry and live bus tracking" },
      tiles: [
        { icon: ClipboardList, title: "CBSE curriculum", text: "across all campuses" },
        { icon: BookOpen, title: "NEP 2020 aligned", text: "play-based early years" },
        { icon: Users, title: "1 lakh+", text: "learners and alumni" },
        { icon: Phone, title: "Parent App", text: "updates and live bus tracking" },
      ],
    },

    programmes: {
      eyebrow: "Our programmes",
      title: "Three joyful years,",
      accent: "one happy journey",
      body: "From first friendships to ready for Grade 1, every year has its own focus.",
      cards: [
        { name: "Nursery", age: "Age 3+", tagline: "First friendships", points: ["Rhymes and songs", "Sharing and play", "Colours and shapes"] },
        { name: "LKG", age: "Age 4+", tagline: "Curious minds", points: ["Phonics", "Early numbers", "Stories and art"] },
        { name: "UKG", age: "Age 5+", tagline: "Ready for Grade 1", points: ["Reading", "Writing", "Maths games"] },
      ],
    },

    why: {
      eyebrow: "Why Pallavi",
      title: "Why parents choose",
      accent: "Pallavi",
      body: "30+ years of experience, built into every classroom for our youngest learners.",
      photo: { src: img("why.jpg"), alt: "Happy children in class" },
      photoPill: "Happy children in class",
      cards: [
        { icon: Star, title: "Joyful play-way classrooms", text: "Every “why” and “how” is welcomed. Children discover, not memorise." },
        { icon: BookOpen, title: "Aligned with NEP 2020", text: "Classrooms that work like labs of imagination." },
        { icon: Music, title: "Music, dance and art", text: "Co-curricular fun in every single week." },
        { icon: HeartPulse, title: "Warm, caring teachers", text: "Trained early years teachers who know every child by name." },
      ],
    },

    day: {
      eyebrow: "A day at Pallavi",
      title: "A happy day",
      accent: "at Pallavi",
      body: "A gentle rhythm of play, learning and rest, planned by our Early Years teachers.",
      photo: { src: img("day.jpg"), alt: "Circle time with the teacher" },
      photoPill: "Circle time with the teacher",
      badge: "A gentle, happy routine",
      steps: [
        { icon: Users, title: "Hello circle", text: "Songs, greetings and how we feel today." },
        { icon: ClipboardList, title: "Montessori work", text: "Hands-on materials that build focus." },
        { icon: HeartPulse, title: "Healthy snack", text: "A calm break to refuel together." },
        { icon: Star, title: "Sensory play", text: "Sand, water, textures and colours." },
        { icon: Leaf, title: "Outdoor play", text: "Running, climbing and exploring." },
        { icon: BookOpen, title: "Story and music", text: "Stories, rhymes and a happy goodbye." },
      ],
      teach: {
        title: "How we teach",
        cards: [
          { icon: ClipboardList, title: "Montessori", text: "Hands-on focus and independence." },
          { icon: Star, title: "Sensory play", text: "Textures, colours and wonder." },
          { icon: BookOpen, title: "Phonics and numbers", text: "Letters and counting through games." },
          { icon: Music, title: "Music, movement and art", text: "Singing, dancing and making." },
        ],
      },
    },

    safety: {
      eyebrow: "Safety and care",
      title: "Your child’s safety",
      accent: "comes first",
      body: "The checks every parent asks about, in place at every Pallavi campus.",
      photo: { src: img("safety.jpg"), alt: "Little ones with their teacher" },
      photoPill: "Little ones with their teacher",
      items: [
        { icon: Cctv, title: "CCTV on campus", text: "Classrooms, corridors and play areas." },
        { icon: Lock, title: "Secure entry", text: "Controlled gates and visitor checks." },
        { icon: Users, title: "Trained staff", text: "Caring teachers and support staff." },
        { icon: HeartPulse, title: "Health protocols", text: "Clean, hygienic spaces all day." },
        { icon: IdCard, title: "Secure pickup", text: "Registered parents or guardians only." },
        { icon: Bus, title: "Live bus tracking", text: "Follow the bus in the Parent App." },
      ],
    },

    parents: {
      eyebrow: "Parent voices",
      title: "Loved by",
      accent: "parents",
      body: "Real words from families who chose Pallavi.",
      rating: { value: "[4.X]", text: "Rated by [000]+ parents on Google" },
      cards: [
        { poster: { src: img("parent-1.jpg"), alt: "Parent video" }, quote: "“My daughter runs into class every morning. The teachers know her so well.”", name: "[Mother's name]", meta: "Mother of an LKG child" },
        { poster: { src: img("parent-2.jpg"), alt: "Parent video" }, quote: "“He was shy at first. Within weeks he was singing and making friends.”", name: "[Mother's name]", meta: "Mother of a Nursery child" },
        { poster: { src: img("parent-3.jpg"), alt: "Parent video" }, quote: "“The safety, the care and the teachers made our decision easy.”", name: "[Mother's name]", meta: "Mother of a UKG child" },
      ],
    },

    classrooms: {
      eyebrow: "Take a peek",
      title: "Inside our",
      accent: "classrooms",
      body: "Bright, calm spaces where children feel at home.",
      photos: [
        { src: img("classroom-1.jpg"), alt: "Learning corners", label: "Learning corners" },
        { src: img("classroom-2.jpg"), alt: "Sensory play", label: "Sensory play" },
        { src: img("classroom-3.jpg"), alt: "Story nook", label: "Story nook" },
        { src: img("classroom-4.jpg"), alt: "Art studio", label: "Art studio" },
        { src: img("classroom-5.jpg"), alt: "Music room", label: "Music room" },
      ],
    },

    campuses: {
      eyebrow: "Our campuses",
      title: "A Pallavi campus",
      accent: "near you",
      body: "Doorstep pickup, with live bus tracking in the Pallavi Parent App.",
      chips: CAMPUSES,
    },

    faqs: {
      eyebrow: "FAQs",
      title: "Questions",
      accent: "parents ask",
      body: "Can't find your answer? Our admissions team is happy to help.",
      items: [
        { q: "What age can my child join?", a: "Nursery from 3 years, LKG from 4 years and UKG from 5 years, as on [cut-off date]." },
        { q: "Does my child need to be potty trained?", a: "No. Our caring staff gently support children who are still learning." },
        { q: "What are the school timings?", a: "[8:30 am to 12:30 pm], Monday to Friday." },
        { q: "When do admissions open?", a: "Usually in November and December for the next academic year. We recommend applying early." },
        { q: "Is the bus safe for little ones?", a: "Yes. You can follow the school bus live in the Pallavi Parent App." },
        { q: "How will my child settle in?", a: "Short, gentle first days, so every child settles in happily." },
      ],
    },

    visit: {
      eyebrow: "Book a visit",
      title: "Come and",
      accent: "see us play",
      body: "Visit a campus, meet our teachers and see where your child will learn and play.",
      points: [
        { icon: CalendarDays, text: "Campus visits on weekdays and Saturdays" },
        { icon: Users, text: "Meet our Early Years teachers" },
        { icon: Phone, text: "A callback within one working day" },
      ],
      call: "Call admissions",
      form: {
        title: "Enquire for Nursery to UKG",
        subtitle: "Fill in your details and we will call you back.",
        button: "Request a callback",
        note: "Your details are safe and only shared with our admissions team.",
      },
    },

    // Curriculum and Programme options come from the branch's CRM class master (src/content/classes/<school>.ts).
    form: { campus: school.shortName },

    footer: {
      contacts: { phone: school.contact.phoneDisplay, location: `${school.area}, ${school.city}` },
      text: `${school.name}, part of the Pallavi Group of Schools, established 1994. CBSE curriculum across all campuses, with Cambridge at select International Schools. © 2026 ${school.name}.`,
    },

    mobileBar: { call: "Call", book: "Book a visit" },
  };
}
