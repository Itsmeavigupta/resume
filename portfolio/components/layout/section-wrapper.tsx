import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionWrapperProps {
  children: ReactNode;
  className?: string;
  id?: string;
  label?: string; // accessible section label
}

export function SectionWrapper({
  children,
  className,
  id,
  label,
}: SectionWrapperProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className={cn("py-24 md:py-32", className)}
    >
      {children}
    </section>
  );
}
