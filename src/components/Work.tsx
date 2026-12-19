"use client";

import { Button, Modal } from "@heroui/react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { workFilterThumbs, workFilters, works, type Work as Item, type WorkFilter } from "@/content/profile";
import FoldText from "./FoldText";
import HorizontalGallery from "./HorizontalGallery";
import { ConceptTag, Lines, SectionLabel } from "./ui";

const gold = "#96622a";
const allMosaicThumbs = [
  "/images/work-nb-stage.jpg",
  "/images/work-nb-camera.jpg",
  "/images/work-nb-brand.jpg",
  "/images/industry-exhibitions.jpg",
];

// desktop mosaic for "All": one wide + one, then three across
const mosaic = [
  "lg:col-span-8 lg:h-[24rem]",
  "lg:col-span-4 lg:h-[24rem]",
  "lg:col-span-4 lg:h-[19rem]",
  "lg:col-span-4 lg:h-[19rem]",
  "md:col-span-2 lg:col-span-4 lg:h-[19rem]",
];

export default function Work() {
  const [filter, setFilter] = useState<string>("All");
  const [view, setView] = useState<{ list: Item[]; i: number } | null>(null);
  const shown = filter === "All" ? works.slice(0, 5) : works.filter((w) => (w.filters as string[]).includes(filter));
  const current = view ? view.list[view.i] : null;
  const step = (d: number) => setView((v) => v && { ...v, i: (v.i + d + v.list.length) % v.list.length });
  const isOpen = !!view;

  // the header menu can switch the filter
  useEffect(() => {
    const onPick = (e: Event) => setFilter((e as CustomEvent<string>).detail);
    window.addEventListener("work-filter", onPick);
    return () => window.removeEventListener("work-filter", onPick);
  }, []);

  // on window, because focus sits on the dialog itself when the viewer opens
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (d) setView((v) => v && { ...v, i: (v.i + d + v.list.length) % v.list.length });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const openFromGallery = (w: Item) => setView({ list: works, i: works.indexOf(w) });

  return (
    <section id="work" className="relative overflow-clip bg-[#fbf5ec] py-24 text-ink md:py-36">
      {/* warm light and gold arcs at the edges */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(35%_30%_at_100%_8%,rgb(201_134_42/0.22),transparent_70%),radial-gradient(30%_35%_at_0%_70%,rgb(201_134_42/0.18),transparent_70%)]" />
      <div aria-hidden className="pointer-events-none absolute -right-[34rem] top-0 size-[40rem] rounded-full border-r-2 border-[#e8a84c]/60 blur-[2px]" />
      <div aria-hidden className="pointer-events-none absolute -left-[30rem] top-1/2 size-[36rem] rounded-full border-l-2 border-[#e8a84c]/50 blur-[2px]" />

      <div className="relative mx-auto max-w-[1500px] px-5 md:px-10">
        <SectionLabel n="02">Selected Work</SectionLabel>
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <h2 className="display text-6xl md:col-span-7 md:text-8xl">
            <FoldText
              loopDelay={1.4}
              lines={[
                "A visual index",
                { text: "of the craft.", italic: true, style: { color: gold } },
              ]}
            />
          </h2>
          <div className="md:col-span-5">
            <p className="display max-w-md text-xl !leading-snug">A curated collection of stories, spaces and experiences across events, brands and creative productions.</p>
            <p className="mt-3 text-xs text-stone">Visuals are AI concept art until real project photos are added.</p>
          </div>
        </div>

        <div role="group" aria-label="Filter work" className="-mx-5 mt-10 flex gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
          {(["All", ...workFilters] as const).map((c) => {
            const active = filter === c;
            const thumb = c === "All" ? null : workFilterThumbs[c as WorkFilter];
            return (
              <Button
                key={c}
                variant="ghost"
                aria-pressed={active}
                onPress={() => setFilter(c)}
                className={`group min-h-12 shrink-0 gap-2.5 rounded-xl border py-1.5 pl-2 pr-4 text-sm transition-all duration-300 ${
                  active
                    ? "border-[#96622a] bg-[#96622a] text-white shadow-[0_14px_30px_-12px_rgb(150_98_42/0.65)]"
                    : "border-ink/15 bg-white/80 text-ink hover:border-[#96622a]/70 hover:bg-white"
                }`}
              >
                {thumb ? (
                  <span
                    aria-hidden
                    className={`relative size-7 shrink-0 overflow-hidden rounded-lg ring-1 transition-all duration-300 ${
                      active ? "ring-white/60" : "ring-ink/15 group-hover:ring-[#96622a]/50"
                    }`}
                  >
                    <Image
                      src={thumb}
                      alt=""
                      fill
                      sizes="28px"
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </span>
                ) : (
                  <span
                    aria-hidden
                    className={`grid size-7 shrink-0 grid-cols-2 gap-[1.5px] overflow-hidden rounded-lg p-[1.5px] ring-1 transition-all duration-300 ${
                      active ? "bg-white/25 ring-white/60" : "bg-ink/10 ring-ink/15 group-hover:ring-[#96622a]/50"
                    }`}
                  >
                    {allMosaicThumbs.map((src) => (
                      <span key={src} className="relative overflow-hidden rounded-[2px]">
                        <Image src={src} alt="" fill sizes="14px" className="object-cover" />
                      </span>
                    ))}
                  </span>
                )}
                <span>{c}</span>
              </Button>
            );
          })}
        </div>

        <motion.ul layout className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          <AnimatePresence mode="popLayout">
            {shown.map((w, i) => (
              <motion.li
                layout
                key={w.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={`relative aspect-[4/3] lg:aspect-auto ${filter === "All" ? mosaic[i] : "lg:col-span-4 lg:h-[19rem]"}`}
              >
                <button
                  type="button"
                  onClick={() => setView({ list: shown, i })}
                  aria-label={`Open ${w.label}: ${w.title}`}
                  className="group absolute inset-0 cursor-pointer overflow-hidden rounded-2xl border-4 border-white bg-[#eadfce] text-left text-white shadow-[0_24px_50px_-30px_rgb(120_70_30/0.55)] outline-offset-4 transition-[border-color,box-shadow] duration-500 hover:border-[#e8c592]/60 hover:shadow-[0_20px_60px_-20px_rgb(201_134_42/0.55)] focus-visible:outline-2 focus-visible:outline-[#e8c592]"
                >
                  <Image
                    src={w.image.src}
                    alt={w.image.alt}
                    fill
                    sizes={i === 0 && filter === "All" ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"}
                    className="object-cover brightness-105 transition duration-[1200ms] ease-out group-hover:scale-[1.07]"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-6">
                    <span>
                      <span className="eyebrow block text-[#ffe0ae]">{w.label}</span>
                      <span className="display mt-2 block text-2xl md:text-3xl">{w.title}</span>
                    </span>
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-[#e8c592]/60 transition group-hover:bg-[#e8c592] group-hover:text-ink">
                      <ArrowUpRight className="size-4" />
                    </span>
                  </span>
                </button>
                <ConceptTag show={w.image.placeholder} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      <div id="gallery" className="relative mt-14">
        <HorizontalGallery
          title={<Lines lines={[<span key="l">The <em style={{ color: gold }}>gallery.</em></span>]} />}
          items={works}
          onOpen={openFromGallery}
        />
      </div>

      <Modal.Backdrop isOpen={!!current} onOpenChange={(o) => !o && setView(null)} className="bg-[#f3e6d4]/90">
        <Modal.Container size="cover">
          <Modal.Dialog aria-label={current ? `${current.title} viewer` : "Project viewer"} className="!rounded-none !bg-paper !p-0 text-ink">
            {view && current && (
              <Modal.Body className="m-0 flex h-full flex-col p-0 text-ink md:flex-row">
                <div className="relative min-h-[50vh] flex-1">
                  {current.video ? (
                    <video src={current.video} controls autoPlay playsInline className="absolute inset-0 size-full object-contain" />
                  ) : (
                    <Image src={current.image.src} alt={current.image.alt} fill sizes="100vw" className="object-contain" />
                  )}
                  <ConceptTag show={current.image.placeholder} className="left-3 top-3" />
                </div>
                <div className="flex flex-col justify-between gap-8 p-6 md:w-80 md:border-l md:border-ink/15">
                  <div>
                    <Button isIconOnly variant="ghost" aria-label="Close viewer" className="float-right text-ink" onPress={() => setView(null)}>
                      <X className="size-5" />
                    </Button>
                    <p className="eyebrow pt-2" style={{ color: gold }}>{current.label}</p>
                    <Modal.Heading className="display mt-6 text-4xl text-ink">{current.title}</Modal.Heading>
                    <p className="mt-4 text-sm leading-relaxed text-stone">
                      {current.description || "Project details, deliverables and credits will appear here once supplied."}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <Button isIconOnly variant="ghost" aria-label="Previous project" className="border border-ink/25 text-ink" onPress={() => step(-1)}>
                      <ChevronLeft className="size-5" />
                    </Button>
                    <p className="eyebrow text-stone">
                      {view.i + 1} / {view.list.length}
                    </p>
                    <Button isIconOnly variant="ghost" aria-label="Next project" className="border border-ink/25 text-ink" onPress={() => step(1)}>
                      <ChevronRight className="size-5" />
                    </Button>
                  </div>
                </div>
              </Modal.Body>
            )}
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </section>
  );
}
