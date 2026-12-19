"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";

const digits = "0123456789";
const letters = "AEHKPRSUVX";

/** Rolls each digit or letter into place, then again, for as long as it is on screen. */
export default function Odometer({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref);
  const reduce = useReducedMotion();

  return (
    <span ref={ref} className="inline-flex leading-none lining-nums tabular-nums">
      <span className="sr-only">{value}</span>
      {[...value].map((ch, i) => {
        const set = digits.includes(ch) ? digits : /[A-Z]/.test(ch) ? letters : "";
        if (!set || reduce) {
          return (
            <span key={i} aria-hidden>
              {ch}
            </span>
          );
        }
        // one full turn of the set, then stop on the real character
        const reel = [ch, ...set, ch];
        const end = `-${((reel.length - 1) / reel.length) * 100}%`;
        return (
          <span key={i} aria-hidden className="inline-block h-[1em] overflow-hidden">
            <motion.span
              className="flex flex-col items-center"
              initial={{ y: "0%" }}
              animate={seen ? { y: ["0%", end] } : { y: "0%" }}
              transition={{ duration: 2 + i * 0.35, ease: [0.2, 0.8, 0.2, 1], repeat: Infinity, repeatDelay: 5 - i * 0.35 }}
            >
              {reel.map((c, n) => (
                <span key={n} className="block h-[1em] overflow-hidden">
                  {c}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}
