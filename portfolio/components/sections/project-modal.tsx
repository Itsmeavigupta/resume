"use client";

import { useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import type { Project } from "@/types/project";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MotionScaleIn } from "@/components/animations/motion-primitives";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const trapFocus = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") { onClose(); return; }
    if (e.key !== "Tab") return;
    const modal = overlayRef.current;
    if (!modal) return;
    const focusable = Array.from(modal.querySelectorAll<HTMLElement>(FOCUSABLE));
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }, [onClose]);

  useEffect(() => {
    if (!project) return;
    document.addEventListener("keydown", trapFocus);
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => { document.removeEventListener("keydown", trapFocus); document.body.style.overflow = ""; };
  }, [project, trapFocus]);

  if (!project) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      onClick={(e) => { if (e.target === overlayRef.current) onClose(); }}
    >
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      <MotionScaleIn className="relative w-full max-w-2xl">
        <div className="rounded-xl border border-border bg-card/95 p-6 shadow-2xl backdrop-blur-md md:p-8">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                {project.category}
              </span>
              <h2 className="mt-2 text-2xl font-semibold text-foreground">{project.title}</h2>
            </div>
            <button onClick={onClose} ref={closeRef} aria-label="Close modal" className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">
              ✕
            </button>
          </div>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{project.tagline}</p>
          <div className="mb-4">
            <h3 className="mb-2 font-mono text-xs uppercase tracking-wider text-primary">Problem</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{project.problem}</p>
          </div>
          <div className="mb-4">
            <h3 className="mb-2 font-mono text-xs uppercase tracking-wider text-primary">Highlights</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {project.features.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <span className="block h-2 w-2 shrink-0 rounded-full bg-primary" />{f}
                </li>
              ))}
            </ul>
          </div>
          <div className="mb-6 flex flex-wrap gap-2">
            {project.techStack.map((t) => <Badge key={t} variant="accent">{t}</Badge>)}
          </div>
          <div className="flex items-center gap-4">
            <Button variant="default" size="sm" asChild>
              <Link href={`/projects/${project.slug}`}>Full Case Study →</Link>
            </Button>
            <Button variant="ghost" size="sm" onClick={onClose}>Close</Button>
          </div>
        </div>
      </MotionScaleIn>
    </div>
  );
}
