// ─── Resume Data: Skills Matrix ───────────────────────────────

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "Redux", "Tailwind CSS", "SCSS", "Bootstrap", "HTML5", "Framer Motion"],
  },
  {
    category: "Languages",
    skills: ["JavaScript (ES6+)", "TypeScript", "SQL", "OOPs"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "REST APIs", "SSR", "MySQL"],
  },
  {
    category: "Tools & Methods",
    skills: ["Git / GitHub", "Postman", "VS Code", "SEO", "UI/UX Design", "Problem Solving"],
  },
];
