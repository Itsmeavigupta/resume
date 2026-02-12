import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassPanelProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  as?: "div" | "article" | "section";
}

export function GlassPanel({
  children,
  className,
  hover = false,
  glow = false,
  as: Component = "div",
}: GlassPanelProps) {
  return (
    <Component
      className={cn(
        "rounded-xl border border-border bg-card/60 backdrop-blur-md",
        hover && "transition-all duration-300 hover:-translate-y-1 hover:border-primary/20",
        glow && "glow-accent",
        className
      )}
    >
      {children}
    </Component>
  );
}
