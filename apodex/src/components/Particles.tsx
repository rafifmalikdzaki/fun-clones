import { useMemo } from "react";

/**
 * Deterministic pseudo-random dot scatter used as a section decoration,
 * echoing the particle-disintegration artwork on the original page.
 * A fixed seed keeps renders stable across reloads and tests.
 */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function Particles({
  seed = 7,
  count = 90,
  className,
}: {
  seed?: number;
  count?: number;
  className?: string;
}) {
  const dots = useMemo(() => {
    const rand = mulberry32(seed);
    return Array.from({ length: count }, () => ({
      x: rand() * 100,
      y: rand() * 100,
      r: 0.12 + rand() * 0.3,
      o: 0.15 + rand() * 0.5,
    }));
  }, [seed, count]);

  return (
    <svg
      className={`particles ${className ?? ""}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="currentColor" opacity={d.o} />
      ))}
    </svg>
  );
}
