import type { NavItem } from "@/types/project";

// ─── Color Tokens ─────────────────────────────────────────────
export const COLORS = {
  background: "#0B0F14",
  surface: {
    primary: "#111827",
    secondary: "#141A23",
  },
  border: "rgba(255, 255, 255, 0.08)",
  accent: {
    cyan: "#00E5FF",
    cyanMuted: "rgba(0, 229, 255, 0.15)",
    cyanGlow: "rgba(0, 229, 255, 0.25)",
    blue: "#3B82F6",
    purple: "#8B5CF6",
    gradient: "linear-gradient(135deg, #00E5FF, #8B5CF6)",
  },
  state: {
    success: "#10B981",
    successGlow: "rgba(16, 185, 129, 0.2)",
    error: "#EF4444",
    errorGlow: "rgba(239, 68, 68, 0.15)",
  },
  text: {
    primary: "#F9FAFB",
    secondary: "#9CA3AF",
    muted: "#6B7280",
  },
} as const;

// ─── Spacing System (8px Grid) ────────────────────────────────
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 40,
  "3xl": 48,
  "4xl": 64,
  "5xl": 80,
  "6xl": 96,
  "7xl": 128,
} as const;

// ─── Layout ───────────────────────────────────────────────────
export const LAYOUT = {
  maxWidth: 1280,
  containerPadding: 24,
  sectionGap: 96,
  navHeight: 64,
} as const;

// ─── Typography Scale ─────────────────────────────────────────
export const TYPOGRAPHY = {
  h1: {
    size: "3.5rem",    // 56px
    weight: 700,
    lineHeight: 1.1,
    letterSpacing: "-0.02em",
  },
  h2: {
    size: "2rem",      // 32px
    weight: 600,
    lineHeight: 1.25,
    letterSpacing: "-0.01em",
  },
  h3: {
    size: "1.5rem",    // 24px
    weight: 600,
    lineHeight: 1.35,
    letterSpacing: "0",
  },
  body: {
    size: "1rem",      // 16px
    weight: 400,
    lineHeight: 1.6,
    letterSpacing: "0",
  },
  caption: {
    size: "0.875rem",  // 14px
    weight: 400,
    lineHeight: 1.5,
    letterSpacing: "0.01em",
  },
  mono: {
    size: "0.875rem",
    weight: 400,
    lineHeight: 1.6,
    letterSpacing: "0.02em",
  },
} as const;

// ─── Navigation ───────────────────────────────────────────────
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Lab", href: "/lab" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
] as const;

// ─── Site Metadata ────────────────────────────────────────────
export const SITE_CONFIG = {
  name: "Avi Gupta",
  title: "Avi Gupta – Full-Stack Software Engineer",
  description:
    "Full-Stack Software Engineer specialising in Next.js, React, Node.js, and SQL. Building SEO-focused platforms with measurable speed, engagement, and performance improvements.",
  url: "https://avigupta.dev",
  ogImage: "/og-image.png",
  locale: "en_US",
  creator: "Avi Gupta",
  email: "itsmeavigupta@gmail.com",
  phone: "(+91) 8708852541",
  github: "https://github.com/Itsmeavigupta",
  linkedin: "https://linkedin.com/in/itsmeavigupta",
  keywords: [
    "Software Engineer",
    "Full Stack Developer",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Redux",
    "SQL",
    "REST APIs",
    "SSR",
    "SEO",
    "Portfolio",
  ] as string[],
} as const;

// ─── Animation Tokens ─────────────────────────────────────────
export const MOTION = {
  duration: {
    fast: 0.2,
    normal: 0.4,
    slow: 0.6,
    entrance: 0.8,
  },
  ease: {
    default: [0.25, 0.1, 0.25, 1],
    smooth: [0.4, 0, 0.2, 1],
    spring: { type: "spring" as const, stiffness: 300, damping: 30 },
    entrance: [0.0, 0.0, 0.2, 1],
  },
  stagger: {
    fast: 0.05,
    normal: 0.1,
    slow: 0.15,
  },
} as const;
