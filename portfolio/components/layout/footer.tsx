import { cn } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/constants";
import { Container } from "@/components/layout/container";

const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-cmd-surface/50">
      <Container>
        <div className="flex flex-col items-center justify-between gap-6 py-8 md:flex-row">
          {/* ── Left ─────────────────────────── */}
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span className="font-mono text-xs text-primary/60">©</span>
            <span>
              {CURRENT_YEAR} {SITE_CONFIG.name}. Engineered with precision.
            </span>
          </div>

          {/* ── Center: Status ────────────────── */}
          <div className="flex items-center gap-6 text-xs text-muted-foreground">
            <StatusItem label="System" status="Operational" />
            <span className="text-border">|</span>
            <StatusItem label="Version" status="1.0.0" />
          </div>

          {/* ── Right: Links ─────────────────── */}
          <div className="flex items-center gap-4">
            <FooterLink href="https://github.com/Itsmeavigupta" label="GitHub" />
            <FooterLink href="https://linkedin.com/in/itsmeavigupta" label="LinkedIn" />
          </div>
        </div>
      </Container>
    </footer>
  );
}

function StatusItem({ label, status }: { label: string; status: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-mono text-foreground/80">{status}</span>
    </div>
  );
}

function FooterLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "text-sm text-muted-foreground transition-colors hover:text-primary",
        className
      )}
    >
      {label}
      <span className="sr-only"> (opens in new tab)</span>
    </a>
  );
}
