import { site } from "./site";

export type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
};

const headers: HeadersInit = process.env.GITHUB_TOKEN
  ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
  : {};

// Revalidate hourly. Fails soft: the GitHub section renders an empty state
// rather than breaking the page if the API is unavailable or rate-limited.
export async function getRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${site.github}/repos?sort=pushed&per_page=100`,
      { headers, next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    return (await res.json()) as Repo[];
  } catch {
    return [];
  }
}

export function topRepos(repos: Repo[], n = 6): Repo[] {
  return [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count).slice(0, n);
}

export function recentRepos(repos: Repo[], n = 4): Repo[] {
  return [...repos]
    .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at))
    .slice(0, n);
}

export function languageStats(repos: Repo[]): { language: string; count: number; pct: number }[] {
  const counts = new Map<string, number>();
  for (const r of repos) if (r.language) counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
  const total = [...counts.values()].reduce((a, b) => a + b, 0) || 1;
  return [...counts.entries()]
    .map(([language, count]) => ({ language, count, pct: Math.round((count / total) * 100) }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);
}
