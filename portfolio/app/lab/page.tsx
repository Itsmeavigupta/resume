import type { Metadata } from "next";
import { LabSection } from "@/components/sections/lab";

export const metadata: Metadata = {
  title: "Lab",
  description: "Controlled R&D — motion architecture, state machines, and design tokens.",
};

export default function LabPage() {
  return <LabSection />;
}

