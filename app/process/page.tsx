import type { Metadata } from "next";
import { Section } from "@/components/section";
import { Pipeline } from "@/components/pipeline";
import { FadeIn } from "@/components/motion";

export const metadata: Metadata = {
  title: "How I Build Software",
  description: "The seven-step loop behind every project: understand, design, build, test, deploy, monitor, improve.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <Section
      eyebrow="Engineering process"
      title="How I build software"
      lead="Seven steps in a loop, not a line. This isn't aspiration — every case study on this site follows this sequence, and each project page shows the artefacts each step produced."
    >
      <div className="max-w-2xl">
        <Pipeline />
        <FadeIn className="mt-12 rounded-2xl border border-line bg-surface-raised p-6 shadow-card">
          <p className="eyebrow mb-2">Why a loop</p>
          <p className="text-sm leading-relaxed text-ink-muted">
            Step seven feeds step one. Production usage reveals the next problem more reliably than
            any planning session, which is why "done" isn't in the vocabulary — "running, observed,
            and improving" is. If you read one case study, read the "Lessons learned" section: that's
            this loop closing.
          </p>
        </FadeIn>
      </div>
    </Section>
  );
}
