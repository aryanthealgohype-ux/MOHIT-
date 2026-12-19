"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import type { Work as Item } from "@/content/profile";
import { ConceptTag } from "./ui";

/** Vertical pixels scrolled per pixel of sideways travel. Lower = the gallery moves faster. */
const pace = 0.7;

/**
 * Pins to the screen and slides sideways as the page scrolls down.
 * With reduced motion or a very short screen it stays a plain swipeable row.
 */
export default function HorizontalGallery({ title, items, onOpen }: { title: ReactNode; items: Item[]; onOpen: (w: Item) => void }) {
  const section = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [distance, setDistance] = useState(0); // how far the row has to travel; 0 = not pinned

  useEffect(() => {
    const view = viewport.current;
    const row = track.current;
    if (!view || !row) return;
    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference) and (min-height: 540px)");
    const measure = () => setDistance(motionOk.matches ? Math.max(0, row.offsetWidth - view.clientWidth) : 0);
    const observer = new ResizeObserver(measure);
    observer.observe(view);
    observer.observe(row);
    motionOk.addEventListener("change", measure);
    return () => {
      observer.disconnect();
      motionOk.removeEventListener("change", measure);
    };
  }, []);

  const pinned = distance > 0;
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(() => -scrollYProgress.get() * distance);

  // tabbing to an off-screen card scrolls the page to the point where that card is in view
  const reveal = (e: FocusEvent<HTMLButtonElement>) => {
    const card = e.currentTarget.parentElement;
    if (!pinned || !card || !section.current || !track.current || !e.currentTarget.matches(":focus-visible")) return;
    const offset = card.offsetLeft - parseFloat(getComputedStyle(track.current).paddingLeft);
    const top = section.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + Math.min(Math.max(offset, 0), distance) * pace });
  };

  return (
    <div ref={section} style={pinned ? { height: `calc(100svh + ${distance * pace}px)` } : undefined}>
      <div className={pinned ? "sticky top-0 flex h-svh flex-col justify-center pt-16" : ""}>
        <h3 className="display mx-auto mb-6 w-full max-w-[1500px] px-5 text-4xl md:mb-8 md:px-10 md:text-5xl">{title}</h3>

        <div ref={viewport} className={pinned ? "overflow-clip" : "snap-x snap-mandatory overflow-x-auto"}>
          <motion.ul ref={track} style={{ x: pinned ? x : 0 }} className="flex w-max gap-4 px-5 pb-10 md:gap-6 md:px-10">
            {items.map((w, i) => (
              <li key={w.id} className="relative h-[min(56svh,30rem)] w-[80vw] shrink-0 snap-center md:w-[34rem]">
                <button
                  type="button"
                  onClick={() => onOpen(w)}
                  onFocus={reveal}
                  aria-label={`View ${w.title}`}
                  className="group absolute inset-0 cursor-pointer overflow-hidden rounded-2xl border-4 border-white bg-[#eadfce] text-left text-white shadow-[0_24px_50px_-30px_rgb(120_70_30/0.55)] outline-offset-4 focus-visible:outline-2 focus-visible:outline-[#96622a]"
                >
                  <Image src={w.image.src} alt={w.image.alt} fill sizes="(max-width: 768px) 80vw, 544px" className="object-cover brightness-105 transition duration-700 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent p-5 pt-16 md:p-6 md:pt-20">
                    <span className="eyebrow block text-[#ffe0ae]">
                      {String(i + 1).padStart(2, "0")} · {w.label}
                    </span>
                    <span className="display mt-2 block text-2xl md:text-3xl">{w.title}</span>
                  </span>
                </button>
                <ConceptTag show={w.image.placeholder} />
              </li>
            ))}
          </motion.ul>
        </div>

        {pinned && (
          <div aria-hidden className="mx-auto w-full max-w-[1500px] px-5 md:px-10">
            <div className="h-px bg-ink/15">
              <motion.div className="h-full origin-left bg-[#96622a]" style={{ scaleX: scrollYProgress }} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
