import type { Metadata } from "next";
import { ProjectsGrid } from "@/components/sections/projects-grid";

export const metadata: Metadata = {
  title: "Projects",
  description: "Systems showcase – data-driven engineering projects.",
};

export default function ProjectsPage() {
  return <ProjectsGrid />;
}
