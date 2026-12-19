"use client";

import { motion } from "motion/react";
import { useState, useSyncExternalStore } from "react";

// Irregular triangles that tile one letter. They reach past the box so serifs are not cut.
const shards = [
  "-15% -15%, 45% -15%, 38% 42%",
  "-15% -15%, 38% 42%, -15% 60%",
  "45% -15%, 115% -15%, 38% 42%",
  "115% -15%, 115% 45%, 38% 42%",
  "38% 42%, 115% 45%, 62% 74%",
  "115% 45%, 115% 115%, 62% 74%",
  "-15% 60%, 38% 42%, 62% 74%",
  "-15% 60%, 62% 74%, 30% 115%",
  "-15% 60%, 30% 115%, -15% 115%",
  "30% 115%, 62% 74%, 115% 115%",
];

/** Repeatable "random" value in -1..1, identical on server and client. */
const noise = (n: number) => (((n * 9301 + 49297) % 233280) / 233280) * 2 - 1;

const query = "(prefers-reduced-motion: reduce)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

function Letter({ char, seed, delay }: { char: string; seed: number; delay: number }) {
  const [burst, setBurst] = useState(0); // 0 = entrance, above 0 = replay on hover
  const [whole, setWhole] = useState(false);

  return (
    <span
      className="relative inline-block"
      onPointerEnter={() => {
        if (!whole) return;
        setWhole(false);
        setBurst((b) => b + 1);
      }}
    >
      {/* the solid glyph takes over at rest, so no seams show between shards */}
      <span data-reveal style={{ opacity: whole ? 1 : 0 }}>
        {char}
      </span>
      {!whole &&
        shards.map((points, i) => {
          const k = seed * 31 + i * 7;
          const reach = burst ? 0.35 : 1;
          const x = Math.round(noise(k + 1) * 90 * reach);
          const y = Math.round(noise(k + 2) * 110 * reach);
          const rotate = Math.round(noise(k + 3) * 80 * reach);
          return (
            <motion.span
              key={`${burst}-${i}`}
              data-reveal
              className="absolute inset-0"
              style={{ clipPath: `polygon(${points})` }}
              initial={burst ? { x: 0, y: 0, rotate: 0, opacity: 1 } : { x: `${x}%`, y: `${y}%`, rotate, opacity: 0 }}
              animate={burst ? { x: ["0%", `${x}%`, "0%"], y: ["0%", `${y}%`, "0%"], rotate: [0, rotate, 0] } : { x: "0%", y: "0%", rotate: 0, opacity: 1 }}
              transition={{ duration: burst ? 0.9 : 1.5, delay: burst ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
              onAnimationComplete={i === 0 ? () => setWhole(true) : undefined}
            >
              {char}
            </motion.span>
          );
        })}
    </span>
  );
}

export function ShatterText({ text, offset = 0, wait = 0 }: { text: string; offset?: number; wait?: number }) {
  const reduce = useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  if (reduce || !mounted) return <>{text}</>;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden className="whitespace-nowrap">
        {[...text].map((char, i) => (
          <Letter key={i} char={char} seed={offset + i + 1} delay={wait + 0.2 + (offset + i) * 0.07} />
        ))}
      </span>
    </>
  );
}
