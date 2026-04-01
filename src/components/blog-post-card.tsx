import Link from "next/link";
import { WPPost } from "@/lib/wordpress";

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "");
}

export function BlogPostCard({ post }: { post: WPPost }) {
  const categories = post._embedded?.["wp:term"]?.[0]?.map((term) => term.name) || [];
  const date = new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <article className="rounded-lg border border-border bg-white p-6">
      <div className="flex items-center gap-3 text-sm text-text-muted">
        <time>{date}</time>
        {categories.length > 0 && (<><span>-</span><span>{categories.join(", ")}</span></>)}
      </div>
      <Link href={`/blog/${post.slug}`}>
        <h2 className="mt-2 text-xl font-semibold text-brand hover:text-brand-light">{stripHtml(post.title.rendered)}</h2>
      </Link>
      <p className="mt-2 text-text-muted line-clamp-3 text-sm">{stripHtml(post.excerpt.rendered)}</p>
      <Link href={`/blog/${post.slug}`} className="mt-3 inline-block text-sm font-medium text-brand underline underline-offset-4 hover:text-brand-light">Read more</Link>
    </article>
  );
}
