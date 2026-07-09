"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Project } from "@/lib/types";

export function ProjectCard({ project, index = 0 }: { project: Project; index?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      initial={reduce ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link
        href={`/projects/${project.slug}`}
        className="group flex h-full flex-col rounded-2xl border border-line bg-surface-raised p-6 shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card-hover"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl font-semibold tracking-tight">{project.title}</h3>
          <span className="font-mono text-xs text-ink-faint">{project.year}</span>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">{project.tagline}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 5).map((t) => (
            <span key={t} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-5">
          <div className="flex gap-5">
            {project.results.slice(0, 2).map((r) => (
              <div key={r.label}>
                <p className="font-display text-base font-semibold tabular-nums">{r.value}</p>
                <p className="text-[11px] text-ink-faint">{r.label}</p>
              </div>
            ))}
          </div>
          <span className="text-sm text-accent transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden>
            Case study →
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
