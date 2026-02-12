import type { Metadata } from "next";
import { ResumeSection } from "@/components/sections/resume";

export const metadata: Metadata = {
  title: "Resume",
  description: "Professional resume — skills overview and downloadable PDF.",
};

export default function ResumePage() {
  return <ResumeSection />;
}
