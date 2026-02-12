import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassPanel } from "@/components/ui/glass-panel";
import { ContactForm } from "@/components/contact/contact-form";

export function ContactSection() {
  return (
    <SectionWrapper id="contact" label="Contact">
      <Container>
        <SectionHeading
          label="06 // COMMUNICATION"
          title="Contact"
          subtitle="Have a project or idea? Open a channel."
          align="center"
          as="h1"
        />

        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-5">
          {/* Info panel */}
          <div className="flex flex-col gap-6 md:col-span-2">
            <GlassPanel className="flex flex-col gap-6 p-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-primary">
                Get in Touch
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Whether it&apos;s a collaboration, opportunity, or just a technical
                conversation — I&apos;m always open to connecting.
              </p>
              <div className="flex flex-col gap-4 border-t border-border pt-4">
                <InfoRow label="Location" value="India" />
                <InfoRow label="Response" value="< 24 hours" />
                <InfoRow label="Availability" value="Open" />
              </div>
              <div className="flex items-center gap-4 border-t border-border pt-4">
                <a
                  href="https://github.com/Itsmeavigupta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  GitHub
                </a>
                <a
                  href="https://linkedin.com/in/itsmeavigupta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  LinkedIn
                </a>
              </div>
            </GlassPanel>
          </div>

          {/* Form */}
          <div className="md:col-span-3">
            <ContactForm />
          </div>
        </div>
      </Container>
    </SectionWrapper>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-muted-foreground">{label}</span>
      <span className="font-mono text-sm text-foreground">{value}</span>
    </div>
  );
}
