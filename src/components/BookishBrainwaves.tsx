"use client";

import Image from "next/image";
import { motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { BookOpen, Brain, GraduationCap } from "lucide-react";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { contact } from "@/content/profile";
import { SocialLink } from "./SocialLink";

const topics = [
  { label: "Books", Icon: BookOpen, src: "/images/books-open.jpg", tag: "Concept visual · AI", alt: "Concept art: an open book fanning its pages beside a cup of coffee, glasses and dried flowers" },
  { label: "Neuropsychology", Icon: Brain, src: "/images/topic-neuro.svg", tag: "Illustration", alt: "Illustration: a side view of a brain lit up by a network of connections" },
  { label: "Learning", Icon: GraduationCap, src: "/images/topic-learning.svg", tag: "Illustration", alt: "Illustration: a light bulb rising from an open book" },
];

// an EEG-like line: calm, a burst, calm again
const wave = "M0 30 H90 q10 0 15 -10 t15 10 t15 16 t15 -38 t15 44 t15 -34 t15 18 t15 -6 H330 q12 0 18 -12 t18 12 t18 8 t18 -14 t18 6 H600";

export function Letters({ word, start, className = "" }: { word: string; start: number; className?: string }) {
  return (
    <span className={`inline-block whitespace-nowrap ${className}`}>
      {[...word].map((c, i) => (
        <span key={i} className="bb-letter inline-block" style={{ "--i": start + i } as CSSProperties}>
          {c}
        </span>
      ))}
    </span>
  );
}

export default function BookishBrainwaves() {
  const ref = useRef<HTMLElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const reduce = useReducedMotion();
  const [topic, setTopic] = useState(0);

  // the photo leans towards the mouse
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 });
  const tilt = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };
  const level = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <article ref={ref} id="bookish" className="scroll-mt-24 mt-14 grid items-center gap-12 md:mt-24 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <p className="eyebrow flex items-center gap-3 text-bronze">
          <BookOpen aria-hidden className="size-6 stroke-1" /> A reading corner
        </p>

        <div className={`bb-title mt-5 w-fit cursor-default ${seen ? "bb-play" : ""}`}>
          <h3 className="display h-section text-[13vw] sm:text-7xl md:text-8xl lg:text-[clamp(4rem,6.8vw,7rem)]">
            <span className="sr-only">BookishBrainwaves</span>
            <span aria-hidden>
              <Letters word="Bookish" start={0} />
              <Letters word="Brainwaves" start={7} className="italic" />
            </span>
          </h3>
          <svg aria-hidden viewBox="0 0 600 60" preserveAspectRatio="none" className="bb-wave mt-2 h-10 w-full overflow-visible md:h-12">
            <motion.path d={wave} fill="none" stroke="#c99a45" strokeWidth="1.5" initial={{ pathLength: 0 }} animate={seen ? { pathLength: 1 } : undefined} transition={{ duration: 2.2, ease: "easeInOut" }} />
            <path className="bb-spark" d={wave} fill="none" stroke="#e8a84c" strokeWidth="3.5" strokeLinecap="round" pathLength={100} />
          </svg>
        </div>

        <p className="display mt-6 max-w-md text-2xl !leading-snug md:text-3xl">Content exploring books, neuropsychology and learning.</p>

        <ul className="mt-8 flex flex-wrap gap-3">
          {topics.map(({ label, Icon }, i) => (
            <li key={label}>
              <button
                type="button"
                onClick={() => setTopic(i)}
                aria-pressed={topic === i}
                className={`group flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-5 text-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl ${topic === i ? "border-transparent bg-gradient-to-r from-[#96492a] to-[#96682a] text-white shadow-lg" : "border-[#a47830]/35 bg-ivory hover:border-[#96492a]"}`}
              >
                <Icon aria-hidden className={`size-4 transition-transform duration-500 group-hover:rotate-12 group-hover:scale-125 ${topic === i ? "text-[#f6e3bd]" : "text-[#a47830]"}`} />
                {label}
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <SocialLink href={contact.bookishLink} label="Visit BookishBrainwaves" />
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none" style={{ perspective: 1200 }}>
        <div aria-hidden className="absolute -inset-8 rounded-full bg-[radial-gradient(closest-side,rgb(232_168_76/0.3),transparent)]" />
        <motion.div className="group relative" style={{ rotateX, rotateY }} onPointerMove={tilt} onPointerLeave={level}>
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[14rem] rounded-b-3xl border-[6px] border-white shadow-[0_40px_80px_-35px_rgb(80_50_10/0.6)]">
            {/* all three stay mounted, so switching is instant */}
            {topics.map((t, i) => (
              <motion.div
                key={t.label}
                className="absolute inset-0"
                aria-hidden={topic !== i}
                initial={false}
                animate={{ opacity: topic === i ? 1 : 0, scale: topic === i ? 1 : 1.12 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              >
                <Image src={t.src} alt={t.alt} fill loading="eager" unoptimized={t.src.endsWith(".svg")} sizes="(max-width: 1024px) 90vw, 36vw" className="object-cover brightness-105 transition duration-[1400ms] ease-out group-hover:scale-110" />
              </motion.div>
            ))}
            {[18, 34, 47, 61, 72, 83].map((left, i) => (
              <span key={left} aria-hidden className="bb-dust" style={{ left: `${left}%`, animationDelay: `${i * 0.9}s` }} />
            ))}
            <span className="eyebrow absolute bottom-4 right-4 rounded-full bg-black/60 px-2.5 py-1 !text-[0.5rem] text-ivory backdrop-blur">{topics[topic].tag}</span>
          </div>
        </motion.div>
        <motion.div
          className="absolute -bottom-8 -left-3 w-[36%] -rotate-6 rounded-md bg-white p-2 pb-6 shadow-2xl transition-[rotate] duration-500 hover:rotate-0 md:-left-10"
          animate={reduce ? undefined : { y: [0, -12, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="relative aspect-[4/5]">
            <Image src="/images/books-stack.jpg" alt="" fill sizes="200px" className="object-cover brightness-110" />
          </div>
        </motion.div>
      </div>
    </article>
  );
}
