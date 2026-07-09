# Mubeen Abdul — Portfolio

A production-grade portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion. Designed to read like an engineer's site: every project is a full case study with architecture diagrams, schemas, API design, trade-offs, and lessons learned.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

Deploy by pushing to GitHub and importing the repo into Vercel — zero config needed.

## Make it yours (15 minutes)

Everything personal lives in a handful of files. Search for `TODO` across the repo, or go straight to:

| File | What to change |
|---|---|
| `lib/site.ts` | Name, headline, email, domain, GitHub username, LinkedIn, stats |
| `lib/projects.ts` | **Replace the two sample case studies with your real projects.** The structure is the case study — fill every field and the page builds itself. Diagrams are Mermaid strings. |
| `lib/experience.ts` | Your timeline |
| `lib/skills.ts` | Your skill groups |
| `content/blog/*.mdx` | Your posts (frontmatter: title, description, date, category, tags) |
| `public/headshot.jpg` | Your photo (square, ≥ 560px) — a gray placeholder ships by default |
| `public/resume.pdf` | Your resume (linked everywhere as "Download resume") |

Optional: set `GITHUB_TOKEN` in `.env.local` to raise the GitHub API rate limit for the live repo section.

## What's included

- **Case-study project pages** — overview, problem, research, architecture (Mermaid), DB schema, API design, auth flow, features, challenges, trade-offs, lessons, future work, results, timeline
- **Engineering process page** — the seven-step pipeline, rendered like a deployment log (the site's signature)
- **Blog** — MDX, categories, tags, search, reading time, table of contents, related posts, share buttons, RSS at `/rss.xml`
- **GitHub integration** — server-fetched repos, language stats, contribution graph; fails soft to an empty state
- **Command palette** — ⌘K / Ctrl+K, searches pages, projects, and actions
- **Dark / light mode** — system-aware, no flash
- **SEO** — metadata per page, Open Graph, Twitter cards, JSON-LD (Person + BlogPosting), sitemap, robots, canonical URLs
- **Accessibility** — skip link, focus-visible styles, ARIA labels, semantic HTML, `prefers-reduced-motion` respected everywhere
- **Performance** — Server Components by default, `next/font`, lazy Mermaid import, static generation for all content pages

## Structure

```
app/            routes (App Router, Server Components by default)
components/     reusable UI (client components only where interactivity requires)
lib/            single source of truth for all content + data fetching
content/blog/   MDX posts
public/         headshot, resume, favicon
```

## Notes on honesty

The two sample projects are realistic but fictional placeholders demonstrating the case-study format. Replace them with your real work before publishing — recruiters at good companies click the GitHub links.
