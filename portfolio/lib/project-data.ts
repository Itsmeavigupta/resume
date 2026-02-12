import type { Project, TimelineEntry, Skill, LabExperiment } from "@/types/project";

// ─── Projects Data ────────────────────────────────────────────
export const projects: Project[] = [
  {
    id: "project-1",
    slug: "moglix-atom-design-system",
    title: "Atom Design System – Moglix",
    tagline: "Enterprise-grade React component library powering Moglix web & app platforms",
    problem:
      "Moglix needed a unified, scalable component system across its web and mobile app platforms. Inconsistent UI patterns across teams caused fragmented user experiences and slowed development velocity.",
    architecture:
      "React component library with modular architecture, shared design tokens, responsive layouts, and integrated with the Moglix platform via a mono-repo structure. Serves both web and app surfaces.",
    techStack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "REST APIs", "SSR"],
    features: [
      "Unified component library for web and app platforms",
      "Server-Side Rendering for SEO and performance",
      "Responsive and accessible component architecture",
      "Integrated with enterprise REST API layer",
    ],
    screenshots: [],
    metrics: [
      { label: "Lighthouse", value: "95+" },
      { label: "Load Time", value: "40% faster" },
      { label: "Platforms", value: "2 (Web + App)" },
    ],
    lessonsLearned: [
      "Design tokens eliminate inconsistency at scale across platforms",
      "SSR with structured schema drives measurable SEO improvements",
      "Reusable components with strict typing reduce cross-team friction",
    ],
    links: [
      { label: "Live – Web", url: "https://atom-react.moglix.com/web", type: "live" },
      { label: "Live – App", url: "https://atom-react.moglix.com/app", type: "live" },
    ],
    category: "frontend",
    featured: true,
    order: 1,
  },
  {
    id: "project-2",
    slug: "knotsnbees-venuelook",
    title: "KnotsnBees – Venuelook",
    tagline: "Full-stack wedding services platform built end-to-end with Next.js, Redux & SQL",
    problem:
      "Venuelook needed a scalable, SEO-optimised wedding services platform to handle large vendor datasets, user checklists, and real-time search — all while achieving fast load times across devices.",
    architecture:
      "Next.js with SSR for SEO, Redux for state management, SQL database (20+ tables) for vendor management, REST APIs for data layer, dynamic routing and reusable UI components for scalability.",
    techStack: ["Next.js", "React", "Redux", "SQL", "REST APIs", "SSR", "Node.js"],
    features: [
      "End-to-end wedding services platform",
      "Optimised SQL database with 20+ tables",
      "Vendor checklists, wishlists, and cart systems",
      "SSR + structured schema for SEO enhancements",
      "Dynamic routing with reusable component architecture",
    ],
    screenshots: [],
    metrics: [
      { label: "Lighthouse", value: "95+" },
      { label: "Load Time", value: "40% faster" },
      { label: "Tables", value: "20+" },
    ],
    lessonsLearned: [
      "Structured SSR with schema markup drives measurable search visibility",
      "Optimised SQL with proper indexing handles large datasets efficiently",
      "Maintainability scales with modular component architecture",
    ],
    links: [],
    category: "fullstack",
    featured: true,
    order: 2,
  },
  {
    id: "project-3",
    slug: "venuelook-frontend-intern",
    title: "Venuelook – Frontend Module",
    tagline: "Frontend module development and REST API integration for Venuelook's core web platform",
    problem:
      "Venuelook's core platform had UI/UX bugs causing poor page responsiveness and suboptimal SEO rankings. Needed targeted frontend improvements and structured metadata implementation.",
    architecture:
      "React-based frontend with REST API integration, structured metadata for SEO, responsive UI components, and performance profiling to identify and resolve bottlenecks.",
    techStack: ["React", "REST APIs", "JavaScript", "HTML5", "CSS3", "SEO"],
    features: [
      "Frontend module development and REST API integration",
      "UI/UX bug resolution improving page responsiveness",
      "Structured metadata and SEO optimisation",
      "Reduced load latency by 25%",
    ],
    screenshots: [],
    metrics: [
      { label: "Latency", value: "-25%" },
      { label: "SEO", value: "Improved" },
      { label: "Responsiveness", value: "Enhanced" },
    ],
    lessonsLearned: [
      "Small UI fixes compound into significant performance gains",
      "Structured metadata has outsized impact on search visibility",
    ],
    links: [],
    category: "frontend",
    featured: false,
    order: 3,
  },
  {
    id: "project-4",
    slug: "full-stack-vendor-platform",
    title: "Full-Stack Vendor Platform",
    tagline: "Next.js + React web app with Redux, REST APIs, SSR, and SQL integration",
    problem:
      "Needed a production-grade vendor management platform with responsive UI, modular architecture, and strong SEO performance — achieving 90+ Lighthouse scores with fast rendering.",
    architecture:
      "Next.js App Router with SSR, React with Redux for state management, REST API and SQL backend integration, responsive layouts, and SEO-first architecture.",
    techStack: ["Next.js", "React", "Redux", "REST APIs", "SSR", "SQL"],
    features: [
      "Full-stack web app with Redux state management",
      "REST API and SQL integration",
      "Responsive UI with modular architecture",
      "90+ Lighthouse SEO score with fast rendering",
    ],
    screenshots: [],
    metrics: [
      { label: "Lighthouse", value: "90+" },
      { label: "Architecture", value: "Modular" },
      { label: "Rendering", value: "SSR" },
    ],
    lessonsLearned: [
      "SEO optimisation and modular architecture complement each other",
      "Redux with structured API layers creates predictable state flows",
    ],
    links: [],
    category: "fullstack",
    featured: true,
    order: 4,
  },
  {
    id: "project-5",
    slug: "find-my-bandwidth",
    title: "FindMyBandwidth",
    tagline: "Lightweight internet speed testing tool built and deployed on GitHub Pages",
    problem:
      "Wanted a clean, fast, and ad-free speed testing tool that runs entirely in the browser without external dependencies or bloated UIs.",
    architecture:
      "Client-side JavaScript application using the Network Information API and file download benchmarking, deployed as a static site on GitHub Pages.",
    techStack: ["JavaScript", "HTML5", "CSS3", "GitHub Pages"],
    features: [
      "Real-time download speed measurement",
      "Clean, responsive single-page UI",
      "Zero dependencies — pure client-side",
      "Deployed on GitHub Pages",
    ],
    screenshots: [],
    metrics: [
      { label: "Bundle", value: "<50 KB" },
      { label: "Dependencies", value: "0" },
      { label: "Load Time", value: "<1s" },
    ],
    lessonsLearned: [
      "Simplicity in tooling can deliver outsized user value",
      "Client-side performance measurement requires careful benchmarking",
    ],
    links: [
      { label: "Live Demo", url: "https://itsmeavigupta.github.io/findmybandwidth/", type: "live" },
      { label: "GitHub", url: "https://github.com/Itsmeavigupta/findmybandwidth", type: "github" },
    ],
    category: "frontend",
    featured: false,
    order: 5,
  },
  {
    id: "project-6",
    slug: "ang-solutions-website",
    title: "ANG Solutions – Business Website",
    tagline: "Responsive static website for ANG Solutions presenting services and company information",
    problem:
      "ANG Solutions needed a professional, responsive web presence to present their services and company information effectively to potential clients.",
    architecture:
      "Static website built with HTML5, CSS3, and JavaScript. Responsive design with mobile-first approach, optimised for fast loading and clear information hierarchy.",
    techStack: ["HTML5", "CSS3", "JavaScript"],
    features: [
      "Responsive design for all devices",
      "Clean information architecture",
      "Fast loading static deployment",
      "Professional service presentation",
    ],
    screenshots: [],
    metrics: [
      { label: "Responsive", value: "100%" },
      { label: "Performance", value: "Fast" },
      { label: "Design", value: "Mobile-first" },
    ],
    lessonsLearned: [
      "Static sites with good structure outperform complex solutions for business pages",
      "Mobile-first design ensures accessibility across all devices",
    ],
    links: [
      { label: "Live Site", url: "https://angsolutions.co.in/", type: "live" },
    ],
    category: "frontend",
    featured: false,
    order: 6,
  },
  {
    id: "project-7",
    slug: "command-center-portfolio",
    title: "Command Center Portfolio",
    tagline: "Interactive engineering portfolio with motion-driven UI and command center aesthetic",
    problem:
      "Traditional portfolios fail to convey systems-level thinking. Needed a living system that demonstrates engineering rigor, design craft, and production-grade execution.",
    architecture:
      "Next.js App Router with server components, Tailwind CSS v4 design-token system, Framer Motion for orchestrated animations, and a data-driven content layer. Dark-mode command center aesthetic.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion", "Zod", "React Hook Form"],
    features: [
      "Dark-mode command center aesthetic",
      "8px grid design-token system",
      "Motion-primitive animation library",
      "Accessible glass-morphism components",
      "Interactive lab with state machine & token inspector",
    ],
    screenshots: [],
    metrics: [
      { label: "Lighthouse", value: "99+" },
      { label: "LCP", value: "<0.6s" },
      { label: "Accessibility", value: "100" },
    ],
    lessonsLearned: [
      "Design tokens eliminate inconsistency at scale",
      "Server components drastically reduce client-side JavaScript",
      "LCP optimisation requires removing JS-driven initial render states",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/Itsmeavigupta/resume", type: "github" },
    ],
    category: "frontend",
    featured: false,
    order: 7,
  },
];

// ─── Timeline Data ────────────────────────────────────────────
export const timeline: TimelineEntry[] = [
  {
    id: "timeline-1",
    year: "2025 – Present",
    title: "Software Engineer – Moglix",
    description: "Building scalable frontend systems and the Atom Design System for Moglix's web and app platforms using React, Next.js, and TypeScript.",
    type: "work",
  },
  {
    id: "timeline-2",
    year: "Jul 2024 – Nov 2025",
    title: "Software Development Engineer – TenXT Solutions (Venuelook)",
    description: "Built KnotsnBees, a full-stack wedding services platform. Implemented SSR, structured schema, and SEO enhancements achieving 95+ Lighthouse scores and 40% faster load times.",
    type: "work",
  },
  {
    id: "timeline-3",
    year: "Jan – Jun 2024",
    title: "Software Development Intern – TenXT Solutions (Venuelook)",
    description: "Contributed to frontend module development and REST API integration. Resolved UI/UX bugs, reducing load latency by 25%. Improved SEO visibility and ranking consistency.",
    type: "work",
  },
  {
    id: "timeline-4",
    year: "Jul – Aug 2023",
    title: "Research Trainee – DRDO (Terminal Ballistics Research Lab)",
    description: "Researched sensor-based data acquisition systems for ballistic testing. Improved data interpretation accuracy by 15% through advanced sensor integration.",
    type: "work",
  },
  {
    id: "timeline-5",
    year: "2020 – 2024",
    title: "B.Tech in ECE – Deenbandhu Chhotu Ram University (DCRUST)",
    description: "Foundation in electronics, signals & systems, and software engineering. Graduated July 2024.",
    type: "education",
  },
  {
    id: "timeline-6",
    year: "Feb 2023 – Jun 2024",
    title: "President – INTEC ECE Departmental Society, DCRUST",
    description: "Led a 25-member technical team. Organised hackathons and workshops, increasing departmental engagement by 40%.",
    type: "achievement",
  },
];

// ─── Skills Data ──────────────────────────────────────────────
export const skills: Skill[] = [
  { name: "React", category: "frontend", proficiency: 95 },
  { name: "Next.js", category: "frontend", proficiency: 92 },
  { name: "JavaScript (ES6+)", category: "languages", proficiency: 95 },
  { name: "TypeScript", category: "languages", proficiency: 88 },
  { name: "Redux", category: "frontend", proficiency: 90 },
  { name: "Tailwind CSS", category: "frontend", proficiency: 92 },
  { name: "HTML5", category: "frontend", proficiency: 95 },
  { name: "SCSS", category: "frontend", proficiency: 85 },
  { name: "Node.js", category: "backend", proficiency: 85 },
  { name: "Express.js", category: "backend", proficiency: 82 },
  { name: "REST APIs", category: "backend", proficiency: 90 },
  { name: "MySQL / SQL", category: "databases", proficiency: 85 },
  { name: "Git / GitHub", category: "tools", proficiency: 90 },
  { name: "Postman", category: "tools", proficiency: 88 },
  { name: "VS Code", category: "tools", proficiency: 92 },
  { name: "SEO", category: "tools", proficiency: 88 },
];

// ─── Lab Experiments Data ─────────────────────────────────────
export const labExperiments: LabExperiment[] = [
  {
    id: "lab-1",
    title: "Placeholder Experiment",
    description: "Add your lab experiments here.",
    tags: ["UI", "Interactive"],
    component: "placeholder",
  },
];

// ─── Helper: Get Featured Projects ───────────────────────────
export function getFeaturedProjects(): Project[] {
  return projects
    .filter((p) => p.featured)
    .sort((a, b) => a.order - b.order);
}

// ─── Helper: Get Project by ID ───────────────────────────────
export function getProjectById(id: string): Project | undefined {
  return projects.find((p) => p.id === id);
}

// ─── Helper: Get Project by Slug ─────────────────────────────
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

// ─── Helper: Get All Project Slugs ───────────────────────────
export function getAllProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

// ─── Helper: Get Skills by Category ──────────────────────────
export function getSkillsByCategory(category: string): Skill[] {
  return skills.filter((s) => s.category === category);
}
