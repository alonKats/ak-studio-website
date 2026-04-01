import Link from "next/link";
import { WPPost } from "@/lib/wordpress";

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "");
}

export function BlogPostCard({ post }: { post: WPPost }) {
  const categories = post._embedded?.["wp:term"]?.[0]?.map((term) => term.name) || [];
  const date = new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <article className="rounded-lg border border-border bg-surface p-6">
      <div className="flex items-center gap-3 text-sm text-text-muted">
        <time>{date}</time>
        {categories.length > 0 && (<><span className="text-brand-red">-</span><span>{categories.join(", ")}</span></>)}
      </div>
      <Link href={`/blog/${post.slug}`}>
        <h2 className="mt-2 font-display text-xl font-semibold text-text transition-colors hover:text-brand-red">{stripHtml(post.title.rendered)}</h2>
      </Link>
      <p className="mt-2 text-text-muted line-clamp-3 text-sm leading-relaxed">{stripHtml(post.excerpt.rendered)}</p>
      <Link
        href={`/blog/${post.slug}`}
        className="group mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand-red hover:text-brand-red-light"
      >
        Read more
        <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
      </Link>
    </article>
  );
}
