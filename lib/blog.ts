import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  tags: string[];
  readingTime: string;
};

export type Post = PostMeta & { content: string };

function readingTime(text: string): string {
  const words = text.trim().split(/\s+/).length;
  return `${Math.max(1, Math.round(words / 220))} min read`;
}

export function getAllPosts(): Post[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: data.title ?? "Untitled",
        description: data.description ?? "",
        date: data.date ?? "1970-01-01",
        category: data.category ?? "Software Engineering",
        tags: data.tags ?? [],
        readingTime: readingTime(content),
        content,
      };
    })
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export function getPost(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function relatedPosts(post: Post, n = 2): PostMeta[] {
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => {
      const overlap = (x: Post) =>
        (x.category === post.category ? 2 : 0) + x.tags.filter((t) => post.tags.includes(t)).length;
      return overlap(b as Post) - overlap(a as Post);
    })
    .slice(0, n);
}

export const categories = [
  "Software Engineering",
  "AI",
  "Machine Learning",
  "Python",
  "React",
  "Backend",
  "Databases",
  "Career",
  "Interview Prep",
];
