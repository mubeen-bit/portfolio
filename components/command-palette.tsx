"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";

type Item = { label: string; hint: string; action: () => void };

export function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const items: Item[] = useMemo(
    () => [
      ...["/", "/about", "/projects", "/process", "/experience", "/skills", "/blog", "/contact"].map((href) => ({
        label: href === "/" ? "Home" : href.slice(1)[0].toUpperCase() + href.slice(2),
        hint: "Page",
        action: () => router.push(href),
      })),
      ...projects.map((p) => ({
        label: p.title,
        hint: "Project",
        action: () => router.push(`/projects/${p.slug}`),
      })),
      { label: "Download resume", hint: "Action", action: () => window.open(site.resumePath, "_blank") },
      { label: `Email ${site.name.split(" ")[0]}`, hint: "Action", action: () => (window.location.href = `mailto:${site.email}`) },
    ],
    [router]
  );

  const filtered = items.filter((i) => i.label.toLowerCase().includes(q.toLowerCase()));

  const close = useCallback(() => {
    setOpen(false);
    setQ("");
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="hidden items-center gap-2 rounded-full border border-line bg-surface-raised px-3 py-1.5 text-xs text-ink-faint transition-colors hover:text-ink sm:flex"
      >
        Search
        <kbd className="font-mono text-[10px] text-ink-faint">⌘K</kbd>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 p-4 pt-[15vh] backdrop-blur-sm"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.18 }}
              className="mx-auto max-w-lg overflow-hidden rounded-2xl border border-line bg-surface-raised shadow-card"
              onClick={(e) => e.stopPropagation()}
            >
              <input
                ref={inputRef}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && filtered[0]) {
                    filtered[0].action();
                    close();
                  }
                }}
                placeholder="Search pages, projects, actions…"
                aria-label="Search"
                className="w-full border-b border-line bg-transparent px-4 py-3.5 text-sm outline-none placeholder:text-ink-faint"
              />
              <ul className="max-h-72 overflow-y-auto p-2" role="listbox">
                {filtered.length === 0 && (
                  <li className="px-3 py-8 text-center text-sm text-ink-faint">
                    Nothing matches “{q}”. Try a page or project name.
                  </li>
                )}
                {filtered.map((i) => (
                  <li key={i.label}>
                    <button
                      type="button"
                      onClick={() => {
                        i.action();
                        close();
                      }}
                      className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-ink-muted transition-colors hover:bg-ink/5 hover:text-ink dark:hover:bg-white/5"
                    >
                      {i.label}
                      <span className="font-mono text-[10px] uppercase tracking-wider text-ink-faint">{i.hint}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
