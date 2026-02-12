import { GlassPanel } from "@/components/ui/glass-panel";

export function ResumeViewer() {
  return (
    <GlassPanel className="flex flex-col gap-6 p-6 md:p-8">
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Resume</h3>
          <p className="font-mono text-xs text-muted-foreground">
            PDF Document
          </p>
        </div>
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2 text-sm font-medium text-foreground transition-colors hover:border-primary/30 hover:bg-secondary/80"
          aria-label="Download resume as PDF"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Download PDF
        </a>
      </div>

      {/* Desktop: embedded PDF | Mobile: download prompt */}
      <div className="hidden md:block">
        <iframe
          src="/resume.pdf#toolbar=0"
          title="Resume PDF"
          className="h-[700px] w-full rounded-lg border border-border bg-card"
        />
      </div>
      <div className="flex flex-col items-center gap-4 rounded-lg border border-border/50 bg-muted/20 py-16 md:hidden">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-primary/60"
          aria-hidden="true"
        >
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
        </svg>
        <p className="text-sm text-muted-foreground">
          Download to view full resume
        </p>
        <a
          href="/resume.pdf"
          download
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Download Resume
        </a>
      </div>
    </GlassPanel>
  );
}
