import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, BookOpen, CalendarDays, GraduationCap, Trophy } from "lucide-react";
import AcademicForm from "./AcademicForm";
import "./scholarship.css";

export const metadata: Metadata = {
  title: "PULSE Scholarship Programme | Pallavi Group of Schools",
  description: "Explore the proposed PULSE Academic and Sports scholarships for Grades V to X and preview Academic registration.",
};

const site = "https://pallavimodelschools.org";
const pathways = [
  { name: "Academic", icon: BookOpen, image: "/images/scholarship/academics.webp", alt: "A student writing in a notebook at a library table", description: "For students who show academic promise through their knowledge, curiosity and learning potential.", assessment: "A grade-appropriate assessment is proposed. Topics, test format, scoring and qualifying rules will be published in the assessment guidelines." },
  { name: "Sports", icon: Trophy, image: "/images/cbse/pgos_sports/athletics.webp", alt: "Pallavi students running on the athletics field", description: "For young athletes whose dedication and achievements demonstrate sporting merit.", assessment: "The proposed route combines sports trials with verification of achievements. Eligible sports, evidence requirements and scoring criteria will be published after approval." },
];
const milestones = ["Registration opens", "Last date for registration", "Academic assessment", "Sports trials and verification", "Selection results", "Scholarship acceptance deadline"];
const faqs = [
  ["What is PULSE?", "PULSE is Pallavi Group of Schools’ proposed scholarship programme to recognise academic and sporting merit and support selected students."],
  ["Which grades are covered?", "The proposal covers Grades V to X. The final eligibility policy will clarify how a student’s grade is determined."],
  ["Which scholarship categories are available?", "Academic and Sports. Academic registration is in preview. Sports registration will be added later."],
  ["How will students be selected?", "The Academic pathway proposes a grade-appropriate assessment. The Sports pathway proposes trials and verification of achievements. Final decisions will follow the published selection criteria."],
  ["Does every applicant receive a scholarship?", "No. Awards are intended for selected students who meet the approved merit criteria and scholarship terms."],
  ["How much will one student receive?", "Individual award values and fee coverage will be published in the final scholarship policy."],
  ["When and where will assessments take place?", "The official schedule and venues will be shared here once confirmed."],
];

export default function ScholarshipPage() {
  return <div className="pulse-page">
    <header className="pulse-nav pulse-wrap">
      <a href={site} aria-label="Pallavi Group of Schools home"><Image src="/images/scholarship/pallavi-green.webp" priority width={210} height={48} alt="Pallavi Group of Schools" /></a>
      <nav aria-label="Scholarship navigation"><a href="#categories">Scholarships</a><a href="#eligibility">Eligibility</a><a href="#dates">Dates</a><a href="#faqs">FAQs</a></nav>
      <a className="pulse-pill" href="#academic-registration">Academic form <ArrowUpRight size={15} aria-hidden /></a>
    </header>
    <main>
      <section className="pulse-hero">
        <div className="pulse-poster">
          <div className="pulse-headline"><p className="pulse-label">Pallavi Group of Schools presents</p><h1>PULSE<span>The Heartbeat of Potential</span></h1></div>
          <Image className="pulse-portrait" src="/images/scholarship/student.webp" width={740} height={749} sizes="(max-width: 700px) 50vw, 320px" priority alt="" />
          <div className="pulse-pitch"><h2>Academic &amp; Sports Scholarship Programme</h2><p>A proposed ₹5 crore scholarship pool for students in Grades V to X.</p><a href="#categories">Explore pathways <ArrowDown size={16} aria-hidden /></a></div>
        </div>
        <AcademicForm />
      </section>
      <section className="pulse-wrap pulse-highlights"><h2>PULSE at a glance</h2><dl>
        <div><dt>₹5 crore</dt><dd>Proposed scholarship pool</dd></div><div><dt>Grades V–X</dt><dd>Proposed eligible grades</dd></div><div><dt>Two pathways</dt><dd>Academic and sporting merit</dd></div>
      </dl></section>
      <section className="pulse-wrap pulse-split pulse-about"><div><p className="pulse-label">About the scholarship</p><h2>Recognising potential. Supporting ambition.</h2></div><p>Some students show their potential by solving a difficult problem. Others show it by returning to practice after a setback. Through PULSE, Pallavi Group of Schools aims to recognise that dedication and offer educational support to selected students.</p></section>
      <section className="pulse-band" id="categories"><div className="pulse-wrap"><p className="pulse-label">Scholarship categories</p><h2>Two pathways. One PULSE.</h2>
        <div className="pulse-cards">{pathways.map(({name, icon: Icon, image, alt, description}) => <article key={name}>
          <Image src={image} width={600} height={310} sizes="(max-width: 700px) 90vw, 510px" alt={alt} /><div><h3><Icon aria-hidden />{name} Scholarship</h3><p>{description}</p><a href={`#assessment-${name.toLowerCase()}`}>View {name.toLowerCase()} assessment <ArrowRight size={16} aria-hidden /></a></div>
        </article>)}</div></div></section>
      <section className="pulse-wrap pulse-split" id="eligibility"><div><p className="pulse-label">Eligibility criteria</p><h2>Who can apply?</h2></div><div><p>The proposed programme covers students in <strong>Grades V to X</strong>. The approved rules will clarify current or incoming grade, participation by students from other schools and campus coverage.</p><p>Families should be ready to share student and guardian details, along with any evidence required for their chosen pathway.</p></div></section>
      <section className="pulse-soft"><div className="pulse-wrap"><p className="pulse-label">Assessment &amp; selection</p><h2>How will students be assessed?</h2><div className="pulse-assess">{pathways.map(({name, icon: Icon, assessment}) => <article key={name} id={`assessment-${name.toLowerCase()}`}><Icon aria-hidden /><h3>{name} assessment</h3><p>{assessment}</p></article>)}</div><p>Selection will follow the approved assessment and award policy.</p></div></section>
      <section className="pulse-wrap pulse-split" id="terms"><div><p className="pulse-label">Scholarship benefits &amp; terms</p><h2>What support can a student receive?</h2></div><div><p>The proposed <strong>₹5 crore</strong> is the total pool for this edition. Each student’s award depends on selection and the approved allocation.</p><p>The final policy will specify the fees covered, duration of support, limits and renewal conditions.</p></div></section>
      <section className="pulse-wrap pulse-split pulse-dates" id="dates"><div><CalendarDays aria-hidden /><p className="pulse-label">Important dates</p><h2>The PULSE calendar</h2></div><dl>{milestones.map(item => <div key={item}><dt>{item}</dt><dd>To be announced</dd></div>)}</dl></section>
      <section className="pulse-wrap pulse-split" id="faqs"><h2>Frequently asked questions</h2><div className="pulse-faq">{faqs.map(([question,answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div></section>
      <section className="pulse-wrap pulse-register"><div><GraduationCap aria-hidden /><p className="pulse-label">Online registration</p><h2>Prepare for Academic registration</h2><p>Preview the details you’ll need for the Academic pathway. Sports registration will follow later.</p></div><a className="pulse-btn" href="#academic-registration">View Academic form <ArrowRight size={17} aria-hidden /></a></section>
    </main>
    <footer><div className="pulse-wrap pulse-split"><div><Image width={220} height={50} src="/images/scholarship/pallavi-white.webp" alt="Pallavi Group of Schools" /><h2>Need help with PULSE?</h2><p>The programme helpline and email will be published here once confirmed.</p></div><nav aria-label="Scholarship resources"><a href="#academic-registration">Academic registration</a><a href="#faqs">FAQs</a><a href="#terms">Scholarship terms</a><a href={site + "/privacy-policy"}>Privacy Policy</a><a href={site}>Official Pallavi website ↗</a></nav></div></footer>
  </div>;
}
