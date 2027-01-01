"use client";

import * as React from "react";

const emptySubscribe = () => () => {};

function detectWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ??
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false });
    return Boolean(gl);
  } catch {
    return false;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Hydration-safe WebGL availability check.
 * Returns false on SSR and true on the client only if WebGL2/WebGL is available.
 */
export function useWebGLSupport(): boolean {
  return React.useSyncExternalStore(
    emptySubscribe,
    detectWebGL,
    getServerSnapshot,
  );
}
