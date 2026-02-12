"use client";

import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassPanel } from "@/components/ui/glass-panel";
import { MotionFadeIn } from "@/components/animations";
import { timeline } from "@/lib/project-data";
import type { TimelineEntry } from "@/types/project";

const TYPE_LABELS: Record<TimelineEntry["type"], string> = {
  work: "Work",
  education: "Education",
  project: "Project",
  achievement: "Achievement",
};

const TYPE_COLORS: Record<TimelineEntry["type"], string> = {
  work: "bg-primary",
  education: "bg-cmd-purple",
  project: "bg-cmd-success",
  achievement: "bg-yellow-400",
};

export function AboutSection() {
  return (
    <SectionWrapper id="about" label="About">
      <Container>
        <SectionHeading
          label="01 // ABOUT ME"
          title="About"
          subtitle="Full-Stack Software Engineer building production-grade systems."
          as="h1"
        />

        {/* ── Narrative ──────────────────────── */}
        <MotionFadeIn>
          <GlassPanel className="p-6 md:p-8">
            <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
              Full-Stack Software Engineer specialising in Next.js, React.js, Node.js, and SQL-based
              application development. Experienced in building end-to-end, SEO-focused platforms with
              measurable improvements in speed (40%), engagement, and search visibility. Strong command
              over Redux, RESTful APIs, UI/UX alignment, and server-side rendering (SSR) for optimised
              web performance. Recognised for delivering production-ready systems that align technical
              execution with strategic business outcomes.
            </p>
          </GlassPanel>
        </MotionFadeIn>

        {/* ── Core Strengths ─────────────────── */}
        <MotionFadeIn className="mt-16">
          <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-primary/80">
            Core Strengths
          </h3>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { label: "Full-Stack Development", icon: "⚙️" },
              { label: "SEO & Performance", icon: "🚀" },
              { label: "SSR & Architecture", icon: "🏗️" },
              { label: "UI/UX Engineering", icon: "🎨" },
            ].map((s) => (
              <GlassPanel key={s.label} hover className="px-4 py-5 text-center">
                <span className="mb-2 block text-2xl" aria-hidden="true">
                  {s.icon}
                </span>
                <span className="text-sm font-medium text-foreground">
                  {s.label}
                </span>
              </GlassPanel>
            ))}
          </div>
        </MotionFadeIn>

        {/* ── Timeline ───────────────────────── */}
        <MotionFadeIn className="mt-16">
          <h3 className="mb-8 font-mono text-xs uppercase tracking-widest text-primary/80">
            Timeline
          </h3>
        </MotionFadeIn>

        <div className="relative ml-4 border-l border-border pl-8">
          {timeline.map((entry, index) => (
            <MotionFadeIn
              key={entry.id}
              delay={index * 0.1}
              className="relative pb-12 last:pb-0"
            >
              {/* Dot centered on the border-l line */}
              <span
                className={`absolute -left-[2.3rem] top-0.5 h-2.5 w-2.5 rounded-full ${TYPE_COLORS[entry.type]} ring-4 ring-background`}
              />

              <div className="flex items-center gap-3">
                <span className="font-mono text-xs text-primary/80">
                  {entry.year}
                </span>
                <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground">
                  {TYPE_LABELS[entry.type]}
                </span>
              </div>
              <h4 className="mt-2 text-lg font-semibold text-foreground">
                {entry.title}
              </h4>
              <p className="mt-1 max-w-lg text-sm leading-relaxed text-muted-foreground">
                {entry.description}
              </p>
            </MotionFadeIn>
          ))}
        </div>

        {/* ── Certifications ─────────────────── */}
        <MotionFadeIn className="mt-16">
          <h3 className="mb-6 font-mono text-xs uppercase tracking-widest text-primary/80">
            Certifications
          </h3>
          <div className="grid gap-4 md:grid-cols-2">
            {[
              { title: "Meta Front-End Developer Professional Certificate", issuer: "Coursera (2025)" },
              { title: "Full Stack Web Development", issuer: "Apna College (2024)" },
            ].map((cert) => (
              <GlassPanel key={cert.title} className="px-5 py-4">
                <p className="text-sm font-medium text-foreground">{cert.title}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{cert.issuer}</p>
              </GlassPanel>
            ))}
          </div>
        </MotionFadeIn>
      </Container>
    </SectionWrapper>
  );
}
