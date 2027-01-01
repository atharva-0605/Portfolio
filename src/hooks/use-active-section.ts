"use client";

import * as React from "react";

/**
 * Tracks the currently active section ID using IntersectionObserver.
 * Falls back cleanly to the first section ID on initial render.
 */
export function useActiveSection(sectionIds: readonly string[]): string {
  const [activeId, setActiveId] = React.useState<string>(sectionIds[0] ?? "");

  React.useEffect(() => {
    if (sectionIds.length === 0) return;

    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const visibleRatios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visibleRatios.set(id, entry.intersectionRatio);
          } else {
            visibleRatios.delete(id);
          }
        }

        if (visibleRatios.size > 0) {
          let bestId = "";
          let bestRatio = -1;
          for (const [id, ratio] of visibleRatios.entries()) {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          }
          if (bestId) setActiveId(bestId);
          return;
        }

        // Near bottom of document, keep final section active.
        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 48;
        if (nearBottom) {
          setActiveId(sectionIds[sectionIds.length - 1]);
          return;
        }

        // Otherwise choose the last section whose top passed above the probe line.
        const probeY = window.innerHeight * 0.3;
        let current = sectionIds[0];
        for (const el of elements) {
          if (el.getBoundingClientRect().top <= probeY) {
            current = el.id;
          }
        }
        setActiveId(current);
      },
      {
        rootMargin: "-18% 0px -45% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    const handleScroll = () => {
      if (window.scrollY < 48) {
        setActiveId(sectionIds[0]);
      } else if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 36
      ) {
        setActiveId(sectionIds[sectionIds.length - 1]);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, [sectionIds]);

  return activeId;
}
