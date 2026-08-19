"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/animation";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  duration?: number;
  delay?: number;
  once?: boolean;
  trigger?: HTMLElement | null;
  ease?: string;
}

function getInitialReducedMotion(): boolean {
  if (typeof window !== "undefined") {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  return false;
}

export function ScrollReveal({
  children,
  className = "",
  direction = "up",
  distance = 30,
  duration = 0.7,
  delay = 0,
  once = true,
  trigger,
  ease = "power3.out",
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getInitialReducedMotion);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const element = elementRef.current;
    const triggerElement = trigger ?? element;
    if (!element || !triggerElement) return;

    if (prefersReducedMotion) {
      gsap.set(element, { opacity: 1, y: 0, x: 0, scale: 1 });
      return;
    }

    const initialProps: Record<string, number> = { opacity: 0, scale: 0.98 };
    switch (direction) {
      case "up":
        initialProps.y = distance;
        break;
      case "down":
        initialProps.y = -distance;
        break;
      case "left":
        initialProps.x = distance;
        break;
      case "right":
        initialProps.x = -distance;
        break;
    }

    gsap.set(element, initialProps);

    const st = ScrollTrigger.create({
      trigger: triggerElement,
      start: "top 88%",
      end: "bottom 12%",
      onEnter: () => {
        gsap.to(element, {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration,
          delay,
          ease,
          overwrite: true,
          clearProps: "all",
        });
      },
      onLeaveBack: once
        ? undefined
        : () => {
            gsap.set(element, initialProps);
          },
      once,
    });

    scrollTriggerRef.current = st;

    return () => {
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
        scrollTriggerRef.current = null;
      }
      gsap.set(element, { opacity: 1, y: 0, x: 0, scale: 1 });
    };
  }, [direction, distance, duration, delay, once, trigger, ease, prefersReducedMotion]);

  return <div ref={elementRef} className={className}>{children}</div>;
}

interface StaggerRevealProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
  duration?: number;
  once?: boolean;
  ease?: string;
}

export function StaggerReveal({
  children,
  className = "",
  stagger = 0.08,
  direction = "up",
  distance = 24,
  duration = 0.55,
  once = true,
  ease = "power3.out",
}: StaggerRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(getInitialReducedMotion);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (prefersReducedMotion) {
      gsap.set(container.children, { opacity: 1, y: 0, x: 0, scale: 1 });
      return;
    }

    const childElements = Array.from(container.children) as HTMLElement[];
    const initialProps: Record<string, number> = { opacity: 0, scale: 0.98 };
    switch (direction) {
      case "up":
        initialProps.y = distance;
        break;
      case "down":
        initialProps.y = -distance;
        break;
      case "left":
        initialProps.x = distance;
        break;
      case "right":
        initialProps.x = -distance;
        break;
    }

    gsap.set(childElements, initialProps);

    const st = ScrollTrigger.create({
      trigger: container,
      start: "top 88%",
      onEnter: () => {
        gsap.to(childElements, {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration,
          stagger,
          ease,
          overwrite: true,
          clearProps: "all",
        });
      },
      onLeaveBack: once
        ? undefined
        : () => {
            gsap.set(childElements, initialProps);
          },
      once,
    });

    scrollTriggerRef.current = st;

    return () => {
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
        scrollTriggerRef.current = null;
      }
      gsap.set(childElements, { opacity: 1, y: 0, x: 0, scale: 1 });
    };
  }, [stagger, direction, distance, duration, once, ease, prefersReducedMotion]);

  return <div ref={containerRef} className={className}>{children}</div>;
}