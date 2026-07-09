import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import { Mermaid } from "@/components/mermaid";
import { FadeIn } from "@/components/motion";
import { ReadingProgress } from "@/components/reading-progress";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return {};
  return {
    title: `${p.title} — Case Study`,
    description: p.tagline,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title} — Case Study`, description: p.tagline },
  };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <FadeIn className="scroll-mt-20" >
      <section id={label.toLowerCase().replace(/\s+/g, "-")}>
        <h2 className="eyebrow mb-3">{label}</h2>
        {children}
      </section>
    </FadeIn>
  );
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-content px-6 py-16 sm:py-20">
        {/* Header */}
        <FadeIn>
          <Link href="/projects" className="text-sm text-ink-faint hover:text-ink">
            ← All projects
          </Link>
          <p className="eyebrow mt-8">{p.tags.join(" · ")}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight sm:text-5xl">
            {p.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-ink-muted">{p.tagline}</p>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-sm">
            {p.liveUrl && (
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-4 py-2 font-medium text-surface">
                Live demo ↗
              </a>
            )}
            {p.githubUrl && (
              <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className="rounded-full border border-line px-4 py-2 font-medium hover:border-ink/30">
                GitHub ↗
              </a>
            )}
            <span className="font-mono text-xs text-ink-faint">{p.timeline}</span>
          </div>
        </FadeIn>

        {/* Results strip */}
        <FadeIn className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {p.results.map((r) => (
            <div key={r.label} className="bg-surface-raised p-6">
              <p className="font-display text-2xl font-semibold tabular-nums">{r.value}</p>
              <p className="mt-1 text-xs text-ink-faint">{r.label}</p>
            </div>
          ))}
        </FadeIn>

        <div className="mt-14 grid gap-14 lg:grid-cols-[1fr_240px]">
          <div className="min-w-0 max-w-2xl space-y-14">
            <Block label="Overview">
              <p className="prose-site">{p.overview}</p>
            </Block>

            <Block label="Problem">
              <p className="prose-site">{p.problem}</p>
            </Block>

            <Block label="Research">
              <p className="prose-site">{p.research}</p>
            </Block>

            <Block label="Architecture">
              <Mermaid chart={p.architecture} title="System architecture" />
            </Block>

            <Block label="Database schema">
              <Mermaid chart={p.databaseSchema} title="Entity relationships" />
            </Block>

            <Block label="API design">
              <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface-raised shadow-card">
                {p.apiDesign.map((e) => (
                  <li key={e.path} className="flex flex-col gap-1 p-4 sm:flex-row sm:items-baseline sm:gap-4">
                    <span className="w-14 shrink-0 font-mono text-xs font-medium text-accent">{e.method}</span>
                    <code className="shrink-0 font-mono text-xs text-ink">{e.path}</code>
                    <span className="text-sm text-ink-muted">{e.description}</span>
                  </li>
                ))}
              </ul>
            </Block>

            <Block label="Authentication flow">
              <Mermaid chart={p.authFlow} title="Auth sequence" />
            </Block>

            <Block label="Features">
              <ul className="space-y-2">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-ink-muted">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </Block>

            <Block label="Challenges">
              <div className="space-y-4">
                {p.challenges.map((c) => (
                  <div key={c.title} className="rounded-2xl border border-line bg-surface-raised p-5 shadow-card">
                    <h3 className="font-display font-semibold tracking-tight">{c.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{c.body}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block label="Trade-offs">
              <div className="space-y-4">
                {p.tradeoffs.map((t) => (
                  <div key={t.decision} className="rounded-2xl border-l-2 border-accent/60 bg-surface-raised p-5">
                    <h3 className="font-display font-semibold tracking-tight">{t.decision}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">{t.body}</p>
                  </div>
                ))}
              </div>
            </Block>

            <Block label="Lessons learned">
              <ol className="space-y-2">
                {p.lessons.map((l, i) => (
                  <li key={l} className="flex gap-3 text-sm text-ink-muted">
                    <span className="font-mono text-xs text-ink-faint">{String(i + 1).padStart(2, "0")}</span>
                    {l}
                  </li>
                ))}
              </ol>
            </Block>

            <Block label="Future improvements">
              <ul className="space-y-2">
                {p.future.map((f) => (
                  <li key={f} className="flex gap-2.5 text-sm text-ink-muted">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-ink-faint" aria-hidden />
                    {f}
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          {/* Sticky meta rail */}
          <aside className="hidden lg:block">
            <div className="sticky top-20 space-y-6 rounded-2xl border border-line bg-surface-raised p-5 shadow-card">
              <div>
                <p className="eyebrow mb-2">Tech stack</p>
                <ul className="flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow mb-2">Timeline</p>
                <p className="text-sm text-ink-muted">{p.timeline}</p>
              </div>
              <div>
                <p className="eyebrow mb-2">Year</p>
                <p className="text-sm text-ink-muted">{p.year}</p>
              </div>
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}
