import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getPostBySlug, getPosts } from "@/lib/wordpress";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, "");
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Not Found" };
  return {
    title: stripHtml(post.title.rendered),
    description: stripHtml(post.excerpt.rendered).slice(0, 160),
  };
}

export const dynamicParams = true;

export async function generateStaticParams() {
  try {
    const posts = await getPosts();
    return posts.map((post) => ({ slug: post.slug }));
  } catch {
    return [];
  }
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const categories = post._embedded?.["wp:term"]?.[0]?.map((term) => term.name) || [];
  const date = new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

  return (
    <article className="bg-bg pt-32 pb-20">
      <div className="mx-auto max-w-3xl px-8">
        <Link href="/blog" className="group inline-flex items-center gap-2 font-headline text-xs uppercase tracking-widest text-on-surface-variant/60 hover:text-primary">
          <span className="transition-transform group-hover:-translate-x-1">&larr;</span>
          Back to blog
        </Link>
        <header className="mt-8">
          <div className="flex items-center gap-3 text-sm text-on-surface-variant/60">
            <time>{date}</time>
            {categories.length > 0 && (
              <>
                <span className="text-primary-container">/</span>
                <span className="font-headline text-xs uppercase tracking-widest text-secondary">{categories.join(", ")}</span>
              </>
            )}
          </div>
          <h1 className="mt-4 font-headline text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {stripHtml(post.title.rendered)}
          </h1>
        </header>
        {/* Content from self-hosted WordPress admin (trusted source) */}
        <div
          className="prose prose-lg prose-invert mt-12 max-w-none text-on-surface-variant prose-headings:font-headline prose-headings:text-white prose-headings:tracking-tight prose-a:text-secondary prose-a:underline-offset-4 hover:prose-a:text-primary prose-strong:text-on-surface prose-code:text-secondary"
          dangerouslySetInnerHTML={{ __html: post.content.rendered }}
        />
        <div className="mt-20 border-t border-white/5 pt-8">
          <Link href="/contact" className="group inline-flex items-center gap-2 font-headline text-sm font-semibold uppercase tracking-widest text-primary transition-colors hover:text-primary-container">
            Have a question? Get in touch
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
