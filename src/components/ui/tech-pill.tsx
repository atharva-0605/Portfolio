import { cn } from "@/lib/utils";

export interface TechPillProps {
  label: string;
  emphasis?: boolean;
  className?: string;
}

export function TechPill({ label, emphasis = false, className }: TechPillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors",
        emphasis
          ? "border-accent/25 bg-accent-soft text-accent"
          : "border-border bg-surface-subtle/70 text-ink-secondary hover:border-border-strong hover:bg-surface",
        className,
      )}
    >
      {label}
    </span>
  );
}
