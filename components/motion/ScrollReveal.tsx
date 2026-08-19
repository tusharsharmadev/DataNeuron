"use client";

import { useEffect, useRef } from "react";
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
}

export function ScrollReveal({
  children,
  className = "",
  direction = "up",
  distance = 40,
  duration = 0.8,
  delay = 0,
  once = true,
  trigger,
}: ScrollRevealProps) {
  const elementRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const prefersReducedMotionRef = useRef(false);

  useEffect(() => {
    const element = elementRef.current;
    const triggerElement = trigger ?? element;
    if (!element || !triggerElement) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    prefersReducedMotionRef.current = prefersReducedMotion;
    if (prefersReducedMotion) {
      gsap.set(element, { opacity: 1, y: 0, x: 0 });
      return;
    }

    const initialProps: Record<string, number> = { opacity: 0 };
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
      start: "top 85%",
      end: "bottom 15%",
      onEnter: () => {
        gsap.to(element, {
          opacity: 1,
          y: 0,
          x: 0,
          duration,
          delay,
          ease: "power3.out",
          overwrite: true,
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
      gsap.set(element, { opacity: 1, y: 0, x: 0 });
    };
  }, [direction, distance, duration, delay, once, trigger]);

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
}

export function StaggerReveal({
  children,
  className = "",
  stagger = 0.1,
  direction = "up",
  distance = 30,
  duration = 0.6,
  once = true,
}: StaggerRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      gsap.set(container.children, { opacity: 1, y: 0, x: 0 });
      return;
    }

    const childElements = Array.from(container.children) as HTMLElement[];
    const initialProps: Record<string, number> = { opacity: 0 };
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
      start: "top 85%",
      onEnter: () => {
        gsap.to(childElements, {
          opacity: 1,
          y: 0,
          x: 0,
          duration,
          stagger,
          ease: "power3.out",
          overwrite: true,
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
      gsap.set(childElements, { opacity: 1, y: 0, x: 0 });
    };
  }, [stagger, direction, distance, duration, once]);

  return <div ref={containerRef} className={className}>{children}</div>;
}