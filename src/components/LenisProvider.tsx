"use client";

import "lenis/dist/lenis.css";
import type Lenis from "lenis";
import { createContext, useContext, useEffect, type ReactNode } from "react";
import { scrollToTarget, setScrollInstance, setScrollKick } from "@/lib/scroll";

type SmoothScrollApi = {
  /** Scrolls through the shared layer (Lenis when available, native otherwise). */
  scrollTo: typeof scrollToTarget;
};

const SMOOTH_SCROLL_API: SmoothScrollApi = { scrollTo: scrollToTarget };

const SmoothScrollCtx = createContext<SmoothScrollApi>(SMOOTH_SCROLL_API);

export const useSmoothScroll = () => useContext(SmoothScrollCtx);

/**
 * Lenis only runs where it feels right: desktop with a precise pointer and
 * no `prefers-reduced-motion`. Touch devices keep native momentum scrolling,
 * which is already smooth and does not fight the OS.
 *
 * The engine is imported dynamically: mobile and reduced-motion visitors never
 * download it at all, and desktop starts fetching it in parallel with
 * hydration instead of blocking the first paint.
 */
const DESKTOP_QUERY = "(min-width: 1024px) and (hover: hover) and (pointer: fine)";
const REDUCED_QUERY = "(prefers-reduced-motion: reduce)";
const INTRO_DONE_EVENT = "uxn:intro-done";

// Start fetching the engine as soon as this module is evaluated on a device
// that will use it, in parallel with hydration. It is still a dynamic import:
// mobile and reduced-motion visitors never download it. This narrows the
// window where the very first wheel gesture would still be native.
const LENIS_MODULE =
  typeof window !== "undefined" &&
  window.matchMedia(DESKTOP_QUERY).matches &&
  !window.matchMedia(REDUCED_QUERY).matches
    ? import("lenis")
    : null;

export default function LenisProvider({ children }: { children: ReactNode }) {
  useEffect(() => {
    const desktop = window.matchMedia(DESKTOP_QUERY);
    const reduced = window.matchMedia(REDUCED_QUERY);
    if (!desktop.matches || reduced.matches) return;

    let cancelled = false;
    let lenis: Lenis | null = null;
    let rafId = 0;
    let running = false;
    let idleFrames = 0;
    let warmFrame = true;
    let clock = 0;
    let lastFrameTime = 0;

    // rAF is on demand: it only runs while there is momentum to advance, so an
    // idle page costs zero frames per second.
    //
    // Lenis derives its easing step from the difference between consecutive
    // `raf` timestamps. When this loop parks and later resumes, that difference
    // is the whole pause, so the first frame would advance the animation to the
    // end and snap to the target — the "native scroll, then a jolt" feeling.
    // A synthetic clock that advances one normal frame on resume keeps the
    // animation exactly where it left off. Frames that run normally keep their
    // real cadence, so high-refresh displays stay unaffected.
    const loop = (time: number) => {
      if (!lenis) return;
      const rawDelta = warmFrame || !lastFrameTime ? 1000 / 60 : time - lastFrameTime;
      const delta = Math.min(rawDelta, 1000 / 30);
      warmFrame = false;
      lastFrameTime = time;
      clock += delta;
      lenis.raf(clock);
      idleFrames = lenis.isScrolling === false ? idleFrames + 1 : 0;

      if (idleFrames < 2) {
        rafId = requestAnimationFrame(loop);
      } else {
        running = false;
        rafId = 0;
      }
    };

    const kick = () => {
      if (running || !lenis) return;
      running = true;
      idleFrames = 0;
      warmFrame = true;
      rafId = requestAnimationFrame(loop);
    };

    const onIntroDone = () => lenis?.start();

    const onVisibility = () => {
      if (!lenis) return;
      if (document.hidden) {
        if (rafId) cancelAnimationFrame(rafId);
        rafId = 0;
        running = false;
        return;
      }
      if (lenis.isScrolling !== false) kick();
    };

    const setup = async () => {
      const lenisModule = await (LENIS_MODULE ?? import("lenis")).catch(() => null);
      // If the engine cannot load, the page keeps its native scrolling.
      if (!lenisModule || cancelled) return;
      const LenisCtor = lenisModule.default;

      lenis = new LenisCtor({
        autoRaf: false,
        duration: 1.05,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
      });

      setScrollInstance(lenis);

      // The home intro locks the page before React exists (inline script in the
      // shell), so the engine has to honour that lock when it boots.
      const introRunning =
        document.documentElement.dataset.intro === "show" ||
        document.documentElement.classList.contains("intro-lock");

      if (introRunning) lenis.stop();

      window.addEventListener(INTRO_DONE_EVENT, onIntroDone);
      document.addEventListener("visibilitychange", onVisibility);
      setScrollKick(kick);
      lenis.on("virtual-scroll", kick);
    };

    void setup();

    return () => {
      cancelled = true;
      window.removeEventListener(INTRO_DONE_EVENT, onIntroDone);
      document.removeEventListener("visibilitychange", onVisibility);
      if (rafId) cancelAnimationFrame(rafId);
      setScrollKick(null);
      setScrollInstance(null);
      if (lenis) {
        lenis.off("virtual-scroll", kick);
        lenis.destroy();
      }
    };
  }, []);

  return (
    <SmoothScrollCtx.Provider value={SMOOTH_SCROLL_API}>
      {children}
    </SmoothScrollCtx.Provider>
  );
}
