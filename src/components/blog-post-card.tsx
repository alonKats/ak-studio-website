import Link from "next/link";
import { WPPost } from "@/lib/wordpress";

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "");
}

export function BlogPostCard({ post }: { post: WPPost }) {
  const categories = post._embedded?.["wp:term"]?.[0]?.map((term) => term.name) || [];
  const date = new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <article className="bg-surface-high p-8 transition-all duration-500 hover:bg-surface-highest">
      <div className="flex items-center gap-3 text-sm text-on-surface-variant/60">
        <time>{date}</time>
        {categories.length > 0 && (
          <>
            <span className="text-primary-container">/</span>
            <span className="font-headline text-xs uppercase tracking-widest text-secondary">{categories.join(", ")}</span>
          </>
        )}
      </div>
      <Link href={`/blog/${post.slug}`}>
        <h2 className="mt-3 font-headline text-xl font-bold tracking-tight text-white transition-colors hover:text-primary">
          {stripHtml(post.title.rendered)}
        </h2>
      </Link>
      <p className="mt-3 text-sm leading-relaxed text-on-surface-variant/60 line-clamp-3">
        {stripHtml(post.excerpt.rendered)}
      </p>
      <Link
        href={`/blog/${post.slug}`}
        className="group mt-4 inline-flex items-center gap-2 font-headline text-sm font-semibold uppercase tracking-widest text-primary transition-colors hover:text-primary-container"
      >
        Read more
        <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
      </Link>
    </article>
  );
}
