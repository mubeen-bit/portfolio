import Link from "next/link";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-content flex-col items-start justify-between gap-6 px-6 py-12 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold tracking-tight">
            {site.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-1 text-sm text-ink-faint">
            Built with Next.js, deployed on Vercel. Designed to age well.
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-muted">
          <a className="hover:text-ink" href={`mailto:${site.email}`}>Email</a>
          <a className="hover:text-ink" href={site.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn</a>
          <a className="hover:text-ink" href={`https://github.com/${site.github}`} rel="noopener noreferrer" target="_blank">GitHub</a>
          <a className="hover:text-ink" href={site.resumePath}>Resume</a>
          <Link className="hover:text-ink" href="/rss.xml">RSS</Link>
        </nav>
      </div>
    </footer>
  );
}
