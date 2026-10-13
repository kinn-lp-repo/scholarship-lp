/**
 * Starting copy for a Cambridge International landing page (Grades 1 to 10),
 * built from the school facts.
 *
 * The section structure and copy are the Cambridge Figma file's ("Landing
 * Pages - DPS & PGOS", nodes 1-5 desktop and 1-1054 mobile), the design every
 * school's /cie page shares (today only Gandipet runs Cambridge). The optional
 * IIT Foundation / JEE & NEET and Boarding sections are filled in here; a page
 * without them removes the key (Gandipet has no boarding). The Figma copy quotes DPS Nacharam's facts
 * (23 acres, 120 buses, its toppers and programmes); those are left as
 * [bracketed] placeholders for the school to replace in its page file
 * (src/content/pages/<school>/cie.ts), and the school's name, locality and
 * contact details are filled in.
 *
 * Photos default to the ones in the design (/public/images/cie/); point a
 * page at its own files (e.g. /images/<school>/cie-hero.jpg) to replace them.
 * A missing file shows the design's tinted placeholder instead.
 */
import {
  Award,
  BookOpen,
  BriefcaseMedical,
  Building2,
  Bus,
  CalendarDays,
  Cctv,
  Compass,
  FlaskConical,
  Globe,
  GraduationCap,
  HeartPulse,
  Lamp,
  Lightbulb,
  ShieldCheck,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import type { Page } from "./programs";
import type { CieContent } from "./types";

const YEAR = "2027–28";

const img = (file: string) => `/images/cie/${file}`;

export function buildCieContent(page: Page): CieContent {
  const { school, program } = page;
  const digits = school.contact.phoneHref.replace(/\D/g, "");

  return {
    contact: {
      ...school.contact,
      /* The mobile bar's WhatsApp cell; assumed to be the admissions mobile. */
      whatsappHref: `https://wa.me/${digits}`,
    },

    nav: {
      label: ["Cambridge", "International School"],
      links: [
        { label: "Pathway", href: "#cie-journey" },
        { label: "IIT & JEE/NEET", href: "#cie-competitive" },
        { label: "Learning", href: "#cie-learning" },
        { label: "Results", href: "#cie-milestones" },
        { label: "Campus", href: "#cie-campus" },
        { label: "Boarding", href: "#cie-boarding" },
        { label: "Admissions", href: "#cie-admissions" },
      ],
      enquire: "Enquire",
    },

    hero: {
      eyebrow: `Cambridge admissions ${YEAR} · ${program.gradesLabel}`,
      title: ["Curious minds.", "Global futures."],
      body: `A complete Cambridge education from Grade 1 to IGCSE, with Cambridge-trained teachers on a [XX]-acre campus in ${school.area}, ${school.city}.`,
      primaryCta: "Enquire now",
      secondaryCta: "Book a campus visit",
      stats: [
        { value: "3", label: "Cambridge stages" },
        { value: "[XX]", label: "acre campus" },
        { value: "600+", label: "US universities accept IGCSE" },
        { value: "1:[XX]", label: "teacher ratio" },
      ],
      photo: { src: img("hero-children.jpg"), alt: "Children running out of school, smiling" },
      photoBadge: `Admissions open for ${program.gradesLabel}`,
      rating: {
        title: "[4.X] on Google",
        text: "from [000]+ parents",
        avatars: [
          { src: img("avatar-1.jpg"), alt: "" },
          { src: img("avatar-2.jpg"), alt: "" },
          { src: img("avatar-3.jpg"), alt: "" },
        ],
      },
      // Confirm the day and slots with the branch before launch.
      visit: { title: "Visit us this Saturday", text: "Campus tours with a Cambridge lesson", slots: ["10:00 AM", "12:00 PM"], cta: "Book a slot" },
      form: {
        title: "Enquire about admission",
        subtitle: "A counsellor will call you back within one working day.",
        note: "Your details go only to our admissions team.",
      },
    },

    form: { location: school.shortName },

    trust: [
      { icon: Award, text: "Cambridge International School" },
      { icon: Trophy, text: "[Top result or award]" },
      { icon: Globe, text: "IGCSE accepted by all UK universities" },
      // The design's fourth fact is "Boarding, Grades VI–XII"; a branch with boarding sets it in its page file.
      { icon: HeartPulse, text: "[XX] counsellors" },
      { icon: Bus, text: "[XX] GPS-tracked buses" },
    ],

    journey: {
      eyebrow: "The Cambridge pathway",
      title: "One journey,",
      accent: "Grade 1 to IGCSE",
      body: "Follow the road: three Cambridge stages, a milestone at the end of each, and progress checked every single year.",
      stages: [
        {
          pill: "Grades 1–5",
          ages: "Ages 5–11",
          title: "Cambridge Primary",
          text: "Strong foundations in English, Maths and Science.",
          legend: "Cambridge Primary",
          icon: BookOpen,
          grades: [1, 2, 3, 4, 5],
          milestone: "Checkpoint at the end of Grade 5",
          photo: { src: img("stage-1.jpg"), alt: "Children at work in class" },
        },
        {
          pill: "Grades 6–8",
          ages: "Ages 11–14",
          title: "Cambridge Lower Secondary",
          text: "Deeper subject knowledge and independent thinking.",
          legend: "Lower Secondary",
          icon: FlaskConical,
          grades: [6, 7, 8],
          milestone: "Checkpoint at the end of Grade 8",
          photo: { src: img("stage-2.jpg"), alt: "Students working together" },
        },
        {
          pill: "Grades 9–10",
          ages: "Ages 14–16",
          title: "Cambridge IGCSE",
          text: "A world-recognised qualification for university.",
          legend: "IGCSE",
          icon: GraduationCap,
          grades: [9, 10],
          milestone: "Cambridge IGCSE exams in Grade 10",
          photo: { src: img("stage-3.jpg"), alt: "Students studying together" },
        },
      ],
      flags: ["Checkpoint", "Checkpoint", "IGCSE exams"],
      start: { label: "Before: Early Years", value: "Ages 3–5" },
      end: { label: "Next: AS & A Level", value: "Ages 16–19" },
      legend: { flags: "Checkpoint and IGCSE milestones", stops: "Progression Tests every year" },
      join: {
        title: "Where does my child join?",
        text: "Tap a grade on the road to see your child’s stage, age and next milestone.",
      },
    },

    competitive: {
      eyebrow: "Competitive exam preparation",
      title: "IIT Foundation and",
      accent: "Integrated JEE & NEET",
      body: "Two programmes, one clear path. Build strong foundations in the middle years, then prepare for engineering and medical entrances alongside school.",
      programmes: [
        {
          tag: "IIT Foundation",
          grades: "Grades VI–X",
          title: "IIT Foundation Programme",
          focus: "Mathematics and Science, built on deep conceptual understanding and problem-solving skills.",
          items: [
            { title: "Concepts beyond the textbook", text: "Mathematics and Science taught for understanding, not memorising." },
            { title: "Problem-solving and reasoning", text: "Regular practice that builds speed, accuracy and logical thinking." },
            { title: "Olympiad exposure", text: "Preparation for IOQM, NSEJS, NSTSE and other Olympiads." },
            { title: "Tests and progress reviews", text: "Regular assessments, with progress shared with parents." },
          ],
          ideal: "Ideal for students who enjoy Maths and Science and want a strong base for JEE or NEET later.",
        },
        {
          tag: "Integrated JEE & NEET",
          grades: "Grades XI–XII",
          title: "Integrated JEE & NEET Programme",
          focus: "School academics combined with structured competitive entrance exam preparation.",
          items: [
            { title: "One integrated timetable", text: "Board academics and entrance preparation, planned together." },
            { title: "JEE Main, JEE Advanced and NEET", text: "Structured coverage for engineering and medical entrances." },
            { title: "Weekly performance tracking", text: "Regular tests, progress reviews and professional mentorship." },
            { title: "Dedicated doubt clearing", text: "Personalised attention and doubt-clearing sessions." },
          ],
          ideal: "Ideal for students aiming for IIT, NIT or medical colleges, without a separate coaching centre.",
        },
      ],
      next: "Next step",
      note: "Both programmes are delivered on campus by specialist faculty, alongside regular school academics.",
    },

    learning: {
      eyebrow: "Inside the classroom",
      title: "Learning that",
      accent: "sparks curiosity",
      cards: [
        { icon: FlaskConical, title: "Learning by enquiry", text: "Hands-on science, projects and debates, every week.", photo: { src: img("learning-1.jpg"), alt: "Children painting with their teacher" } },
        { icon: Globe, title: "Global Perspectives", text: "Real global issues, researched and presented in teams.", photo: { src: img("learning-2.jpg"), alt: "Students discussing a project" } },
        { icon: TrendingUp, title: "Feedback that guides", text: "Benchmarked reports and a PTM every two months.", photo: { src: img("learning-3.jpg"), alt: "A teacher with a child in class" } },
      ],
      traits: {
        title: "Every child grows as a",
        accent: "Cambridge learner",
        items: [
          { icon: Trophy, label: "Confident" },
          { icon: ShieldCheck, label: "Responsible" },
          { icon: Compass, label: "Reflective" },
          { icon: Lightbulb, label: "Innovative" },
          { icon: Users, label: "Engaged" },
        ],
      },
    },

    milestones: {
      eyebrow: "Results",
      title: "Results that",
      accent: "open doors",
      body: "Accepted by all UK universities and 600+ in the US.",
      tiles: [
        { value: "[XX]%", label: "grades A* to A" },
        { value: "[XX]%", label: "grades A* to C" },
        { value: "[XX]", label: "students with five or more A*" },
      ],
      highlight: "[Top result, e.g. All India toppers in a subject]",
      moments: Array.from({ length: 4 }, (_, i) => ({
        photo: { src: img(`moment-${i + 1}.jpg`), alt: "[Photo description]" },
        title: "[Student name]",
        text: "[A* A* A* A* A]",
      })),
    },

    campus: {
      eyebrow: "Campus life",
      title: "[XX] acres",
      accent: "to explore",
      gallery: [
        { src: img("campus-1.jpg"), alt: "Science lab", label: "Science labs" },
        { src: img("campus-2.jpg"), alt: "Children playing outdoors", label: "Sports and outdoor play" },
        { src: img("campus-3.jpg"), alt: "Computer lab", label: "Computer and AI lab" },
        { src: img("campus-4.jpg"), alt: "A student reading", label: "Reading spaces" },
        { src: img("campus-5.jpg"), alt: "Library", label: "Library" },
      ],
      chips: ["[XX]+ sports", "[Sports academy]", "[Programme 1]", "[Programme 2]", "[Programme 3]", "[Programme 4]"],
    },

    safety: {
      eyebrow: "Care and safety",
      title: "Safe all day,",
      accent: "and on the way home",
      items: [
        { icon: Cctv, label: "24/7 CCTV" },
        { icon: BriefcaseMedical, label: "Infirmary and nurse" },
        { icon: HeartPulse, label: "[XX] counsellors" },
        { icon: ShieldCheck, label: "Accessible campus" },
      ],
      buses: {
        value: "[XX]",
        title: "GPS-tracked buses",
        text: "Live tracking, [XX] km radius",
        live: "Live",
        pin: "School",
        scale: "[XX] km radius",
        route: `Route [XX], ${school.area}`,
        eta: "[X] min",
        etaUnit: "to school",
      },
    },

    testimonial: {
      eyebrow: "Parent voices",
      quote: "“[A short quote from a Cambridge parent.]”",
      name: "[Parent name]",
      meta: "Grade [X] parent",
      photo: { src: img("parent-video.jpg"), alt: "A parent smiling" },
      rating: { value: "[4.X]", text: "[000]+ Google reviews" },
    },

    boarding: {
      eyebrow: "Boarding",
      title: "A home on campus,",
      accent: "Grades VI to XII",
      body: "Our residential campus gives Cambridge students from Grade VI to XII a safe, structured home, with study, sport and care built into every day.",
      enquire: "Enquire about boarding",
      explore: "Explore the residence",
      cards: [
        { icon: Building2, title: "Separate hostels", text: "For boys and girls, each with its own wardens" },
        { icon: CalendarDays, title: "Full-time or 5-day", text: "Weekdays on campus, weekends at home if you prefer" },
        { icon: Lamp, title: "Supervised evening prep", text: "Two hours daily with resident teachers" },
        { icon: ShieldCheck, title: "24×7 care", text: "Wardens, CCTV, an infirmary and a doctor on campus" },
      ],
    },

    cta: {
      eyebrow: `Admissions ${YEAR}`,
      title: "Start your child’s",
      accent: "Cambridge journey",
      steps: [
        { when: "Now open", title: "Enquiries" },
        { when: "[Month]", title: "Campus visits" },
        { when: "[Month]", title: "Student interaction" },
        { when: "[Month]", title: "Offers and joining" },
      ],
      form: { title: `Enquire for Cambridge, ${program.gradesLabel}`, subtitle: "We will call you back within one working day." },
    },

    footer: { text: `Cambridge International School, Centre No. [INXXX]. © 2026 ${school.name}.` },

    stickyBar: { call: "Call", whatsapp: "WhatsApp", enquire: "Enquire" },
  };
}
