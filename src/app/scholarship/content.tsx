import { Award, BookOpen, Clock, RefreshCw, Sparkles, Trophy, Wallet } from "lucide-react";
import type { ScholarshipContent } from "./types";

/**
 * Delhi Public Group of Schools: Merit Assessment 2026 (branch "dps"). One
 * page for the five schools: Mahendra Hills, Nacharam, Nadergul, Aerocity and
 * Santoshnagar. Copy from "DPGOS SCHOLARSHIP LANDING PAGE" (website copy doc).
 * The pallavi branch has its own copy of this file; see types.ts.
 *
 * Same sections as the Pallavi page. Where the DPS doc has no figures yet, the
 * Pallavi PULSE 2026 values are used: ₹5 crore pool, Grades IV to XI, register
 * by 15 Dec, assessment on 20 Dec 2026, helpline, website and privacy policy.
 * Replace them here when the DPS values are confirmed.
 */

const programme = "Merit Assessment 2026";
const helpline = { label: "7816 022 348", href: "tel:+917816022348" };

export const content: ScholarshipContent = {
  meta: {
    title: `${programme} | Delhi Public Group of Schools Scholarships`,
    description: "The Delhi Public Schools Merit Assessment 2026: a combined ₹5 crore academic and sporting scholarship pool for students in Grades IV to XI. Register by 15 December 2026; assessment on 20 December 2026.",
  },
  school: {
    name: "Delhi Public Group of Schools",
    site: "https://pallavimodelschools.org",
    logo: {
      src: "/images/scholarship/dps-logo.webp", width: 1200, height: 197,
      alt: "Delhi Public School: Mahendra Hills, Nacharam, Nadergul, Aerocity, Santoshnagar",
      navWidth: "clamp(220px, 26vw, 340px)", footerWidth: "clamp(240px, 28vw, 360px)",
    },
    helpline,
    location: "Hyderabad",
    privacyUrl: "https://pallavimodelschools.org/privacy-policy",
    footerText: <>{programme}, by the Delhi Public Group of Schools: Mahendra Hills, Nacharam, Nadergul, Aerocity and Santoshnagar. © {new Date().getFullYear()} Delhi Public Group of Schools.</>,
  },
  nav: [["Scholarships", "#categories"], ["Eligibility", "#eligibility"], ["Dates", "#dates"], ["FAQs", "#faqs"]],
  hero: {
    label: "Delhi Public Group of Schools presents",
    headline: "MERIT",
    accent: <>Assessment<br />2026</>,
    stackedAccent: true,
    tag: <>You’ve got the knowledge.<br /> You’ve got the game.<br /> Now, earn the opportunity.</>,
    portraitAlt: "A smiling student writing in a notebook at a desk",
    badge: "Grades IV to XI",
    pitchStrong: "₹5 crore",
    pitchText: "combined academic & sporting scholarship pool",
    pitchLine: "Your next big achievement could be a scholarship.",
    keyDates: [
      <span key="register">Register by <time dateTime="2026-12-15">15 Dec</time></span>,
      <span key="assessment">Assessment <time dateTime="2026-12-20">20 Dec 2026</time></span>,
    ],
  },
  form: {
    label: `${programme} · Grades IV to XI`,
    title: `Register for ${programme}`,
    thanks: `Thank you! We’ll be in touch with ${programme} details.`,
  },
  highlights: {
    title: "At a glance",
    items: [
      ["₹5 crore", "Academic and sporting scholarships"],
      ["Grades IV–XI", "Eligible grades"],
      [<time key="day" dateTime="2026-12-20">20 Dec 2026</time>, "Assessment day"],
    ],
  },
  about: {
    title: "Hard work deserves more than applause.",
    text: "The Delhi Public Schools Merit Assessment 2026 identifies and rewards academic and sporting talent through educational scholarships, with a combined scholarship pool of ₹5 crore. Turn your hard work, abilities and determination into an opportunity to achieve more.",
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
    intro: "Open to students in Grades IV to XI.",
    photoAlt: "Students studying together at a laptop while classmates play badminton and basketball",
    caption: ["Open to", "Grades IV–XI"],
    tiles: [
      { icon: Sparkles, tone: "mint", title: "Academic & sporting talent", text: "For students who demonstrate strong academic abilities or sporting potential." },
      { icon: Award, tone: "blue", title: "Merit-based selection", text: "Scholarships are awarded based on individual performance and approved selection criteria." },
    ],
    cta: {
      label: "Register by",
      title: <time dateTime="2026-12-15">15 December 2026</time>,
      note: <>Assessment: <time dateTime="2026-12-20">20 December 2026</time></>,
    },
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
    pool: { label: "Scholarship pool", amount: "₹5 crore", note: "Academic & sporting scholarships" },
    title: "Earn a scholarship. Gain an advantage.",
    lead: "Merit-based educational financial assistance and opportunities to pursue academic and sporting ambitions at Delhi Public Group of Schools.",
    terms: [
      { icon: Wallet, title: "Fees covered", text: "Applicable fee components depend on the approved scholarship award." },
      { icon: Clock, title: "Duration of support", text: "As specified in the approved scholarship terms." },
      { icon: RefreshCw, title: "Limits and renewal", text: "Individual awards and renewal conditions are governed by the applicable scholarship policy." },
    ],
  },
  dates: {
    title: `The ${programme} calendar`,
    note: "Remaining dates will be announced here.",
    milestones: [
      ["Registrations open", "Open now", "2026-11"],
      ["Last date to register", "15 Dec 2026", "2026-12-15"],
      ["Merit assessment", "20 Dec 2026", "2026-12-20"],
      ["Sports trials and verification", "To be announced"],
      ["Selection results", "To be announced"],
      ["Scholarship acceptance deadline", "To be announced"],
    ],
  },
  faqs: {
    intro: <>Quick answers about {programme}. For anything else, call <a href={helpline.href}>{helpline.label}</a>.</>,
    items: [
      [`What is ${programme}?`, "The Delhi Public Schools Merit Assessment 2026 identifies and rewards academic and sporting talent through educational scholarships, with a combined scholarship pool of ₹5 crore."],
      ["Who can apply?", "Students in Grades IV to XI who demonstrate strong academic abilities or sporting potential."],
      ["What are the important dates?", "Register by 15 December 2026. The assessment is on 20 December 2026."],
      ["Which scholarships are available?", "Two: the Academic Scholarship, for subject knowledge, logical reasoning, critical thinking and problem-solving, and the Sports Scholarship, for sporting skills, competitive achievements, discipline and determination."],
      ["How does the academic assessment work?", "It is a grade-appropriate assessment of subject knowledge, conceptual understanding, reasoning and problem-solving abilities, as per applicable guidelines."],
      ["How are sports applicants assessed?", "Through an evaluation of sporting skills, athletic performance and relevant achievements, using applicable trials and credential verification."],
      ["How are scholarships awarded?", "Selection is merit-based. Scholarships are awarded based on individual performance and approved selection criteria, and eligible students receive scholarship offers."],
      ["What does the scholarship cover?", "Merit-based educational financial assistance at Delhi Public Group of Schools. The fee components covered depend on the approved scholarship award, and the duration of support is as specified in the approved scholarship terms."],
      ["Can the scholarship be renewed?", "Individual awards and renewal conditions are governed by the applicable scholarship policy."],
      ["How do I register?", <>Complete the online application on this page by 15 December 2026. For enquiries, call <a href={helpline.href}>{helpline.label}</a>.</>],
    ],
  },
  register: {
    label: `Register for ${programme}`,
    title: "You’ve put in the work. Now go after the reward.",
    text: <>Register by 15 December 2026 for the assessment on 20 December 2026. Enquiries: <a href={helpline.href}>{helpline.label}</a></>,
  },
};
