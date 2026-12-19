"use client";

import { useEffect } from "react";

/** Seconds until the lens starts to open. The hero waits this long before animating. Matches the delays in globals.css. */
export const splashSeconds = 2.8;

// Aperture: eight blades around an octagonal hole of radius 100. Scaling the group opens and closes it.
const sides = 8;
const reach = 200_000; // far enough that the blades still cover the screen when scaled almost shut
const corner = (k: number) => [100 * Math.cos((k * 2 * Math.PI) / sides), 100 * Math.sin((k * 2 * Math.PI) / sides)];
const beyond = (k: number) => {
  const [ax, ay] = corner(k);
  const [bx, by] = corner(k + 1);
  const length = Math.hypot(bx - ax, by - ay);
  return [bx + ((bx - ax) / length) * reach, by + ((by - ay) / length) * reach];
};
const blades = Array.from({ length: sides }, (_, k) =>
  [corner(k + 1), beyond(k), beyond(k + 1), corner(k + 2)].map((p) => p.map((n) => n.toFixed(2)).join(",")).join(" "),
);

/**
 * Opening screen: the name on white, then a camera lens opens onto the site.
 * The animation is pure CSS, so it covers the page from the very first paint.
 */
export default function Splash() {
  // hold the page still while the screen is covered
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const release = () => (root.style.overflow = "");
    root.style.overflow = "hidden";
    const timer = window.setTimeout(release, (splashSeconds + 2) * 1000);
    return () => {
      window.clearTimeout(timer);
      release();
    };
  }, []);

  let i = 0;
  return (
    <div aria-hidden className="splash fixed inset-0 z-[100] overflow-hidden text-ink">
      <svg viewBox="-500 -500 1000 1000" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="blade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#fdf8ef" />
            <stop offset="1" stopColor="#f1e3c9" />
          </linearGradient>
        </defs>
        <g className="splash-iris">
          {blades.map((points) => (
            <polygon key={points} points={points} fill="url(#blade)" stroke="#d3ad66" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          ))}
          {/* the lens barrel travels with the opening */}
          <g className="splash-barrel">
          <circle r="104" fill="none" stroke="#b98a3c" strokeWidth="6" vectorEffect="non-scaling-stroke" />
          <circle r="114" fill="none" stroke="#c99a45" strokeWidth="10" strokeDasharray="1 7" vectorEffect="non-scaling-stroke" />
          </g>
        </g>
      </svg>

      <div className="splash-name absolute inset-0 flex flex-col items-center justify-center">
        {/* focus ring behind the name */}
        <svg viewBox="-110 -110 220 220" className="splash-ring absolute size-[min(94vw,88svh)]">
          <circle r="106" fill="none" stroke="#c99a45" strokeWidth="0.35" />
          <circle r="101" fill="none" stroke="#c99a45" strokeWidth="3" strokeDasharray="0.4 4.88" opacity="0.7" />
          <circle r="95" fill="none" stroke="#c99a45" strokeWidth="0.25" />
        </svg>
        <p className="display relative flex flex-wrap justify-center gap-x-[0.28em] px-5 text-[clamp(3rem,9vw,7rem)]">
          {["Mohit", "Anand"].map((word) => (
            <span key={word} className="flex pb-[0.08em]">
              {[...word].map((char, n) => (
                <span key={n} className="splash-letter inline-block" style={{ animationDelay: `${0.2 + i++ * 0.08}s` }}>
                  {char}
                </span>
              ))}
            </span>
          ))}
        </p>
        <p className="splash-sub eyebrow relative mt-4 text-bronze">Creative Studio</p>
        <p className="splash-sub eyebrow absolute bottom-8 !text-[0.55rem] text-stone">♪ Tap anywhere for music</p>
      </div>
    </div>
  );
}
