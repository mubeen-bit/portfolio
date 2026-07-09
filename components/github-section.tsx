import { getRepos, languageStats, recentRepos, topRepos } from "@/lib/github";
import { site } from "@/lib/site";

// Server component: fetched at build/revalidate time, fails soft.
export async function GitHubSection() {
  const repos = await getRepos();
  const top = topRepos(repos);
  const recent = recentRepos(repos);
  const langs = languageStats(repos);

  if (repos.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line p-10 text-center">
        <p className="text-sm text-ink-muted">
          GitHub activity will appear here once the profile is reachable.
        </p>
        <a
          className="mt-2 inline-block text-sm text-accent underline underline-offset-4"
          href={`https://github.com/${site.github}`}
          rel="noopener noreferrer"
          target="_blank"
        >
          Visit github.com/{site.github} directly
        </a>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
      <div className="space-y-8">
        <div>
          <h3 className="eyebrow mb-4">Highlighted repositories</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {top.map((r) => (
              <li key={r.name}>
                <a
                  href={r.html_url}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="flex h-full flex-col rounded-xl border border-line bg-surface-raised p-4 shadow-card transition-shadow hover:shadow-card-hover"
                >
                  <p className="font-mono text-sm font-medium text-ink">{r.name}</p>
                  <p className="mt-1 line-clamp-2 flex-1 text-xs leading-relaxed text-ink-muted">
                    {r.description ?? "No description yet."}
                  </p>
                  <p className="mt-3 flex gap-3 font-mono text-[11px] text-ink-faint">
                    {r.language && <span>{r.language}</span>}
                    <span>★ {r.stargazers_count}</span>
                  </p>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="eyebrow mb-4">Contribution graph</h3>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`https://ghchart.rshah.org/2563eb/${site.github}`}
            alt={`GitHub contribution graph for ${site.github}`}
            className="w-full rounded-xl border border-line bg-white p-3"
            loading="lazy"
          />
        </div>
      </div>

      <aside className="space-y-8">
        <div>
          <h3 className="eyebrow mb-4">Languages</h3>
          <ul className="space-y-2">
            {langs.map((l) => (
              <li key={l.language} className="flex items-center justify-between text-sm">
                <span className="text-ink-muted">{l.language}</span>
                <span className="font-mono text-xs text-ink-faint">{l.pct}%</span>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="eyebrow mb-4">Recently pushed</h3>
          <ul className="space-y-2">
            {recent.map((r) => (
              <li key={r.name}>
                <a
                  href={r.html_url}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="font-mono text-sm text-ink-muted underline-offset-4 hover:text-ink hover:underline"
                >
                  {r.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
