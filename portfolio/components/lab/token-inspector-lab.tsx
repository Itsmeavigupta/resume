import { GlassPanel } from "@/components/ui/glass-panel";
import {
  spacingScale,
  colorTokens,
  typographyScale,
} from "@/lib/lab-data";

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
      {children}
    </p>
  );
}

export function TokenInspectorLab() {
  return (
    <GlassPanel className="p-8">
      <div className="flex flex-col gap-8">
        <h3 className="font-mono text-xs uppercase tracking-wider text-primary">
          Token Inspector
        </h3>

        {/* Spacing Scale */}
        <div className="flex flex-col gap-4">
          <SectionLabel>Spacing Scale</SectionLabel>
          <div className="flex flex-col gap-2">
            {spacingScale.map((token) => (
              <div key={token.value} className="flex items-center gap-4">
                <span className="w-10 shrink-0 font-mono text-xs text-muted-foreground">
                  {token.value}px
                </span>
                <div className={`${token.widthClass} h-4 rounded bg-primary/30`} />
              </div>
            ))}
          </div>
        </div>

        {/* Color Tokens */}
        <div className="flex flex-col gap-4">
          <SectionLabel>Color Tokens</SectionLabel>
          <div className="grid grid-cols-3 gap-4">
            {colorTokens.map((token) => (
              <div key={token.label} className="flex flex-col gap-2">
                <div
                  className={`${token.className} h-12 w-full rounded-lg border border-border`}
                />
                <span className="font-mono text-xs text-muted-foreground">
                  {token.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Typography Scale */}
        <div className="flex flex-col gap-4">
          <SectionLabel>Typography</SectionLabel>
          <div className="flex flex-col gap-4">
            {typographyScale.map((token) => (
              <div key={token.label} className="flex flex-col gap-2">
                <span className="font-mono text-xs text-muted-foreground">
                  {token.label}
                </span>
                <p className={token.className}>
                  The quick brown fox
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </GlassPanel>
  );
}
