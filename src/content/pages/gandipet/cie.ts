/**
 * Copy for Pallavi International School, Gandipet · Cambridge International (/gandipet/cie).
 *
 * Starts from the Cambridge template (src/content/template-cie.ts), which
 * fills in the school facts and leaves [bracketed] placeholders for the rest.
 * Replace whole sections below as this page's own copy arrives, e.g.
 *
 *   export default {
 *     ...base,
 *     hero: { ...base.hero, body: "…" },
 *   } satisfies CieContent;
 */
import type { CieContent } from "@/content/types";
import { Compass, Lightbulb, ShieldCheck, Trophy, Users } from "lucide-react";
import { buildCieContent } from "@/content/template-cie";
import { requirePage } from "@/content/programs";

const base = buildCieContent(requirePage("gandipet", "cie"));

/* Gandipet has no residential facility, so the design's Boarding section (and its nav link) is left out. */
const { boarding: _noBoarding, ...withoutBoarding } = base;
void _noBoarding;

export default {
  ...withoutBoarding,

  contact: {
    ...base.contact,
    phoneDisplay: "7093331170 / 7997788843",
  },

  nav: {
    ...base.nav,
    links: base.nav.links.filter((link) => link.href !== "#cie-milestones"),
  },

  hero: {
    ...base.hero,
    photo: { ...base.hero.photo, src: "/images/cie/hero_new.JPG" },
    eyebrow: "Cambridge Admissions | Early Years to Cambridge Primary V",
    title: ["Curious minds.", "Confident futures."],
    body: "Pallavi International School Gandipet brings Cambridge learning to life through inquiry-led teaching, personal attention and an expansive, eco-friendly campus.",
    primaryCta: "Enquire Now",
    secondaryCta: "Book a Campus Visit",
    stats: [
      { value: "Cambridge", label: "Early Years & Primary", compact: true },
      { value: "CBSE + Cambridge", label: "options", compact: true },
      { value: "Inquiry-led", label: "learning", compact: true },
      { value: "Eco-friendly", label: "campus", compact: true },
    ],
    form: {
      ...base.hero.form,
      title: "Enquire about Cambridge admissions",
      subtitle: "Share your details and our admissions team will help you explore the right learning stage for your child.",
    },
  },

  form: {
    ...base.form,
    location: "PIS Gandipet",
    button: "Request a Callback",
  },

  trust: base.trust.map((item, index) => ({
    ...item,
    text: ["Cambridge Early Years & Primary", "Choice of Cambridge and CBSE", "Personalised attention", "Experiential learning", "TAS – The Athletic Society"][index] ?? item.text,
  })),

  learning: {
    ...base.learning,
    eyebrow: "INSIDE THE CLASSROOM",
    title: "Learning built",
    accent: "around every child",
    cards: base.learning.cards.map((card, index) => {
      const copy = [
        {
          title: "Explore and question",
          text: "Child-centred, inquiry-based teaching invites learners to observe, investigate and connect ideas to everyday life.",
          photo: {
            src: "/images/cie/explore_and_question.JPG",
            alt: "Students exploring and asking questions in the classroom",
          },
        },
        {
          title: "Create and collaborate",
          text: "Projects, storytelling, role play and hands-on activities develop communication, imagination and teamwork.",
          photo: {
            src: "/images/cie/create_and_collaborate.JPG",
            alt: "Students creating and collaborating in the classroom",
          },
        },
        {
          title: "Grow with guidance",
          text: "Differentiated learning, teacher feedback and supportive classrooms help children progress at their own pace.",
          photo: {
            src: "/images/cie/grow_with_guidance.JPG",
            alt: "Students learning with teacher guidance in the classroom",
          },
        },
      ][index];
      return copy ? { ...card, ...copy } : card;
    }),
    traits: {
      ...base.learning.traits,
      items: [
        { icon: Lightbulb, label: "Responsible" },
        { icon: Users, label: "Innovative" },
        { icon: ShieldCheck, label: "Confident" },
        { icon: Compass, label: "Engaged" },
        { icon: Trophy, label: "Reflective" },
      ],
    },
  },

  campus: {
    ...base.campus,
    gallery: [
      { src: "/images/cie/sports/basketball.webp", alt: "Basketball", label: "Basketball" },
      { src: "/images/cie/sports/badminton.webp", alt: "Badminton", label: "Badminton" },
      { src: "/images/cie/sports/swimmingpool.webp", alt: "Swimming Pool", label: "Swimming Pool" },
      { src: "/images/cie/sports/pickleball.webp", alt: "Pickleball", label: "Pickleball" },
      { src: "/images/cie/sports/cricket.webp", alt: "Cricket", label: "Cricket" },
      { src: "/images/cie/sports/football.webp", alt: "Football", label: "Football" },
      { src: "/images/cie/sports/padel.webp", alt: "Padel", label: "Padel" },
    ],
    chips: [],
    eyebrow: "SPORTS FACILITIES",
    title: "Space to play.",
    accent: "Room to excel.",
  },

  safety: {
    ...base.safety,
    buses: {
      ...base.safety.buses,
      value: "64",
      text: "Live tracking, 30 km radius",
      scale: "30 km radius",
    },
    eyebrow: "CARE & CONNECTION",
    title: "Where every child is",
    accent: "seen and supported",
    items: base.safety.items.map((item, index) => ({
      ...item,
      label: ["Personal attention", "Social-emotional growth", "Open parent communication", "Teacher development"][index] ?? item.label,
    })),
  },

  hideResults: true,

  journey: {
    ...base.journey,
    stages: base.journey.stages.map((stage) => ({
      ...stage,
      photo: {
        src: "/images/logos/pgos_emblem.png",
        alt: "Pallavi Group of Schools emblem",
      },
    })),
  },

  footer: {
    text: base.footer.text.replace(", Centre No. [INXXX]", ""),
  },

  testimonial: {
    ...base.testimonial,
    eyebrow: "Parent voices",
    quote: "“She questions, she researches, and she’s not afraid to be wrong.”",
    cards: [
      {
        quote: "Aanya comes home full of questions. She loves sharing what she discovered in class.",
        name: "Meera Rao",
        meta: "Parent of Aanya, Grade 4 student",
      },
      {
        quote: "Aarav now shares his ideas with confidence. It is lovely to see him enjoy speaking up.",
        name: "Rohit Sharma",
        meta: "Parent of Aarav, Grade 6 student",
      },
      {
        quote: "Diya feels comfortable asking for help. Her teachers encourage her to keep trying.",
        name: "Kavya Reddy",
        meta: "Parent of Diya, Grade 3 student",
      },
    ],
  },

  cta: {
    ...base.cta,
    eyebrow: "CAMBRIDGE ADMISSIONS",
    title: "Begin your child’s",
    accent: "Cambridge journey",
    steps: base.cta.steps.map((step, index) => ({
      ...step,
      when: `Step ${index + 1}`,
      title: ["Enquire", "Campus visit", "Admissions guidance", "Complete the process"][index] ?? step.title,
    })),
    email: {
      label: "admissions.gandipet@pallavimodelschools.org",
      href: "mailto:admissions.gandipet@pallavimodelschools.org",
    },
  },
} satisfies CieContent;
