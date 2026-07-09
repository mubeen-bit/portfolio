"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { PostMeta } from "@/lib/blog";
import { Stagger, StaggerItem } from "./motion";

export function BlogExplorer({ posts }: { posts: PostMeta[] }) {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(posts.map((p) => p.category)))];

  const filtered = useMemo(
    () =>
      posts.filter(
        (p) =>
          (cat === "All" || p.category === cat) &&
          (p.title + p.description + p.tags.join(" ")).toLowerCase().includes(q.toLowerCase())
      ),
    [posts, q, cat]
  );

  return (
    <>
      <div className="mb-8 flex flex-wrap items-center gap-3">
        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1.5">
          {cats.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                cat === c ? "border-accent bg-accent/10 text-accent" : "border-line text-ink-muted hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search posts…"
          aria-label="Search posts"
          className="ml-auto w-full max-w-xs rounded-full border border-line bg-surface-raised px-4 py-1.5 text-sm outline-none placeholder:text-ink-faint focus:border-accent"
        />
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-line p-14 text-center">
          <p className="font-display font-medium">No posts here yet.</p>
          <p className="mt-1 text-sm text-ink-muted">Try another category, or clear the search.</p>
        </div>
      ) : (
        <Stagger className="max-w-2xl divide-y divide-line">
          {filtered.map((p) => (
            <StaggerItem key={p.slug}>
              <Link href={`/blog/${p.slug}`} className="group block py-6">
                <p className="flex flex-wrap gap-x-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
                  <span className="text-accent">{p.category}</span>
                  <time dateTime={p.date}>{new Date(p.date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</time>
                  <span>{p.readingTime}</span>
                </p>
                <h2 className="mt-2 font-display text-xl font-semibold tracking-tight group-hover:text-accent">
                  {p.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{p.description}</p>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      )}
    </>
  );
}
