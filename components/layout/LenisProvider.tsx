"use client";

import { useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import { ScrollTrigger } from "@/lib/animation";
import { usePathname } from "next/navigation";

export function LenisProvider({ children }: Readonly<{ children: React.ReactNode }>) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const isInitializedRef = useRef(false);

  const refreshScrollTrigger = useCallback(() => {
    // Allow time for DOM to stabilize after navigation
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });
    });
  }, []);

  // Refresh ScrollTrigger on route change (after initial mount)
  useEffect(() => {
    if (isInitializedRef.current) {
      refreshScrollTrigger();
    }
  }, [pathname, refreshScrollTrigger]);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      syncTouch: false,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    // Connect Lenis with GSAP ScrollTrigger via scrollerProxy
    ScrollTrigger.scrollerProxy(document.body, {
      scrollTop(value?: number) {
        if (value !== undefined) {
          lenis.scrollTo(value, { immediate: true });
        }
        return lenis.animatedScroll ?? 0;
      },
      getBoundingClientRect() {
        return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight };
      },
      pinType: document.body.style.transform ? "transform" : "fixed",
    });

    // Keep ScrollTrigger in sync with Lenis scroll
    lenis.on("scroll", ScrollTrigger.update);

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Initial refresh after Lenis is initialized
    refreshScrollTrigger();
    isInitializedRef.current = true;

    return () => {
      lenis.off("scroll", ScrollTrigger.update);
      ScrollTrigger.scrollerProxy(document.body);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [refreshScrollTrigger]);

  return <>{children}</>;
}