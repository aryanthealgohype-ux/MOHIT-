"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState, type PointerEvent } from "react";
import { AudioLines, Camera, Clapperboard, Film, HardDrive, NotebookPen, Palette, Wrench, type LucideIcon } from "lucide-react";
import { eventNames, industries, stats, tools } from "@/content/profile";
import { Lines, Reveal, SectionLabel } from "./ui";
import StoriesInTransit from "./StoriesInTransit";
import BookishBrainwaves from "./BookishBrainwaves";
import Odometer from "./Odometer";

const wrap = "mx-auto max-w-[1600px] px-5 md:px-10";

export function Projects() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = industries[active] ?? industries[0];

  return (
    <section id="projects" className="relative overflow-x-clip bg-[#f7efe3] text-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_55%_at_25%_45%,rgb(236_170_120/0.3),transparent_70%)]"
      />
      <div className={`${wrap} relative grid items-center gap-8 py-12 md:py-16 lg:grid-cols-12 lg:gap-12 lg:py-20`}>
        <div className="lg:sticky lg:top-24 lg:col-span-6">
          <div className="relative rounded-2xl border border-white bg-white p-2 shadow-[0_36px_80px_-30px_rgba(150,100,50,0.5)] sm:p-2.5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#eadfce] text-ivory">
              {industries.map((item, i) => {
                const on = active === i;
                return (
                  <motion.div
                    key={item.title}
                    aria-hidden={!on}
                    initial={false}
                    animate={{
                      opacity: on ? 1 : 0,
                      scale: reduce ? 1 : on ? 1 : 1.05,
                    }}
                    transition={{ duration: reduce ? 0.15 : 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className={`absolute inset-0 ${on ? "z-[1]" : "pointer-events-none z-0"}`}
                  >
                    <Image
                      src={item.image.src}
                      alt={item.image.alt}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover"
                    />
                  </motion.div>
                );
              })}

              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-t from-[#0e0d0b]/95 via-[#0e0d0b]/45 to-[#0e0d0b]/15"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 z-[2] rounded-xl ring-1 ring-inset ring-ivory/15"
              />

              <div className="pointer-events-none absolute left-3.5 top-3.5 z-[3] flex items-center gap-2 rounded-full border border-champagne/35 bg-[#0e0d0b]/75 px-3 py-1 backdrop-blur-md sm:left-4 sm:top-4 sm:gap-2.5 sm:px-3.5 sm:py-1.5">
                <span aria-hidden className="size-1.5 rotate-45 bg-champagne" />
                <span className="eyebrow !text-[0.62rem] text-champagne">
                  0{active + 1} / 0{industries.length}
                </span>
              </div>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] p-4 sm:p-5 md:p-7">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.title}
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="eyebrow !text-[0.62rem] text-champagne">Atmosphere &amp; Craft</p>
                    <h3 className="display mt-1.5 text-2xl text-ivory sm:text-3xl md:text-4xl">{current.title}</h3>
                    <p className="mt-1.5 max-w-md text-xs leading-relaxed text-ivory/85 md:text-sm">
                      {current.subtitle}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-7 gap-1.5 px-1 pb-0.5">
              {industries.map((item, i) => {
                const on = active === i;
                return (
                  <button
                    key={item.title}
                    type="button"
                    aria-pressed={on}
                    aria-label={`Preview ${item.title}`}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`h-1 cursor-pointer rounded-full transition-all duration-300 ${
                      on ? "bg-champagne shadow-[0_0_10px_rgb(198_173_127/0.75)]" : "bg-ink/15 hover:bg-ink/35"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 lg:pl-4">
          <SectionLabel n="05">Projects &amp; Industries</SectionLabel>
          <h2 className="display text-5xl md:text-7xl">
            <Lines lines={["Built for rooms", <em key="e" className="text-bronze">full of people.</em>]} />
          </h2>
          <p className="mt-4 text-xs tracking-wide text-stone md:text-sm">
            Hover or tap any category to preview the space.
          </p>
          <motion.ul
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.04 }}
            className="mt-8 border-t border-ink/15"
          >
            {industries.map((item, i) => {
              const on = active === i;
              return (
                <motion.li
                  key={item.title}
                  data-reveal
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
                  }}
                  className="relative border-b border-ink/15"
                >
                  <button
                    type="button"
                    aria-pressed={on}
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className={`group relative flex w-full cursor-pointer items-center justify-between gap-4 py-3.5 text-left outline-offset-4 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-bronze md:py-4 ${
                      on ? "text-bronze" : "text-ink/80 hover:text-ink"
                    }`}
                  >
                    <span
                      className={`flex items-center gap-3.5 transition-transform duration-300 ease-out ${
                        on ? "translate-x-2" : "group-hover:translate-x-2"
                      }`}
                    >
                      <span
                        aria-hidden
                        className={`size-2 shrink-0 rotate-45 transition-all duration-300 ${
                          on
                            ? "scale-100 bg-champagne shadow-[0_0_12px_rgb(198_173_127/0.8)]"
                            : "scale-50 bg-ink/25 group-hover:scale-75 group-hover:bg-champagne/60"
                        }`}
                      />
                      <span className="display text-2xl md:text-3xl">{item.title}</span>
                    </span>
                    <span className={`eyebrow transition-colors duration-300 ${on ? "text-bronze" : "text-stone"}`}>
                      0{i + 1}
                    </span>
                    {on && (
                      <motion.span
                        layoutId="industry-active-underline"
                        aria-hidden
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-champagne via-champagne/80 to-transparent"
                      />
                    )}
                  </button>
                </motion.li>
              );
            })}
          </motion.ul>
        </div>
      </div>

      <div className="border-t border-ink/15 py-14">
        <h3 className="eyebrow px-5 text-center text-bronze">Project and event names mentioned</h3>
        <div className="mt-8 space-y-4">
          {[eventNames.slice(0, 5), eventNames.slice(5)].map((row, r) => (
            <div key={r} className="marquee-wrap overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className={`marquee flex w-max ${r ? "marquee-reverse" : ""}`}>
                {/* four copies: each half of the loop stays wider than a large screen */}
                {[0, 1, 2, 3].map((copy) => (
                  <ul key={copy} aria-hidden={copy > 0} className="flex flex-wrap items-center justify-center gap-4 py-1 pr-4">
                    {row.map((n) => (
                      <li
                        key={n}
                        className="flex items-center gap-3 whitespace-nowrap rounded-full border border-white bg-white/75 py-2 pl-2 pr-7 shadow-[0_14px_30px_-20px_rgb(150_98_42/0.6)] transition hover:-translate-y-0.5 hover:border-[#c99a45]/60 hover:bg-white"
                      >
                        <span aria-hidden className="display grid size-10 place-items-center rounded-full bg-[linear-gradient(140deg,#f6e3b8,#c99a45)] text-xl text-ink md:size-12 md:text-2xl">
                          {n[0]}
                        </span>
                        <span className="display text-2xl md:text-3xl">{n}</span>
                      </li>
                    ))}
                  </ul>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-xl px-5 text-center text-xs leading-6 text-stone">
          Names are listed for reference only and do not imply endorsement or partnership. Trademarks belong to their owners.
        </p>
      </div>
    </section>
  );
}

/** Icon and one-line role for each tool named in profile.ts. */
const toolInfo: Record<string, { icon: LucideIcon; role: string; tint: string }> = {
  "Adobe Premiere Pro": { icon: Clapperboard, role: "Video editing", tint: "bg-[#ece7fb] text-[#5b45a8]" },
  Canva: { icon: Palette, role: "Graphic design", tint: "bg-[#dff3f1] text-[#1f7a74]" },
  ElevenLabs: { icon: AudioLines, role: "AI voice and audio", tint: "bg-[#fdebdc] text-[#a4532f]" },
  NotebookLM: { icon: NotebookPen, role: "Research and notes", tint: "bg-[#e9f0dc] text-[#55652f]" },
  "Sony Alpha 7 IV": { icon: Camera, role: "Camera body", tint: "bg-[#f8ecd0] text-[#8a6420]" },
  "4K XAVC HS workflows": { icon: Film, role: "Recording format", tint: "bg-[#f8ecd0] text-[#8a6420]" },
  "CFexpress Type A storage": { icon: HardDrive, role: "Memory cards", tint: "bg-[#f8ecd0] text-[#8a6420]" },
};
const fallbackTool = { icon: Wrench, role: "Tool", tint: "bg-[#f8ecd0] text-[#8a6420]" };

/** A soft gold light follows the pointer across a card. */
const spotlight = (e: PointerEvent<HTMLElement>) => {
  const box = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - box.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - box.top}px`);
};
const glow =
  "before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(14rem_circle_at_var(--x,50%)_var(--y,50%),rgb(232_178_90/0.22),transparent_70%)] before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100";

export function Tools() {
  return (
    <section id="tools" className="relative overflow-hidden bg-[linear-gradient(160deg,#fdf8ef,#f4eadb)] py-16 md:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(35%_45%_at_100%_0%,rgb(236_170_90/0.22),transparent_70%),radial-gradient(30%_40%_at_0%_100%,rgb(240_150_150/0.16),transparent_70%)]"
      />
      <div className={`${wrap} relative`}>
        <SectionLabel n="06">Tools &amp; Equipment</SectionLabel>
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <h2 className="display text-6xl md:col-span-7 md:text-8xl">
            <Lines lines={["The working", <em key="e" className="text-bronze">kit.</em>]} />
          </h2>
          <p className="display max-w-md text-xl !leading-snug text-ink/80 md:col-span-5 md:pb-4">
            The software that shapes the story, and the camera that captures it.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Reveal className="flex flex-col lg:col-span-7">
            <h3 className="eyebrow mb-4 text-bronze">Software</h3>
            <ul className="grid flex-1 gap-4 sm:grid-cols-2">
              {tools.Software.map((t, i) => {
                const { icon: Icon, role, tint } = toolInfo[t] ?? fallbackTool;
                return (
                  <li
                    key={t}
                    onPointerMove={spotlight}
                    className={`group relative flex min-h-48 flex-col justify-between gap-8 overflow-hidden rounded-[1.75rem] border border-white bg-white/75 p-6 shadow-[0_30px_60px_-40px_rgb(150_98_42/0.7)] transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_40px_70px_-35px_rgb(150_98_42/0.8)] ${glow}`}
                  >
                    <span className="flex items-start justify-between">
                      <span className={`grid size-14 place-items-center rounded-2xl transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110 ${tint}`}>
                        <Icon aria-hidden className="size-7 stroke-[1.4]" />
                      </span>
                      <span aria-hidden className="display text-5xl italic text-[#a47830]/20">0{i + 1}</span>
                    </span>
                    <span>
                      <span className="display block text-3xl">{t}</span>
                      <span className="eyebrow mt-2 block !text-[0.6rem] text-stone">{role}</span>
                    </span>
                  </li>
                );
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.12} className="flex flex-col lg:col-span-5">
            <h3 className="eyebrow mb-4 text-bronze">Camera &amp; capture</h3>
            <div className="flex-1 rounded-[2rem] border border-white bg-white/80 p-3 shadow-[0_40px_80px_-45px_rgb(150_98_42/0.8)]">
              <div className="group relative aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-[#eadfce]">
                <Image
                  src="/images/work-nb-camera.jpg"
                  alt="Concept art: a cinema camera rig beside a warmly lit event stage"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-105"
                />
                <span className="eyebrow absolute right-3 top-3 rounded-full bg-black/65 px-2.5 py-1 !text-[0.5rem] text-ivory backdrop-blur">Concept visual · AI</span>
              </div>
              <ul className="divide-y divide-ink/10 px-3">
                {tools["Camera & capture"].map((t) => {
                  const { icon: Icon, role, tint } = toolInfo[t] ?? fallbackTool;
                  return (
                    <li key={t} className="group flex items-center gap-4 py-4">
                      <span className={`grid size-12 shrink-0 place-items-center rounded-xl transition-transform duration-500 group-hover:scale-110 ${tint}`}>
                        <Icon aria-hidden className="size-6 stroke-[1.4]" />
                      </span>
                      <span>
                        <span className="display block text-2xl !leading-tight">{t}</span>
                        <span className="eyebrow mt-1 block !text-[0.55rem] text-stone">{role}</span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Universe() {
  return (
    <section id="universe" className="relative isolate overflow-hidden bg-paper py-16 md:py-20">
      {/* golden-hour wash that fades into the paper before BookishBrainwaves */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[75rem] bg-[radial-gradient(45%_35%_at_85%_12%,rgb(255_180_110/0.45),transparent_70%),radial-gradient(40%_30%_at_8%_35%,rgb(240_150_150/0.28),transparent_70%),linear-gradient(180deg,#fbe9d8_0%,#fcf1e4_55%,var(--color-paper)_100%)]"
      />
      <div className={wrap}>
        <SectionLabel n="07">Personal Creative Universe</SectionLabel>

        <StoriesInTransit />

        <BookishBrainwaves />
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section id="highlights" aria-labelledby="highlights-title" className="border-y border-ink/20">
      <div className={`${wrap} py-12 md:py-16`}>
        <h2 id="highlights-title" className="eyebrow mb-12">
          09 — Experience Snapshot
        </h2>
        <ul className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
          {stats.map((s, i) => (
            <li key={s.label} className="border-l border-ink/20 pl-5">
              <Reveal delay={i * 0.1}>
                <p className="display text-7xl md:text-9xl">
                  <Odometer value={s.value} />
                </p>
                <p className="display mt-3 text-2xl italic text-bronze">{s.unit}</p>
                <p className="mt-3 text-sm text-stone">
                  {s.label}
                  {s.selfReported && <sup>*</sup>}
                </p>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-xs text-stone">*Self-reported experience figures, subject to verification.</p>
      </div>
    </section>
  );
}
