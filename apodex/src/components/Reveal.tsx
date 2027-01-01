import type { ReactNode } from "react";
import { useInView } from "../hooks/useInView";

/**
 * Fades and lifts children in when they scroll into view, matching the
 * reveal motion of the original Framer page. All observer logic lives in
 * useInView; this component only maps state to CSS classes.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.12);

  return (
    <div
      ref={ref}
      className={`reveal ${inView ? "reveal-shown" : ""} ${className ?? ""}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
