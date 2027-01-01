"use client";

import * as React from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotionPref } from "@/hooks/use-reduced-motion-pref";
import { NAVBAR_SCROLL_OFFSET } from "@/lib/navigation";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollToTarget: (target: string, offset?: number) => void;
  openCommandPalette: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
  commandPaletteOpen: boolean;
}

const SmoothScrollContext =
  React.createContext<SmoothScrollContextValue | null>(null);

export function useGlobalChrome() {
  const ctx = React.useContext(SmoothScrollContext);
  if (!ctx) {
    throw new Error("useGlobalChrome must be used within SmoothScrollProvider");
  }
  return ctx;
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = useReducedMotionPref();
  const lenisRef = React.useRef<Lenis | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = React.useState(false);

  React.useEffect(() => {
    if (reducedMotion) {
      lenisRef.current = null;
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", handleScroll);

    // Single coordinated animation frame loop driven by GSAP ticker
    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [reducedMotion]);

  const scrollToTarget = React.useCallback(
    (target: string, offset: number = NAVBAR_SCROLL_OFFSET) => {
      const id = target.startsWith("#") ? target.slice(1) : target;
      const el = document.getElementById(id);

      if (!el) return;

      if (lenisRef.current && !reducedMotion) {
        lenisRef.current.scrollTo(el, { offset, duration: 0.9 });
      } else {
        const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY + offset);
        window.scrollTo({
          top: y,
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }

      if (window.history?.replaceState) {
        window.history.replaceState(null, "", `#${id}`);
      }
    },
    [reducedMotion],
  );

  const openCommandPalette = React.useCallback(() => {
    setCommandPaletteOpen(true);
  }, []);

  const value = React.useMemo<SmoothScrollContextValue>(
    () => ({
      scrollToTarget,
      openCommandPalette,
      setCommandPaletteOpen,
      commandPaletteOpen,
    }),
    [scrollToTarget, openCommandPalette, commandPaletteOpen],
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
