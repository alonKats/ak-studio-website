import type { Metadata } from "next";
import { getPosts } from "@/lib/wordpress";
import { BlogPostCard } from "@/components/blog-post-card";

export const metadata: Metadata = {
  title: "Blog",
  description: "Insights on web development, AI integration, and building tech products.",
};

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p className="font-display text-sm font-bold tracking-widest text-brand-blue">
        &lt; Blog /&gt;
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold text-text">Blog</h1>
      <p className="mt-3 text-lg text-text-muted leading-relaxed">
        Thoughts on web development, AI, and building products for tech companies.
      </p>
      {posts.length === 0 ? (
        <p className="mt-8 text-text-muted">Posts coming soon.</p>
      ) : (
        <div className="mt-8 grid gap-4">
          {posts.map((post) => (<BlogPostCard key={post.id} post={post} />))}
        </div>
      )}
    </div>
  );
}
