"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "next-themes";

// Renders a Mermaid diagram client-side, themed to match the site.
export function Mermaid({ chart, title }: { chart: string; title?: string }) {
  const id = useId().replace(/[:]/g, "");
  const ref = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mermaid = (await import("mermaid")).default;
        mermaid.initialize({
          startOnLoad: false,
          theme: resolvedTheme === "dark" ? "dark" : "neutral",
          themeVariables: { fontFamily: "var(--font-mono)", primaryColor: "#2563eb22", lineColor: "#94949e" },
        });
        const { svg } = await mermaid.render(`m-${id}`, chart);
        if (!cancelled && ref.current) ref.current.innerHTML = svg;
      } catch {
        if (!cancelled) setError(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [chart, id, resolvedTheme]);

  return (
    <figure className="mermaid-card my-6 overflow-x-auto rounded-2xl border border-line bg-surface-raised p-6 shadow-card">
      {title && <figcaption className="eyebrow mb-4">{title}</figcaption>}
      {error ? (
        <pre className="font-mono text-xs text-ink-muted">{chart}</pre>
      ) : (
        <div ref={ref} role="img" aria-label={title ?? "Diagram"} />
      )}
    </figure>
  );
}
