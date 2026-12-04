"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter, usePathname } from "next/navigation";
import Image from "next/image";
import { scrollToTarget } from "@/lib/scroll";

const CLOSE_MS = 820;
const HOLD_MS = 140;
const OPEN_MS = 800;
const SAFETY_MS = 5000;

type Phase = "idle" | "closing" | "opening";

interface TransitionCtx {
  navigate: (href: string) => void;
  onPageReady: () => void;
}

const Ctx = createContext<TransitionCtx>({
  navigate: () => {},
  onPageReady: () => {},
});

export const usePageTransition = () => useContext(Ctx);

/**
 * Page transition curtain.
 *
 * The animation is driven by CSS through `data-phase`; JavaScript only moves
 * the phase along. That means the curtain can never get stuck mid-animation:
 * if a timer is missed, the next phase change still resolves to a stable
 * transform instead of a half-open overlay.
 */
export default function TransitionProvider({ children }: { children: ReactNode }) {
  const [phase, setPhase] = useState<Phase>("idle");
  const router = useRouter();
  const pathname = usePathname();
  const phaseRef = useRef<Phase>("idle");
  const pathnameRef = useRef(pathname);
  const timerRef = useRef<number | null>(null);
  const safetyRef = useRef<number | null>(null);

  useEffect(() => {
    pathnameRef.current = pathname;
  }, [pathname]);

  const setPhaseSync = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    if (safetyRef.current !== null) window.clearTimeout(safetyRef.current);
    timerRef.current = null;
    safetyRef.current = null;
  }, []);

  const openCurtains = useCallback(() => {
    clearTimers();
    setPhaseSync("opening");
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      if (phaseRef.current === "opening") setPhaseSync("idle");
    }, OPEN_MS);
  }, [clearTimers, setPhaseSync]);

  // New route mounted: reveal it.
  useEffect(() => {
    if (phaseRef.current !== "closing") return;
    openCurtains();
  }, [pathname, openCurtains]);

  const navigate = useCallback(
    (href: string) => {
      if (phaseRef.current === "closing") return;

      const hashIndex = href.indexOf("#");
      const targetPath = hashIndex === -1 ? href : href.slice(0, hashIndex);

      // Same page (e.g. "/#contacto"): no curtain, just move the viewport.
      if (targetPath === pathnameRef.current) {
        router.push(href);
        if (hashIndex !== -1) {
          const id = href.slice(hashIndex + 1);
          if (id) requestAnimationFrame(() => scrollToTarget(id));
        }
        return;
      }

      // Reduced motion: the curtain becomes a 1ms flash (see globals.css), so
      // waiting CLOSE_MS before pushing would just feel like a frozen page.
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        router.push(href);
        return;
      }

      clearTimers();
      setPhaseSync("closing");

      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        router.push(href);

        // If the route never resolves (offline, aborted), never leave the
        // visitor behind a closed curtain.
        safetyRef.current = window.setTimeout(() => {
          safetyRef.current = null;
          if (phaseRef.current === "closing") openCurtains();
        }, SAFETY_MS);
      }, CLOSE_MS + HOLD_MS);
    },
    [clearTimers, openCurtains, router, setPhaseSync]
  );

  const onPageReady = useCallback(() => {}, []);

  // One delegated listener for every `TransitionLink` on the page. The links
  // themselves are plain server-rendered anchors, so no React state is shipped
  // per link and the curtain still applies to all of them.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const target = event.target as Element | null;
      const anchor = target?.closest?.("a") as HTMLAnchorElement | null;
      if (!anchor) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      // Same-page anchors go through the shared scroll layer too, so the
      // smooth engine and the deferred home sections agree on the target.
      // `#main` is the skip link: it must keep native focus behaviour.
      if (href.startsWith("#")) {
        if (href === "#main") return;
        const id = href.slice(1);
        if (!id) return;
        event.preventDefault();
        if (window.location.hash !== href) {
          window.history.pushState(null, "", href);
        }
        scrollToTarget(id);
        return;
      }

      // Only anchors that opted into the curtain get the page transition.
      if (!anchor.hasAttribute("data-transition-link")) return;
      if (!href.startsWith("/")) return;

      event.preventDefault();
      navigate(href);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [navigate]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const ctxValue = useMemo(
    () => ({ navigate, onPageReady }),
    [navigate, onPageReady]
  );

  return (
    <Ctx.Provider value={ctxValue}>
      {children}

      <div className="page-curtain" data-phase={phase} aria-hidden="true">
        <div className="page-curtain__panel page-curtain__panel--top" />
        <div className="page-curtain__panel page-curtain__panel--bottom" />

        <div className="page-curtain__brand">
          {phase !== "idle" && (
            <Image
              src="/brand/logo-sm.png"
              alt=""
              width={120}
              height={133}
              unoptimized
            />
          )}
          <span>UXnicorp</span>
        </div>
      </div>
    </Ctx.Provider>
  );
}
