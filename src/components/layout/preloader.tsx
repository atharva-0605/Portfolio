"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotionPref } from "@/hooks/use-reduced-motion-pref";
import { MOTION_EASE } from "@/lib/motion";

const SESSION_KEY = "ap_portfolio_intro_seen";
const INTRO_DURATION_MS = 1150;
const FAILSAFE_TIMEOUT_MS = 1700;

const emptySubscribe = () => () => {};

function getIntroEligibleSnapshot(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) !== "1";
  } catch {
    return false;
  }
}

function getIntroServerSnapshot(): boolean {
  return false;
}

/**
 * Light-theme AP-branded intro curtain.
 * Runs at most once per browser session, respects prefers-reduced-motion,
 * can be dismissed immediately, and never blocks content beyond its failsafe.
 */
export function Preloader() {
  const reducedMotion = useReducedMotionPref();
  const isFirstSessionView = React.useSyncExternalStore(
    emptySubscribe,
    getIntroEligibleSnapshot,
    getIntroServerSnapshot,
  );
  const [dismissed, setDismissed] = React.useState(false);
  const [progress, setProgress] = React.useState(0);

  const visible = !reducedMotion && isFirstSessionView && !dismissed;

  const dismiss = React.useCallback(() => {
    setDismissed(true);
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted browsing modes
    }
  }, []);

  React.useEffect(() => {
    if (!visible) return;

    const start = performance.now();
    let frameId = 0;
    let completeDelayId = 0;

    const step = (now: number) => {
      const elapsed = now - start;
      const ratio = Math.min(1, elapsed / INTRO_DURATION_MS);
      // Smooth cubic ease-out for honest intro animation timing
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = window.requestAnimationFrame(step);
      } else {
        completeDelayId = window.setTimeout(dismiss, 140);
      }
    };

    frameId = window.requestAnimationFrame(step);
    const failsafeId = window.setTimeout(dismiss, FAILSAFE_TIMEOUT_MS);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(completeDelayId);
      window.clearTimeout(failsafeId);
    };
  }, [visible, dismiss]);

  React.useEffect(() => {
    if (!visible) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        dismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible, dismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="false"
          aria-label="Portfolio intro animation"
          initial={{ y: 0, opacity: 1 }}
          exit={{
            y: "-100%",
            opacity: 0.98,
            transition: { duration: 0.52, ease: MOTION_EASE },
          }}
          onClick={dismiss}
          className="fixed inset-0 z-[90] flex cursor-pointer flex-col items-center justify-center bg-background select-none"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-ambient-wash"
          />

          <div className="relative flex flex-col items-center gap-6 px-6 text-center">
            {/* AP Monogram Assembly */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: MOTION_EASE }}
              className="relative flex h-20 w-20 items-center justify-center rounded-2xl border border-accent/20 bg-surface shadow-[var(--shadow-lift)]"
            >
              <svg
                viewBox="0 0 64 64"
                className="h-12 w-12"
                fill="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M12 46L22 18L32 46M16 37H28"
                  stroke="#4F46E5"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.65, ease: MOTION_EASE }}
                />
                <motion.path
                  d="M37 46V18H45C50 18 53 21 53 26C53 31 50 34 45 34H37"
                  stroke="#8B5CF6"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.12,
                    ease: MOTION_EASE,
                  }}
                />
              </svg>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14, ease: MOTION_EASE }}
              className="space-y-1.5"
            >
              <p className="font-display text-lg font-semibold tracking-tight text-ink">
                Atharva Pawar
              </p>
              <p className="font-mono-meta text-[11px] uppercase text-ink-muted">
                AP — Intelligent Systems
              </p>
            </motion.div>

            {/* Honest intro sequence progress bar */}
            <div className="w-48 space-y-2">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-border">
                <div
                  className="h-full bg-gradient-brand transition-[width] duration-75 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] text-ink-subtle">
                <span>Opening portfolio</span>
                <span>{progress}%</span>
              </div>
            </div>

            <button
              type="button"
              onClick={dismiss}
              className="mt-2 font-mono text-[11px] text-ink-subtle transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Skip intro
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
