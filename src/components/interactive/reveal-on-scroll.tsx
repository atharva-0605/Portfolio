"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotionPref } from "@/hooks/use-reduced-motion-pref";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export interface TwoWayRevealProps {
  children: React.ReactNode;
  className?: string;
  y?: number;
  variant?: "fade-up" | "clip" | "scale";
  scrub?: boolean | number;
  start?: string;
  end?: string;
}

/**
 * Reusable two-way GSAP ScrollTrigger reveal.
 * Reverses cleanly when scrolling back up and becomes inert under reduced motion.
 */
export function TwoWayReveal({
  children,
  className,
  y = 28,
  variant = "fade-up",
  scrub = true,
  start = "top 90%",
  end = "top 60%",
}: TwoWayRevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  React.useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      if (variant === "clip") {
        gsap.fromTo(
          el,
          { clipPath: "inset(10% 0% 0% 0% round 1rem)", opacity: 0.72 },
          {
            clipPath: "inset(0% 0% 0% 0% round 1rem)",
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start,
              end,
              scrub,
            },
          },
        );
        return;
      }

      if (variant === "scale") {
        gsap.fromTo(
          el,
          { scale: 0.96, opacity: 0.65, y: y * 0.5 },
          {
            scale: 1,
            opacity: 1,
            y: 0,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start,
              end,
              scrub,
            },
          },
        );
        return;
      }

      gsap.fromTo(
        el,
        { y, opacity: 0.35 },
        {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start,
            end,
            scrub,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [reducedMotion, variant, y, scrub, start, end]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}

export interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  offset?: number;
}

/**
 * Subtle vertical parallax wrapper synchronized with GSAP ScrollTrigger.
 */
export function ParallaxLayer({
  children,
  className,
  offset = 32,
}: ParallaxLayerProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();

  React.useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -offset * 0.5 },
        {
          y: offset * 0.5,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [offset, reducedMotion]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
