"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Sparkle } from "lucide-react";
import { Lines, Reveal } from "./ui";

/** Mood images only (stock and concept art). */
const chapters = [
  { title: "Curious", line: "Always asking why.", image: "/images/books-open.jpg", offset: "md:mt-16" },
  { title: "Creating", line: "Always making something.", image: "/images/rig.jpg", offset: "" },
  { title: "Evolving", line: "Always one step further.", image: "/images/travel.jpg", offset: "md:mt-16" },
];

const sparks = [
  { left: "8%", top: "14%", size: "size-5", delay: 0 },
  { left: "88%", top: "10%", size: "size-7", delay: 1.2 },
  { left: "17%", top: "38%", size: "size-3", delay: 2.1 },
  { left: "80%", top: "34%", size: "size-4", delay: 0.6 },
];

export default function Vision() {
  const reduce = useReducedMotion();

  return (
    <section id="vision" className="relative isolate overflow-hidden bg-[#fff3ec] py-24 text-center text-ink md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_40%_at_50%_0%,rgb(250_170_140/0.4),transparent_70%),radial-gradient(40%_35%_at_0%_70%,rgb(238_150_175/0.25),transparent_70%),radial-gradient(45%_40%_at_100%_85%,rgb(245_195_110/0.38),transparent_70%)]"
      />
      {sparks.map((s) => (
        <motion.span
          key={s.left}
          aria-hidden
          className="pointer-events-none absolute text-[#d98a5c]"
          style={{ left: s.left, top: s.top }}
          animate={reduce ? undefined : { opacity: [0.2, 1, 0.2], scale: [0.8, 1.2, 0.8] }}
          transition={{ duration: 3.6, delay: s.delay, repeat: Infinity, ease: "easeInOut" }}
        >
          <Sparkle className={`${s.size} fill-current stroke-0`} />
        </motion.span>
      ))}

      <div className="mx-auto max-w-[1200px] px-5">
        <p className="eyebrow text-[#96492a]">Always curious · creating · evolving</p>
        <h2 className="display mt-7 text-[clamp(3rem,7.5vw,7rem)]">
          <Lines
            lines={[
              "Made with wonder,",
              <em key="e" className="bg-gradient-to-r from-[#a23f55] via-[#c4603c] to-[#a8802f] bg-clip-text pr-[0.12em] text-transparent">
                told with heart.
              </em>,
            ]}
          />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-lg text-base leading-8 text-stone">
            Building meaningful visual experiences through creative direction, technology and storytelling.
          </p>
        </Reveal>

        <ul className="mt-12 grid items-start gap-8 sm:grid-cols-3 md:gap-10">
          {chapters.map((c, i) => (
            <li key={c.title} className={`mx-auto w-full max-w-xs sm:max-w-none ${c.offset}`}>
              <Reveal delay={i * 0.15}>
                <div className="group rounded-t-full rounded-b-[2rem] border border-[#d98a5c]/40 bg-white/70 p-2.5 text-white transition duration-700 hover:-translate-y-3 hover:border-[#d98a5c] hover:shadow-[0_40px_90px_-30px_rgba(196,96,60,0.55)]">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-3xl">
                    <Image
                      src={c.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 90vw, 30vw"
                      className="object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-110"
                    />
                    <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-[#4a2418]/90 via-[#4a2418]/10 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="display text-4xl italic md:text-5xl">{c.title}</h3>
                      <p className="mt-2 text-sm text-white/90">{c.line}</p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="group mt-12 inline-flex min-h-14 items-center gap-3 rounded-full bg-gradient-to-r from-[#a23f55] via-[#b8563a] to-[#96682a] px-9 text-sm font-medium text-white shadow-[0_20px_50px_-18px_rgba(162,63,85,0.7)] transition duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          Let&apos;s create something beautiful
          <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
        <p className="mt-6 text-xs text-stone">Mood images are stock and concept art.</p>
      </div>
    </section>
  );
}
