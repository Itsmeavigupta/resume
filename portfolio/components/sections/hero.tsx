import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { Button } from "@/components/ui/button";

/**
 * Hero renders all text as static SSR HTML — no JS-driven opacity:0
 * initial state — so the browser paints immediately for optimal LCP.
 */

export function HeroSection() {
  return (
    <SectionWrapper
      id="hero"
      label="Hero introduction"
      className="relative flex min-h-[calc(100vh-4rem)] items-center py-0 md:py-0"
    >
      {/* ── Grid background ──────────────────── */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern" />

      {/* ── Soft glow accent ─────────────────── */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <Container>
        <div className="flex flex-col gap-8">
          {/* ── Command-style intro ──────────── */}
          <p className="font-mono text-sm leading-relaxed text-primary/80">
            &gt; software.engineer.init()
          </p>

          {/* ── Name (H1) ────────────────────── */}
          <h1 className="text-5xl font-bold leading-tight tracking-tighter md:text-7xl">
            Avi Gupta
          </h1>

          {/* ── Role ──────────────────────────── */}
          <p className="font-mono text-base text-primary md:text-lg">
            Software Engineer (Full-Stack) — Next.js · React · Node.js
          </p>

          {/* ── Technical tagline (LCP element) ── */}
          <p className="max-w-2xl text-lg font-medium leading-relaxed text-muted-foreground md:text-xl">
            Building end-to-end, SEO-focused platforms with measurable improvements
            in speed, engagement, and search visibility. Currently engineering systems at{" "}
            <span className="text-foreground">Moglix</span>.
          </p>

          {/* ── CTA Buttons ──────────────────── */}
          <div className="flex flex-wrap gap-4 pt-4">
            <Button size="lg" asChild>
              <Link href="/projects">Explore Projects</Link>
            </Button>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/resume">View Resume</Link>
            </Button>
          </div>
        </div>

        {/* ── Status strip ───────────────────── */}
        <div className="mt-16">
          <div className="flex items-center gap-4 border-t border-border pt-8 font-mono text-xs text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-cmd-success" />
              Currently at Moglix
            </span>
            <span className="text-border">|</span>
            <span>Open to opportunities</span>
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}
