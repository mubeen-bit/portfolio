import type { Metadata } from "next";
import { Section } from "@/components/section";
import { FadeIn } from "@/components/motion";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name}.`,
  alternates: { canonical: "/contact" },
};

const channels = [
  { label: "Email", value: site.email, href: `mailto:${site.email}`, note: "Best for anything real — I reply within a day." },
  { label: "LinkedIn", value: "in/mubeenabdul", href: site.linkedin, note: "For roles and professional context." },
  { label: "GitHub", value: `@${site.github}`, href: `https://github.com/${site.github}`, note: "The code behind the case studies." },
  { label: "Resume", value: "PDF, one page", href: site.resumePath, note: "The condensed version of this site." },
];

export default function ContactPage() {
  return (
    <Section
      eyebrow="Contact"
      title="One email away"
      lead="If you're hiring for a role where an engineer owns products end to end, I'd like to hear about it."
    >
      <div className="grid max-w-3xl gap-4 sm:grid-cols-2">
        {channels.map((c, i) => (
          <FadeIn key={c.label} delay={i * 0.06}>
            <a
              href={c.href}
              target={c.href.startsWith("http") ? "_blank" : undefined}
              rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="block h-full rounded-2xl border border-line bg-surface-raised p-6 shadow-card transition-all hover:-translate-y-0.5 hover:shadow-card-hover"
            >
              <p className="eyebrow">{c.label}</p>
              <p className="mt-2 font-display text-lg font-semibold tracking-tight">{c.value}</p>
              <p className="mt-1 text-sm text-ink-muted">{c.note}</p>
            </a>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
