"use client";

import { motion, useReducedMotion } from "framer-motion";

// ---------------------------------------------------------------------------
// The site's signature element: an engineering pipeline rendered like a
// deployment log. Used on the home page (compact) and /process (full).
// ---------------------------------------------------------------------------
export type Step = { n: number; title: string; body: string };

export const steps: Step[] = [
  { n: 1, title: "Understand the problem", body: "Talk to the people who have it. Write the problem down in one sentence before writing any code. Most bad software is a correct solution to the wrong problem." },
  { n: 2, title: "Design the architecture", body: "Sketch the system: data model first, then boundaries, then failure modes. Choose boring technology by default and spend novelty only where the problem demands it." },
  { n: 3, title: "Build an MVP", body: "Ship the smallest thing that tests the riskiest assumption. Vertical slice over horizontal scaffolding — one real feature, end to end, in production quality." },
  { n: 4, title: "Test", body: "Tests where they earn their keep: the data layer, the money paths, the parsing edges. Load-test the launch moment, not the average Tuesday." },
  { n: 5, title: "Deploy", body: "Deployment is a feature. CI on every push, preview environments per branch, one-command rollback rehearsed before it's needed." },
  { n: 6, title: "Monitor", body: "If it isn't observed, it isn't in production. Error tracking, latency percentiles, and alerts tuned so that a page always means something." },
  { n: 7, title: "Improve", body: "Read the logs, talk to users again, keep a changelog. The loop closes back to step one — production is where the next problem introduces itself." },
];

export function Pipeline({ compact = false }: { compact?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <ol className="relative ml-3 border-l border-line">
      {steps.map((s, i) => (
        <motion.li
          key={s.n}
          initial={reduce ? false : { opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: i * 0.06 }}
          className={`relative pl-8 ${i === steps.length - 1 ? "" : compact ? "pb-6" : "pb-10"}`}
        >
          {/* status dot, deployment-log style */}
          <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-surface" aria-hidden />
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-faint">
            step {String(s.n).padStart(2, "0")} / 07
          </p>
          <h3 className="mt-1 font-display text-lg font-semibold tracking-tight">{s.title}</h3>
          {!compact && <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted">{s.body}</p>}
        </motion.li>
      ))}
    </ol>
  );
}
