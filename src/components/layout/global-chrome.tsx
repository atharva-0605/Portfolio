"use client";

import * as React from "react";
import { MotionConfig } from "framer-motion";
import { SmoothScrollProvider } from "@/components/layout/smooth-scroll-provider";
import { Preloader } from "@/components/layout/preloader";
import { FloatingNavbar } from "@/components/layout/floating-navbar";
import { CommandPalette } from "@/components/interactive/command-palette";
import { CustomCursor } from "@/components/interactive/custom-cursor";
import { AskApAssistant } from "@/components/interactive/ask-ap-assistant";

export function GlobalChrome({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        <Preloader />
        <FloatingNavbar />
        <CommandPalette />
        <CustomCursor />
        <AskApAssistant />
        {children}
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
