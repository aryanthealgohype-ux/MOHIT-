"use client";

import { Button, Modal } from "@heroui/react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Play, X } from "lucide-react";
import { useEffect, useState } from "react";
import { photos, showreel } from "@/content/profile";
import FoldText from "./FoldText";
import { PlaceholderTag, Reveal, SectionLabel } from "./ui";

const reel = [photos.intro, photos.stories, photos.vision, photos.hero, photos.industries];

/** Plays the real showreel when set; until then a clearly labelled slideshow of placeholders. */
function Reel() {
  const [i, setI] = useState(0);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (showreel) return;
    const t = setInterval(() => setI((n) => (n + 1) % reel.length), 2800);
    return () => clearInterval(t);
  }, []);

  if (showreel) return <video src={showreel} controls autoPlay playsInline className="size-full object-contain" />;
  return (
    <>
      <AnimatePresence>
        <motion.div key={i} className="absolute inset-0" initial={{ opacity: 0, scale: reduce ? 1 : 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ opacity: { duration: 0.9 }, scale: { duration: 3.6 } }}>
          <Image src={reel[i].src} alt={reel[i].alt} fill sizes="90vw" className="object-cover" />
        </motion.div>
      </AnimatePresence>
      <p className="eyebrow absolute bottom-4 left-4 z-10 bg-ink/75 px-3 py-2 text-ivory">Placeholder reel · stock photos · showreel to be added</p>
    </>
  );
}

export default function Intro() {
  const [open, setOpen] = useState(false);

  return (
    <section id="about" className="relative overflow-hidden bg-[radial-gradient(90%_80%_at_70%_30%,#fbf7f0,#f2eadf)] pb-24 pt-16 md:pb-32 md:pt-20">
      <Image aria-hidden alt="" src="/images/intro-mountain.jpg" width={165} height={330} className="pointer-events-none absolute right-0 top-[30%] hidden w-[11vw] max-w-52 [mask-image:radial-gradient(100%_60%_at_100%_50%,black_40%,transparent_95%)] lg:block" />
      <div aria-hidden className="pointer-events-none absolute bottom-0 left-0 w-full max-w-4xl [mask-image:linear-gradient(to_right,black_70%,transparent),linear-gradient(to_bottom,transparent,black_30%)] [mask-composite:intersect]">
        <Image alt="" src="/images/intro-film.jpg" width={900} height={156} className="h-auto w-full" />
      </div>

      <div className="relative mx-auto grid max-w-[1500px] items-start gap-16 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionLabel n="01">Introduction</SectionLabel>
          <h2 className="display text-[12.5vw] sm:text-6xl md:text-8xl lg:text-[min(6.4vw,6.5rem)]">
            <FoldText
              loopDelay={1.4}
              lines={[
                "Every frame",
                "has a story.",
                { text: "Every space has", italic: true, className: "text-[#a47830]" },
                { text: "an experience.", italic: true, className: "text-[#a47830]" },
              ]}
            />
          </h2>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            <Reveal className="md:border-r md:border-ink/15 md:pr-8">
              <p className="display text-2xl !leading-snug">
                Mohit Anand is a creative professional working across visual storytelling, photography, cinematography, event production and graphic design.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="text-sm leading-7 text-ink/75">
                Driven by a passion for creating immersive visual experiences, he turns ideas into powerful stories, blending creativity, technology
                and on-ground execution to bring brands and events to life.
              </p>
            </Reveal>
          </div>
          <a href="#work" className="eyebrow group mt-12 inline-flex min-h-11 items-center gap-4 border-b border-[#a47830]">
            Explore more <ArrowRight className="size-5 text-[#a47830] transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="relative mx-auto w-full max-w-xl pb-24 lg:col-span-6 lg:pr-6">
          <div aria-hidden className="absolute -left-10 top-10 h-3/4 w-1/2 border border-[#a47830]/35" />
          <div aria-hidden className="absolute -right-8 bottom-8 h-1/4 w-1/2 border border-[#a47830]/35" />
          <Reveal>
            <figure className="relative ml-auto w-[92%] bg-white p-2 shadow-[0_30px_60px_-25px_rgb(60_40_10/0.45)] md:p-3">
              <div className="group relative aspect-[562/636] overflow-hidden">
                <Image src="/images/intro-on-field.jpg" alt="Portrait of Mohit, on field behind the lens: silhouette of a cinematographer with a cinema camera at sunset" fill sizes="(max-width: 1024px) 90vw, 40vw" className="object-cover transition-transform duration-[1600ms] group-hover:scale-105" />
              </div>
            </figure>
          </Reveal>
          <Reveal delay={0.25} className="absolute bottom-0 left-0 w-[72%] sm:w-[64%] lg:-left-16">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Play the showreel"
              className="group relative block aspect-[360/212] w-full cursor-pointer overflow-hidden rounded-xl border-4 border-white shadow-2xl"
            >
              <Image src={photos.intro.src} alt="" fill sizes="(max-width: 1024px) 60vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
              <span className="eyebrow absolute right-2 top-2 whitespace-nowrap bg-ink/80 px-2 py-1 !text-[0.5rem] !tracking-[0.1em] text-ivory sm:px-3 sm:py-1.5 sm:!text-[0.55rem] sm:!tracking-[0.2em]">Production / Events / Creative</span>
              <span className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-ink/50 text-white transition group-hover:scale-110 group-hover:bg-[#a47830]">
                <Play className="ml-1 size-6 fill-current" />
              </span>
              {photos.intro.placeholder && <PlaceholderTag className="bottom-2 left-2 whitespace-nowrap max-sm:!px-2 max-sm:!text-[0.5rem] max-sm:!tracking-[0.1em]" />}
            </button>
          </Reveal>
        </div>
      </div>

      <Modal.Backdrop isOpen={open} onOpenChange={setOpen} className="bg-[#f3e6d4]/90">
        <Modal.Container size="lg">
          <Modal.Dialog aria-label="Showreel" className="!w-[min(92vw,1100px)] !max-w-none !rounded-none !bg-paper !p-2 text-ink">
            <div className="flex justify-end">
              <Button isIconOnly variant="ghost" aria-label="Close showreel" className="text-ink" onPress={() => setOpen(false)}>
                <X className="size-5" />
              </Button>
            </div>
            <div className="relative aspect-video overflow-hidden">{open && <Reel />}</div>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </section>
  );
}
