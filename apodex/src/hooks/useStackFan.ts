import { useEffect, useRef } from "react";

/**
 * Drives the scroll-driven feature-card fan (Features section).
 *
 * Why not plain CSS sticky cards? Each sticky card is clamped by its
 * containing block independently, so when the deck scrolls away the cards
 * release one at a time and slice through each other's titles. Instead this
 * hook treats the fan as one scene:
 *
 * - `.features-fan` is a single sticky viewport; the whole fan pins, holds,
 *   and later scrolls away *as a unit* — a clean group exit.
 * - Cards are absolutely slotted inside the fan (`top: var(--i) * var(--step)`)
 *   and this hook writes their `transform` from scroll progress: each card
 *   slides in from below the screen edge during its own entry window, and
 *   cards already placed scale down slightly as later cards cover them
 *   (the physical-deck look of the original page).
 * - The cover count is also written to `--k`, which CSS uses to keep each
 *   card's body text below its visible title strip at every scale.
 *
 * Progress p runs 0 → 1 across the deck's sticky range. Card i enters during
 * p ∈ [i * ENTRY_GAP, i * ENTRY_GAP + ENTRY_SPAN]; the tail of the range is
 * the hold, where the formed fan simply stays pinned.
 *
 * Reduced motion: the hook clears its inline styles and does nothing; CSS
 * turns the deck into a plain static list (see style.css).
 */
const ENTRY_GAP = 0.14;
const ENTRY_SPAN = 0.3;
const SCALE_PER_COVER = 0.045;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
};

export function useStackFan<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const deck = ref.current;
    if (!deck) return;

    const fan = deck.querySelector<HTMLElement>(".features-fan");
    const butterfly = deck.querySelector<HTMLElement>(".features-butterfly");
    const cards = Array.from(deck.querySelectorAll<HTMLElement>(".feature-card"));
    if (!fan || cards.length === 0) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    /** scrollY where the fan pins, and where it releases again */
    let stickStart = 0;
    let stickEnd = 1;
    /** per-card slot offset within the fan, and entry distance in px */
    let slots: number[] = [];
    let entryFrom: number[] = [];
    let fanTop = 84;

    const clear = () => {
      cards.forEach((card) => {
        card.style.transform = "";
        card.style.removeProperty("--k");
      });
      fan.style.height = "";
      if (butterfly) butterfly.style.opacity = "";
    };

    const measure = () => {
      const cs = getComputedStyle(deck);
      const step = parseFloat(cs.getPropertyValue("--step")) || 64;
      fanTop = parseFloat(getComputedStyle(fan).top) || 84;

      const deckTop = deck.getBoundingClientRect().top + window.scrollY;
      const deckHeight = deck.offsetHeight;
      stickStart = deckTop - fanTop;

      // slot offsets come from CSS (top: calc(var(--i) * var(--step)));
      // read them back so JS and CSS never disagree
      slots = cards.map((card) => parseFloat(getComputedStyle(card).top) || 0);

      // the fan viewport must contain the lowest card edge
      const fanHeight = Math.max(
        ...cards.map((card, i) => slots[i] + card.offsetHeight),
      );
      fan.style.height = `${Math.ceil(fanHeight + 24)}px`;
      stickEnd = deckTop + deckHeight - fanTop - fanHeight - 24;

      // each card starts just below the bottom edge of the screen
      const viewportH = window.innerHeight;
      entryFrom = slots.map((slot) => viewportH - fanTop - slot + 24);
      void step;
    };

    let ticking = false;
    const update = () => {
      ticking = false;
      if (motionQuery.matches) return;
      const p = clamp01((window.scrollY - stickStart) / (stickEnd - stickStart));

      const entered = cards.map((_, i) =>
        smooth((p - i * ENTRY_GAP) / ENTRY_SPAN),
      );

      cards.forEach((card, i) => {
        const e = entered[i];
        const y = (1 - e) * entryFrom[i];
        // how much of each later card has settled onto this one
        let covered = 0;
        for (let j = i + 1; j < cards.length; j += 1) covered += entered[j];
        const scale = 1 - SCALE_PER_COVER * covered;
        card.style.transform = `translateY(${y.toFixed(1)}px) scale(${scale.toFixed(4)})`;
        card.style.setProperty("--k", covered.toFixed(3));
      });

      if (butterfly) {
        // drift down the stack edge as the fan builds, fade in mid-entry
        butterfly.style.opacity = clamp01((p - 0.25) * 4).toFixed(3);
        butterfly.style.transform = `translateY(${(p * 56).toFixed(1)}px)`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };
    const onResize = () => {
      measure();
      update();
    };
    const onMotionChange = () => {
      if (motionQuery.matches) clear();
      else {
        measure();
        update();
      }
    };

    measure();
    update();
    // fonts can change card heights after first paint
    document.fonts?.ready.then(() => {
      measure();
      update();
    });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    motionQuery.addEventListener("change", onMotionChange);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return ref;
}
