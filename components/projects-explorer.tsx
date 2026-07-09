"use client";

import { useMemo, useState } from "react";
import { projects } from "@/lib/projects";
import { ProjectCard } from "./project-card";

const allTags = ["All", ...Array.from(new Set(projects.flatMap((p) => p.tags)))];

export function ProjectsExplorer() {
  const [tag, setTag] = useState("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (tag === "All" || p.tags.includes(tag)) &&
          (p.title + p.tagline + p.stack.join(" ")).toLowerCase().includes(q.toLowerCase())
      ),
    [tag, q]
  );

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Filter by tag" className="flex flex-wrap gap-1.5">
          {allTags.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                tag === t
                  ? "border-accent bg-accent/10 text-accent"
                  : "border-line text-ink-muted hover:text-ink"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search projects…"
          aria-label="Search projects"
          className="ml-auto w-full max-w-xs rounded-full border border-line bg-surface-raised px-4 py-1.5 text-sm outline-none placeholder:text-ink-faint focus:border-accent"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-14 text-center">
          <p className="font-display font-medium">No projects match that filter.</p>
          <p className="mt-1 text-sm text-ink-muted">Clear the search or pick a different tag.</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((p, i) => (
            <ProjectCard key={p.slug} project={p} index={i} />
          ))}
        </div>
      )}
    </>
  );
}
