"use client";

import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Compass, Plane } from "lucide-react";
import { useRef } from "react";
import { contact, photos } from "@/content/profile";
import { Lines, Reveal } from "./ui";
import { SocialLink } from "./SocialLink";

const routeShape = "M10 110 C 180 10, 320 170, 500 80 S 800 0, 970 70";

const postcards = [
  { photo: photos.storiesTrain, caption: "window seat", place: "md:left-0 -rotate-6", delay: 0 },
  { photo: photos.storiesLane, caption: "evening lanes", place: "md:right-0 rotate-6", delay: 1.5 },
];

export default function StoriesInTransit() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  const flight = useRef<HTMLDivElement>(null);
  const route = useRef<SVGPathElement>(null);
  const { scrollYProgress: flown } = useScroll({ target: flight, offset: ["start end", "start 25%"] });
  // the plane's place on the route, as a percentage of the drawing
  const point = (at: number) => {
    const path = route.current;
    return path ? path.getPointAtLength(at * path.getTotalLength()) : { x: 10, y: 110 };
  };
  const planeLeft = useTransform(flown, (v) => `${point(reduce ? 1 : v).x / 10}%`);
  const planeTop = useTransform(flown, (v) => `${point(reduce ? 1 : v).y / 1.4}%`);

  return (
    <article id="stories" className="scroll-mt-24">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="eyebrow inline-flex items-center gap-3 rounded-full border border-[#b5623a]/30 bg-white/60 px-5 py-2.5 text-[#96492a] backdrop-blur">
            <Compass aria-hidden className="size-4 motion-safe:animate-[spin_14s_linear_infinite]" />
            Stories in Transit
          </h3>
          <p className="display h-section mt-6 text-[clamp(3.25rem,7.5vw,7.5rem)]">
            <Lines
              lines={[
                "Every road has",
                <em key="e" className="bg-gradient-to-r from-[#96492a] via-[#c46a3c] to-[#b0782f] bg-clip-text pr-[0.12em] text-transparent">
                  a story.
                </em>,
              ]}
            />
          </p>
          <ul className="mt-6 flex flex-wrap gap-3">
            {["Travel", "Video", "Storytelling"].map((tag) => (
              <li key={tag} className="eyebrow rounded-full bg-white/70 px-4 py-2 !text-[0.6rem] text-[#96492a] shadow-[0_10px_22px_-16px_rgb(150_73_42/0.8)]">
                {tag}
              </li>
            ))}
          </ul>
        </div>

        {/* boarding pass */}
        <Reveal className="lg:col-span-5">
          <div className="rounded-[1.75rem] bg-white shadow-[0_50px_90px_-45px_rgb(150_73_42/0.75)] transition-[rotate,translate] duration-500 lg:rotate-2 lg:hover:-translate-y-1 lg:hover:rotate-0">
            <div className="flex items-center justify-between rounded-t-[1.75rem] bg-[linear-gradient(100deg,#96492a,#c46a3c_55%,#c9913f)] px-6 py-4 text-white">
              <span className="eyebrow !text-[0.6rem]">Boarding pass</span>
              <span className="eyebrow !text-[0.6rem]">Stories in Transit</span>
            </div>
            <div className="flex items-center gap-4 px-6 pt-6">
              <p>
                <span className="eyebrow block !text-[0.55rem] text-stone">From</span>
                <span className="display block whitespace-nowrap text-3xl md:text-4xl">Delhi NCR</span>
              </p>
              <span aria-hidden className="flex flex-1 items-center gap-2 text-[#c46a3c]">
                <span className="flex-1 border-t-2 border-dotted border-current/50" />
                <Plane className="size-5 rotate-45 stroke-[1.5]" />
                <span className="flex-1 border-t-2 border-dotted border-current/50" />
              </span>
              <p className="text-right">
                <span className="eyebrow block !text-[0.55rem] text-stone">To</span>
                <span className="display block whitespace-nowrap text-3xl italic md:text-4xl">Anywhere</span>
              </p>
            </div>
            <p className="display px-6 pb-6 pt-5 text-xl !leading-snug text-ink/85 md:text-2xl">Travel-led storytelling and video content across YouTube and Instagram.</p>
            {/* tear line with a notch at each end */}
            <div aria-hidden className="relative border-t-2 border-dashed border-[#c46a3c]/35">
              <span className="absolute -left-3 -top-3 size-6 rounded-full bg-[#fbebdc]" />
              <span className="absolute -right-3 -top-3 size-6 rounded-full bg-[#fbebdc]" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4">
              <div className="flex flex-wrap gap-x-6">
                <SocialLink href={contact.storiesYoutube} label="YouTube" />
                <SocialLink href={contact.storiesInstagram} label="Instagram" />
              </div>
              <span aria-hidden className="h-8 w-24 bg-[repeating-linear-gradient(90deg,#0e0d0b_0_2px,transparent_2px_4px,#0e0d0b_4px_5px,transparent_5px_9px)] opacity-70" />
            </div>
          </div>
        </Reveal>
      </div>

      {/* flight path: the plane travels along it as the page scrolls */}
      <div ref={flight} aria-hidden className="relative mr-6 mt-8 h-16 md:h-24">
        <svg viewBox="0 0 1000 140" preserveAspectRatio="none" className="size-full overflow-visible">
          <path ref={route} d={routeShape} fill="none" stroke="#c46a3c" strokeWidth="2" strokeDasharray="2 10" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        <motion.span className="absolute -ml-4 -mt-4 grid size-8 place-items-center rounded-full bg-white text-[#96492a] shadow-[0_8px_20px_-6px_rgb(150_73_42/0.7)]" style={{ left: planeLeft, top: planeTop }}>
          <Plane className="size-4 rotate-45 stroke-[1.5]" />
        </motion.span>
      </div>

      <div className="relative mt-4 md:pb-24">
        <div ref={ref} className="group relative aspect-[4/5] overflow-hidden rounded-[2rem] border-[6px] border-white shadow-[0_60px_120px_-50px_rgba(150,73,42,0.65)] sm:aspect-[16/9] md:mx-20 md:rounded-[2.75rem] md:border-8">
          <motion.div className="absolute inset-0" style={reduce ? undefined : { y, scale: 1.12 }}>
            <Image
              src={photos.stories.src}
              alt={photos.stories.alt}
              fill
              sizes="(max-width: 768px) 100vw, 90vw"
              className="object-cover object-[20%_center] transition-transform duration-[1600ms] ease-out group-hover:scale-105"
            />
          </motion.div>
          <span className="eyebrow absolute right-4 top-4 rounded-full bg-black/55 px-3 py-1.5 !text-[0.5rem] text-ivory backdrop-blur">Concept visuals · AI</span>
        </div>

        <div className="relative z-10 -mt-12 flex justify-center gap-4 md:static md:mt-0 md:block">
          {postcards.map(({ photo, caption, place, delay }) => (
            <motion.figure
              key={caption}
              className={`w-[44%] max-w-[15rem] rounded-lg bg-white p-2 shadow-[0_30px_60px_-20px_rgba(80,35,15,0.55)] transition-[rotate,scale] duration-500 hover:z-10 hover:rotate-0 hover:scale-105 md:absolute md:bottom-0 md:w-[15%] ${place}`}
              animate={reduce ? undefined : { y: [0, -12, 0] }}
              transition={{ duration: 6, delay, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded">
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 45vw, 240px" className="object-cover brightness-110" />
              </div>
              <figcaption className="display py-2 text-center text-lg italic text-stone md:text-2xl">{caption}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </article>
  );
}
