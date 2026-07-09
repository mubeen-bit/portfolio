import type { Metadata } from "next";
import { Section } from "@/components/section";
import { getAllPosts } from "@/lib/blog";
import { BlogExplorer } from "@/components/blog-explorer";

export const metadata: Metadata = {
  title: "Blog",
  description: "Writing about software engineering, AI, and what production teaches.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const posts = getAllPosts().map(({ content, ...meta }) => meta);
  return (
    <Section
      eyebrow="Blog"
      title="Notes from production"
      lead="What I learn by shipping — written up so it's useful to someone else, including future me."
    >
      <BlogExplorer posts={posts} />
    </Section>
  );
}
