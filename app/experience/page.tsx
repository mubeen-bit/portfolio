import type { Metadata } from "next";
import { Section } from "@/components/section";
import { experience } from "@/lib/experience";
import { Stagger, StaggerItem } from "@/components/motion";

export const metadata: Metadata = {
  title: "Experience",
  description: "A progression of roles, told as a timeline of ownership rather than a list of duties.",
  alternates: { canonical: "/experience" },
};

export default function ExperiencePage() {
  return (
    <Section
      eyebrow="Experience"
      title="A timeline of increasing ownership"
      lead="Reverse-chronological. Each entry answers the same question: what did I own, and what changed because of it?"
    >
      <Stagger className="relative ml-3 max-w-2xl border-l border-line">
        {experience.map((e, i) => (
          <StaggerItem key={e.role} className={`relative pl-8 ${i === experience.length - 1 ? "" : "pb-12"}`}>
            <span
              className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ring-4 ring-surface ${
                e.current ? "bg-accent" : "bg-ink-faint"
              }`}
              aria-hidden
            />
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">{e.period}</p>
            <h2 className="mt-1 font-display text-xl font-semibold tracking-tight">{e.role}</h2>
            <p className="text-sm text-ink-muted">
              {e.org} · {e.location}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-muted">{e.summary}</p>
            <ul className="mt-3 space-y-1.5">
              {e.highlights.map((h) => (
                <li key={h} className="flex gap-2 text-sm text-ink-muted">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                  {h}
                </li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}
