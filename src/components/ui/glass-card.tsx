import * as React from "react";
import { cn } from "@/lib/utils";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "glass" | "surface" | "interactive";
  padding?: "none" | "sm" | "md" | "lg";
}

const paddingMap = {
  none: "",
  sm: "p-4",
  md: "p-6",
  lg: "p-6 sm:p-8",
};

const variantMap = {
  glass: "glass-panel",
  surface: "surface-card",
  interactive: "surface-card-interactive",
};

function GlassCard({
  className,
  variant = "surface",
  padding = "md",
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl",
        variantMap[variant],
        paddingMap[padding],
        className,
      )}
      {...props}
    />
  );
}

export { GlassCard };
