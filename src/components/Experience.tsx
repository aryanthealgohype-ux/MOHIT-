"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { Clapperboard, MapPin, PenTool, Sparkles } from "lucide-react";
import { useRef, type PointerEvent } from "react";
import { experience } from "@/content/profile";
import { Letters } from "./BookishBrainwaves";
import { Reveal, SectionLabel } from "./ui";

const icons = [Sparkles, Clapperboard, PenTool];

/** Moves the warm spotlight inside a card to wherever the mouse is. */
function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
}

export default function Experience() {
  const list = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 60%"] });
  const drawn = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });

  return (
    <section id="experience" className="relative overflow-clip bg-[radial-gradient(60%_45%_at_0%_10%,#f6e6c8,transparent),radial-gradient(50%_40%_at_100%_90%,#f3e2c6,transparent),linear-gradient(#fbf8f2,#f7f1e6)] py-16 md:py-20">
      <div className="mx-auto grid max-w-[1500px] gap-16 px-5 md:px-10 lg:grid-cols-12">
        <header className="lg:sticky lg:top-32 lg:col-span-5 lg:self-start">
          <SectionLabel n="04">Professional Experience</SectionLabel>
          <div className="bb-title bb-play w-fit cursor-default">
            <h2 className="display text-7xl md:text-9xl lg:text-[clamp(5rem,8.5vw,8.5rem)]">
              <span className="sr-only">The path so far.</span>
              <span aria-hidden>
                <Letters word="The" start={0} /> <Letters word="path" start={3} />
                <br />
                <Letters word="so" start={7} className="italic text-[#a47830]" /> <Letters word="far." start={9} className="italic text-[#a47830]" />
              </span>
            </h2>
          </div>
          <svg aria-hidden viewBox="0 0 400 34" className="mt-3 w-56">
            <path d="M2 32 C 110 4, 250 -2, 398 18 C 250 6, 120 10, 2 32 Z" fill="#c99a45" />
          </svg>
          <p className="display mt-6 max-w-sm text-2xl !leading-snug text-ink/80">
            Design, freelance production and now creative producing: each chapter added a new way to tell a story.
          </p>
        </header>

        <div className="relative lg:col-span-7">
          <span aria-hidden className="absolute bottom-0 left-[1.35rem] top-0 w-px bg-[#a47830]/20 md:left-7" />
          <motion.span aria-hidden className="absolute bottom-0 left-[1.35rem] top-0 w-[3px] origin-top -translate-x-px rounded-full bg-gradient-to-b from-[#e8a84c] to-[#8a6424] md:left-7" style={{ scaleY: reduce ? 1 : drawn }} />

          <ol ref={list} className="space-y-10">
            {experience.map((e, i) => {
              const Icon = icons[i % icons.length];
              const now = e.period.includes("Present");
              const year = e.period.match(/\d{4}/)?.[0];
              return (
                <li key={e.company} className="relative pl-16 md:pl-24">
                  <span className="absolute left-0 top-8 grid size-11 place-items-center rounded-full border border-[#a47830]/40 bg-white text-[#a47830] shadow-lg md:size-14">
                    {now && <span aria-hidden className="absolute inset-0 animate-ping rounded-full border border-[#e8a84c] motion-reduce:hidden" />}
                    <Icon aria-hidden className="size-5 md:size-6" />
                  </span>
                  <Reveal delay={i * 0.08}>
                    <article
                      onPointerMove={spotlight}
                      className="group relative overflow-hidden rounded-[2rem] border border-white bg-white/70 p-7 shadow-[0_30px_60px_-40px_rgb(120_80_20/0.55)] backdrop-blur transition duration-500 hover:-translate-y-1.5 hover:border-[#e8a84c]/60 hover:shadow-[0_40px_70px_-35px_rgb(150_100_30/0.6)] md:p-10"
                    >
                      <span aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(18rem_18rem_at_var(--x,50%)_var(--y,50%),rgb(232_168_76/0.22),transparent_70%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                      <span aria-hidden className="display pointer-events-none absolute -right-2 -top-5 text-[7rem] italic leading-none text-[#a47830]/10 transition-colors duration-500 group-hover:text-[#a47830]/25 md:text-[9rem]">
                        {year}
                      </span>
                      <div className="relative">
                        <p className="flex flex-wrap items-center gap-3">
                          <span className="eyebrow text-[#8a6424]">{e.period}</span>
                          {now && <span className="eyebrow rounded-full bg-ink px-3 py-1 !text-[0.55rem] text-ivory">Current</span>}
                        </p>
                        <h3 className="display mt-4 text-3xl md:text-5xl">{e.company}</h3>
                        <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
                          <span className="font-medium">{e.role}</span>
                          {e.place && (
                            <span className="flex items-center gap-1.5 text-stone">
                              <MapPin aria-hidden className="size-4 text-[#a47830]" />
                              {e.place}
                            </span>
                          )}
                        </p>
                        {e.note && <p className="mt-6 text-sm text-stone">{e.note}</p>}
                        {e.projects.length > 0 && (
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {e.projects.map((p) => (
                              <li key={p} className="rounded-full border border-[#a47830]/30 bg-[#fbf7ee] px-4 py-2 text-xs transition duration-300 hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-ivory">
                                {p}
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
