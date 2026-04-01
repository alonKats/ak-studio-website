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
    <div className="bg-bg pt-32 pb-20">
      <div className="mx-auto max-w-3xl px-8">
        <p className="font-headline text-sm font-medium uppercase tracking-widest text-secondary">
          &lt; Blog /&gt;
        </p>
        <h1 className="mt-4 font-headline text-5xl font-bold uppercase tracking-tighter text-white sm:text-6xl">
          BLOG
        </h1>
        <p className="mt-6 text-lg font-light leading-relaxed text-on-surface-variant">
          Thoughts on web development, AI, and building products for tech companies.
        </p>
        {posts.length === 0 ? (
          <p className="mt-12 text-on-surface-variant/60">Posts coming soon.</p>
        ) : (
          <div className="mt-12 grid gap-4">
            {posts.map((post) => (<BlogPostCard key={post.id} post={post} />))}
          </div>
        )}
      </div>
    </div>
  );
}
