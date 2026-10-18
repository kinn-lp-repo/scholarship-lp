"use client";

import { useRef, useState, type PointerEvent, type ReactNode } from "react";

/**
 * Phones: a row of cards (programmes, parent voices) as a stacked deck. The current card sits in
 * front and the next ones peek out behind it on the right; swipe sideways
 * (or tap a dot) to bring the next card forward. All cards share one grid
 * cell, so the deck is as tall as the tallest card and nothing jumps.
 * Vertical scrolling is left to the browser (touch-action: pan-y).
 */

type Item = { key: string; label: string; node: ReactNode };

/** How far each card behind the front one is pushed right and shrunk. */
const PEEK = 16;
const SHRINK = 0.06;
/** Horizontal drag, in px, that turns a swipe into a change of card. */
const SWIPE = 50;

export function EyCardDeck({ items, label }: { items: Item[]; label: string }) {
  const [active, setActive] = useState(0);
  const [dx, setDx] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef<{ x: number; y: number; id: number; horizontal: boolean | null } | null>(null);
  const n = items.length;

  const go = (i: number) => setActive(((i % n) + n) % n);

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    start.current = { x: e.clientX, y: e.clientY, id: e.pointerId, horizontal: null };
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const s = start.current;
    if (!s || s.id !== e.pointerId) return;
    const mx = e.clientX - s.x;
    const my = e.clientY - s.y;
    // Decide once whether this gesture is a sideways swipe or a page scroll.
    if (s.horizontal === null && Math.abs(mx) + Math.abs(my) > 8) {
      s.horizontal = Math.abs(mx) > Math.abs(my);
      if (s.horizontal) {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
      }
    }
    if (s.horizontal) setDx(mx);
  }

  function onPointerEnd() {
    if (start.current?.horizontal) {
      if (dx <= -SWIPE) go(active + 1);
      else if (dx >= SWIPE) go(active - 1);
    }
    start.current = null;
    setDragging(false);
    setDx(0);
  }

  return (
    <div className="ey-deck" role="region" aria-roledescription="carousel" aria-label={label}>
      <div
        className="ey-deck__stack grid touch-pan-y pr-8 select-none"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
      >
        {items.map((item, i) => {
          const pos = (i - active + n) % n; // 0 = front, 1 = next, ...
          const front = pos === 0;
          const transform = front ? `translateX(${dx}px) rotate(${dx / 40}deg)` : `translateX(${pos * PEEK}px) scale(${1 - pos * SHRINK})`;
          return (
            <div
              key={item.key}
              aria-hidden={!front}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${item.label}`}
              className={`ey-deck__card [grid-area:1/1] origin-right ${dragging && front ? "" : "transition-transform duration-300 ease-out motion-reduce:transition-none"}`}
              style={{ transform, zIndex: n - pos }}
              inert={!front}
            >
              {item.node}
            </div>
          );
        })}
      </div>

      <div className="ey-deck__dots mt-5 flex justify-center gap-2" role="group" aria-label={`${label}: choose a card`}>
        {items.map((item, i) => (
          <button
            key={item.key}
            type="button"
            onClick={() => go(i)}
            aria-label={`Show ${item.label}`}
            aria-current={i === active}
            className={`h-2.5 rounded-full transition-all ${i === active ? "w-6 bg-ey-green" : "w-2.5 bg-ey-line"}`}
          />
        ))}
      </div>
    </div>
  );
}
