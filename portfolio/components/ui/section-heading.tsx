import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  label?: string; // monospace label above title (e.g., "01 // ABOUT")
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  label,
  align = "left",
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-12 space-y-4",
        align === "center" && "text-center",
        className
      )}
    >
      {label && (
        <p className="font-mono text-xs uppercase tracking-widest text-primary/80">
          {label}
        </p>
      )}
      <Heading className="text-3xl font-bold tracking-tight md:text-4xl">
        {title}
      </Heading>
      {subtitle && (
        <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}
