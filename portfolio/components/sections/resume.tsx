import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { ResumeViewer } from "@/components/resume/resume-viewer";
import { SkillsMatrix } from "@/components/resume/skills-matrix";

export function ResumeSection() {
  return (
    <SectionWrapper id="resume" label="Resume">
      <Container>
        <SectionHeading
          label="05 // DOCUMENTATION"
          title="Resume"
          subtitle="Structured credentials — skills, experience, and downloadable resume."
          as="h1"
        />

        <div className="flex flex-col gap-8">
          <SkillsMatrix />
          <ResumeViewer />
        </div>
      </Container>
    </SectionWrapper>
  );
}
