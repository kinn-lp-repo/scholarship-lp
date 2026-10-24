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
        },
        {
          title: "Create and collaborate",
          text: "Projects, storytelling, role play and hands-on activities develop communication, imagination and teamwork.",
        },
        {
          title: "Grow with guidance",
          text: "Differentiated learning, teacher feedback and supportive classrooms help children progress at their own pace.",
        },
      ][index];
      return copy ? { ...card, ...copy } : card;
    }),
    traits: {
      ...base.learning.traits,
      items: base.learning.traits.items.map((item, index) => ({
        ...item,
        label: ["Confident", "Responsible", "Reflective", "Innovative", "Engaged"][index] ?? item.label,
      })),
    },
  },

  campus: {
    ...base.campus,
    eyebrow: "CAMPUS LIFE",
    title: "Room to explore.",
    accent: "Space to grow.",
  },

  safety: {
    ...base.safety,
    eyebrow: "CARE & CONNECTION",
    title: "Where every child is",
    accent: "seen and supported",
    items: base.safety.items.map((item, index) => ({
      ...item,
      label: ["Personal attention", "Social-emotional growth", "Open parent communication", "Teacher development"][index] ?? item.label,
    })),
  },

  hideResults: true,

  cta: {
    ...base.cta,
    eyebrow: "CAMBRIDGE ADMISSIONS",
    title: "Begin your child’s",
    accent: "Cambridge journey",
    steps: base.cta.steps.map((step, index) => ({
      ...step,
      title: ["Enquire", "Campus visit", "Admissions guidance", "Complete the process"][index] ?? step.title,
    })),
    email: {
      label: "admissions.gandipet@pallavimodelschools.org",
      href: "mailto:admissions.gandipet@pallavimodelschools.org",
    },
  },
} satisfies CieContent;
