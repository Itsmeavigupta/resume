import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch – send a message through the command center.",
};

export default function ContactPage() {
  return <ContactSection />;
}

