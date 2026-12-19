"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUpRight, Camera, Clapperboard, Layers, PenTool, Scissors, Users } from "lucide-react";
import { useRef, useState, Fragment } from "react";
import { services } from "@/content/profile";
import FoldText from "./FoldText";
import { SectionLabel } from "./ui";

const icons = [Layers, Camera, Clapperboard, Scissors, PenTool, Users];

/** Soft paper tint and matching ink colour for each card. */
const tints = [
  { paper: "#fdeee2", ink: "#96492a" },
  { paper: "#fbf1da", ink: "#86621c" },
  { paper: "#fbe9ea", ink: "#9c3f55" },
  { paper: "#eef1e4", ink: "#566239" },
  { paper: "#f1ebf5", ink: "#6c4a80" },
  { paper: "#e8f0f1", ink: "#2f636b" },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Card({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const s = services[i];
  const Icon = icons[i];
  const { paper, ink } = tints[i];
  const reduce = useReducedMotion();
  const [activeTag, setActiveTag] = useState(0);
  const currentTag = s.tags[activeTag] ?? s.tags[0];
  // each card settles back a little as the later ones land on it
  const depth = services.length - 1 - i;
  const scale = useTransform(progress, [i / services.length, 1], [1, 1 - depth * 0.028]);
  const flip = i % 2 === 1;

  return (
    <li className="[@media(min-height:700px)]:sticky" style={{ top: `calc(5.5rem + ${i * 0.9}rem)` }}>
      <motion.article
        style={{ backgroundColor: paper, scale: reduce ? 1 : scale }}
        className="group grid origin-top overflow-hidden rounded-[2rem] border-4 border-white shadow-[0_-10px_50px_-25px_rgb(120_70_30/0.4)] md:h-[27rem] md:grid-cols-2"
      >
        {/* photo opens like a curtain and switches per active tag */}
        {/* the wrapper is watched, not the clipped layer: a fully clipped element never counts as in view */}
        <motion.div
          className={`relative h-48 sm:h-64 md:h-full ${flip ? "md:order-2" : ""}`}
          initial={reduce ? "show" : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div
            data-reveal
            className="absolute inset-0 overflow-hidden bg-char"
            variants={{ hidden: { clipPath: "inset(0% 50% 0% 50%)" }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.2, ease } } }}
          >
            {s.tags.map((t, ti) => {
              if (!t.image) return null;
              const on = activeTag === ti;
              return (
                <motion.div
                  key={t.label}
                  aria-hidden={!on}
                  initial={false}
                  animate={{ opacity: on ? 1 : 0, scale: reduce ? 1 : on ? 1 : 1.05 }}
                  transition={{ duration: reduce ? 0.15 : 0.5, ease }}
                  className={`absolute inset-0 ${on ? "z-[1]" : "pointer-events-none z-0"}`}
                >
                  <Image
                    src={t.image.src}
                    alt={t.image.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover brightness-[1.03] transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                  />
                </motion.div>
              );
            })}

            {!currentTag.image && (
              <div
                className="relative z-[1] grid h-full place-items-center p-6 text-center"
                style={{ backgroundColor: paper, color: ink }}
              >
                <div className="pointer-events-none absolute inset-4 rounded-2xl border border-dashed border-current/25" />
                <div>
                  <p className="eyebrow opacity-70">0{i + 1} · {s.title}</p>
                  <p className="display mt-2 text-3xl italic md:text-4xl">{currentTag.label}</p>
                  <p className="mx-auto mt-3 max-w-xs text-xs opacity-75">
                    Fresh AI visual pending image-generation quota reset.
                  </p>
                </div>
              </div>
            )}

            {currentTag.image && (
              <span className="eyebrow pointer-events-none absolute bottom-3 left-3 z-[2] rounded-full bg-black/60 px-3 py-1 !text-[0.55rem] text-white backdrop-blur-md">
                {currentTag.label}
              </span>
            )}
          </motion.div>
        </motion.div>

        <motion.div
          data-reveal
          className="relative flex flex-col justify-center p-6 md:p-10 lg:p-14"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          transition={{ staggerChildren: 0.08, delayChildren: 0.2 }}
        >
          <span aria-hidden className="display pointer-events-none absolute -top-2 right-5 text-8xl italic opacity-10 md:text-[10rem]" style={{ color: ink }}>
            0{i + 1}
          </span>
          {[
            <span key="icon" className="grid size-12 place-items-center rounded-full bg-white shadow-md md:size-14" style={{ color: ink }}>
              <Icon aria-hidden className="size-5 stroke-[1.5] transition-transform duration-500 group-hover:rotate-12 group-hover:scale-125 md:size-6" />
            </span>,
            <h3 key="title" className="display mt-4 text-4xl md:mt-6 md:text-5xl" style={{ color: ink }}>
              {s.title}
            </h3>,
            <p key="text" className="mt-3 max-w-md text-sm leading-7 text-ink/70 md:mt-4">
              {s.text}
            </p>,
            <ul key="tags" className="mt-4 flex flex-wrap gap-2 md:mt-5">
              {s.tags.map((t, ti) => {
                const on = activeTag === ti;
                return (
                  <li key={t.label}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActiveTag(ti)}
                      style={on ? { backgroundColor: ink, borderColor: ink, color: "#ffffff" } : { borderColor: `${ink}35` }}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-sm outline-offset-2 transition-all duration-300 focus-visible:outline-2 ${
                        on ? "scale-[1.03] shadow-md" : "bg-white/85 text-ink hover:scale-[1.02] hover:bg-white"
                      }`}
                    >
                      {t.label}
                    </button>
                  </li>
                );
              })}
            </ul>,
            <a key="cta" href="#contact" className="eyebrow mt-4 inline-flex min-h-11 w-fit items-center gap-2 border-b border-current md:mt-6" style={{ color: ink }}>
              Start a project <ArrowUpRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>,
          ].map((child) => (
            <motion.div key={child.key} variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }} data-reveal>
              {child}
            </motion.div>
          ))}
        </motion.div>
      </motion.article>
    </li>
  );
}

/** Six cards that stack on top of each other as the page scrolls. */
export default function Services() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    // overflow-clip, not hidden: hidden would stop the cards from sticking
    <section id="services" className="relative overflow-clip bg-[radial-gradient(80%_40%_at_85%_0%,#fdf8ef,#f6ecdf)] py-16 md:py-20">
      <p aria-hidden className="display pointer-events-none absolute -right-6 -top-10 select-none text-[34vw] italic text-[#a47830]/[0.07] lg:text-[26rem]">
        06
      </p>
      <div className="relative mx-auto max-w-[1280px] px-5 md:px-10">
        <SectionLabel n="03">Creative Expertise</SectionLabel>
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <h2 className="display text-6xl md:col-span-8 md:text-8xl">
            <FoldText
              loopDelay={1.4}
              lines={[
                "Six disciplines,",
                { text: "one point of view.", italic: true, className: "text-[#a47830]" },
              ]}
            />
          </h2>
          <p className="display max-w-sm text-xl !leading-snug text-ink/80 md:col-span-4">
            From the first sketch to the final frame, one eye across the whole experience.
          </p>
        </div>

        <ol ref={ref} className="mt-14 flex flex-col gap-8 md:gap-[18vh]">
          {services.map((s, i) => (
            <Fragment key={s.title}>
              {/* menu target: marks where the card sits before it sticks, and cancels its own gap */}
              <li aria-hidden id={`service-${i}`} className="-mb-8 md:-mb-[18vh]" style={{ scrollMarginTop: `calc(5.5rem + ${i * 0.9}rem)` }} />
              <Card i={i} progress={scrollYProgress} />
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}
