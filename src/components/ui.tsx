"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import type { Photo } from "@/content/profile";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

/** Masked line-by-line headline reveal. */
export function Lines({ lines, className, delay = 0, swoosh = true }: { lines: ReactNode[]; className?: string; delay?: number; swoosh?: boolean }) {
  return (
    <motion.span
      className={`block ${className ?? ""}`}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      transition={{ staggerChildren: 0.11, delayChildren: delay }}
    >
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.22em]">
          {/* each line swings up out of a soft blur */}
          <motion.span
            data-reveal
            className="block origin-bottom-left"
            variants={{ hidden: { y: "105%", rotate: 6, opacity: 0, filter: "blur(14px)" }, show: { y: 0, rotate: 0, opacity: 1, filter: "blur(0px)" } }}
            transition={{ duration: 1.2, ease }}
          >
            {line}
          </motion.span>{" "}
        </span>
      ))}
      {swoosh && (
        // inline, so it follows the heading's text alignment
        <span aria-hidden className="block leading-none">
          <svg viewBox="0 0 220 20" className="mt-2 inline-block h-4 w-36 overflow-visible md:w-52">
            <motion.path
              data-reveal
              d="M3 14 C 48 2, 92 2, 122 10 S 182 18, 217 5"
              fill="none"
              stroke="#c99a45"
              strokeWidth="3"
              strokeLinecap="round"
              variants={{ hidden: { pathLength: 0, opacity: 0 }, show: { pathLength: 1, opacity: 1 } }}
              transition={{ duration: 1.3, ease, delay: 0.35 }}
            />
          </svg>
        </span>
      )}
    </motion.span>
  );
}

export function ConceptTag({ show, className = "right-3 top-3" }: { show: boolean; className?: string }) {
  if (!show) return null;
  return <span className={`eyebrow pointer-events-none absolute z-10 rounded-full bg-black/65 px-2.5 py-1 !text-[0.5rem] text-ivory backdrop-blur ${className}`}>Concept visual · AI</span>;
}

export function PlaceholderTag({ className = "right-3 top-3" }: { className?: string }) {
  return (
    <span className={`eyebrow absolute z-10 bg-ink/75 px-2 py-1 !text-[0.55rem] text-ivory backdrop-blur ${className}`}>
      Placeholder · stock photo
    </span>
  );
}

/** Responsive image that fills its box (never stretched), with optional parallax. */
export function Frame({
  photo,
  sizes,
  className = "",
  parallax = false,
  tagClass,
}: {
  photo: Photo;
  sizes: string;
  className?: string;
  parallax?: boolean;
  tagClass?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div ref={ref} className={`relative overflow-hidden bg-[#eadfce] ${className}`}>
      <motion.div className="absolute inset-0" style={parallax && !reduce ? { y, scale: 1.14 } : undefined}>
        <Image src={photo.src} alt={photo.alt} fill sizes={sizes} className="object-cover" />
      </motion.div>
      {photo.placeholder && <PlaceholderTag className={tagClass} />}
    </div>
  );
}

/** Labelled empty slot for an asset that has not been supplied. */
export function Slot({ label, hint, className = "" }: { label: string; hint: string; className?: string }) {
  return (
    <div role="img" aria-label={`Image placeholder: ${label}`} className={`relative grid place-items-center border border-current/25 p-6 text-center ${className}`}>
      <div className="absolute inset-3 border border-dashed border-current/20" />
      <div>
        <p className="display text-3xl italic">{label}</p>
        <p className="eyebrow mt-4 opacity-70">{hint}</p>
      </div>
    </div>
  );
}

export function SectionLabel({ n, children }: { n: string; children: ReactNode }) {
  return (
    <p className="eyebrow mb-5 flex items-center gap-4">
      <span>{n}</span>
      <span className="h-px w-12 bg-current opacity-40" />
      {children}
    </p>
  );
}
