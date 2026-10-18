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
 * the design's Google rating is left out. Override any section in
 * the school's page file (src/content/pages/<school>/ey.ts).
 *
 * Photos live in /public/images/ey/ (web-sized copies of public/images/photos),
 * see EY_PHOTOS. The original shoot (uniforms, campus) is Gandipet's and is
 * used on /gandipet/ey only; every other branch uses the five photos added in
 * October 2026, chosen in sectionPhotos() and in each page's classroom deck.
 * A missing file shows the design's grey placeholder instead.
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
  Puzzle,
  School,
  Star,
  Users,
} from "lucide-react";
import type { Page } from "./programs";
import type { EyContent, EyImage } from "./types";
import { CIE_JOURNEY } from "./template-cie";
import { BRANCH_CLASSES, classLabel, eyStage } from "./classes";
import type { SchoolSlug } from "./schools";

/** Short label for an Early Years class in a road stop ("NUR", "LKG", "EY-1"). */
const shortEyLabel = (className: string) => className.replace(/\s+/g, "");

/**
 * The branch's Early Years classes, from its class master (the same classes
 * as the form's dropdown), one per stage in order: NUR/LKG/UKG at most PMS
 * branches, EY-1/EY-2/EY-3 at Gandipet, PP1/PP2 at Saroornagar.
 */
function eyStops(school: SchoolSlug) {
  const seen = new Set<number>();
  return BRANCH_CLASSES[school].rows
    .map(([, , className]) => className)
    .filter((c) => eyStage(c) > 0)
    .sort((a, b) => eyStage(a) - eyStage(b))
    .filter((c) => !seen.has(eyStage(c)) && seen.add(eyStage(c)))
    .map((c) => ({ key: `ey-${eyStage(c)}`, label: shortEyLabel(c), name: classLabel(c) }));
}

/**
 * "The Cambridge pathway" on an Early Years page: the /cie page's road, with
 * the branch's Early Years classes before Grade 1 and Grades 11 and 12 after
 * Grade 10, and without the "Before" / "Next" labels at the ends.
 *
 * IGCSE appears only where the branch runs Cambridge (today Gandipet). Every
 * other branch shows Grades 9 and 10 as "Secondary" with board exams, and the
 * road leads to Senior Secondary instead of IGCSE.
 *
 * Hidden on every Early Years page for now (2026-10-16): see SHOW_PATHWAY.
 */
const SHOW_PATHWAY = false;

function eyPathway(school: SchoolSlug): EyContent["pathway"] {
  const stops = eyStops(school);
  const { start: _start, end: _end, ...cambridge } = CIE_JOURNEY;
  void _start;
  void _end;
  const runsCambridge = BRANCH_CLASSES[school].curricula.some((c) => c.kind === "cie");
  const journey: typeof cambridge = runsCambridge
    ? cambridge
    : {
        ...cambridge,
        accent: "Grade 1 to Senior Secondary",
        stages: [
          cambridge.stages[0],
          cambridge.stages[1],
          {
            ...cambridge.stages[2],
            title: "Secondary",
            text: "Deeper subjects and preparation for the Grade 10 board exams.",
            legend: "Secondary",
            milestone: "Board exams in Grade 10",
          },
        ],
        flags: [cambridge.flags[0], cambridge.flags[1], "Board exams"],
        legend: { ...cambridge.legend, flags: "Checkpoint and board exam milestones" },
      };
  return {
    ...journey,
    before: {
      title: "Early Years",
      pill: stops.length > 1 ? `${stops[0].label}–${stops[stops.length - 1].label}` : (stops[0]?.label ?? "Early Years"),
      ages: "Ages 3–6",
      legend: "Early Years",
      milestone: "Ready for Grade 1",
      icon: Puzzle,
      text: "Learning through play, first letters and numbers, ready for Grade 1.",
      photo: sectionPhotos(school).hero,
      stops,
    },
    after: {
      title: "Senior Secondary",
      pill: "Grades 11–12",
      ages: "Ages 16–18",
      legend: "Senior Secondary",
      milestone: "Board exams in Grade 12",
      icon: School,
      text: "Streams, deeper subjects and preparation for the Grade 12 board exams.",
      photo: { src: "/images/cie/stage-3.jpg", alt: "Students studying together" },
      stops: [
        { key: "11", label: "11", name: "Grade 11" },
        { key: "12", label: "12", name: "Grade 12" },
      ],
    },
  };
}

const YEAR = "2027–28";

/** The group's Early Years photos (public/images/ey/), by what they show. */
export const EY_PHOTOS = {
  joyfulLearning: "/images/ey/joyful-learning.jpg", // boy with bead strings, arms up (portrait)
  puppetPlay: "/images/ey/puppet-play.jpg", // girl playing with a puppet (portrait)
  circleTime: "/images/ey/circle-time.jpg", // teacher reading to a group
  teacherWriting: "/images/ey/teacher-writing.jpeg", // teacher helping a girl write
  teacherPictureCard: "/images/ey/teacher-picture-card.jpg", // teacher showing a picture card
  classroomBlocks: "/images/ey/classroom-blocks.jpg", // boys building at a classroom table
  artDrawing: "/images/ey/art-drawing.jpg", // children drawing at a table
  blocksPlay: "/images/ey/blocks-play.jpg", // girls with building blocks
  beadsPlay: "/images/ey/beads-play.jpg", // children threading beads on a play mat
  readingCorner: "/images/ey/reading-corner.jpg", // children reading by the bookshelves
  storyReading: "/images/ey/story-reading.jpg", // girl reading a storybook
  tricycles: "/images/ey/tricycles.jpg", // children riding tricycles
  sensorySand: "/images/ey/sensory-sand.jpeg", // girls at the sand tray
  // October 2026 additions (public/images/photos, saved for the web here)
  sortingAndBuilding: "/images/ey/sorting-and-building.jpg", // three children sorting and building with blocks (portrait)
  girlWoodenBlocks: "/images/ey/girl-wooden-blocks.jpg", // a girl building with wooden blocks (portrait)
  learningTogether: "/images/ey/learning-together.jpg", // a teacher with two children at a table (portrait)
  warmClassroomMoment: "/images/ey/warm-classroom-moment.jpg", // two teachers with a girl, stacking rings and books (portrait)
  whiteboardLesson: "/images/ey/whiteboard-lesson.jpg", // a teacher and children at the whiteboard, shapes and letters (landscape)
} as const;

type SectionPhotos = {
  hero: EyImage;
  heroPill: string;
  why: EyImage;
  whyPill: string;
  day: EyImage;
  dayPill: string;
  safety: EyImage;
  safetyPill: string;
};

/**
 * The photos in the hero, "Why parents choose", "A happy day" and safety
 * sections. Every branch uses the set added in October 2026; Gandipet keeps
 * the original shoot. (The classroom deck is per school, in its page file.)
 */
function sectionPhotos(school: SchoolSlug): SectionPhotos {
  if (school === "gandipet") {
    return {
      hero: { src: EY_PHOTOS.joyfulLearning, alt: "A happy child playing with bead strings" },
      heroPill: "Learning through play",
      why: { src: EY_PHOTOS.puppetPlay, alt: "A girl playing with a puppet in class" },
      whyPill: "Happy children in class",
      day: { src: EY_PHOTOS.circleTime, alt: "Circle time with the teacher" },
      dayPill: "Circle time with the teacher",
      safety: { src: EY_PHOTOS.teacherWriting, alt: "A teacher helping a child write" },
      safetyPill: "Little ones with their teacher",
    };
  }
  return {
    hero: { src: EY_PHOTOS.sortingAndBuilding, alt: "Three children sorting and building with colourful blocks" },
    heroPill: "Learning through play",
    why: { src: EY_PHOTOS.girlWoodenBlocks, alt: "A girl building a tower with wooden blocks" },
    whyPill: "Happy children in class",
    day: { src: EY_PHOTOS.learningTogether, alt: "A teacher learning together with two children at a table" },
    dayPill: "Learning with the teacher",
    safety: { src: EY_PHOTOS.warmClassroomMoment, alt: "Two teachers with a smiling girl in the classroom" },
    safetyPill: "Little ones with their teacher",
  };
}

/** The Pallavi campuses listed in the design's "A Pallavi campus near you" section. */
const CAMPUSES = ["Bowenpally", "Alwal", "Boduppal", "Tirumalagiri", "Gandipet", "Bachupally", "Keesara", "Saroornagar", "Singapore Township", "Sagar Road", "Thumukunta"];

export function buildEyContent(page: Page): EyContent {
  const { school } = page;
  const photos = sectionPhotos(school.slug);

  return {
    contact: { ...school.contact },

    nav: {
      links: [
        { label: "Programmes", href: "#ey-programmes" },
        { label: "How they learn", href: "#ey-day" },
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
      photo: photos.hero,
      photoPill: photos.heroPill,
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

    // The /cie page's Cambridge pathway with the branch's Early Years classes and Grades 11-12; a branch can set its own in its page file. Left out (hidden) while SHOW_PATHWAY is false.
    pathway: SHOW_PATHWAY ? eyPathway(school.slug) : undefined,

    why: {
      eyebrow: "Why Pallavi",
      title: "Why parents choose",
      accent: "Pallavi",
      body: "30+ years of experience, built into every classroom for our youngest learners.",
      photo: photos.why,
      photoPill: photos.whyPill,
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
      photo: photos.day,
      photoPill: photos.dayPill,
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
      photo: photos.safety,
      photoPill: photos.safetyPill,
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
      cards: [
        { quote: "“My daughter runs into class every morning. The teachers know her so well.”", name: "[Mother's name]", meta: "Mother of an LKG child" },
        { quote: "“He was shy at first. Within weeks he was singing and making friends.”", name: "[Mother's name]", meta: "Mother of a Nursery child" },
        { quote: "“The safety, the care and the teachers made our decision easy.”", name: "[Mother's name]", meta: "Mother of a UKG child" },
      ],
    },

    classrooms: {
      eyebrow: "Take a peek",
      title: "Inside our",
      accent: "classrooms",
      body: "Bright, calm spaces where children feel at home.",
      photos: [
        { src: EY_PHOTOS.readingCorner, alt: "Children reading by the bookshelves", label: "Learning corners" },
        { src: EY_PHOTOS.sensorySand, alt: "Children at the sand tray", label: "Sensory play" },
        { src: EY_PHOTOS.storyReading, alt: "A child reading a storybook", label: "Story nook" },
        { src: EY_PHOTOS.artDrawing, alt: "Children drawing", label: "Art studio" },
        { src: EY_PHOTOS.tricycles, alt: "Children riding tricycles", label: "Play time" },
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
