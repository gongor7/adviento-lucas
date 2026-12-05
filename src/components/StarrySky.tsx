import type { CSSProperties } from "react";

/**
 * Cielo estrellado fijo. Las posiciones se generan con un PRNG con semilla
 * fija para que el HTML estático y el cliente siempre coincidan.
 */
function mulberry32(seed: number) {
  return function random() {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const rand = mulberry32(1909); // Reina-Valera 1909 :)

const STARS = Array.from({ length: 130 }, () => {
  const size = 1 + rand() * 2.1;
  return {
    left: rand() * 100,
    top: rand() * 100,
    size,
    dur: 2.6 + rand() * 4.5,
    delay: rand() * 5,
    min: 0.1 + rand() * 0.22,
    max: 0.45 + rand() * 0.5,
    warm: rand() < 0.24,
  };
});

export default function StarrySky() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {STARS.map((star, i) => (
        <span
          key={i}
          className="star"
          style={
            {
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              background: star.warm ? "var(--color-gold-300)" : "var(--color-cream-100)",
              "--dur": `${star.dur}s`,
              "--delay": `${star.delay}s`,
              "--min": star.min,
              "--max": star.max,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
