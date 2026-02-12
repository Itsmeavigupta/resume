import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "outline" | "accent";
  className?: string;
}

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium transition-colors",
        {
          "bg-muted text-muted-foreground": variant === "default",
          "border border-border text-muted-foreground": variant === "outline",
          "bg-primary/10 text-primary border border-primary/20":
            variant === "accent",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
