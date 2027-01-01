import { useEffect, useRef, useState } from "react";

/**
 * Shared "has this element scrolled into view?" hook.
 *
 * Both Reveal and BarChart need the same IntersectionObserver lifecycle, so it
 * lives here once instead of being duplicated per component. It falls back to
 * `true` when IntersectionObserver is unavailable (jsdom tests, older
 * browsers) so content is never hidden behind a missing API.
 */
export function useInView<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        }
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}
