import Link from "next/link";
import { HeroSection } from "@/components/sections/hero";
import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getFeaturedProjects, skills } from "@/lib/project-data";

export default function HomePage() {
  const featured = getFeaturedProjects();

  return (
    <div className="relative">
      <HeroSection />

      {/* ── Featured Projects ────────────────── */}
      <SectionWrapper id="featured-projects" label="Featured projects">
        <Container>
          <SectionHeading
            label="FEATURED SYSTEMS"
            title="Selected Work"
            subtitle="Projects built with intention, scale, and engineering rigor."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <Link key={p.id} href={`/projects/${p.slug}`} className="group">
                <GlassPanel hover className="flex h-full flex-col gap-4 p-6">
                  <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                    {p.category}
                  </span>
                  <h3 className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                    {p.title}
                  </h3>
                  <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                    {p.tagline}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {p.techStack.slice(0, 3).map((t) => (
                      <Badge key={t} variant="accent">{t}</Badge>
                    ))}
                  </div>
                  <div className="flex gap-6 border-t border-border pt-4">
                    {p.metrics.slice(0, 2).map((m) => (
                      <div key={m.label} className="flex flex-col">
                        <span className="font-mono text-sm font-semibold text-primary">{m.value}</span>
                        <span className="text-xs text-muted-foreground">{m.label}</span>
                      </div>
                    ))}
                  </div>
                </GlassPanel>
              </Link>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Button variant="secondary" asChild>
              <Link href="/projects">View All Projects →</Link>
            </Button>
          </div>
        </Container>
      </SectionWrapper>

      {/* ── Skills Overview ─────────────────── */}
      <SectionWrapper id="skills-overview" label="Skills overview">
        <Container>
          <SectionHeading
            label="CAPABILITIES"
            title="Tech Stack"
            subtitle="Core technologies I work with day-to-day."
          />

          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {skills.map((s) => (
              <GlassPanel key={s.name} className="flex items-center justify-between p-4">
                <span className="text-sm font-medium text-foreground">{s.name}</span>
                <div className="flex items-center gap-2">
                  <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${s.proficiency}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">{s.proficiency}%</span>
                </div>
              </GlassPanel>
            ))}
          </div>
        </Container>
      </SectionWrapper>
    </div>
  );
}
