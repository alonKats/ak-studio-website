import Link from "next/link";
import { ClientLogos } from "@/components/client-logos";
import { siteConfig } from "@/data/site";

// Placeholder titles — first 5 published posts will replace this list.
// Drafted in docs/agents/pen/drafts/.
const BLOG_TITLES: { title: string; slug: string }[] = [
  { title: "Why We Chose to Stay Small (And Why Our Clients Love It)", slug: "staying-small" },
  { title: "5 Things You Can Automate Today With AI (That You're Probably Still Doing Manually)", slug: "ai-automations" },
  { title: "People Are Asking to Buy My AI Assistant. There's No Product Yet.", slug: "ai-product-gap" },
  { title: "7 CLI Tools That Save Me Hours Every Week", slug: "cli-tools" },
  { title: "AI Isn't Magic — It's Plumbing", slug: "ai-isnt-magic" },
];

export default function Home() {
  return (
    <>
      {/* Hero — Danish-minimal. One room. No pitch. */}
      <section className="relative bg-bg pt-48 pb-40">
        <div className="mx-auto max-w-5xl px-8">
          <h1 className="font-headline text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
            Not a vendor.<br />
            <span className="text-on-surface-variant">A team member.</span>
          </h1>

          <p className="mt-14 max-w-2xl text-lg font-light leading-relaxed text-on-surface-variant sm:text-xl">
            Long-term engagements. In the Slack, in the meetings, on-call when things break. We build, advise, maintain, keep things backed up and secure. Most clients have been with us for years. A one-month project is the exception, not the norm.
          </p>
        </div>
      </section>

      {/* Client logos — quiet social proof. The paragraph above doesn't need to name industries; the logos do it. */}
      <section className="border-y border-white/5 bg-surface-low py-10">
        <ClientLogos />
      </section>

      {/* Blog — the long-term engine. Typography wall. */}
      <section className="bg-bg py-40">
        <div className="mx-auto max-w-5xl px-8">
          <p className="font-headline text-xs font-medium uppercase tracking-[0.3em] text-on-surface-variant/60">
            Recent writing
          </p>

          <ul className="mt-16 space-y-10 sm:space-y-14">
            {BLOG_TITLES.map((post) => (
              <li key={post.slug}>
                <Link
                  href="/blog"
                  className="group block"
                >
                  <h2 className="font-headline text-3xl font-semibold leading-tight tracking-tight text-white/85 transition-colors group-hover:text-white sm:text-4xl lg:text-5xl">
                    {post.title}
                  </h2>
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/blog"
            className="mt-20 inline-block font-headline text-xs font-medium uppercase tracking-[0.3em] text-on-surface-variant/60 transition-colors hover:text-white"
          >
            All writing &rarr;
          </Link>
        </div>
      </section>

      {/* Contact — one line. */}
      <section className="border-t border-white/5 bg-bg py-24">
        <div className="mx-auto max-w-5xl px-8">
          <p className="font-headline text-xs font-medium uppercase tracking-[0.3em] text-on-surface-variant/60">
            Want to talk?
          </p>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-4 block font-headline text-2xl font-semibold text-white transition-colors hover:text-on-surface-variant sm:text-3xl"
          >
            {siteConfig.email}
          </a>
        </div>
      </section>
    </>
  );
}
