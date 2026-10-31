"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

type Props = {
  eyebrow: string;
  heading: string;
  cards: { quote: string; name: string; meta: string }[];
};

export function CieTestimonialCarousel({ eyebrow, heading, cards }: Props) {
  const total = cards.length;
  const [position, setPosition] = useState(total);
  const [animated, setAnimated] = useState(false);
  const moving = useRef(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const [perView, setPerView] = useState(1);
  const [announcement, setAnnouncement] = useState("");
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const index = ((position % total) + total) % total;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setPerView(query.matches ? 3 : 1);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  const move = useCallback((direction: number) => {
    if (moving.current) return;
    moving.current = !reducedMotion;
    setAnimated(!reducedMotion);
    setPosition((current) => reducedMotion ? total + ((current + direction + total) % total) : current + direction);
  }, [total, reducedMotion]);

  useEffect(() => {
    if (!animated) return;
    const timer = window.setTimeout(() => {
      setAnimated(false);
      setPosition((current) => total + ((current % total) + total) % total);
      moving.current = false;
    }, 450);
    return () => window.clearTimeout(timer);
  }, [animated, position, total]);

  useEffect(() => {
    if (hovered || focused || reducedMotion || total < 2) return;
    const timer = window.setInterval(() => move(1), 5000);
    return () => window.clearInterval(timer);
  }, [hovered, focused, reducedMotion, total, move, index]);

  const navigate = (direction: number) => {
    if (moving.current) return;
    const next = (index + direction + total) % total;
    move(direction);
    setAnnouncement(`Testimonial ${next + 1} of ${total}: ${cards[next].name}`);
  };

  // Identical copies on either side allow one-card motion across both loop boundaries.
  const slides = [...cards, ...cards, ...cards];
  return (
    <section
      id="cie-testimonials"
      className="cie-voices bg-cie-cream"
      aria-labelledby="cie-voices-heading"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          navigate(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="cie-container">
        <p className="cie-voices__eyebrow cie-display">{eyebrow}</p>
        <h2 id="cie-voices-heading" className="cie-voices__heading cie-display">{heading}</h2>
        <div className="cie-voices__slider">
          <button type="button" className="cie-voices__arrow cie-voices__previous" aria-label="Previous testimonial" onClick={() => navigate(-1)} disabled={total < 2}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <div
            className="cie-voices__viewport"
            onPointerDown={(event) => {
              pointer.current = { x: event.clientX, y: event.clientY };
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerCancel={() => { pointer.current = null; }}
            onPointerUp={(event) => {
              const start = pointer.current;
              pointer.current = null;
              if (!start) return;
              const distance = event.clientX - start.x;
              if (Math.abs(distance) > 45 && Math.abs(distance) > Math.abs(event.clientY - start.y)) navigate(distance < 0 ? 1 : -1);
            }}
          >
            <div className="cie-voices__cards" style={{ "--position": position, transition: animated ? undefined : "none" } as CSSProperties}>
              {slides.map((card, offset) => (
                <figure className="cie-voices__card" key={`${offset}-${card.name}`} role="group" aria-roledescription="slide" aria-label={`${offset % total + 1} of ${total}`} aria-hidden={offset < position || offset >= position + perView}>
                  <Quote className="cie-voices__quote-icon" size={38} strokeWidth={1.8} aria-hidden="true" />
                  <blockquote className="cie-voices__quote cie-display">{card.quote}</blockquote>
                  <figcaption className="cie-voices__author">
                    <p className="cie-voices__name">{card.name}</p>
                    <p className="cie-voices__meta">{card.meta}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          <button type="button" className="cie-voices__arrow cie-voices__next" aria-label="Next testimonial" onClick={() => navigate(1)} disabled={total < 2}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
        <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>
      </div>
    </section>
  );
}
