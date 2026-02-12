import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getProjectBySlug, getAllProjectSlugs } from "@/lib/project-data";
import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface PageProps { params: Promise<{ slug: string }>; }

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return { title: project.title, description: project.tagline };
}

function ContentPanel({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <GlassPanel className="flex h-full flex-col">
      <div className="flex flex-1 flex-col p-6">
        <h2 className="mb-4 font-mono text-xs uppercase tracking-wider text-primary">{label}</h2>
        <div className="flex-1">{children}</div>
      </div>
    </GlassPanel>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-sm text-muted-foreground">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span className="mt-1.5 block h-2 w-2 shrink-0 rounded-full bg-primary" />{item}
        </li>
      ))}
    </ul>
  );
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <SectionWrapper id="case-study" label={project.title}>
      <Container>
        {/* Back link */}
        <div className="mb-8">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/projects">← All Projects</Link>
          </Button>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="mb-3 flex items-center gap-3">
            <span className="font-mono text-xs uppercase tracking-wider text-primary">{project.category}</span>
            {project.featured && (
              <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                Featured
              </span>
            )}
          </div>
          <h1 className="text-4xl font-bold leading-tight text-foreground md:text-5xl">{project.title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.tagline}</p>
        </div>

        {/* Tech stack */}
        <div className="mb-8 flex flex-wrap gap-2">
          {project.techStack.map((tech) => <Badge key={tech} variant="accent">{tech}</Badge>)}
        </div>

        {/* Metrics */}
        <GlassPanel className="mb-8">
          <div className="flex flex-wrap gap-8 p-6">
            {project.metrics.map((m) => (
              <div key={m.label} className="flex flex-col">
                <span className="font-mono text-2xl font-bold text-primary">{m.value}</span>
                <span className="text-sm text-muted-foreground">{m.label}</span>
              </div>
            ))}
          </div>
        </GlassPanel>

        {/* Content grid */}
        <div className="grid gap-6 md:grid-cols-2">
          <ContentPanel label="Problem">
            <p className="text-sm leading-relaxed text-muted-foreground">{project.problem}</p>
          </ContentPanel>
          <ContentPanel label="Architecture">
            <p className="text-sm leading-relaxed text-muted-foreground">{project.architecture}</p>
          </ContentPanel>
          <ContentPanel label="Key Features"><BulletList items={project.features} /></ContentPanel>
          <ContentPanel label="Lessons Learned"><BulletList items={project.lessonsLearned} /></ContentPanel>
        </div>

        {/* Links */}
        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-4">
            {project.links.map((link) => (
              <Button key={`${link.type}-${link.label}`} variant={link.type === "live" ? "default" : "secondary"} size="sm" asChild>
                <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
              </Button>
            ))}
          </div>
        )}
      </Container>
    </SectionWrapper>
  );
}
