"use client";

import Link from "next/link";
import type { Project } from "@/types/project";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MotionStaggerItem } from "@/components/animations/motion-primitives";

interface ProjectCardProps {
  project: Project;
  onQuickPreview: (project: Project) => void;
}

export function ProjectCard({ project, onQuickPreview }: ProjectCardProps) {
  return (
    <MotionStaggerItem>
      <GlassPanel hover as="article" className="flex h-full flex-col">
        <div className="flex flex-1 flex-col gap-4 p-6">
          {/* Category label */}
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {project.category}
            </span>
            {project.featured && (
              <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                Featured
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-xl font-semibold leading-tight text-foreground">
            {project.title}
          </h3>

          {/* Tagline */}
          <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>

          {/* Tech stack badges */}
          <div className="flex flex-wrap gap-2">
            {project.techStack.slice(0, 4).map((tech) => (
              <Badge key={tech} variant="accent">
                {tech}
              </Badge>
            ))}
            {project.techStack.length > 4 && (
              <Badge variant="outline">+{project.techStack.length - 4}</Badge>
            )}
          </div>

          {/* Metrics row */}
          <div className="flex gap-6 border-t border-border pt-4">
            {project.metrics.slice(0, 3).map((metric) => (
              <div key={metric.label} className="flex flex-col">
                <span className="font-mono text-sm font-semibold text-primary">
                  {metric.value}
                </span>
                <span className="text-xs text-muted-foreground">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 pt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onQuickPreview(project)}
            >
              Quick Preview
            </Button>
            <Button variant="secondary" size="sm" asChild>
              <Link href={`/projects/${project.slug}`}>Case Study →</Link>
            </Button>
          </div>
        </div>
      </GlassPanel>
    </MotionStaggerItem>
  );
}
