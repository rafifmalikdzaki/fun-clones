/**
 * Decorative scenes, all original inline SVG/CSS approximating the original
 * page's Framer/canvas artwork:
 * - Aurora: grainy light-painting band (CSS blobs + SVG noise + slow drift)
 * - NightMountains: pre-footer valley with twinkling stars and glowing sparkle
 * - TracesWave: deep-blue water caustics via feTurbulence layers
 * - RidgeCard: mountain line-art card for the availability section
 * - Butterfly: line-art butterfly with a particle trail (features deck)
 * - Flower: stippled botanical illustration (intro section)
 * - Starfield: subtle twinkling stars for the hero background
 */

/* --- aurora divider ---------------------------------------------------------- */

export function Aurora() {
  return (
    <div className="aurora" aria-hidden="true">
      <span className="aurora-blob aurora-blue-1" />
      <span className="aurora-blob aurora-gold-1" />
      <span className="aurora-blob aurora-purple-1" />
      <span className="aurora-blob aurora-pink-1" />
      <span className="aurora-blob aurora-blue-2" />
      <span className="aurora-blob aurora-gold-2" />
      <span className="aurora-blob aurora-purple-2" />
      <span className="aurora-blob aurora-gold-3" />
      <span className="aurora-blob aurora-blue-3" />
      <span className="aurora-blob aurora-pink-2" />
      <svg className="aurora-grain" aria-hidden="true">
        <filter id="aurora-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
          {/* force fully opaque noise so overlay blending preserves luminance */}
          <feComponentTransfer>
            <feFuncA type="linear" slope="0" intercept="1" />
          </feComponentTransfer>
        </filter>
        <rect width="100%" height="100%" filter="url(#aurora-noise)" opacity="0.55" />
      </svg>
    </div>
  );
}

/* --- night mountains (pre-footer) --------------------------------------------- */

const STARS: [number, number, number][] = [
  [120, 90, 1.6], [300, 160, 1], [480, 70, 1.2], [620, 200, 1], [800, 120, 1.6],
  [980, 60, 1], [1150, 180, 1.2], [1300, 100, 1], [1380, 240, 1.4], [220, 260, 1],
  [700, 300, 1.2], [1050, 280, 1], [60, 200, 1.4], [1390, 60, 1], [540, 140, 1.2],
  [880, 220, 1], [180, 340, 1], [1240, 320, 1.2], [400, 380, 1], [940, 400, 1.4],
];

export function NightMountains() {
  return (
    <svg
      className="night-scene"
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="night-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b1220" />
          <stop offset="55%" stopColor="#0a0f1a" />
          <stop offset="100%" stopColor="#05070c" />
        </linearGradient>
        <radialGradient id="star-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="25%" stopColor="#cfe0ff" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#cfe0ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ridge-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2333" />
          <stop offset="100%" stopColor="#0d1420" />
        </linearGradient>
        <linearGradient id="ridge-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#101826" />
          <stop offset="100%" stopColor="#080d16" />
        </linearGradient>
        <linearGradient id="ridge-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0f18" />
          <stop offset="100%" stopColor="#04060a" />
        </linearGradient>
      </defs>

      <rect width="1440" height="820" fill="url(#night-sky)" />

      {STARS.map(([x, y, r], i) => (
        <circle
          key={i}
          className="night-star"
          cx={x}
          cy={y}
          r={r}
          fill="#dfe8ff"
          style={{ animationDelay: `${(i * 0.7) % 5}s`, animationDuration: `${4 + (i % 3)}s` }}
        />
      ))}

      {/* glowing sparkle star */}
      <circle className="night-star-glow" cx="720" cy="330" r="150" fill="url(#star-glow)" />
      <g stroke="#ffffff" strokeLinecap="round">
        <line x1="720" y1="252" x2="720" y2="408" strokeWidth="2.4" opacity="0.95" />
        <line x1="642" y1="330" x2="798" y2="330" strokeWidth="2.4" opacity="0.95" />
        <line x1="666" y1="276" x2="774" y2="384" strokeWidth="1.2" opacity="0.6" />
        <line x1="774" y1="276" x2="666" y2="384" strokeWidth="1.2" opacity="0.6" />
      </g>
      <circle cx="720" cy="330" r="7" fill="#ffffff" />
      <circle cx="720" cy="330" r="16" fill="#ffffff" opacity="0.25" />

      <path
        d="M0 560 L140 470 L260 520 L400 430 L520 500 L660 440 L820 510 L960 450 L1120 520 L1260 460 L1440 540 L1440 820 L0 820 Z"
        fill="url(#ridge-far)"
      />
      <path
        d="M0 640 L180 540 L340 610 L500 520 L680 620 L860 540 L1040 630 L1220 550 L1440 640 L1440 820 L0 820 Z"
        fill="url(#ridge-mid)"
      />
      <path
        d="M0 740 L220 640 L420 720 L640 630 L880 730 L1100 650 L1300 730 L1440 680 L1440 820 L0 820 Z"
        fill="url(#ridge-near)"
      />
      <ellipse cx="720" cy="700" rx="520" ry="60" fill="#16223a" opacity="0.35" />
    </svg>
  );
}

/* --- TRACES water caustics ----------------------------------------------------- */

export function TracesWave() {
  return (
    <svg
      className="traces-wave"
      viewBox="0 0 1200 620"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="traces-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b2438" />
          <stop offset="55%" stopColor="#081c30" />
          <stop offset="100%" stopColor="#051426" />
        </linearGradient>
        {/* broad caustic streaks: anisotropic noise stretched into horizontal
            light bands; the steep alpha row keeps only the brightest ridges */}
        <filter id="caustics-broad" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.005 0.018"
            numOctaves="3"
            seed="8"
            stitchTiles="stitch"
            result="n"
          />
          <feColorMatrix
            in="n"
            type="matrix"
            values="0 0 0 0 0.16  0 0 0 0 0.42  0 0 0 0 0.62  2.4 0 0 0 -0.85"
          />
        </filter>
        {/* fine ripples */}
        <filter id="caustics-fine" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.014 0.045"
            numOctaves="2"
            seed="3"
            stitchTiles="stitch"
            result="n"
          />
          <feColorMatrix
            in="n"
            type="matrix"
            values="0 0 0 0 0.30  0 0 0 0 0.55  0 0 0 0 0.75  2.8 0 0 0 -1.0"
          />
        </filter>
      </defs>
      <rect width="1200" height="620" fill="url(#traces-bg)" />
      <rect className="traces-caustics-broad" width="1200" height="620" filter="url(#caustics-broad)" opacity="0.55" />
      <rect className="traces-caustics-fine" width="1200" height="620" filter="url(#caustics-fine)" opacity="0.3" />
    </svg>
  );
}

/* --- ridge card (availability) --------------------------------------------------- */

export function RidgeCard() {
  return (
    <div className="ridge-card" aria-hidden="true">
      <svg viewBox="0 0 560 340" preserveAspectRatio="xMidYMid slice" className="ridge-card-art">
        <defs>
          <linearGradient id="ridge-card-bg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d1b2e" />
            <stop offset="100%" stopColor="#060d18" />
          </linearGradient>
        </defs>
        <rect width="560" height="340" fill="url(#ridge-card-bg)" />
        {[
          [60, 60], [200, 40], [340, 80], [480, 50], [120, 130], [420, 140], [500, 110], [260, 110],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.2" fill="#dfe8ff" opacity="0.5" />
        ))}
        <g stroke="#8fb4d9" strokeWidth="1" fill="none" opacity="0.55">
          <path d="M-20 300 L90 180 L160 240 L250 140 L330 230 L420 160 L580 290" />
          <path d="M-20 315 L110 205 L180 260 L270 165 L350 250 L440 185 L580 305" opacity="0.7" />
          <path d="M-20 330 L130 230 L200 280 L290 195 L370 270 L460 210 L580 320" opacity="0.45" />
          <path d="M250 140 L270 165 M250 140 L230 170 M420 160 L440 185 M420 160 L400 192" opacity="0.6" />
        </g>
        <g stroke="#8fb4d9" strokeWidth="0.7" fill="none" opacity="0.3">
          <path d="M-20 290 L90 170 M90 170 L160 230 M160 230 L250 130 M250 130 L330 220 M330 220 L420 150 M420 150 L580 280" />
        </g>
      </svg>
      <div className="ridge-card-lockup">
        <svg width="34" height="34" viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path d="M3 24 L12 8 L17 17 L21 11 L29 24" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16 2 L17.4 5.2 L20.6 6.6 L17.4 8 L16 11.2 L14.6 8 L11.4 6.6 L14.6 5.2 Z" fill="#fff" />
        </svg>
        <span>Flash</span>
      </div>
    </div>
  );
}

/* --- butterfly with particle trail (features deck) -------------------------------- */

export function Butterfly({ className }: { className?: string }) {
  // deterministic trail dots streaming left from the butterfly
  const trail = Array.from({ length: 46 }, (_, i) => ({
    x: 218 - i * 4.6,
    y: 30 + Math.sin(i * 0.9) * 16 + Math.sin(i * 0.31) * 6,
    r: Math.max(0.5, 1.7 - i * 0.026),
    o: Math.max(0.05, 0.85 - i * 0.018),
  }));
  return (
    <div className={`butterfly ${className ?? ""}`} aria-hidden="true">
      <svg className="butterfly-trail" viewBox="0 0 220 60" preserveAspectRatio="none">
        {trail.map((d, i) => (
          <circle key={i} cx={d.x} cy={d.y} r={d.r} fill="#7b9fd4" opacity={d.o} />
        ))}
      </svg>
      <svg className="butterfly-art" viewBox="0 0 64 56">
        <defs>
          <linearGradient id="butterfly-stroke" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#437dc4" />
            <stop offset="100%" stopColor="#8a5fc0" />
          </linearGradient>
        </defs>
        <g
          fill="none"
          stroke="url(#butterfly-stroke)"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M32 27 C 23 8, 7 5, 4.5 14 C 2 23, 15 30, 32 31" />
          <path d="M32 27 C 41 8, 57 5, 59.5 14 C 62 23, 49 30, 32 31" />
          <path d="M32 31 C 23 35, 11 39, 13 47 C 15 54, 27 50, 32 39" />
          <path d="M32 31 C 41 35, 53 39, 51 47 C 49 54, 37 50, 32 39" />
          <path d="M32 23 L32 43" />
          <path d="M32 23 C 30 17, 26 13, 23.5 11" />
          <path d="M32 23 C 34 17, 38 13, 40.5 11" />
        </g>
      </svg>
    </div>
  );
}

/* --- stippled flower (intro) -------------------------------------------------------- */

const DOTTED = { strokeDasharray: "0.1 3.4", strokeLinecap: "round" as const };

export function Flower({ className }: { className?: string }) {
  // daisy petals: dotted ellipses radiating from (95, 78)
  const petals = Array.from({ length: 16 }, (_, i) => {
    const angle = (i / 16) * 360;
    return { angle, cx: 95 + Math.cos((angle * Math.PI) / 180) * 24, cy: 78 + Math.sin((angle * Math.PI) / 180) * 24 };
  });
  // wheat grains along two stalks
  const grains = (bx: number, by: number, tx: number, ty: number, n: number) =>
    Array.from({ length: n }, (_, i) => {
      const t = i / (n - 1);
      return { x: bx + (tx - bx) * t, y: by + (ty - by) * t, r: 2.6 - t * 1.4 };
    });
  return (
    <svg viewBox="0 0 260 230" className={className} aria-hidden="true">
      {/* grass blades */}
      <g fill="none" stroke="#8a9bb0" strokeWidth="2.6" {...DOTTED}>
        <path d="M128 222 C 124 170 116 128 100 96" />
        <path d="M128 222 C 132 175 140 138 154 108" />
        <path d="M128 222 C 126 180 120 150 108 122" />
        <path d="M128 222 C 134 182 146 156 162 134" />
        <path d="M128 222 C 120 190 106 166 88 150" />
        <path d="M128 222 C 138 195 154 178 172 166" />
        <path d="M128 222 C 122 185 112 158 96 138" />
        <path d="M128 222 C 136 188 150 164 168 146" />
      </g>
      {/* wheat stalks */}
      <g fill="none" stroke="#c9a86a" strokeWidth="2.2" {...DOTTED}>
        <path d="M128 222 C 118 160 100 110 78 66" />
        <path d="M128 222 C 142 165 162 120 186 82" />
      </g>
      <g fill="#d9b878">
        {grains(118, 150, 80, 70, 9).map((g, i) => (
          <circle key={`w1-${i}`} cx={g.x - 4} cy={g.y} r={g.r} opacity="0.9" />
        ))}
        {grains(118, 150, 80, 70, 9).map((g, i) => (
          <circle key={`w2-${i}`} cx={g.x + 4} cy={g.y - 3} r={g.r} opacity="0.9" />
        ))}
        {grains(140, 155, 184, 86, 9).map((g, i) => (
          <circle key={`w3-${i}`} cx={g.x + 4} cy={g.y} r={g.r} opacity="0.9" />
        ))}
        {grains(140, 155, 184, 86, 9).map((g, i) => (
          <circle key={`w4-${i}`} cx={g.x - 4} cy={g.y - 3} r={g.r} opacity="0.9" />
        ))}
      </g>
      {/* daisy: filled petal ellipses with dotted outlines */}
      <g>
        {petals.map((p, i) => (
          <ellipse
            key={i}
            cx={p.cx}
            cy={p.cy}
            rx="13"
            ry="5.5"
            transform={`rotate(${p.angle} ${p.cx} ${p.cy})`}
            fill="#e3cd42"
            opacity="0.35"
            stroke="#c9a86a"
            strokeWidth="2"
            {...DOTTED}
          />
        ))}
      </g>
      <circle cx="95" cy="78" r="10" fill="#8a5fc0" opacity="0.9" />
      <circle cx="95" cy="78" r="10" fill="none" stroke="#5b3a8c" strokeWidth="2.4" {...DOTTED} />
      {/* purple flowers */}
      <g fill="#8a5fc0" opacity="0.9">
        <circle cx="52" cy="132" r="7" />
        <circle cx="44" cy="124" r="5" />
        <circle cx="60" cy="124" r="5" />
        <circle cx="48" cy="141" r="5" />
        <circle cx="58" cy="140" r="5" />
        <circle cx="196" cy="118" r="6" />
        <circle cx="189" cy="111" r="4.5" />
        <circle cx="203" cy="111" r="4.5" />
        <circle cx="192" cy="126" r="4.5" />
        <circle cx="201" cy="125" r="4.5" />
        <circle cx="70" cy="106" r="5" />
        <circle cx="64" cy="99" r="4" />
        <circle cx="76" cy="99" r="4" />
      </g>
      <g fill="none" stroke="#7d8fa8" strokeWidth="2" {...DOTTED}>
        <path d="M128 222 C 110 190 80 160 54 136" />
        <path d="M128 222 C 150 185 178 150 195 122" />
        <path d="M128 222 C 112 180 92 140 72 110" />
      </g>
      {/* particle scatter around the base */}
      <g fill="#437dc4">
        {Array.from({ length: 40 }, (_, i) => {
          const angle = (i / 40) * Math.PI * 2;
          const radius = 55 + ((i * 37) % 60);
          return (
            <circle
              key={i}
              cx={128 + Math.cos(angle) * radius}
              cy={205 + Math.sin(angle) * radius * 0.4}
              r={0.7 + ((i * 13) % 10) / 9}
              opacity={0.15 + ((i * 7) % 10) / 20}
            />
          );
        })}
      </g>
    </svg>
  );
}

/* --- hero starfield ------------------------------------------------------------------- */

const HERO_STARS: [number, number, number][] = Array.from({ length: 46 }, (_, i) => [
  (i * 193) % 100,
  (i * 89) % 100,
  0.5 + ((i * 7) % 10) / 9,
]);

export function Starfield({ className }: { className?: string }) {
  return (
    <svg
      className={`starfield ${className ?? ""}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {HERO_STARS.map(([x, y, r], i) => (
        <circle
          key={i}
          className="hero-star"
          cx={x}
          cy={y}
          r={r * 0.18}
          fill="#cfe0ff"
          style={{ animationDelay: `${(i * 0.53) % 6}s`, animationDuration: `${5 + (i % 4)}s` }}
        />
      ))}
    </svg>
  );
}
