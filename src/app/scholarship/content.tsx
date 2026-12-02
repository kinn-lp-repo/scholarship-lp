import { Award, BookOpen, Clock, RefreshCw, Sparkles, Trophy, Wallet } from "lucide-react";
import type { ScholarshipContent } from "./types";

/**
 * Pallavi Group of Schools: PULSE 2026 (branch "pallavi").
 * The dps branch has its own copy of this file; see types.ts.
 */

const helpline = { label: "7816 022 348", href: "tel:+917816022348" };

export const content: ScholarshipContent = {
  meta: {
    title: "PULSE 2026 | Pallavi Group of Schools Merit Scholarship",
    description: "PULSE 2026 by Pallavi Group of Schools: a combined ₹5 crore academic and sporting scholarship pool for students in Grades IV to XI. Register by 15 December 2026; assessment on 20 December 2026.",
  },
  school: {
    name: "Pallavi Group of Schools",
    site: "https://pallavimodelschools.org",
    logo: {
      src: "/images/scholarship/pallavi-green.webp", width: 210, height: 48, alt: "Pallavi Group of Schools",
      navWidth: "clamp(150px, 18vw, 210px)", footerWidth: "clamp(170px, 20vw, 230px)",
    },
    helpline,
    location: "India",
    privacyUrl: "https://pallavimodelschools.org/privacy-policy",
    footerText: <>PULSE 2026, by the Pallavi Group of Schools, established 1994. © {new Date().getFullYear()} Pallavi Group of Schools.</>,
  },
  nav: [["Scholarships", "#categories"], ["Eligibility", "#eligibility"], ["Dates", "#dates"], ["FAQs", "#faqs"]],
  hero: {
    label: "Pallavi Group of Schools presents",
    headline: "PULSE",
    accent: "2026",
    tag: <>Big talent. Big ambitions.<br /> ₹5 crore in opportunities.</>,
    portraitAlt: "A smiling Pallavi student writing in a notebook at a desk",
    badge: "Grades IV to XI",
    pitchStrong: "₹5 crore",
    pitchText: "combined academic & sporting scholarship pool",
    pitchLine: "Ace the assessment. Own the game. Earn your scholarship.",
    keyDates: [
      <span key="register">Register by <time dateTime="2026-12-15">15 Dec</time></span>,
      <span key="assessment">Assessment <time dateTime="2026-12-20">20 Dec 2026</time></span>,
    ],
  },
  form: {
    label: "PULSE 2026 · Grades IV to XI",
    title: "Register for PULSE 2026",
    thanks: "Thank you! We’ll be in touch with PULSE 2026 details.",
  },
  highlights: {
    title: "PULSE at a glance",
    items: [
      ["₹5 crore", "Academic and sporting scholarships"],
      ["Grades IV–XI", "Eligible grades"],
      [<time key="day" dateTime="2026-12-20">20 Dec 2026</time>, "Assessment day"],
    ],
  },
  about: {
    title: "What if your talent could earn you a scholarship?",
    text: "PULSE 2026 is an initiative by Pallavi Group of Schools to recognise academic brilliance and sporting talent through a combined scholarship pool of ₹5 crore. Turn your hard work, abilities and determination into an opportunity to achieve more.",
  },
  categories: {
    title: "Two arenas. One PULSE.",
    pathways: [
      {
        name: "Academic", slug: "academic", icon: BookOpen,
        image: "/images/scholarship/academic-card.webp", alt: "A Pallavi student writing notes at a library table",
        tagline: "Your brain could be your biggest advantage.",
        description: "Showcase your subject knowledge, logical reasoning, critical thinking and problem-solving abilities.",
        assessImage: "/images/scholarship/academic-assessment.webp", assessAlt: "Pallavi students building a circuit together in the science lab",
        assessTitle: "Academic assessment",
        assessNote: "A grade-appropriate assessment of subject knowledge, conceptual understanding, reasoning and problem-solving abilities, as per applicable guidelines.",
      },
      {
        name: "Sports", slug: "sports", icon: Trophy,
        image: "/images/scholarship/sports-card.webp", alt: "Pallavi students playing basketball, badminton and football on the school field",
        tagline: "More than a medal. Make your game count.",
        description: "Turn your sporting skills, competitive achievements, discipline and determination into a scholarship opportunity.",
        assessImage: "/images/scholarship/swimming.webp", assessAlt: "Two Pallavi students swimming in the school pool",
        assessTitle: "Sports assessment",
        assessNote: "Evaluation of sporting skills, athletic performance and relevant achievements through applicable trials and credential verification.",
      },
    ],
  },
  eligibility: {
    title: "Big talent. Big possibilities.",
    intro: "Open to students in Grades IV to XI.",
    photoAlt: "Pallavi students studying together at a laptop while classmates play badminton and basketball",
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
    title: "Bring your A-game.",
    steps: [
      ["Register", "Complete your online application."],
      ["Prepare", "Get ready for the applicable assessment."],
      ["Perform", "Showcase your abilities and compete on merit."],
      ["Qualify", "Eligible students receive scholarship offers based on approved criteria."],
    ],
  },
  benefits: {
    imageAlt: "A smiling Pallavi student with an open book at a library table",
    pool: { label: "Scholarship pool", amount: "₹5 crore", note: "Academic & sporting scholarships" },
    title: "₹5 crore to back big ambitions.",
    lead: "Merit-based educational financial assistance and opportunities to pursue academic and sporting ambitions at Pallavi Group of Schools.",
    terms: [
      { icon: Wallet, title: "Fees covered", text: "Applicable fee components depend on the approved scholarship award." },
      { icon: Clock, title: "Duration of support", text: "As specified in the approved scholarship terms." },
      { icon: RefreshCw, title: "Limits and renewal", text: "Individual awards and renewal conditions are governed by the applicable scholarship policy." },
    ],
  },
  /** Dates from the PULSE 2026 poster; the rest are still to be announced. */
  dates: {
    title: "The PULSE 2026 calendar",
    note: "Remaining dates will be announced here.",
    milestones: [
      ["Registrations open", "Open now", "2026-11"],
      ["Last date to register", "15 Dec 2026", "2026-12-15"],
      ["PULSE assessment", "20 Dec 2026", "2026-12-20"],
      ["Sports trials and verification", "To be announced"],
      ["Selection results", "To be announced"],
      ["Scholarship acceptance deadline", "To be announced"],
    ],
  },
  /** Every answer comes from the approved PULSE 2026 landing-page copy. */
  faqs: {
    intro: <>Quick answers about PULSE 2026. For anything else, call <a href={helpline.href}>{helpline.label}</a>.</>,
    items: [
      ["What is PULSE 2026?", "PULSE 2026 is an initiative by Pallavi Group of Schools to recognise academic brilliance and sporting talent through a combined scholarship pool of ₹5 crore."],
      ["Who can apply?", "Students in Grades IV to XI who demonstrate strong academic abilities or sporting potential."],
      ["What are the important dates?", "Register by 15 December 2026. The assessment is on 20 December 2026."],
      ["Which scholarships are available?", "Two: the Academic Scholarship, for subject knowledge, logical reasoning, critical thinking and problem-solving, and the Sports Scholarship, for sporting skills, competitive achievements, discipline and determination."],
      ["How does the academic assessment work?", "It is a grade-appropriate assessment of subject knowledge, conceptual understanding, reasoning and problem-solving abilities, as per applicable guidelines."],
      ["How are sports applicants assessed?", "Through an evaluation of sporting skills, athletic performance and relevant achievements, using applicable trials and credential verification."],
      ["How are scholarships awarded?", "Selection is merit-based. Scholarships are awarded based on individual performance and approved selection criteria, and eligible students receive scholarship offers."],
      ["What does the scholarship cover?", "Merit-based educational financial assistance at Pallavi Group of Schools. The fee components covered depend on the approved scholarship award, and the duration of support is as specified in the approved scholarship terms."],
      ["Can the scholarship be renewed?", "Individual awards and renewal conditions are governed by the applicable scholarship policy."],
      ["How do I register?", <>Complete the online application on this page by 15 December 2026. For enquiries, call <a href={helpline.href}>{helpline.label}</a>.</>],
    ],
  },
  register: {
    label: "Register for PULSE 2026",
    title: "Your talent could be your biggest win.",
    text: <>Register by 15 December 2026 for the assessment on 20 December 2026. Enquiries: <a href={helpline.href}>{helpline.label}</a></>,
  },
};
