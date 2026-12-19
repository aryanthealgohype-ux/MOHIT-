"use client";

import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { useEffect } from "react";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  // eased wheel scrolling. Touch keeps the phone's own momentum; reduced motion is respected by Lenis.
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      // leave dialogs and the menu drawer to scroll themselves
      prevent: (node) => node.getAttribute("role") === "dialog",
      virtualScroll: () => document.documentElement.style.overflow !== "hidden",
    });
    return () => lenis.destroy();
  }, []);

  // once the page is up, fetch the remaining images so none of them pop in while scrolling
  useEffect(() => {
    const warm = () => document.querySelectorAll<HTMLImageElement>('img[loading="lazy"]').forEach((img) => (img.loading = "eager"));
    let timer = 0;
    const start = () => (timer = window.setTimeout(warm, 600));
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      window.removeEventListener("load", start);
      window.clearTimeout(timer);
    };
  }, []);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
