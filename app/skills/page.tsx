import type { Metadata } from "next";
import { Section } from "@/components/section";
import { skillGroups } from "@/lib/skills";
import { Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = {
  title: "Skills",
  description: "Grouped, honest, specific — no progress bars.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <Section
      eyebrow="Skills"
      title="Tools chosen on purpose"
      lead="No percentage bars — a skill is proven by the case studies, not a number. Everything listed here has shipped in at least one production project on this site."
    >
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g) => (
          <StaggerItem key={g.group}>
            <div className="h-full rounded-2xl border border-line bg-surface-raised p-6 shadow-card">
              <h2 className="eyebrow mb-4">{g.group}</h2>
              <ul className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s} className="rounded-full border border-line px-2.5 py-1 text-xs text-ink-muted">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
