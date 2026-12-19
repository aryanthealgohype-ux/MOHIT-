"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
import { useEffect, useRef } from "react";
import { ShatterText } from "./ShatterText";
import { splashSeconds } from "./Splash";

const roles = ["Creative Producer.", "Photographer.", "Cinematographer.", "Visual Storyteller."];

// soft edges so the studio video melts smoothly into the obsidian backdrop
const fade = "linear-gradient(to right, transparent, black 22%), linear-gradient(to bottom, transparent, black 12%)";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (reduce) {
      v.pause();
    } else {
      v.play().catch(() => {});
    }
  }, [reduce]);

  return (
    <section ref={ref} id="top" className="relative flex min-h-svh flex-col overflow-hidden bg-[#060609] text-ivory lg:justify-center">
      {/* deep midnight-slate & burnished copper base beneath the studio film */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_16%_46%,rgb(140_76_22/0.24),transparent_65%),radial-gradient(55%_65%_at_86%_82%,rgb(20_34_62/0.52),transparent_70%)]"
      />

      {/* studio background video: stacked on top for phones, full-bleed background on desktop */}
      <motion.div
        className="relative mt-16 aspect-video w-full overflow-hidden lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto"
        style={reduce ? undefined : { y }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.06, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.8, delay: splashSeconds, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 lg:[mask-composite:intersect]" style={{ maskImage: fade, maskComposite: "intersect" }}>
            <video
              ref={videoRef}
              src="/videos/hero-bg.mp4"
              poster="/images/hero-poster.jpg"
              autoPlay={!reduce}
              muted
              loop
              playsInline
              preload="auto"
              aria-hidden="true"
              className="size-full scale-[1.10] object-cover object-[72%_56%] brightness-[1.12] contrast-[1.12] saturate-[1.28]"
            />
          </div>
          {/* sculpted contrast scrim for typography while leaving the camera rig luminous */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060609] via-[#060609]/35 to-[#060609]/65 lg:bg-gradient-to-r lg:from-[#060609]/92 lg:via-[#0b080b]/45 lg:via-45% lg:to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none hidden lg:block lg:absolute lg:inset-x-0 lg:bottom-0 lg:h-32 lg:bg-gradient-to-t lg:from-[#060609] lg:to-transparent"
          />
        </motion.div>
      </motion.div>

      {/* volumetric warm champagne-gold & copper screen glows so moving haze catches luxury highlights */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(38%_46%_at_80%_28%,rgb(255_198_105/0.24),transparent_68%),radial-gradient(45%_42%_at_8%_94%,rgb(218_132_42/0.36),transparent_65%),radial-gradient(36%_34%_at_64%_54%,rgb(232_164_74/0.16),transparent_66%)] mix-blend-screen"
      />
      {/* subtle cool midnight-indigo atmospheric vignette at upper-left & bottom-right corners for cinema depth */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(45%_50%_at_0%_0%,rgb(22_34_56/0.35),transparent_70%),radial-gradient(45%_45%_at_100%_100%,rgb(18_28_48/0.38),transparent_70%)]"
      />
      {/* key light shaft from top */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -top-[20%] left-[22%] h-[90%] w-[18%] origin-top -rotate-[38deg] bg-gradient-to-b from-[#ffe2ad]/26 via-[#d99a2b]/10 to-transparent blur-3xl mix-blend-screen"
        animate={reduce ? undefined : { opacity: [0.55, 0.92, 0.55] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto -mt-8 w-full max-w-[1600px] px-5 pb-10 md:px-10 lg:mt-0 lg:pt-20">
        <p className="eyebrow mb-[min(1.25rem,2svh)] flex items-center gap-4">
          <MapPin aria-hidden className="size-4 fill-[#d99a2b] text-[#060609]" />
          Delhi NCR, India
          <span aria-hidden className="h-px w-24 bg-[#d99a2b]" />
        </p>

        <div className="w-fit">
          <h1 className="display text-[22vw] uppercase !leading-[0.82] text-[#f7e6c4] md:text-[9rem] lg:text-[min(10vw,20svh,10.5rem)]">
            <span className="block">
              <ShatterText text="Mohit" wait={splashSeconds} />
            </span>{" "}
            <span className="block pl-[0.18em]">
              <ShatterText text="Anand" offset={5} wait={splashSeconds} />
            </span>
            <span className="sr-only"> – Creative Producer, Photographer and Cinematographer in Delhi NCR</span>
          </h1>
          <svg aria-hidden viewBox="0 0 400 34" className="ml-[24%] mt-1 w-[68%]">
            <motion.path
              d="M2 32 C 110 4, 250 -2, 398 18 C 250 6, 120 10, 2 32 Z"
              fill="#d99a2b"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: splashSeconds + 1.6, duration: 1 }}
            />
          </svg>
        </div>

        <div className="mt-[min(1.75rem,2.5svh)] flex flex-col gap-6 md:flex-row md:items-center">
          <ul className="display text-2xl italic !leading-tight md:border-r md:border-[#d99a2b]/60 md:pr-10">
            {roles.map((r, i) => (
              <motion.li data-reveal key={r} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: splashSeconds + 0.6 + i * 0.12, duration: 0.8 }}>
                {r}
              </motion.li>
            ))}
          </ul>
          <p className="max-w-xs text-base leading-relaxed text-ivory/90 md:pl-4">
            Creating visual experiences that connect stories, spaces and people.
          </p>
        </div>

        <div className="mt-[min(1.75rem,2.5svh)] flex flex-col gap-3 sm:flex-row">
          <a href="#work" className="eyebrow inline-flex min-h-12 items-center justify-center gap-3 bg-[#f7e6c4] px-6 text-ink transition-colors hover:bg-[#d99a2b]">
            View Selected Work <ArrowUpRight className="size-4" />
          </a>
          <a href="#contact" className="eyebrow inline-flex min-h-12 items-center justify-center border border-[#d99a2b]/70 px-6 transition-colors hover:bg-[#d99a2b] hover:text-ink">
            Let&apos;s Collaborate
          </a>
        </div>

        <div className="mt-[min(1.75rem,2.5svh)] flex items-center gap-6">
          <a href="#about" className="eyebrow inline-flex items-center gap-3 text-mist">
            Scroll
            <motion.span animate={reduce ? undefined : { y: [0, 7, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
              <ArrowDown className="size-4" />
            </motion.span>
          </a>
          <span aria-hidden className="h-px flex-1 bg-gradient-to-r from-[#d99a2b] to-transparent" />
        </div>
      </div>
    </section>
  );
}
