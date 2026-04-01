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
      <Link href="/blog" className="text-sm text-text-muted hover:text-brand">&larr; Back to blog</Link>
      <header className="mt-6">
        <div className="flex items-center gap-3 text-sm text-text-muted">
          <time>{date}</time>
          {categories.length > 0 && (<><span>-</span><span>{categories.join(", ")}</span></>)}
        </div>
        <h1 className="mt-3 text-3xl font-bold text-brand sm:text-4xl">{stripHtml(post.title.rendered)}</h1>
      </header>
      {/* Content from self-hosted WordPress admin (trusted source) */}
      <div
        className="prose prose-lg mt-8 max-w-none text-text-muted prose-headings:text-brand prose-a:text-brand"
        dangerouslySetInnerHTML={{ __html: post.content.rendered }}
      />
      <div className="mt-16 border-t border-border pt-8">
        <Link href="/contact" className="text-sm font-medium text-brand underline underline-offset-4 hover:text-brand-light">Have a question or want to discuss? Get in touch</Link>
      </div>
    </article>
  );
}
