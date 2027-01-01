"use client";

import * as React from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/use-reduced-motion-pref";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], [data-cursor="interactive"], summary';
const NATIVE_CURSOR_SELECTOR =
  'input, textarea, select, [contenteditable="true"], [data-cursor="native"]';
const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(callback: () => void) {
  const mq = window.matchMedia(FINE_POINTER_QUERY);
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getFinePointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

/**
 * Refined light-theme custom cursor for desktop fine pointers only.
 * Never intercepts clicks/selection, preserves native cursors in text fields,
 * and disables itself automatically on touch devices or reduced motion.
 */
export function CustomCursor() {
  const reducedMotion = useReducedMotionPref();
  const hasFinePointer = React.useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot,
  );
  const enabled = !reducedMotion && hasFinePointer;

  const [visible, setVisible] = React.useState(false);
  const [hovered, setHovered] = React.useState(false);
  const [pressed, setPressed] = React.useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 });

  React.useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);

      const target = event.target as HTMLElement | null;
      const useNative = Boolean(target?.closest(NATIVE_CURSOR_SELECTOR));
      if (useNative) {
        setVisible(false);
        setHovered(false);
        return;
      }

      setVisible(true);
      setHovered(Boolean(target?.closest(INTERACTIVE_SELECTOR)));
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => {
      setVisible(false);
      setHovered(false);
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown, { passive: true });
    window.addEventListener("pointerup", handleUp, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] hidden md:block"
    >
      {/* Smooth trailing ring */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.85 : hovered ? 1.55 : 1,
          borderColor: hovered
            ? "rgba(79, 70, 229, 0.55)"
            : "rgba(15, 23, 42, 0.22)",
          backgroundColor: hovered
            ? "rgba(79, 70, 229, 0.08)"
            : "rgba(255, 255, 255, 0)",
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="fixed top-0 left-0 h-8 w-8 rounded-full border"
      />
      {/* Crisp accent dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.7 : hovered ? 0.65 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 h-1.5 w-1.5 rounded-full bg-accent"
      />
    </div>
  );
}
