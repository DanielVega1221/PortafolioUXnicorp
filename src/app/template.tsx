"use client";

import { useEffect } from "react";
import { usePageTransition } from "@/components/TransitionProvider";
import { scrollToTarget } from "@/lib/scroll";

export default function Template({ children }: { children: React.ReactNode }) {
  const { onPageReady } = usePageTransition();

  useEffect(() => {
    onPageReady();
    const scrollTo = sessionStorage.getItem('uxn-scroll-to');
    if (scrollTo) {
      sessionStorage.removeItem('uxn-scroll-to');
      scrollToTarget(scrollTo, { immediate: true });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <>{children}</>;
}
