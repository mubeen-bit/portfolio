"use client";

import { useState } from "react";

export function ShareButtons({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;

  return (
    <div className="mt-8 flex flex-wrap items-center gap-2">
      <span className="eyebrow mr-1">Share</span>
      <a
        className="rounded-full border border-line px-3 py-1.5 text-xs text-ink-muted hover:text-ink"
        href={`https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        X / Twitter
      </a>
      <a
        className="rounded-full border border-line px-3 py-1.5 text-xs text-ink-muted hover:text-ink"
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn
      </a>
      <button
        type="button"
        className="rounded-full border border-line px-3 py-1.5 text-xs text-ink-muted hover:text-ink"
        onClick={async () => {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        }}
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
    </div>
  );
}
