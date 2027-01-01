import { cn } from "@/lib/utils";

export interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  const isCentered = align === "center";

  return (
    <header
      className={cn(
        "space-y-3",
        isCentered && "mx-auto max-w-2xl text-center",
        !isCentered && "max-w-2xl",
        className,
      )}
    >
      <p
        className={cn(
          "font-mono-meta inline-flex items-center gap-2 text-xs font-medium uppercase text-accent",
          isCentered && "justify-center",
        )}
      >
        {index && (
          <span className="rounded-full bg-accent-soft px-2 py-0.5 text-[11px] text-accent">
            {index}
          </span>
        )}
        <span>{eyebrow}</span>
      </p>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
          {description}
        </p>
      )}
    </header>
  );
}
