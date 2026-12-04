"use client";

import { useEffect } from "react";

/**
 * One IntersectionObserver for every scroll reveal on the page.
 *
 * Previously each block shipped its own framer-motion tree just to fade in,
 * which put ~70 KB of animation runtime in the critical path of the home page.
 * Here a single tiny client component watches `[data-reveal]` and
 * `[data-reveal-group]` and toggles a class; CSS owns the animation.
 *
 * The `reveal-ready` class is added by an inline script in `AppShell` before
 * the first paint, so the "hidden" state never causes a visible flash and,
 * more importantly, never applies when JavaScript is disabled.
 */
const TARGETS = "[data-reveal], [data-reveal-group], .reveal";

export default function RevealEngine() {
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      document.documentElement.classList.remove("reveal-ready");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      },
      // `threshold: 0` with a shrunk root works for blocks taller than the
      // viewport too, where a ratio-based threshold could never be reached.
      { threshold: 0, rootMargin: "0px 0px -12% 0px" }
    );

    const seen = new WeakSet<Element>();

    const observe = (element: Element) => {
      if (seen.has(element)) return;
      seen.add(element);
      observer.observe(element);
    };

    const scan = (root: ParentNode) => {
      root.querySelectorAll(TARGETS).forEach(observe);
      if (root instanceof Element && root.matches(TARGETS)) observe(root);
    };

    scan(document);

    // The App Router swaps whole subtrees on navigation, so new reveal targets
    // appear without a page reload.
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.addedNodes) {
          if (node instanceof Element) scan(node);
        }
      }
    });

    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutations.disconnect();
    };
  }, []);

  return null;
}
