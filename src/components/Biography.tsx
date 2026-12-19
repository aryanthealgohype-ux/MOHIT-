"use client";

import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { BookOpen, MapPin, Navigation } from "lucide-react";
import { useRef, useSyncExternalStore, type PointerEvent } from "react";
import { Lines, Reveal, SectionLabel } from "./ui";
import { ImageStreamHero } from "./ImageStreamHero";

const facts = [
  { icon: BookOpen, key: "Education", value: "Graduation in Journalism" },
  { icon: MapPin, key: "Birthplace", value: "Malout, Punjab" },
  { icon: Navigation, key: "Base previously shared", value: "Ghaziabad, Uttar Pradesh" },
];

const lead = "Born in Malout and trained in journalism, Mohit is hardworking, positive, curious, fun-loving and creatively driven.";
const traits = new Set(["hardworking", "positive", "curious", "fun-loving", "creatively", "driven"]);

const interests = ["Cinema", "Music", "Movies", "Travel", "Culture", "Cinematic storytelling", "AI-assisted creativity"];

/** AI mood images made for this section only; not Mohit's own photos. One per card on each rail. */
const moods = [
  ["Cinema", "cinema"],
  ["Music", "music"],
  ["Movies", "movies"],
  ["Travel", "balloons"],
  ["Culture", "holi"],
  ["Cinematic storytelling", "storybook"],
  ["AI-assisted creativity", "ai-art"],
  ["Travel", "backwaters"],
  ["Cinematic storytelling", "polaroids"],
].map(([label, file]) => ({ label, src: `/images/interests/${file}.jpg` }));

function Word({ word, progress, range, reduce }: { word: string; progress: MotionValue<number>; range: [number, number]; reduce: boolean }) {
  const opacity = useTransform(progress, range, [reduce ? 1 : 0.16, 1]);
  const trait = traits.has(word.replace(/[,.]/g, ""));
  return (
    <motion.span data-reveal style={{ opacity }} className={trait ? "italic text-[#a4532f]" : undefined}>
      {word}{" "}
    </motion.span>
  );
}

function ScrollLead() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.9", "end 0.55"] });
  const words = lead.split(" ");

  return (
    <p ref={ref} className="display text-4xl !leading-[1.18] md:text-5xl xl:text-6xl">
      {words.map((w, i) => (
        <Word key={i} word={w} reduce={reduce} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
      ))}
    </p>
  );
}

/** Profile card that leans towards the mouse. */
function StoryFile() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-8, 8]), { stiffness: 140, damping: 18 });
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [8, -8]), { stiffness: 140, damping: 18 });

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - box.left) / box.width - 0.5);
    py.set((e.clientY - box.top) / box.height - 0.5);
  };
  const rest = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="mx-auto w-full max-w-md [perspective:1200px]" onPointerMove={move} onPointerLeave={rest}>
      <motion.div
        style={{ rotateX, rotateY }}
        className="group relative overflow-hidden rounded-[1.75rem] border-4 border-white bg-gradient-to-br from-[#fffaf1] via-[#fbf1e2] to-[#efdcbc] p-6 text-ink shadow-[0_50px_100px_-40px_rgba(150,90,45,0.55)] md:p-8"
      >
        {/* light sweep */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/70 to-transparent transition-[left] duration-1000 ease-out group-hover:left-[130%] motion-reduce:hidden"
        />
        <span aria-hidden className="mx-auto block h-2 w-16 rounded-full bg-champagne shadow-inner" />

        <div className="mt-6 flex items-center justify-between gap-4">
          <div>
            <p className="eyebrow text-bronze">The story file</p>
            <p className="display mt-2 text-4xl md:text-5xl">Mohit Anand</p>
            <p className="display mt-1 text-xl italic text-stone">Creative Producer</p>
          </div>
          <span aria-hidden className="display grid size-20 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#f6e3bd] to-[#d9b274] text-3xl italic text-[#5a3218] ring-1 ring-champagne ring-offset-4 ring-offset-ivory">
            MA
          </span>
        </div>

        <dl className="mt-8 border-t border-ink/15">
          {facts.map(({ icon: Icon, key, value }) => (
            <div key={key} className="flex items-center gap-4 border-b border-ink/15 py-4">
              <Icon aria-hidden className="size-5 shrink-0 stroke-[1.25] text-bronze" />
              <div>
                <dt className="eyebrow !text-[0.58rem] text-stone">{key}</dt>
                <dd className="display mt-1 text-2xl">{value}</dd>
              </div>
            </div>
          ))}
        </dl>

        <div
          aria-hidden
          className="mt-6 h-8 opacity-70 [background:repeating-linear-gradient(90deg,#8a6a45_0_2px,transparent_2px_5px,#8a6a45_5px_6px,transparent_6px_11px,#8a6a45_11px_14px,transparent_14px_17px)]"
        />
      </motion.div>
    </div>
  );
}

function Seal() {
  return (
    <div aria-hidden className="relative hidden size-40 shrink-0 md:block lg:size-48">
      <svg viewBox="0 0 200 200" className="size-full text-bronze motion-safe:animate-[spin_28s_linear_infinite]">
        <path id="about-seal" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" fill="none" />
        <text className="fill-current text-[13px] uppercase tracking-[0.32em]">
          <textPath href="#about-seal" textLength="486">Storyteller · Curious · Creative ·</textPath>
        </text>
      </svg>
      <span className="display absolute inset-0 grid place-items-center text-5xl italic text-bronze">✦</span>
    </div>
  );
}

// a tall screen needs a tighter corridor with much bigger cards
const widePath = { cardRadius: 0.9 };
const phonePath = { cardRadius: 2, perspective: 45, cardWidth: 34, cardHeight: 46, birthHeight: 11, exitHeight: 96, railBirth: -18, railExit: 62 };
const phone = "(max-width: 767px)";
const watchPhone = (cb: () => void) => {
  const m = window.matchMedia(phone);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

function Interests() {
  const small = useSyncExternalStore(watchPhone, () => window.matchMedia(phone).matches, () => false);

  return (
    <div className="mt-14 md:mt-20">
      <div className="text-center">
        <h3 className="display text-4xl md:text-6xl">
          <Lines lines={[<span key="l">Things that <em className="text-[#a4532f]">move him.</em></span>]} />
        </h3>
      </div>

      {/* edge to edge; wider than the screen on phones so the cards stay large */}
      <ImageStreamHero
        images={moods}
        cards={moods.length}
        speed={24}
        axis={50}
        className="left-1/2 h-[23rem] w-screen -translate-x-1/2 md:h-[min(40vw,38rem)]"
        path={small ? phonePath : widePath}
      />

      <ul aria-label="Interests" className="mt-4 flex flex-wrap justify-center gap-3">
        {interests.map((item) => (
          <li key={item} className="eyebrow rounded-full border border-white bg-white/75 px-4 py-2 !text-[0.6rem] text-[#96492a] shadow-[0_10px_22px_-16px_rgb(150_73_42/0.8)]">
            {item}
          </li>
        ))}
      </ul>
      <p className="mt-4 text-center text-xs text-stone">Mood images are AI concept art.</p>
    </div>
  );
}

export default function Biography() {
  return (
    <section id="biography" className="relative isolate overflow-hidden bg-[#fcf5ea] py-24 text-ink md:py-36">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(40%_35%_at_12%_30%,rgb(246_200_140/0.4),transparent_70%),radial-gradient(45%_40%_at_90%_55%,rgb(240_160_150/0.25),transparent_70%)]"
      />
      <span aria-hidden className="display pointer-events-none absolute -right-[4vw] top-10 -z-10 select-none text-[24vw] italic text-[#a4532f]/[0.06]">
        curious
      </span>

      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex items-end justify-between gap-8">
          <div>
            <SectionLabel n="08">About Mohit</SectionLabel>
            <h2 className="display text-[clamp(3.75rem,10vw,10rem)]">
              <Lines
                lines={[
                  "Curious by",
                  <em key="e" className="bg-gradient-to-r from-[#96492a] via-[#c46a3c] to-[#a8802f] bg-clip-text pr-[0.12em] text-transparent">
                    nature.
                  </em>,
                ]}
              />
            </h2>
          </div>
          <Seal />
        </div>

        <div className="mt-10 grid items-center gap-10 md:mt-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <StoryFile />
          </Reveal>
          <div className="lg:col-span-7 lg:pl-8">
            <ScrollLead />
            <Reveal>
              <p className="mt-10 max-w-lg border-l border-champagne pl-6 text-base leading-8 text-stone">
                That instinct for a good story carries into every frame, whether it is a conference stage, a travel film or a page from a book.
              </p>
            </Reveal>
          </div>
        </div>

        <Interests />
      </div>
    </section>
  );
}
