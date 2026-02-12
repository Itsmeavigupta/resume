export interface ProjectLink {
  label: string;
  url: string;
  type: "live" | "github" | "docs" | "other";
}

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  problem: string;
  architecture: string;
  techStack: string[];
  features: string[];
  screenshots: string[];
  metrics: ProjectMetric[];
  lessonsLearned: string[];
  links: ProjectLink[];
  category: string;
  featured: boolean;
  order: number;
}

export interface TimelineEntry {
  id: string;
  year: string;
  title: string;
  description: string;
  type: "work" | "education" | "project" | "achievement";
}

export interface Skill {
  name: string;
  category: SkillCategory;
  proficiency: number; // 0-100
}

export type SkillCategory =
  | "frontend"
  | "backend"
  | "devops"
  | "tools"
  | "languages"
  | "databases";

export interface LabExperiment {
  id: string;
  title: string;
  description: string;
  tags: string[];
  component: string; // component path reference
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
  honeypot?: string; // spam prevention
}

export interface NavItem {
  label: string;
  href: string;
  icon?: string;
}
