# Master Spec: Avi Gupta – Interactive Engineering Portfolio

---

**This document is intended to be:**
- Read by an AI coding agent before writing any code
- Used as a constraint system to prevent architectural drift
- A single source of truth for design, structure, and standards
- Clear enough to reduce iteration errors

## 1. Project Identity
**Project Name:**
Avi Gupta – Interactive Engineering Portfolio

**Core Positioning:**
This is not a simple portfolio website. It is a Command Center–style interactive engineering system.

**The website must communicate:**
- Systems thinking
- Engineering discipline
- UI craftsmanship
- Product-level execution
- Clean architecture
- Attention to detail

**Tone:**
- Modern
- Confident
- Technical
- Playful but controlled
- Structured, not chaotic

## 2. Design Philosophy
**Primary Concept:**
Mission Control / Engineering Command Center

**The entire website should feel like:**
A modular dashboard that controls and showcases systems.

**It should NOT feel like:**
- A template
- A blog
- A generic SaaS landing page
- A Dribbble animation showcase

## 3. Visual System
**Color System**
- **Primary Theme:** Dark (default)
- **Base:**
  - Background: #0B0F14
  - Surface: #111827 / #141A23
  - Border: rgba(255,255,255,0.08)
- **Accent:**
  - Electric Blue / Neon Cyan
  - Optional secondary: Purple gradient highlights
- **States:**
  - Success: Subtle green glow
  - Error: Controlled red (no aggressive tones)
- **Light theme (optional):** Must maintain contrast and structure integrity.

**Typography**
- **Primary:** Inter or Geist (modern sans-serif)
- **Hierarchy:**
  - H1: Bold, large, strong spacing
  - H2: Semi-bold
  - Body: Medium weight
  - Monospace: For code snippets (JetBrains Mono)
- **Rules:**
  - Strict spacing rhythm (8px grid)
  - No inconsistent font scaling
  - No decorative fonts

**Layout Grid**
- Max width: 1200px–1280px
- Center aligned
- 8px spacing system
- Generous whitespace
- Modular card-based sections

## 4. Tech Stack (Mandatory)
**Frontend:**
- Next.js (App Router)
- TypeScript (strict mode enabled)
- Tailwind CSS
- ShadCN UI
- Framer Motion

**Forms:**
- React Hook Form
- Zod validation

**Contact Backend:**
- Next.js API route or Resend

**PDF Viewer:**
- PDF.js OR embedded iframe wrapper

**Deployment:**
- Vercel

**Analytics:**
- Optional: Vercel Analytics

**SEO:**
- Next metadata API
- Structured JSON-LD

## 5. Folder Architecture (Non-Negotiable)
```
/app
  layout.tsx
  page.tsx
  /projects
  /about
  /contact
  /lab
/components
  /ui
  /sections
  /animations
  /layout
/lib
  utils.ts
  constants.ts
  project-data.ts
/types
  project.ts
```
**Rules:**
- No business logic inside UI components
- Reusable components separated properly
- No inline massive components in page files

## 6. Core Sections Specification
**SECTION 1: Hero – Command Entry**
- Purpose: Establish identity and authority.
- Elements:
  - Name (animated entry)
  - Short technical tagline
  - Command-style intro line
  - CTA buttons: Explore Projects, View Resume
- Background: Subtle animated grid, Soft glow accents, No heavy particle overload
- Micro-interactions: Slight parallax, Smooth motion transitions

**SECTION 2: About – System Overview**
- Style: Structured system panel
- Include: Short narrative, Engineering philosophy, Core strengths, Timeline visualization (horizontal or vertical)
- Timeline must: Animate on scroll, Be minimal, Use consistent spacing

**SECTION 3: Projects – Systems Showcase**
- This is the most important section.
- Each project must include: Title, Problem statement, Architecture overview, Tech stack, Key features, Screenshots or preview, Metrics (if applicable), Lessons learned, Links (Live + GitHub)
- Card Style: Glass panel, Hover lift, Subtle glow accent
- Detail View: Expandable modal OR dedicated page, Structured sections, Clean typography
- Projects must be data-driven via JSON file.

**SECTION 4: Lab / Experiments**
- Purpose: Demonstrate creativity and technical depth.
- Possible inclusions: Small UI experiments, Interactive components, Theme switch demo, Mini tools
- Rules: Must be lightweight, Must not degrade performance, Must not look chaotic

---

🧪 MASTER SPEC — PHASE 4 AMENDMENT

🔷 SECTION 4 (Amended): Lab — Structured Experimental Systems

Purpose

The Lab is a controlled R&D layer within the portfolio.
It must demonstrate advanced UI engineering, systems thinking, and deterministic state modeling.

It is not a playground.
It is not chaotic.
It must feel like an engineering console.

Architectural Constraints

Route: /lab

Page file must be a server component (metadata only)

Interactivity lives in a client section component

Modules must be isolated components inside /components/lab

Data/config must live in /lib/lab-data.ts

No business logic inside section layout

No inline styles

No inline hex values

Strict 8px grid

No new motion variants

All animation must use existing motion-primitives

Each lab module ≤ 120 lines

Section wrapper ≤ 150 lines

No hydration-sensitive values (no Date.now, no Math.random)

No window usage outside useEffect

No layout math via calc()

Lab Layout Structure
SectionWrapper
  Container
    SectionHeading
    Grid (md:grid-cols-2 gap-8)
      GlassPanel (Module 1)
      GlassPanel (Module 2)
      GlassPanel (Module 3)

All modules visible by default.
No collapsible chaos.
No internal routing.

Required Lab Modules
1️⃣ Motion System Demonstration

Must demonstrate:

Reuse of motion primitives

Stagger orchestration

Spring token usage

Reduced motion compliance (prefers-reduced-motion respected)

Must include:

Animation speed toggle (controlled multiplier)

Reduced motion toggle (simulated)

Visual preview grid

Must NOT:

Introduce new animation variants

Override motion tokens inline

2️⃣ Deterministic State Machine Module

Must demonstrate:

Typed state modeling

useReducer implementation

Deterministic transitions

State model:

"idle" | "loading" | "success" | "error"

Must include:

Clear UI for state

Log panel showing transitions

Reset control

No spaghetti useState chains

3️⃣ Design Token Inspector

Must demonstrate:

Spacing scale visualization

Color token preview

Typography hierarchy preview

Must:

Use theme tokens only

Be static (no complex logic)

Reinforce design system thinking

UX Tone Requirements

Lab must feel:

Controlled

Intentional

Structured

Technical

Cohesive with Command Center theme

It must NOT:

Use heavy particle effects

Use random glow animations

Use decorative gimmicks

Break spacing rhythm

Introduce neon overload

Performance Requirements

No heavy computation

No layout shift

No dynamic imports unless justified

No re-render storms

Memoization where appropriate

Accessibility Requirements

Toggle controls keyboard accessible

Proper aria labels

Focus states visible

Reduced motion respected

## 5. Resume Section
- Elements: Embedded PDF viewer, Download button, Skills grid, Technology proficiency breakdown
- Viewer: Styled container, Responsive, No broken scroll behavior

**SECTION 6: Contact System**
- Fields: Name, Email, Message
- Validation: Zod schema, Proper error states, Accessible labels
- Behavior: Loading state, Success animation, Error handling
- Must: Prevent spam (basic honeypot), Never expose secrets

## 7. Motion System
- Motion should be: Purposeful, Smooth, Fast but not abrupt, Performance optimized
- Use: Framer Motion
- Avoid: Excessive bounce, Overly long delays, Gimmicks
- Global transitions: Fade + slight Y offset, Consistent easing

## 8. Advanced Features (Optional but Recommended)
- Command palette (Cmd + K)
- Keyboard navigation
- Theme switcher with animated transition
- Architecture overlay mode
- Subtle sound toggle (optional)

## 9. Performance Standards
- Must achieve: Lighthouse > 90
- No layout shift issues
- Optimized images
- No unused CSS
- No console errors
- Type-safe code
- Strict TypeScript compliance

## 10. Code Quality Rules
- No unused variables
- No duplicated logic
- Proper abstraction
- Reusable components
- Strict naming conventions
- No hardcoded inline magic values
- Use: Constants file, Utility functions, Types

## 11. Accessibility Requirements
- All interactive elements keyboard accessible
- Proper aria labels
- Color contrast compliant
- Focus states visible

## 12. SEO Requirements
- Proper metadata per page
- Open Graph tags
- Structured data
- Semantic HTML

## 13. What Must Be Avoided
- Template feel
- Over-animation
- Inconsistent spacing
- Random gradients
- Too many font sizes
- Inline CSS hacks
- Massive single-file components

## 14. Development Phases
- Phase 1: Foundation + Layout + Design System
- Phase 2: Hero + About + Projects structure
- Phase 3: Project detail pages
- Phase 4: Lab + Resume
- Phase 5: Contact system
- Phase 6: Performance + Accessibility hardening

## 15. AI Agent Instruction Protocol
- Before generating code:
  - Read entire document.
  - Confirm stack alignment.
  - Generate folder structure first.
  - Create base layout and design tokens.
  - Build reusable UI primitives.
  - Then implement sections incrementally.
- Never:
  - Skip architecture
  - Mix concerns
  - Write giant page components
- Always:
  - Think modular
  - Think scalable
  - Think maintainable

## 16. Definition of Done
- The website is complete when:
  - It feels cohesive
  - It feels intentional
  - It demonstrates systems thinking
  - It performs well
  - Code is clean and structured
  - It can scale in future

---

**END OF MASTER SPEC**
