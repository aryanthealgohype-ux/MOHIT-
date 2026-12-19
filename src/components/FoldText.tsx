"use client";

import { motion, useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, type CSSProperties } from "react";

export type FoldLine =
  | string
  | {
      text: string;
      italic?: boolean;
      className?: string;
      style?: CSSProperties;
    };

export type FoldTextProps = {
  /** Single-string text (newlines split into lines). Optional when `lines` is passed. */
  text?: string;
  /** Structured multi-line input supporting per-line styling (e.g. italic accent lines). */
  lines?: FoldLine[];
  foldStyle?: "paper" | "clean";
  splitBy?: "char" | "word";
  hinge?: "top" | "bottom" | "left" | "right";
  trigger?: "mount" | "inView";
  foldAngle?: number;
  duration?: number;
  stagger?: number;
  staggerFrom?: "start" | "end" | "center";
  ease?: "power3.out" | "power2.out" | "expo.out";
  /** Optional periodic gentle paper-ripple interval in seconds (0 = play on entrance + hover only). */
  loopDelay?: number;
  hoverRefold?: boolean;
  refoldRadius?: number;
  refoldAngle?: number;
  perspective?: number;
  creaseShading?: number;
  fontSize?: number | string;
  fontWeight?: number | string;
  className?: string;
};

const easeCurves = {
  "power3.out": [0.215, 0.61, 0.355, 1] as const,
  "power2.out": [0.25, 0.46, 0.45, 0.94] as const,
  "expo.out": [0.16, 1, 0.3, 1] as const,
};

const origins = {
  top: "50% 0%",
  bottom: "50% 100%",
  left: "0% 50%",
  right: "100% 50%",
};

type NormLine = {
  text: string;
  italic?: boolean;
  className?: string;
  style?: CSSProperties;
};

function normalizeLines(text?: string, lines?: FoldLine[]): NormLine[] {
  if (lines && lines.length > 0) {
    return lines.map((l) => (typeof l === "string" ? { text: l } : l));
  }
  if (text) {
    return text.split("\n").map((t) => ({ text: t }));
  }
  return [];
}

/**
 * 3D paper-fold heading reveal with crease shading and magnetic pointer refolding.
 */
export default function FoldText({
  text,
  lines,
  foldStyle = "paper",
  splitBy = "char",
  hinge = "top",
  trigger = "inView",
  foldAngle = 92,
  duration = 0.65,
  stagger = 0.045,
  staggerFrom = "start",
  ease = "power3.out",
  loopDelay = 0,
  hoverRefold = true,
  refoldRadius = 140,
  refoldAngle = 45,
  perspective = 700,
  creaseShading = 0.55,
  fontSize,
  fontWeight,
  className = "",
}: FoldTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);
  const charRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const currentAngles = useRef<number[]>([]);
  const pointerPos = useRef<{ x: number; y: number } | null>(null);
  const rafId = useRef<number | null>(null);
  const touchWaveUntil = useRef<number>(0);

  const reduce = useReducedMotion();
  const inViewOnce = useInView(containerRef, { once: true, amount: 0.2 });
  const isVisible = useInView(containerRef, { amount: 0.1 });
  const active = trigger === "mount" || inViewOnce;

  const normLines = useMemo(() => normalizeLines(text, lines), [text, lines]);
  const fullText = useMemo(() => normLines.map((l) => l.text).join(" "), [normLines]);

  const tokenData = useMemo(() => {
    let index = 0;
    const mapped = normLines.map((line) => {
      const words = line.text.split(" ");
      const wordEntries = words.map((word) => {
        const units = splitBy === "word" ? [word] : [...word];
        const unitEntries = units.map((unit) => {
          const i = index++;
          return { unit, index: i };
        });
        return unitEntries;
      });
      return { ...line, words: wordEntries };
    });
    return { lines: mapped, total: index };
  }, [normLines, splitBy]);

  const getDelay = useCallback(
    (idx: number) => {
      const n = tokenData.total;
      if (n <= 1) return 0;
      if (staggerFrom === "end") return (n - 1 - idx) * stagger;
      if (staggerFrom === "center") return Math.abs(idx - (n - 1) / 2) * stagger;
      return idx * stagger;
    },
    [tokenData.total, staggerFrom, stagger],
  );

  const runRefoldFrame = useCallback(function step() {
    const els = charRefs.current;
    const ptr = pointerPos.current;
    const now = performance.now();
    const waveActive = now < touchWaveUntil.current;
    let needsMore = false;

    for (let i = 0; i < tokenData.total; i++) {
      const el = els[i];
      if (!el) continue;

      let target = 0;

      if (ptr && hoverRefold) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dist = Math.hypot(ptr.x - cx, ptr.y - cy);
        if (dist < refoldRadius) {
          const falloff = 0.5 * (1 + Math.cos((Math.PI * dist) / refoldRadius));
          target = -refoldAngle * falloff;
        }
      } else if (waveActive) {
        const progress = 1 - (touchWaveUntil.current - now) / 850;
        const center = progress * tokenData.total;
        const d = Math.abs(i - center);
        if (d < 4) {
          const falloff = 0.5 * (1 + Math.cos((Math.PI * d) / 4));
          target = -refoldAngle * 0.55 * falloff;
        }
        needsMore = true;
      }

      const prev = currentAngles.current[i] ?? 0;
      const next = prev + (target - prev) * 0.28;
      const settled = Math.abs(next - target) < 0.16 && Math.abs(target) < 0.16;
      const angle = settled ? 0 : next;
      currentAngles.current[i] = angle;

      if (!settled) needsMore = true;

      if (angle === 0) {
        el.style.transform = "";
        el.style.filter = "";
      } else {
        const isX = hinge === "top" || hinge === "bottom";
        const rotVal = hinge === "bottom" || hinge === "right" ? -angle : angle;
        el.style.transform = isX
          ? `perspective(${perspective}px) rotateX(${rotVal.toFixed(2)}deg)`
          : `perspective(${perspective}px) rotateY(${rotVal.toFixed(2)}deg)`;
        if (foldStyle === "paper" && creaseShading > 0) {
          const shade = Math.min(1, Math.abs(angle) / Math.max(1, refoldAngle)) * creaseShading * 0.7;
          el.style.filter = `brightness(${(1 - shade).toFixed(3)})`;
        }
      }
    }

    if (needsMore || ptr) {
      rafId.current = requestAnimationFrame(step);
    } else {
      rafId.current = null;
    }
  }, [creaseShading, foldStyle, hinge, hoverRefold, perspective, refoldAngle, refoldRadius, tokenData.total]);

  const scheduleFrame = useCallback(() => {
    if (rafId.current === null && !reduce) {
      rafId.current = requestAnimationFrame(runRefoldFrame);
    }
  }, [reduce, runRefoldFrame]);

  useEffect(() => {
    return () => {
      if (rafId.current !== null) cancelAnimationFrame(rafId.current);
    };
  }, []);

  useEffect(() => {
    if (!loopDelay || loopDelay <= 0 || reduce || !active || !isVisible) return;
    const id = window.setInterval(() => {
      if (pointerPos.current) return;
      touchWaveUntil.current = performance.now() + 850;
      scheduleFrame();
    }, (duration + tokenData.total * stagger + loopDelay) * 1000);
    return () => window.clearInterval(id);
  }, [active, duration, isVisible, loopDelay, reduce, scheduleFrame, stagger, tokenData.total]);

  const customStyle: CSSProperties = {
    ...(fontSize !== undefined ? { fontSize: typeof fontSize === "number" ? `${fontSize}px` : fontSize } : {}),
    ...(fontWeight !== undefined ? { fontWeight } : {}),
  };

  if (reduce) {
    return (
      <span className={`block ${className}`} style={customStyle}>
        {normLines.map((line, li) => (
          <span key={li} className={`block ${line.className ?? ""}`} style={line.style}>
            {line.italic ? <em>{line.text}</em> : line.text}
          </span>
        ))}
      </span>
    );
  }

  const isHorizontal = hinge === "top" || hinge === "bottom";
  const initialAngle = hinge === "bottom" || hinge === "right" ? foldAngle : -foldAngle;
  const origin = origins[hinge];
  const curve = easeCurves[ease];
  const startBrightness = foldStyle === "paper" ? Math.max(0.2, 1 - creaseShading) : 1;

  return (
    <span
      ref={containerRef}
      className={`block select-none ${className}`}
      style={customStyle}
      onPointerMove={(e) => {
        if (!hoverRefold || e.pointerType === "touch") return;
        pointerPos.current = { x: e.clientX, y: e.clientY };
        scheduleFrame();
      }}
      onPointerLeave={() => {
        pointerPos.current = null;
        scheduleFrame();
      }}
      onClick={(e) => {
        if (!hoverRefold) return;
        if (e.detail === 0 || window.matchMedia("(pointer: coarse)").matches) {
          touchWaveUntil.current = performance.now() + 750;
          scheduleFrame();
        }
      }}
    >
      <span className="sr-only">{fullText}</span>
      {tokenData.lines.map((line, li) => (
        <span
          key={li}
          aria-hidden
          className={`block ${line.italic ? "italic" : ""} ${line.className ?? ""}`}
          style={{ perspective: `${perspective}px`, ...line.style }}
        >
          {line.words.map((wordUnits, wi) => (
            <span key={wi} className="inline-block whitespace-nowrap">
              {wordUnits.map(({ unit, index }) => {
                const inner = (
                  <motion.span
                    data-reveal
                    className="inline-block"
                    style={{ transformOrigin: origin, willChange: "transform, opacity, filter" }}
                    initial={
                      isHorizontal
                        ? { rotateX: initialAngle, opacity: 0, filter: `brightness(${startBrightness})` }
                        : { rotateY: initialAngle, opacity: 0, filter: `brightness(${startBrightness})` }
                    }
                    animate={
                      active
                        ? isHorizontal
                          ? { rotateX: 0, opacity: 1, filter: "brightness(1)" }
                          : { rotateY: 0, opacity: 1, filter: "brightness(1)" }
                        : undefined
                    }
                    transition={{
                      duration,
                      delay: getDelay(index),
                      ease: curve,
                    }}
                  >
                    {unit}
                  </motion.span>
                );

                return (
                  <span
                    key={index}
                    ref={(el) => {
                      charRefs.current[index] = el;
                    }}
                    className="inline-block"
                    style={{ transformOrigin: origin, transformStyle: "preserve-3d" }}
                  >
                    {inner}
                  </span>
                );
              })}
              {wi < line.words.length - 1 && <span>{"\u00A0"}</span>}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}
