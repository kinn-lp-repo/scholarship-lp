import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, CalendarDays, GraduationCap, MapPin, Phone } from "lucide-react";
import AcademicForm from "./AcademicForm";
import ScrollProgress from "./ScrollProgress";
import { content } from "./content";
import "./scholarship.css";

/**
 * The scholarship page. Shared by every branch: the school's names, copy,
 * dates and contacts all come from ./content.tsx (see ./types.ts).
 */
export const metadata: Metadata = content.meta;

const { school, hero, highlights, about, categories, eligibility, assessment, benefits, dates, faqs, register } = content;

function Logo({ priority }: { priority?: boolean }) {
  const { src, width, height, alt } = school.logo;
  const image = <Image src={src} priority={priority} width={width} height={height} alt={alt} />;
  return school.site ? <a href={school.site} aria-label={`${school.name} home`}>{image}</a> : <span>{image}</span>;
}

export default function ScholarshipPage() {
  const logoWidths = { "--logo-nav": school.logo.navWidth, "--logo-footer": school.logo.footerWidth } as React.CSSProperties;
  return <div className="pulse-page" style={logoWidths}>
    <ScrollProgress />
    <header className="pulse-nav pulse-wrap">
      <Logo priority />
      <nav aria-label="Scholarship navigation">{content.nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</nav>
      <a className="pulse-pill" href="#academic-registration">Register <ArrowUpRight size={15} aria-hidden /></a>
    </header>
    <main>
      {/* Big title band on top; photo, pitch and form in one row below it. */}
      <section className="pulse-hero">
        <div className="pulse-hero-top">
          <p className="pulse-label">{hero.label}</p>
          <div className="pulse-title-row">
            <h1 className={`pulse-headline${hero.stackedAccent ? " has-stack" : ""}`}>{hero.headline} <em>{hero.accent}</em></h1>
            {/* Heartbeat line that runs on from the title: a glow travels the line, traces the spike, then the graduation-cap badge beats (potential → achievement). */}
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
              <p>{hero.tag}</p>
            </div>
          </div>
        </div>
        <Image className="pulse-portrait" src="/images/scholarship/hero-student.webp" width={1100} height={811} sizes="(max-width: 700px) 92vw, (max-width: 900px) 45vw, 520px" priority alt={hero.portraitAlt} />
        <div className={`pulse-pitch${hero.pitchCompact ? " is-compact" : ""}`}>
          <p className="pulse-badge">{hero.badge}</p>
          <h2><strong>{hero.pitchStrong}</strong> {hero.pitchText}</h2>
          {hero.pitchLine && <p className="pulse-pitch-line">{hero.pitchLine}</p>}
          {hero.keyDates && <ul className="pulse-key-dates">{hero.keyDates.map((date, i) => <li key={i}><CalendarDays aria-hidden />{date}</li>)}</ul>}
        </div>
        <AcademicForm {...content.form} privacyUrl={school.privacyUrl} />
      </section>
      <section className={`pulse-wrap pulse-highlights${highlights.textTerms ? " is-text" : ""}`}><h2>{highlights.title}</h2><dl>
        {highlights.items.map(([term, description]) => <div key={description}><dt>{term}</dt><dd>{description}</dd></div>)}
      </dl></section>
      <section className="pulse-wrap pulse-split pulse-about"><div><p className="pulse-label">About the scholarship</p><h2>{about.title}</h2></div><p>{about.text}</p></section>
      <section className="pulse-band" id="categories" data-progress-dark><div className="pulse-wrap"><p className="pulse-label">Scholarship categories</p><h2>{categories.title}</h2>
        <div className="pulse-cards">{categories.pathways.map(({name, slug, icon: Icon, image, alt, tagline, description}, i) => <article key={name} className="pulse-path">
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
          <div><p className="pulse-label">Eligibility</p><h2>{eligibility.title}</h2></div>
          {eligibility.intro && <p>{eligibility.intro}</p>}
        </div>
        <div className="pulse-bento">
          <figure className="pulse-bento-photo">
            <Image src="/images/scholarship/eligibility.webp" width={1254} height={1254} sizes="(max-width: 900px) 92vw, 500px" alt={eligibility.photoAlt} />
            {eligibility.caption && <figcaption>
              <span>{eligibility.caption[0]}</span>
              <strong>{eligibility.caption[1]}</strong>
            </figcaption>}
          </figure>
          {eligibility.tiles.map(({ icon: Icon, tone, title, text }) => <div key={title} className={`pulse-bento-tile is-${tone}`}>
            <span className="pulse-icon"><Icon aria-hidden /></span>
            <div><h3>{title}</h3><p>{text}</p></div>
          </div>)}
          <div className="pulse-bento-tile pulse-bento-deadline">
            <div>
              <p className="pulse-label">{eligibility.cta.label}</p>
              <strong>{eligibility.cta.title}</strong>
              {eligibility.cta.note && <p>{eligibility.cta.note}</p>}
            </div>
            <a className="pulse-btn" href="#academic-registration">Register now <ArrowRight size={16} aria-hidden /></a>
          </div>
        </div>
      </section>

      <section className="pulse-soft" id="assessment"><div className="pulse-wrap">
        <p className="pulse-label">Assessment &amp; selection</p><h2>{assessment.title}</h2>
        <div className="pulse-assess">{categories.pathways.map(({name, slug, icon: Icon, assessImage, assessAlt, assessTitle, assessNote}) => <article key={slug} id={`assessment-${slug}`} className={`pulse-tone-${slug}`}>
          <div className="pulse-assess-media">
            <Image src={assessImage} width={1535} height={1025} sizes="(max-width: 700px) 92vw, 560px" alt={assessAlt} />
            <span className="pulse-chip"><Icon aria-hidden />{name}</span>
          </div>
          <div className="pulse-assess-body"><h3>{assessTitle}</h3><p>{assessNote}</p></div>
        </article>)}</div>
        <h3 className="pulse-steps-title" id="selection-steps">Four steps. One big opportunity.</h3>
        <ol className="pulse-steps" aria-labelledby="selection-steps">{assessment.steps.map(([title, text], i) => <li key={title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{title}</h3><p>{text}</p></li>)}</ol>
      </div></section>

      <section className="pulse-wrap pulse-benefits" id="terms">
        <div className="pulse-benefits-media">
          <Image src="/images/scholarship/5crimage.webp" width={1491} height={1055} sizes="(max-width: 700px) 92vw, 620px" alt={benefits.imageAlt} />
          {benefits.pool && <div className="pulse-pool"><span>{benefits.pool.label}</span><strong>{benefits.pool.amount}</strong><span>{benefits.pool.note}</span></div>}
        </div>
        <div>
          <p className="pulse-label">Benefits &amp; terms</p>
          <h2>{benefits.title}</h2>
          <p className="pulse-lead">{benefits.lead}</p>
          <ul className="pulse-terms">{benefits.terms.map(({icon: Icon, title, text}) => <li key={title}><span className="pulse-icon"><Icon aria-hidden /></span><div><strong>{title}</strong><span>{text}</span></div></li>)}</ul>
        </div>
      </section>

      {dates && <section className="pulse-wrap pulse-dates" id="dates">
        <div className="pulse-dates-head">
          <span className="pulse-icon"><CalendarDays aria-hidden /></span>
          <div><p className="pulse-label">Important dates</p><h2>{dates.title}</h2></div>
          <p>{dates.note}</p>
        </div>
        <ol className="pulse-timeline" style={{ "--steps": dates.milestones.length } as React.CSSProperties}>{dates.milestones.map(([title, date, dateTime], i) => <li key={title} className={dateTime ? "is-set" : undefined}>
          <span className="pulse-dot">{i + 1}</span><h3>{title}</h3>
          {dateTime ? <time className="pulse-tba" dateTime={dateTime}>{date}</time> : <span className="pulse-tba">{date}</span>}
        </li>)}</ol>
      </section>}

      {faqs && <section className="pulse-wrap pulse-faqs" id="faqs">
        <div className="pulse-faq-intro">
          <p className="pulse-label">FAQs</p>
          <h2>Frequently asked questions</h2>
          <p>{faqs.intro}</p>
          <a className="pulse-btn" href="#academic-registration">Register now <ArrowRight size={16} aria-hidden /></a>
        </div>
        <div className="pulse-faq">{faqs.items.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
      </section>}

      <section className="pulse-wrap pulse-register"><div><GraduationCap aria-hidden /><p className="pulse-label">{register.label}</p><h2>{register.title}</h2>{register.text && <p>{register.text}</p>}</div><a className="pulse-btn" href="#academic-registration">Register now <ArrowRight size={17} aria-hidden /></a></section>
    </main>
    <footer className="pulse-footer"><div className="pulse-wrap">
      <div className="pulse-footer-top">
        <Logo />
        <ul className="pulse-footer-contacts">
          {school.helpline && <li><Phone aria-hidden /><a href={school.helpline.href}>{school.helpline.label}</a></li>}
          <li><MapPin aria-hidden />{school.location}</li>
        </ul>
      </div>
      <p className="pulse-footer-text">{school.footerText}</p>
    </div></footer>
  </div>;
}
