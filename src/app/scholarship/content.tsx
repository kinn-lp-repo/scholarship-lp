import { Award, BookOpen, Clock, RefreshCw, Sparkles, Trophy, Wallet } from "lucide-react";
import type { ScholarshipContent } from "./types";

/**
 * Delhi Public Group of Schools: Merit Assessment 2026 (branch "dps"). One
 * page for the five schools: Mahendra Hills, Nacharam, Nadergul, Aerocity and
 * Santoshnagar. Copy from "DPGOS SCHOLARSHIP LANDING PAGE" (website copy doc).
 * The pallavi branch has its own copy of this file; see types.ts.
 *
 * Not in the copy doc yet, so left off the page: helpline, website (the logo
 * links nowhere), privacy policy URL, eligible grades, dates and FAQs. Add
 * them here (school.helpline, school.site, school.privacyUrl, dates, faqs)
 * when they are confirmed.
 */

const programme = "Merit Assessment 2026";

export const content: ScholarshipContent = {
  meta: {
    title: `${programme} | Delhi Public Group of Schools Scholarships`,
    description: "The Delhi Public Schools Merit Assessment 2026 identifies and rewards academic and sporting talent through educational scholarships. Register online for the academic and sports scholarships.",
  },
  school: {
    name: "Delhi Public Group of Schools",
    logo: {
      src: "/images/scholarship/dps-logo.webp", width: 1200, height: 197,
      alt: "Delhi Public School: Mahendra Hills, Nacharam, Nadergul, Aerocity, Santoshnagar",
      navWidth: "clamp(220px, 26vw, 340px)", footerWidth: "clamp(240px, 28vw, 360px)",
    },
    location: "Hyderabad",
    footerText: <>{programme}, by the Delhi Public Group of Schools: Mahendra Hills, Nacharam, Nadergul, Aerocity and Santoshnagar. © {new Date().getFullYear()} Delhi Public Group of Schools.</>,
  },
  nav: [["Scholarships", "#categories"], ["Eligibility", "#eligibility"], ["Assessment", "#assessment"], ["Benefits", "#terms"]],
  hero: {
    label: "Delhi Public Group of Schools presents",
    headline: "MERIT",
    accent: <>Assessment<br />2026</>,
    stackedAccent: true,
    tag: <>You’ve got the knowledge.<br /> You’ve got the game.<br /> Now, earn the opportunity.</>,
    portraitAlt: "A smiling student writing in a notebook at a desk",
    badge: "Academic & Sporting Scholarships",
    pitchStrong: "Your next big achievement",
    pitchCompact: true,
    pitchText: "could be a scholarship.",
  },
  form: {
    label: "Academic & Sporting Scholarships",
    title: `Register for ${programme}`,
    thanks: `Thank you! We’ll be in touch with ${programme} details.`,
  },
  highlights: {
    title: "At a glance",
    textTerms: true,
    items: [
      ["Academic Scholarships", "Rewarding knowledge and academic performance"],
      ["Sports Scholarships", "Recognising skill and competitive achievements"],
      ["Merit-Based Selection", "Let your performance make the difference"],
    ],
  },
  about: {
    title: "Hard work deserves more than applause.",
    text: "The Delhi Public Schools Merit Assessment 2026 identifies and rewards academic and sporting talent through educational scholarships. Turn your hard work, abilities and determination into an opportunity to achieve more.",
  },
  categories: {
    title: "Two arenas. One ambition.",
    pathways: [
      {
        name: "Academic", slug: "academic", icon: BookOpen,
        image: "/images/scholarship/academic-card.webp", alt: "A student writing notes at a library table",
        tagline: "Don’t just make the grade. Make your mark.",
        description: "Showcase your subject knowledge, logical reasoning, critical thinking and problem-solving abilities.",
        assessImage: "/images/scholarship/academic-assessment.webp", assessAlt: "Students building a circuit together in the science lab",
        assessTitle: "Academic assessment",
        assessNote: "A grade-appropriate assessment of subject knowledge, conceptual understanding, reasoning and problem-solving abilities, as per applicable guidelines.",
      },
      {
        name: "Sports", slug: "sports", icon: Trophy,
        image: "/images/scholarship/sports-card.webp", alt: "Students playing basketball, badminton and football on the school field",
        tagline: "Your game could be your greatest advantage.",
        description: "Turn your sporting skills, competitive achievements, discipline and determination into a scholarship opportunity.",
        assessImage: "/images/scholarship/swimming.webp", assessAlt: "Two students swimming in the school pool",
        assessTitle: "Sports assessment",
        assessNote: "Evaluation of sporting skills, athletic performance and relevant achievements through applicable trials and credential verification.",
      },
    ],
  },
  eligibility: {
    title: "Think you have what it takes?",
    photoAlt: "Students studying together at a laptop while classmates play badminton and basketball",
    tiles: [
      { icon: Sparkles, tone: "mint", title: "Academic & sporting talent", text: "For students who demonstrate strong academic abilities or sporting potential." },
      { icon: Award, tone: "blue", title: "Merit-based selection", text: "Scholarships are awarded based on individual performance and approved selection criteria." },
    ],
    cta: { label: programme, title: "Academic & sporting scholarships" },
  },
  assessment: {
    title: "Bring your best. Let your performance speak.",
    steps: [
      ["Register", "Complete your online application."],
      ["Prepare", "Get ready for the applicable assessment."],
      ["Perform", "Showcase your abilities and compete on merit."],
      ["Qualify", "Eligible students receive scholarship offers based on approved criteria."],
    ],
  },
  benefits: {
    imageAlt: "A smiling student with an open book at a library table",
    title: "Earn a scholarship. Gain an advantage.",
    lead: "Merit-based educational financial assistance and opportunities to pursue academic and sporting ambitions at Delhi Public Group of Schools.",
    terms: [
      { icon: Wallet, title: "Fees covered", text: "Applicable fee components depend on the approved scholarship award." },
      { icon: Clock, title: "Duration of support", text: "As specified in the approved scholarship terms." },
      { icon: RefreshCw, title: "Limits and renewal", text: "Individual awards and renewal conditions are governed by the applicable scholarship policy." },
    ],
  },
  register: {
    label: `Register for ${programme}`,
    title: "You’ve put in the work. Now go after the reward.",
  },
};
