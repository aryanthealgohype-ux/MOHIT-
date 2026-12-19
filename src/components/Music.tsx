"use client";

import { useEffect, useRef, useState } from "react";

/** Swap public/audio/theme.mp3 to change the song. */
const track = "/audio/theme.mp3";
const volume = 0.45;

/**
 * Background music with an on/off button. Browsers only allow sound after the visitor
 * has touched the page, so if autoplay is refused it starts on the first tap or key press.
 */
export default function Music() {
  const audio = useRef<HTMLAudioElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = audio.current;
    if (!el || localStorage.getItem("music") === "off") return;
    el.volume = volume;
    const events = ["pointerup", "keydown", "touchend"] as const;
    const stop = () => events.forEach((e) => window.removeEventListener(e, onGesture, true));
    function onGesture(e: Event) {
      // the button handles itself
      if (button.current?.contains(e.target as Node)) return;
      el!.play().then(stop, () => {});
    }
    el.play().catch(() => events.forEach((e) => window.addEventListener(e, onGesture, true)));
    // once it has played, never restart it behind the visitor's back
    el.addEventListener("play", stop, { once: true });
    return () => {
      stop();
      el.removeEventListener("play", stop);
    };
  }, []);

  const toggle = () => {
    const el = audio.current;
    if (!el) return;
    if (el.paused) {
      el.volume = volume;
      localStorage.setItem("music", "on");
      el.play().catch(() => {});
    } else {
      localStorage.setItem("music", "off");
      el.pause();
    }
  };

  return (
    <>
      <audio ref={audio} src={track} loop preload="auto" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button
        ref={button}
        type="button"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Turn music off" : "Turn music on"}
        className="fixed bottom-5 right-5 z-40 flex h-12 min-w-12 cursor-pointer items-center justify-center gap-3 rounded-full border border-[#c99a45]/60 bg-paper/95 px-4 text-ink shadow-[0_14px_30px_-14px_rgb(120_70_30/0.7)] backdrop-blur transition-transform hover:scale-105"
      >
        <span aria-hidden className="flex h-4 items-end gap-[3px]">
          {[0, 0.3, 0.15, 0.45].map((delay) => (
            <span key={delay} className={`w-[3px] origin-bottom rounded-full bg-[#96622a] ${playing ? "eq-bar h-full" : "h-1"}`} style={{ animationDelay: `-${delay}s` }} />
          ))}
        </span>
        <span className="eyebrow hidden !text-[0.6rem] sm:inline">{playing ? "Music on" : "Play music"}</span>
      </button>
    </>
  );
}
