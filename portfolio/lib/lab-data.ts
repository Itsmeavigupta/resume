// ─── Lab Data: Motion System ──────────────────────────────────

export interface AnimationSpeedOption {
  label: string;
  multiplier: number;
}

export interface PreviewItem {
  id: string;
  label: string;
}

export const animationSpeedOptions: AnimationSpeedOption[] = [
  { label: "1×", multiplier: 1 },
  { label: "1.5×", multiplier: 1.5 },
];

export const previewItems: PreviewItem[] = [
  { id: "preview-1", label: "FadeIn" },
  { id: "preview-2", label: "ScaleIn" },
  { id: "preview-3", label: "StaggerA" },
  { id: "preview-4", label: "StaggerB" },
  { id: "preview-5", label: "StaggerC" },
  { id: "preview-6", label: "StaggerD" },
];

// ─── Lab Data: Token Inspector ────────────────────────────────

export interface SpacingToken {
  value: number;
  widthClass: string;
}

export interface ColorToken {
  label: string;
  className: string;
}

export interface TypographyToken {
  label: string;
  className: string;
}

export const spacingScale: SpacingToken[] = [
  { value: 8, widthClass: "w-8" },
  { value: 16, widthClass: "w-16" },
  { value: 24, widthClass: "w-24" },
  { value: 32, widthClass: "w-32" },
  { value: 40, widthClass: "w-40" },
  { value: 48, widthClass: "w-48" },
];

export const colorTokens: ColorToken[] = [
  { label: "Background", className: "bg-background" },
  { label: "Card", className: "bg-card" },
  { label: "Primary", className: "bg-primary" },
  { label: "Muted", className: "bg-muted" },
  { label: "Accent", className: "bg-accent" },
  { label: "Destructive", className: "bg-destructive" },
];

export const typographyScale: TypographyToken[] = [
  { label: "H1", className: "text-4xl font-bold tracking-tight" },
  { label: "H2", className: "text-2xl font-semibold" },
  { label: "H3", className: "text-xl font-semibold" },
  { label: "Body", className: "text-base" },
  { label: "Caption", className: "text-sm text-muted-foreground" },
  { label: "Mono", className: "font-mono text-sm" },
];
