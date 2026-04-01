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
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Link href="/blog" className="group inline-flex items-center gap-2 text-sm text-text-muted hover:text-brand-red">
        <span className="transition-transform group-hover:-translate-x-1">&larr;</span>
        Back to blog
      </Link>
      <header className="mt-6">
        <div className="flex items-center gap-3 text-sm text-text-muted">
          <time>{date}</time>
          {categories.length > 0 && (<><span className="text-brand-red">-</span><span>{categories.join(", ")}</span></>)}
        </div>
        <h1 className="mt-3 font-display text-3xl font-bold text-text sm:text-4xl">{stripHtml(post.title.rendered)}</h1>
      </header>
      {/* Content from self-hosted WordPress admin (trusted source) */}
      <div
        className="prose prose-lg mt-8 max-w-none text-text-muted prose-headings:font-display prose-headings:text-text prose-a:text-brand-red prose-a:underline-offset-4 hover:prose-a:text-brand-red-light"
        dangerouslySetInnerHTML={{ __html: post.content.rendered }}
      />
      <div className="mt-16 border-t border-border pt-8">
        <Link href="/contact" className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-brand-red hover:text-brand-red-light">
          Have a question or want to discuss? Get in touch
          <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
        </Link>
      </div>
    </article>
  );
}
