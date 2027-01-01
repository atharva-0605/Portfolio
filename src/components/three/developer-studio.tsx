"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import type { ProjectSlug } from "@/data/projects";
import { useReducedMotionPref } from "@/hooks/use-reduced-motion-pref";
import { useWebGLSupport } from "@/hooks/use-webgl-support";
import { WebGLBoundary } from "@/components/three/webgl-boundary";
import { DeveloperStudioFallback } from "@/components/three/developer-studio-fallback";

const DeveloperStudioScene = dynamic(
  () => import("@/components/three/developer-studio-scene"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div
          aria-hidden="true"
          className="h-44 w-64 rounded-3xl border border-accent/15 bg-gradient-brand-soft opacity-70 blur-xl"
        />
      </div>
    ),
  },
);

export interface DeveloperStudioProps {
  activeProjectSlug: ProjectSlug;
  onSelectProject: (slug: ProjectSlug) => void;
}

/**
 * Dynamically loaded single-canvas 3D AP Developer Studio with:
 * - Offscreen IntersectionObserver pause
 * - Hidden-tab visibility pause
 * - WebGL support & error boundary fallback
 * - Reduced-motion isometric SVG fallback
 */
export function DeveloperStudio({
  activeProjectSlug,
  onSelectProject,
}: DeveloperStudioProps) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotionPref();
  const hasWebGL = useWebGLSupport();
  const [inView, setInView] = React.useState(true);
  const [tabVisible, setTabVisible] = React.useState(true);

  React.useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setInView(entry.isIntersecting);
      },
      { threshold: 0.05 },
    );
    observer.observe(node);

    const handleVisibility = () => {
      setTabVisible(!document.hidden);
    };
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const isAnimating = inView && tabVisible && !reducedMotion;

  const fallback = (
    <DeveloperStudioFallback activeProjectSlug={activeProjectSlug} />
  );

  return (
    <div
      ref={containerRef}
      data-testid="developer-studio-stage"
      data-animating={isAnimating ? "true" : "false"}
      data-mode={!hasWebGL || reducedMotion ? "fallback" : "webgl"}
      className="relative h-full w-full min-w-0 max-w-full overflow-hidden"
    >
      {/* Daylight studio atmospheric glow behind desk */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[84%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(224,242,254,0.86)_0%,rgba(238,242,255,0.48)_48%,rgba(248,250,252,0)_74%)]"
      />

      {!hasWebGL || reducedMotion ? (
        fallback
      ) : (
        <WebGLBoundary fallback={fallback}>
          <DeveloperStudioScene
            activeProjectSlug={activeProjectSlug}
            onSelectProject={onSelectProject}
            isAnimating={isAnimating}
          />
        </WebGLBoundary>
      )}
    </div>
  );
}
