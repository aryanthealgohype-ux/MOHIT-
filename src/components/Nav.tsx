"use client";

import { Button, Drawer } from "@heroui/react";
import Image from "next/image";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { menu, type MenuLink } from "@/content/menu";

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const [panel, setPanel] = useState<number | null>(null); // which dropdown is open on desktop
  const [hovered, setHovered] = useState(0); // which link's photo the dropdown shows
  const [section, setSection] = useState<number | null>(null); // which group is expanded in the drawer
  useMotionValueEvent(scrollY, "change", (v) => setSolid(v > 40));

  const show = (i: number) => {
    if (i !== panel) setHovered(0);
    setPanel(i);
  };

  // the Work section listens for this and switches its filter
  const pick = (l: MenuLink) => {
    if (l.filter) window.dispatchEvent(new CustomEvent("work-filter", { detail: l.filter }));
  };

  useEffect(() => {
    if (panel === null) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setPanel(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [panel]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  // scroll after the drawer has released its scroll lock
  const go = (l: { href: string }) => {
    const href = l.href;
    setOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView();
      history.replaceState(null, "", href);
    }, 350);
  };

  const current = panel === null ? null : menu[panel];
  const light = solid || !!current;

  return (
    <header
      onMouseLeave={() => setPanel(null)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPanel(null)}
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        light ? "bg-ivory/95 text-ink shadow-[0_8px_30px_-20px_rgb(120_70_30/0.5)] backdrop-blur-md" : "text-ivory"
      }`}
    >
      <motion.div aria-hidden className="absolute inset-x-0 top-0 h-0.5 origin-left bg-champagne" style={{ scaleX: progress }} />
      <div className="mx-auto flex h-[4.5rem] max-w-[1600px] items-center justify-between px-5 md:px-10">
        <a href="#top" className="leading-none" onFocus={() => setPanel(null)}>
          <span className="display block text-2xl">Mohit Anand</span>
          <span className="eyebrow !text-[0.55rem]">Creative Studio</span>
        </a>
        <nav aria-label="Primary" className="hidden h-full items-center gap-1 lg:flex xl:gap-3">
          {menu.map((item, i) => {
            const on = panel === i;
            const here = item.href === active || item.links.some((l) => l.href === active);
            return (
              <a
                key={item.label}
                href={item.href}
                aria-current={here ? "true" : undefined}
                aria-expanded={on}
                aria-controls="nav-panel"
                onMouseEnter={() => show(i)}
                onFocus={() => show(i)}
                onClick={() => setPanel(null)}
                className="eyebrow relative flex h-full items-center gap-1.5 px-2 !tracking-[0.2em] xl:px-3"
              >
                {item.label}
                <ChevronDown aria-hidden className={`size-3 transition-transform duration-300 ${on ? "rotate-180 text-[#c99a45]" : "opacity-60"}`} />
                {(on || (panel === null && here)) && (
                  <motion.span layoutId="nav-line" aria-hidden className="absolute inset-x-2 bottom-3 h-0.5 rounded-full bg-[#c99a45] xl:inset-x-3" />
                )}
              </a>
            );
          })}
        </nav>
        <Button isIconOnly variant="ghost" aria-label="Open menu" className="text-current lg:hidden" onPress={() => setOpen(true)}>
          <Menu className="size-6" />
        </Button>
      </div>

      {/* desktop dropdown */}
      <AnimatePresence>
        {current && (
          <motion.div
            id="nav-panel"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-full hidden border-t border-[#c99a45]/30 bg-[linear-gradient(115deg,#fffdf9,#fbf1e2)] text-ink shadow-[0_40px_60px_-35px_rgb(120_70_30/0.45)] lg:block"
          >
            <div key={current.label} className="mx-auto grid max-h-[calc(100svh-4.5rem)] max-w-[1600px] grid-cols-12 gap-8 overflow-y-auto px-10 py-8">
              <div className="col-span-3 flex flex-col justify-between gap-6 border-r border-ink/10 pr-8">
                <p className="display text-3xl italic !leading-tight xl:text-4xl">{current.blurb}</p>
                <a href={current.href} onClick={() => setPanel(null)} className="eyebrow inline-flex items-center gap-2 text-bronze">
                  Explore {current.label} <ArrowUpRight className="size-4" />
                </a>
              </div>
              <ul className={`col-span-6 grid content-start gap-2 ${current.links.length > 3 ? "grid-cols-2" : "grid-cols-1"}`}>
                {current.links.map((l, n) => (
                  <motion.li key={l.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: n * 0.035 }}>
                    <a
                      href={l.href}
                      onMouseEnter={() => setHovered(n)}
                      onFocus={() => setHovered(n)}
                      onClick={() => {
                        pick(l);
                        setPanel(null);
                      }}
                      className="group flex items-center gap-3 rounded-xl border border-transparent p-2 transition hover:border-[#c99a45]/35 hover:bg-white hover:shadow-[0_14px_30px_-18px_rgb(150_98_42/0.55)]"
                    >
                      <span className="relative size-12 shrink-0 overflow-hidden rounded-lg bg-[#eadfce]">
                        <Image src={l.image} alt="" fill sizes="48px" className="object-cover transition-transform duration-500 group-hover:scale-110" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="display block text-xl !leading-tight">{l.label}</span>
                        <span className="block truncate text-xs text-stone">{l.hint}</span>
                      </span>
                      <ArrowUpRight aria-hidden className="size-4 -translate-x-1 text-bronze opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                    </a>
                  </motion.li>
                ))}
              </ul>
              <div aria-hidden className="relative col-span-3 min-h-52 overflow-hidden rounded-2xl border-4 border-white bg-[#eadfce] shadow-[0_24px_40px_-25px_rgb(120_70_30/0.6)]">
                {current.links.map((l, n) => (
                  <Image
                    key={l.label}
                    src={l.image}
                    alt=""
                    fill
                    sizes="360px"
                    className={`object-cover transition duration-500 ${n === hovered ? "scale-100 opacity-100" : "scale-105 opacity-0"}`}
                  />
                ))}
                <p className="display absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-4 pt-12 text-2xl text-white">
                  {current.links[hovered]?.label}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Drawer.Backdrop isOpen={open} onOpenChange={setOpen}>
        <Drawer.Content placement="right">
          <Drawer.Dialog aria-label="Menu" className="w-full max-w-sm !bg-paper !text-ink">
            <Drawer.Header className="flex-row items-center justify-between">
              <Drawer.Heading className="eyebrow">Menu</Drawer.Heading>
              <Button isIconOnly variant="ghost" aria-label="Close menu" className="text-ink" onPress={() => setOpen(false)}>
                <X className="size-6" />
              </Button>
            </Drawer.Header>
            <Drawer.Body>
              <nav aria-label="Mobile" className="mt-4 flex flex-col">
                {menu.map((item, i) => {
                  const expanded = section === i;
                  return (
                    <div key={item.label} className="border-b border-ink/15">
                      <button
                        type="button"
                        aria-expanded={expanded}
                        onClick={() => setSection(expanded ? null : i)}
                        className="display flex w-full cursor-pointer items-center justify-between py-4 text-left text-3xl text-ink"
                      >
                        {item.label}
                        <ChevronDown aria-hidden className={`size-5 text-bronze transition-transform duration-300 ${expanded ? "rotate-180" : ""}`} />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            {item.links.map((l) => (
                              <li key={l.label}>
                                <a
                                  href={l.href}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    pick(l);
                                    go(l);
                                  }}
                                  className="flex items-center gap-3 py-2 !text-ink"
                                >
                                  <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-[#eadfce]">
                                    <Image src={l.image} alt="" fill sizes="44px" className="object-cover" />
                                  </span>
                                  <span>
                                    <span className="block text-sm font-medium">{l.label}</span>
                                    <span className="block text-xs text-stone">{l.hint}</span>
                                  </span>
                                </a>
                              </li>
                            ))}
                            <li aria-hidden className="h-3" />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </nav>
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </header>
  );
}
