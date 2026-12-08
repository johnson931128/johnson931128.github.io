import { allPosts } from "content-collections";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import BackLink from "@/components/ui/back-link";

export const metadata: Metadata = {
  title: "Technical Articles",
  description: "Implementation notes, engineering principles, and reproducible project checks.",
};

export default function BlogPage() {
  const posts = [...allPosts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  return (
    <main id="blog" className="mx-auto max-w-3xl">
      <BackLink href="/#learning-notes">Engineering Notes</BackLink>
      <header className="my-8">
        <div className="flex items-baseline gap-4">
          <h1 className="text-4xl font-semibold tracking-tight">Technical Articles</h1>
          <span className="text-sm text-muted-foreground">{posts.length} posts</span>
        </div>
        <p className="mt-3 text-muted-foreground">Implementation notes, engineering principles, and reproducible project checks.</p>
      </header>
      {posts.length ? <ul className="divide-y divide-border rounded-xl border border-border bg-card">
        {posts.map((post) => <li key={post._meta.path}>
          <Link className="flex items-center justify-between gap-4 rounded-lg p-4 transition-colors hover:bg-accent active:bg-secondary sm:p-5" href={`/blog/${post._meta.path.replace(/\.mdx$/, "")}`}>
            <div><time className="font-mono text-xs text-muted-foreground" dateTime={post.publishedAt}>{post.publishedAt}</time>
              <h2 className="mt-1 font-semibold tracking-tight">{post.title}</h2><p className="mt-1 text-sm text-muted-foreground">{post.summary}</p></div>
            <ArrowRight aria-hidden className="size-4 shrink-0 text-primary" />
          </Link>
        </li>)}
      </ul> : <p>No blog posts yet. Check back soon!</p>}
    </main>
  );
}
