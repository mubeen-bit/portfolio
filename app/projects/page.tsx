import type { Metadata } from "next";
import { Section } from "@/components/section";
import { ProjectsExplorer } from "@/components/projects-explorer";

export const metadata: Metadata = {
  title: "Projects",
  description: "Engineering case studies: problem, architecture, trade-offs, and results for every shipped project.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <Section
      eyebrow="Projects"
      title="Case studies, not screenshots"
      lead="Each project opens into a full write-up: the problem, the research, the architecture and schema, the trade-offs, and what production taught me."
    >
      <ProjectsExplorer />
    </Section>
  );
}
