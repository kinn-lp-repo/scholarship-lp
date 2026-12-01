import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Award, BookOpen, CalendarDays, Clock, GraduationCap, MapPin, Phone, RefreshCw, Sparkles, Trophy, Wallet } from "lucide-react";
import AcademicForm from "./AcademicForm";
import ScrollProgress from "./ScrollProgress";
import "./scholarship.css";

export const metadata: Metadata = {
  title: "PULSE 2026 | Pallavi Group of Schools Merit Scholarship",
  description: "PULSE 2026 by Pallavi Group of Schools: a combined ₹5 crore academic and sporting scholarship pool for students in Grades IV to XI. Register by 15 December 2026; assessment on 20 December 2026.",
};

const site = "https://pallavimodelschools.org";
const helpline = { label: "7816 022 348", href: "tel:+917816022348" };
const pathways = [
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
    assessImage: "/images/cbse/pgos_hero/swimming_hero.webp", assessAlt: "Two Pallavi students swimming in the school pool",
    assessTitle: "Sports assessment",
    assessNote: "Evaluation of sporting skills, athletic performance and relevant achievements through applicable trials and credential verification.",
  },
];
const steps = [
  ["Register", "Complete your online application."],
  ["Prepare", "Get ready for the applicable assessment."],
  ["Perform", "Showcase your abilities and compete on merit."],
  ["Qualify", "Eligible students receive scholarship offers based on approved criteria."],
];
const terms = [
  { icon: Wallet, title: "Fees covered", text: "Applicable fee components depend on the approved scholarship award." },
  { icon: Clock, title: "Duration of support", text: "As specified in the approved scholarship terms." },
  { icon: RefreshCw, title: "Limits and renewal", text: "Individual awards and renewal conditions are governed by the applicable scholarship policy." },
];
/** Dates from the PULSE 2026 poster; the rest are still to be announced. */
const milestones: [title: string, date: string, dateTime?: string][] = [
  ["Registrations open", "Open now", "2026-11"],
  ["Last date to register", "15 Dec 2026", "2026-12-15"],
  ["PULSE assessment", "20 Dec 2026", "2026-12-20"],
  ["Sports trials and verification", "To be announced"],
  ["Selection results", "To be announced"],
  ["Scholarship acceptance deadline", "To be announced"],
];
/** Every answer comes from the approved PULSE 2026 landing-page copy. */
const faqs: [question: string, answer: React.ReactNode][] = [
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
];

export default function ScholarshipPage() {
  return <div className="pulse-page">
    <ScrollProgress />
    <header className="pulse-nav pulse-wrap">
      <a href={site} aria-label="Pallavi Group of Schools home"><Image src="/images/scholarship/pallavi-green.webp" priority width={210} height={48} alt="Pallavi Group of Schools" /></a>
      <nav aria-label="Scholarship navigation"><a href="#categories">Scholarships</a><a href="#eligibility">Eligibility</a><a href="#dates">Dates</a><a href="#faqs">FAQs</a></nav>
      <a className="pulse-pill" href="#academic-registration">Register <ArrowUpRight size={15} aria-hidden /></a>
    </header>
    <main>
      {/* Big title band on top; photo, pitch and form in one row below it. */}
      <section className="pulse-hero">
        <div className="pulse-hero-top">
          <p className="pulse-label">Pallavi Group of Schools presents</p>
          <div className="pulse-title-row">
            <h1 className="pulse-headline">PULSE <em>2026</em></h1>
            {/* Heartbeat line that runs on from "2026": a glow travels the line, traces the spike, then the graduation-cap badge beats (potential → achievement). */}
            <div className="pulse-hero-tag">
              <div className="pulse-ecg" aria-hidden>
                <span className="pulse-ecg-line" />
                <svg viewBox="0 0 160 60" preserveAspectRatio="none">
                  {/* Baseline at y=30, the vertical centre, so it meets the line and tail on either side. */}
                  <path className="pulse-ecg-base" d="M0 30 H44 L52 30 L60 14 L70 50 L82 2 L94 42 L102 30 H160" />
                  <path className="pulse-ecg-trace" pathLength="100" d="M0 30 H44 L52 30 L60 14 L70 50 L82 2 L94 42 L102 30 H160" />
                </svg>
                <span className="pulse-ecg-tail" />
                <span className="pulse-ecg-dot"><GraduationCap /></span>
              </div>
              <p>Big talent. Big ambitions.<br /> ₹5 crore in opportunities.</p>
            </div>
          </div>
        </div>
        <Image className="pulse-portrait" src="/images/scholarship/hero-student.webp" width={1100} height={811} sizes="(max-width: 700px) 92vw, (max-width: 900px) 45vw, 520px" priority alt="A smiling Pallavi student writing in a notebook at a desk" />
        <div className="pulse-pitch">
          <p className="pulse-badge">Grades IV to XI</p>
          <h2><strong>₹5 crore</strong> combined academic &amp; sporting scholarship pool</h2>
          <p className="pulse-pitch-line">Ace the assessment. Own the game. Earn your scholarship.</p>
          <ul className="pulse-key-dates">
            <li><CalendarDays aria-hidden /><span>Register by <time dateTime="2026-12-15">15 Dec</time></span></li>
            <li><CalendarDays aria-hidden /><span>Assessment <time dateTime="2026-12-20">20 Dec 2026</time></span></li>
          </ul>
        </div>
        <AcademicForm />
      </section>
      <section className="pulse-wrap pulse-highlights"><h2>PULSE at a glance</h2><dl>
        <div><dt>₹5 crore</dt><dd>Academic and sporting scholarships</dd></div><div><dt>Grades IV–XI</dt><dd>Eligible grades</dd></div><div><dt><time dateTime="2026-12-20">20 Dec 2026</time></dt><dd>Assessment day</dd></div>
      </dl></section>
      <section className="pulse-wrap pulse-split pulse-about"><div><p className="pulse-label">About the scholarship</p><h2>What if your talent could earn you a scholarship?</h2></div><p>PULSE 2026 is an initiative by Pallavi Group of Schools to recognise academic brilliance and sporting talent through a combined scholarship pool of ₹5 crore. Turn your hard work, abilities and determination into an opportunity to achieve more.</p></section>
      <section className="pulse-band" id="categories" data-progress-dark><div className="pulse-wrap"><p className="pulse-label">Scholarship categories</p><h2>Two arenas. One PULSE.</h2>
        <div className="pulse-cards">{pathways.map(({name, slug, icon: Icon, image, alt, tagline, description}, i) => <article key={name} className="pulse-path">
          <Image src={image} width={1448} height={1086} sizes="(max-width: 700px) 92vw, 570px" alt={alt} />
          <span className="pulse-path-index" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
          <div className="pulse-path-body">
            <span className="pulse-path-icon"><Icon aria-hidden /></span>
            <h3>{name} Scholarship</h3>
            <p className="pulse-path-tag">{tagline}</p>
            <p>{description}</p>
            <a className="pulse-path-link" href={`#assessment-${slug}`}>Explore {name} Scholarship <ArrowRight size={16} aria-hidden /></a>
          </div>
        </article>)}</div></div></section>

      <section className="pulse-wrap pulse-eligible" id="eligibility">
        <div className="pulse-eligible-head">
          <div><p className="pulse-label">Eligibility</p><h2>Big talent. Big possibilities.</h2></div>
          <p>Open to students in Grades IV to XI.</p>
        </div>
        <div className="pulse-bento">
          <figure className="pulse-bento-photo">
            <Image src="/images/scholarship/eligibility.webp" width={1254} height={1254} sizes="(max-width: 900px) 92vw, 500px" alt="Pallavi students studying together at a laptop while classmates play badminton and basketball" />
            <figcaption>
              <span>Open to</span>
              <strong>Grades IV–XI</strong>
            </figcaption>
          </figure>
          <div className="pulse-bento-tile is-mint">
            <span className="pulse-icon"><Sparkles aria-hidden /></span>
            <div><h3>Academic &amp; sporting talent</h3><p>For students who demonstrate strong academic abilities or sporting potential.</p></div>
          </div>
          <div className="pulse-bento-tile is-blue">
            <span className="pulse-icon"><Award aria-hidden /></span>
            <div><h3>Merit-based selection</h3><p>Scholarships are awarded based on individual performance and approved selection criteria.</p></div>
          </div>
          <div className="pulse-bento-tile pulse-bento-deadline">
            <div>
              <p className="pulse-label">Register by</p>
              <strong><time dateTime="2026-12-15">15 December 2026</time></strong>
              <p>Assessment: <time dateTime="2026-12-20">20 December 2026</time></p>
            </div>
            <a className="pulse-btn" href="#academic-registration">Register now <ArrowRight size={16} aria-hidden /></a>
          </div>
        </div>
      </section>

      <section className="pulse-soft" id="assessment"><div className="pulse-wrap">
        <p className="pulse-label">Assessment &amp; selection</p><h2>Bring your A-game.</h2>
        <div className="pulse-assess">{pathways.map(({name, slug, icon: Icon, assessImage, assessAlt, assessTitle, assessNote}) => <article key={slug} id={`assessment-${slug}`} className={`pulse-tone-${slug}`}>
          <div className="pulse-assess-media">
            <Image src={assessImage} width={1535} height={1025} sizes="(max-width: 700px) 92vw, 560px" alt={assessAlt} />
            <span className="pulse-chip"><Icon aria-hidden />{name}</span>
          </div>
          <div className="pulse-assess-body"><h3>{assessTitle}</h3><p>{assessNote}</p></div>
        </article>)}</div>
        <h3 className="pulse-steps-title" id="selection-steps">Four steps. One big opportunity.</h3>
        <ol className="pulse-steps" aria-labelledby="selection-steps">{steps.map(([title, text], i) => <li key={title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </div></section>

      <section className="pulse-wrap pulse-benefits" id="terms">
        <div className="pulse-benefits-media">
          <Image src="/images/scholarship/5crimage.webp" width={1491} height={1055} sizes="(max-width: 700px) 92vw, 620px" alt="A smiling Pallavi student with an open book at a library table" />
          <div className="pulse-pool"><span>Scholarship pool</span><strong>₹5 crore</strong><span>Academic &amp; sporting scholarships</span></div>
        </div>
        <div>
          <p className="pulse-label">Benefits &amp; terms</p>
          <h2>₹5 crore to back big ambitions.</h2>
          <p className="pulse-lead">Merit-based educational financial assistance and opportunities to pursue academic and sporting ambitions at Pallavi Group of Schools.</p>
          <ul className="pulse-terms">{terms.map(({icon: Icon, title, text}) => <li key={title}><span className="pulse-icon"><Icon aria-hidden /></span><div><strong>{title}</strong><span>{text}</span></div></li>)}</ul>
        </div>
      </section>

      <section className="pulse-wrap pulse-dates" id="dates">
        <div className="pulse-dates-head">
          <span className="pulse-icon"><CalendarDays aria-hidden /></span>
          <div><p className="pulse-label">Important dates</p><h2>The PULSE 2026 calendar</h2></div>
          <p>Remaining dates will be announced here.</p>
        </div>
        <ol className="pulse-timeline" style={{ "--steps": milestones.length } as React.CSSProperties}>{milestones.map(([title, date, dateTime], i) => <li key={title} className={dateTime ? "is-set" : undefined}>
          <span className="pulse-dot">{i + 1}</span><h3>{title}</h3>
          {dateTime ? <time className="pulse-tba" dateTime={dateTime}>{date}</time> : <span className="pulse-tba">{date}</span>}
        </li>)}</ol>
      </section>

      <section className="pulse-wrap pulse-faqs" id="faqs">
        <div className="pulse-faq-intro">
          <p className="pulse-label">FAQs</p>
          <h2>Frequently asked questions</h2>
          <p>Quick answers about PULSE 2026. For anything else, call <a href={helpline.href}>{helpline.label}</a>.</p>
          <a className="pulse-btn" href="#academic-registration">Register now <ArrowRight size={16} aria-hidden /></a>
        </div>
        <div className="pulse-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="pulse-wrap pulse-register"><div><GraduationCap aria-hidden /><p className="pulse-label">Register for PULSE 2026</p><h2>Your talent could be your biggest win.</h2><p>Register by 15 December 2026 for the assessment on 20 December 2026. Enquiries: <a href={helpline.href}>{helpline.label}</a></p></div><a className="pulse-btn" href="#academic-registration">Register now <ArrowRight size={17} aria-hidden /></a></section>
    </main>
    <footer className="pulse-footer"><div className="pulse-wrap">
      <div className="pulse-footer-top">
        <a href={site} aria-label="Pallavi Group of Schools home"><Image src="/images/scholarship/pallavi-green.webp" width={210} height={48} alt="Pallavi Group of Schools" /></a>
        <ul className="pulse-footer-contacts">
          <li><Phone aria-hidden /><a href={helpline.href}>{helpline.label}</a></li>
          <li><MapPin aria-hidden />India</li>
        </ul>
      </div>
      <p className="pulse-footer-text">PULSE 2026, by the Pallavi Group of Schools, established 1994. © {new Date().getFullYear()} Pallavi Group of Schools.</p>
    </div></footer>
  </div>;
}
