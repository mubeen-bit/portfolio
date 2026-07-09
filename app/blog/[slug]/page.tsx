import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPost, relatedPosts } from "@/lib/blog";
import { ReadingProgress } from "@/components/reading-progress";
import { ShareButtons } from "@/components/share-buttons";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const post = getPost(params.slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date },
    twitter: { card: "summary_large_image", title: post.title, description: post.description },
  };
}

// Simple table of contents from ## headings.
function toc(content: string) {
  return [...content.matchAll(/^## (.+)$/gm)].map((m) => ({
    text: m[1],
    id: m[1].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  }));
}

const mdxComponents = {
  h2: (props: React.HTMLAttributes<HTMLHeadingElement>) => {
    const id = String(props.children).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    return <h2 id={id} className="scroll-mt-20" {...props} />;
  },
};

export default function PostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();
  const headings = toc(post.content);
  const related = relatedPosts(post);
  const url = `${site.url}/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    url,
  };

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-content px-6 py-16 sm:py-20">
        <div className="mx-auto grid max-w-content gap-14 lg:grid-cols-[1fr_220px]">
          <div className="min-w-0 max-w-2xl">
            <Link href="/blog" className="text-sm text-ink-faint hover:text-ink">← All posts</Link>
            <p className="mt-8 flex flex-wrap gap-x-3 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-faint">
              <span className="text-accent">{post.category}</span>
              <time dateTime={post.date}>
                {new Date(post.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </time>
              <span>{post.readingTime}</span>
            </p>
            <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">{post.title}</h1>
            <p className="mt-3 text-lg text-ink-muted">{post.description}</p>

            <div className="prose-site mt-10">
              <MDXRemote source={post.content} components={mdxComponents} />
            </div>

            <div className="mt-10 flex flex-wrap gap-1.5">
              {post.tags.map((t) => (
                <span key={t} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                  #{t}
                </span>
              ))}
            </div>

            <ShareButtons title={post.title} url={url} />

            {related.length > 0 && (
              <section className="mt-14 border-t border-line pt-8">
                <h2 className="eyebrow mb-4">Related posts</h2>
                <ul className="space-y-3">
                  {related.map((r) => (
                    <li key={r.slug}>
                      <Link href={`/blog/${r.slug}`} className="font-display font-medium hover:text-accent">
                        {r.title}
                      </Link>
                      <p className="text-sm text-ink-muted">{r.description}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {headings.length > 1 && (
            <nav aria-label="Table of contents" className="hidden lg:block">
              <div className="sticky top-20">
                <p className="eyebrow mb-3">On this page</p>
                <ul className="space-y-2 border-l border-line pl-4 text-sm">
                  {headings.map((h) => (
                    <li key={h.id}>
                      <a href={`#${h.id}`} className="text-ink-muted hover:text-ink">{h.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>
          )}
        </div>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
