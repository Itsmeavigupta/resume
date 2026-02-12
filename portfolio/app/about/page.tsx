import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/about";

export const metadata: Metadata = {
  title: "About",
  description: "System overview – engineering philosophy, core strengths, and timeline.",
};

export default function AboutPage() {
  return <AboutSection />;
}
