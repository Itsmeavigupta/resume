"use client";

import { useState, useMemo } from "react";
import type { Project } from "@/types/project";
import { projects } from "@/lib/project-data";
import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { MotionStagger } from "@/components/animations/motion-primitives";
import { ProjectCard } from "./project-card";
import { ProjectModal } from "./project-modal";

const CATEGORIES = ["all", "frontend", "fullstack"] as const;

export function ProjectsGrid() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [previewProject, setPreviewProject] = useState<Project | null>(null);

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setPreviewProject(null);
  };

  const filtered = useMemo(
    () =>
      activeCategory === "all"
        ? projects
        : projects.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <SectionWrapper id="projects" label="Projects">
      <Container>
        <SectionHeading
          label="02 // SYSTEMS SHOWCASE"
          title="Projects"
          subtitle="Each project represents a system built with intention and precision."
          as="h1"
        />

        {/* Category filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              size="sm"
              onClick={() => handleCategoryChange(cat)}
              aria-pressed={activeCategory === cat}
            >
              {cat.charAt(0).toUpperCase() + cat.slice(1)}
            </Button>
          ))}
        </div>

        {/* Project grid */}
        {filtered.length > 0 ? (
          <MotionStagger
            key={activeCategory}
            className="grid gap-6 sm:grid-cols-1 md:grid-cols-2"
          >
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onQuickPreview={setPreviewProject}
              />
            ))}
          </MotionStagger>
        ) : (
          <div className="flex flex-col items-center justify-center gap-4 rounded-xl border border-border/50 bg-card/30 py-24">
            <p className="font-mono text-sm text-muted-foreground">
              No projects in &quot;{activeCategory}&quot; category.
            </p>
            <Button variant="ghost" size="sm" onClick={() => handleCategoryChange("all")}>
              Show All Projects
            </Button>
          </div>
        )}

        {/* Quick preview modal */}
        <ProjectModal
          project={previewProject}
          onClose={() => setPreviewProject(null)}
        />
      </Container>
    </SectionWrapper>
  );
}
