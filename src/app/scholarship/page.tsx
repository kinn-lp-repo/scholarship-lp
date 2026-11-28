import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Award, BookOpen, CalendarDays, Clock, GraduationCap, MapPin, Phone, RefreshCw, School, Trophy, Wallet } from "lucide-react";
import AcademicForm from "./AcademicForm";
import ScrollProgress from "./ScrollProgress";
import "./scholarship.css";

export const metadata: Metadata = {
  title: "PULSE 2026 | Pallavi Group of Schools Merit Scholarship",
  description: "PULSE 2026, Hyderabad’s largest merit assessment: ₹5 crore dedicated to academic and sporting excellence for students in Grades V to X from all schools. Registrations open; last date 15 December 2026, assessment on 20 December 2026.",
};

const site = "https://pallavimodelschools.org";
const pathways = [
  {
    name: "Academic", slug: "academic", icon: BookOpen,
    image: "/images/scholarship/academics.webp", alt: "A student writing in a notebook at a library table",
    description: "For students who show academic promise through their knowledge, curiosity and learning potential.",
    assessImage: "/images/cbse/pgos_why/science_lab.webp", assessAlt: "Pallavi students running an experiment in the physics lab",
    assessTitle: "Grade-appropriate assessment",
    assessNote: "Topics, test format and scoring will be published in the assessment guidelines.",
  },
  {
    name: "Sports", slug: "sports", icon: Trophy,
    image: "/images/cbse/pgos_sports/athletics.webp", alt: "Pallavi students running on the athletics field",
    description: "For young athletes whose dedication and achievements demonstrate sporting merit.",
    assessImage: "/images/cbse/pgos_hero/swimming_hero.webp", assessAlt: "Two Pallavi students swimming in the school pool",
    assessTitle: "Trials and achievement verification",
    assessNote: "Eligible sports, evidence and scoring criteria will be published after approval.",
  },
];
const grades = ["V", "VI", "VII", "VIII", "IX", "X"];
const steps = [["Register", "Share your details"], ["Assess", "Test or sports trials"], ["Results", "Selections announced"], ["Accept", "Confirm the award"]];
const terms = [{ icon: Wallet, title: "Fees covered" }, { icon: Clock, title: "Duration of support" }, { icon: RefreshCw, title: "Limits and renewal" }];
/** Dates from the PULSE 2026 poster; the rest are still to be announced. */
const milestones: [title: string, date: string, dateTime?: string][] = [
  ["Registrations open", "Open now", "2026-11"],
  ["Last date to register", "15 Dec 2026", "2026-12-15"],
  ["PULSE assessment", "20 Dec 2026", "2026-12-20"],
  ["Sports trials and verification", "To be announced"],
  ["Selection results", "To be announced"],
  ["Scholarship acceptance deadline", "To be announced"],
];
const faqs = [
  ["What is PULSE 2026?", "PULSE 2026 is Hyderabad’s largest merit assessment, run by the Pallavi Group of Schools, with ₹5 crore dedicated to academic and sporting excellence."],
  ["Who can apply?", "Students in Grades V to X. PULSE is open to students from all schools, not only Pallavi schools."],
  ["What are the important dates?", "Registrations are open now. The last date to register is 15 December 2026, and the PULSE assessment is on 20 December 2026."],
  ["Which scholarship categories are available?", "Academic and Sports, both dedicated to rewarding merit."],
  ["How will students be selected?", "Selection is merit-based. The Academic pathway uses a grade-appropriate assessment; the Sports pathway uses trials and verification of achievements."],
  ["Does every applicant receive a scholarship?", "No. Awards go to selected students who meet the merit criteria and scholarship terms."],
  ["How much will one student receive?", "Individual award values and fee coverage will be published in the final scholarship policy."],
  ["Where will the assessment take place?", "Venue details will be shared here once confirmed."],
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
              <p>Every child has a spark. Every dream has a heartbeat.</p>
            </div>
          </div>
        </div>
        <Image className="pulse-portrait" src="/images/scholarship/hero-student.webp" width={1100} height={811} sizes="(max-width: 700px) 92vw, (max-width: 900px) 45vw, 520px" priority alt="A smiling Pallavi student writing in a notebook at a desk" />
        <div className="pulse-pitch">
          <p className="pulse-badge">Hyderabad’s largest merit assessment</p>
          <h2><strong>₹5 crore</strong> for academic &amp; sporting excellence</h2>
          <ul className="pulse-key-dates">
            <li><CalendarDays aria-hidden /><span>Register by <time dateTime="2026-12-15">15 Dec</time></span></li>
            <li><CalendarDays aria-hidden /><span>Assessment <time dateTime="2026-12-20">20 Dec 2026</time></span></li>
          </ul>
        </div>
        <AcademicForm />
      </section>
      <section className="pulse-wrap pulse-highlights"><h2>PULSE at a glance</h2><dl>
        <div><dt>₹5 crore</dt><dd>For academic and sporting excellence</dd></div><div><dt>Grades V–X</dt><dd>Open to students from all schools</dd></div><div><dt>20 Dec</dt><dd>PULSE assessment day</dd></div>
      </dl></section>
      <section className="pulse-wrap pulse-split pulse-about"><div><p className="pulse-label">About the scholarship</p><h2>Recognising potential. Supporting ambition.</h2></div><p>Some students show their potential by solving a difficult problem. Others show it by returning to practice after a setback. Through PULSE, Pallavi Group of Schools aims to recognise that dedication and offer educational support to selected students.</p></section>
      <section className="pulse-band" id="categories" data-progress-dark><div className="pulse-wrap"><p className="pulse-label">Scholarship categories</p><h2>Two pathways. One PULSE.</h2>
        <div className="pulse-cards">{pathways.map(({name, slug, icon: Icon, image, alt, description}, i) => <article key={name} className="pulse-path">
          <Image src={image} width={1200} height={800} sizes="(max-width: 700px) 92vw, 570px" alt={alt} />
          <span className="pulse-path-index" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
          <div className="pulse-path-body">
            <span className="pulse-path-icon"><Icon aria-hidden /></span>
            <h3>{name} Scholarship</h3>
            <p>{description}</p>
            <a className="pulse-path-link" href={`#assessment-${slug}`}>View {slug} assessment <ArrowRight size={16} aria-hidden /></a>
          </div>
        </article>)}</div></div></section>

      <section className="pulse-wrap pulse-eligible" id="eligibility">
        <div className="pulse-eligible-head">
          <div><p className="pulse-label">Eligibility</p><h2>Who can apply?</h2></div>
          <p>Students in Grades V to X from any school, with academic or sporting talent.</p>
        </div>
        <div className="pulse-bento">
          <figure className="pulse-bento-photo">
            <Image src="/images/cbse/pgos_hero/classroom_hero.webp" width={2400} height={1350} sizes="(max-width: 900px) 92vw, 500px" alt="Smiling Pallavi students at their desks in a classroom" />
            <figcaption>
              <span>Open to</span>
              <strong>Grades V–X</strong>
              <ul className="pulse-grades" aria-label="Eligible grades: V to X">{grades.map(grade => <li key={grade}>{grade}</li>)}</ul>
            </figcaption>
          </figure>
          <div className="pulse-bento-tile is-mint">
            <span className="pulse-icon"><School aria-hidden /></span>
            <div><h3>Open to all schools</h3><p>Not only Pallavi students. Any school, any board.</p></div>
          </div>
          <div className="pulse-bento-tile is-blue">
            <span className="pulse-icon"><Award aria-hidden /></span>
            <div><h3>Merit-based selection</h3><p>Awards are decided by the PULSE assessment and sports trials.</p></div>
          </div>
          <div className="pulse-bento-tile pulse-bento-deadline">
            <div>
              <p className="pulse-label">Register by</p>
              <strong><time dateTime="2026-12-15">15 Dec 2026</time></strong>
              <p>Registrations open now · PULSE assessment on <time dateTime="2026-12-20">20 Dec 2026</time></p>
            </div>
            <a className="pulse-btn" href="#academic-registration">Register now <ArrowRight size={16} aria-hidden /></a>
          </div>
        </div>
      </section>

      <section className="pulse-soft" id="assessment"><div className="pulse-wrap">
        <p className="pulse-label">Assessment &amp; selection</p><h2>How students are selected</h2>
        <div className="pulse-assess">{pathways.map(({name, slug, icon: Icon, assessImage, assessAlt, assessTitle, assessNote}) => <article key={slug} id={`assessment-${slug}`} className={`pulse-tone-${slug}`}>
          <div className="pulse-assess-media">
            <Image src={assessImage} width={1535} height={1025} sizes="(max-width: 700px) 92vw, 560px" alt={assessAlt} />
            <span className="pulse-chip"><Icon aria-hidden />{name}</span>
          </div>
          <div className="pulse-assess-body"><h3>{assessTitle}</h3><p>{assessNote}</p></div>
        </article>)}</div>
        <ol className="pulse-steps" aria-label="Selection journey">{steps.map(([title, text], i) => <li key={title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </div></section>

      <section className="pulse-wrap pulse-benefits" id="terms">
        <div className="pulse-benefits-media">
          <Image src="/images/cbse/pgos_hero/library_hero.webp" width={2400} height={1566} sizes="(max-width: 700px) 92vw, 620px" alt="A Pallavi student reading in the school library" />
          <div className="pulse-pool"><span>Scholarship pool</span><strong>₹5 crore</strong><span>Academic &amp; sporting excellence</span></div>
        </div>
        <div>
          <p className="pulse-label">Benefits &amp; terms</p>
          <h2>What support can a student receive?</h2>
          <p className="pulse-lead">Each student’s award depends on selection and the approved allocation.</p>
          <ul className="pulse-terms">{terms.map(({icon: Icon, title}) => <li key={title}><span className="pulse-icon"><Icon aria-hidden /></span><div><strong>{title}</strong><span>Set out in the final policy</span></div></li>)}</ul>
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
          <p>Quick answers about PULSE 2026. More details will be added here as they are confirmed.</p>
          <a className="pulse-btn" href="#academic-registration">Register now <ArrowRight size={16} aria-hidden /></a>
        </div>
        <div className="pulse-faq">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>

      <section className="pulse-wrap pulse-register"><div><GraduationCap aria-hidden /><p className="pulse-label">Online registration</p><h2>Register for PULSE 2026</h2><p>Registrations are open. Last date to register: 15 December 2026. The PULSE assessment is on 20 December 2026.</p></div><a className="pulse-btn" href="#academic-registration">Register now <ArrowRight size={17} aria-hidden /></a></section>
    </main>
    <footer className="pulse-footer"><div className="pulse-wrap">
      <div className="pulse-footer-top">
        <a href={site} aria-label="Pallavi Group of Schools home"><Image src="/images/scholarship/pallavi-green.webp" width={210} height={48} alt="Pallavi Group of Schools" /></a>
        {/* Helpline number to be confirmed; becomes a tel: link once it is. */}
        <ul className="pulse-footer-contacts">
          <li><Phone aria-hidden />xxxxxxxxxx</li>
          <li><MapPin aria-hidden />India</li>
        </ul>
      </div>
      <p className="pulse-footer-text">PULSE 2026, by the Pallavi Group of Schools, established 1994. © {new Date().getFullYear()} Pallavi Group of Schools.</p>
    </div></footer>
  </div>;
}
