"use client";

import { Container } from "@/components/layout/container";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/ui/section-heading";
import { MotionFadeIn } from "@/components/animations/motion-primitives";
import { MotionLab } from "@/components/lab/motion-lab";
import { StateMachineLab } from "@/components/lab/state-machine-lab";
import { TokenInspectorLab } from "@/components/lab/token-inspector-lab";

export function LabSection() {
  return (
    <SectionWrapper id="lab" label="Lab">
      <Container>
        <SectionHeading
          label="04 // EXPERIMENTAL SYSTEMS"
          title="Lab"
          subtitle="Controlled R&D — motion architecture, state machines, and design tokens."
          as="h1"
        />

        <div className="grid gap-8 md:grid-cols-2">
          {/* ── Module 1: Motion System ── */}
          <MotionFadeIn className="md:col-span-2">
            <MotionLab />
          </MotionFadeIn>

          {/* ── Module 2: State Machine ── */}
          <MotionFadeIn delay={0.2}>
            <StateMachineLab />
          </MotionFadeIn>

          {/* ── Module 3: Token Inspector ── */}
          <MotionFadeIn delay={0.4}>
            <TokenInspectorLab />
          </MotionFadeIn>
        </div>
      </Container>
    </SectionWrapper>
  );
}
