import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { featuredProjects } from "@/lib/projects";
import { FadeIn, Counter, Stagger, StaggerItem } from "@/components/motion";
import { Section } from "@/components/section";
import { Pipeline } from "@/components/pipeline";
import { ProjectCard } from "@/components/project-card";
import { GitHubSection } from "@/components/github-section";

export default function HomePage() {
  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="relative overflow-hidden">
        {/* one quiet gradient, top-right, never loud */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-accent/10 blur-3xl"
        />
        <div className="mx-auto grid max-w-content items-center gap-12 px-6 pb-16 pt-20 sm:pt-28 lg:grid-cols-[1fr_280px]">
          <div>
            <FadeIn>
              <p className="eyebrow mb-5">
                {site.role} · {site.location}
              </p>
            </FadeIn>
            <FadeIn delay={0.05}>
              <h1 className="max-w-3xl font-display text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
                Software engineer building production-ready AI applications —{" "}
                <span className="gradient-word">from idea to deployment</span>.
              </h1>
            </FadeIn>
            <FadeIn delay={0.12}>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {site.intro}
              </p>
            </FadeIn>
            <FadeIn delay={0.18} className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-surface transition-transform hover:-translate-y-0.5"
              >
                View projects
              </Link>
              <a
                href={site.resumePath}
                className="rounded-full border border-line bg-surface-raised px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink/30"
              >
                Download resume
              </a>
              <Link
                href="/contact"
                className="rounded-full px-5 py-2.5 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
              >
                Contact →
              </Link>
            </FadeIn>
          </div>

          {/* Headshot — drop your photo at public/headshot.jpg */}
          <FadeIn delay={0.15} className="hidden lg:block">
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-line bg-surface-raised shadow-card">
              <Image
                src="/headshot.png"
                alt={`Portrait of ${site.name}`}
                fill
                sizes="280px"
                className="object-cover"
                priority
              />
            </div>
          </FadeIn>
        </div>

        {/* -------------------------------------------------------- Stats */}
        <div className="border-y border-line bg-surface-raised/60">
          <Stagger className="mx-auto grid max-w-content grid-cols-2 gap-y-8 px-6 py-10 sm:grid-cols-4">
            {site.stats.map((s) => (
              <StaggerItem key={s.label}>
                <p className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  <Counter
                    value={s.value}
                    suffix={s.suffix}
                    display={
                      "display" in s
                        ? (s as { display?: string }).display
                        : undefined
                    }
                  />
                </p>
                <p className="mt-1 text-sm text-ink-faint">{s.label}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ------------------------------------------------- Featured work */}
      <Section
        eyebrow="Selected work"
        title="Projects that shipped, with the engineering shown"
        lead="Every project links to a full case study: the problem, the architecture, the trade-offs, and what production taught me."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
        <FadeIn className="mt-8">
          <Link
            href="/projects"
            className="text-sm text-accent underline-offset-4 hover:underline"
          >
            All projects →
          </Link>
        </FadeIn>
      </Section>

      {/* ------------------------------------------------------- Process */}
      <div className="border-y border-line bg-surface-raised/60">
        <Section
          eyebrow="How I build software"
          title="The same loop, every project"
          lead="Not a poster on a wall — the actual sequence behind each case study on this site."
        >
          <div className="grid gap-10 lg:grid-cols-2">
            <Pipeline compact />
            <FadeIn className="lg:pt-2">
              <p className="max-w-md leading-relaxed text-ink-muted">
                Seven steps, and the seventh feeds the first. The details — why
                boring technology, what gets tested, how deploys and rollbacks
                work — are written up in full.
              </p>
              <Link
                href="/process"
                className="mt-6 inline-block rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium transition-colors hover:border-ink/30"
              >
                Read the full process
              </Link>
            </FadeIn>
          </div>
        </Section>
      </div>

      {/* -------------------------------------------------------- GitHub */}
      <Section
        eyebrow="Open source"
        title="What the commit history says"
        lead="Live from the GitHub API — repositories, languages, and contribution activity."
      >
        <Suspense
          fallback={
            <div className="grid gap-3 sm:grid-cols-3" aria-hidden>
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="h-28 animate-pulse rounded-xl border border-line bg-surface-raised"
                />
              ))}
            </div>
          }
        >
          <GitHubSection />
        </Suspense>
      </Section>

      {/* ----------------------------------------------------------- CTA */}
      <Section className="pb-24">
        <FadeIn className="rounded-3xl border border-line bg-surface-raised p-10 text-center shadow-card sm:p-14">
          <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Have a product that needs owning end to end?
          </h2>
          <p className="mx-auto mt-3 max-w-md text-ink-muted">
            I'm open to software engineering roles where ownership is the job
            description.
          </p>
          <div className="mt-7 flex justify-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white transition-transform hover:-translate-y-0.5"
            >
              Email me
            </a>
            <a
              href={site.resumePath}
              className="rounded-full border border-line px-5 py-2.5 text-sm font-medium transition-colors hover:border-ink/30"
            >
              Resume
            </a>
          </div>
        </FadeIn>
      </Section>
    </>
  );
}
