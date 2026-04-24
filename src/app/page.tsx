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

// Hero illustration — Bauhaus-leaning abstract composition. Concentric rings
// off-center, a single accent mark, one horizontal stroke. No literal metaphor;
// just art-directed restraint to balance the typography on the left.
function HeroIllustration() {
  return (
    <svg
      viewBox="0 0 600 800"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      aria-hidden="true"
    >
      {/* Outermost ring */}
      <circle cx="320" cy="380" r="280" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
      {/* Mid ring */}
      <circle cx="380" cy="320" r="180" stroke="currentColor" strokeOpacity="0.14" strokeWidth="1" />
      {/* Inner ring */}
      <circle cx="280" cy="420" r="100" stroke="currentColor" strokeOpacity="0.22" strokeWidth="1" />

      {/* Single horizontal mark cutting across */}
      <line
        x1="40"
        y1="540"
        x2="560"
        y2="540"
        stroke="currentColor"
        strokeOpacity="0.18"
        strokeWidth="1"
      />

      {/* Quiet accent dots, asymmetric */}
      <circle cx="180" cy="220" r="3" fill="currentColor" opacity="0.5" />
      <circle cx="470" cy="500" r="2.5" fill="currentColor" opacity="0.6" />
      <circle cx="220" cy="640" r="4" fill="currentColor" opacity="0.7" />

      {/* The single bold mark — meaningful by being alone */}
      <circle cx="320" cy="380" r="14" className="fill-[#ff5538]" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero — Danish-minimal with art-directed illustration on the right */}
      <section className="relative bg-bg pt-44 pb-32 sm:pt-48 sm:pb-40">
        <div className="mx-auto max-w-7xl px-8">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
            {/* Left column — copy */}
            <div className="lg:col-span-7 lg:pr-8">
              <h1 className="font-headline text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Not a vendor.<br />
                <span className="text-on-surface-variant">A team member.</span>
              </h1>

              <p className="mt-12 max-w-xl text-lg font-light leading-relaxed text-on-surface-variant sm:text-xl">
                Long-term engagements. In the Slack, in the meetings, on-call when things break. We build, advise, maintain, keep things backed up and secure. Most clients have been with us for years. A one-month project is the exception, not the norm.
              </p>
            </div>

            {/* Right column — illustration. Hidden on mobile. */}
            <div className="hidden lg:col-span-5 lg:block">
              <div className="relative h-[520px] w-full text-white">
                <HeroIllustration />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client logos — quiet social proof */}
      <section className="border-y border-white/5 bg-surface-low py-10">
        <ClientLogos />
      </section>

      {/* Blog — long-term engine. Three quiet rows. */}
      <section className="bg-bg py-32 sm:py-40">
        <div className="mx-auto max-w-5xl px-8">
          <p className="font-headline text-xs font-medium uppercase tracking-[0.3em] text-on-surface-variant/60">
            Recent writing
          </p>

          <ul className="mt-14 divide-y divide-white/5">
            {BLOG_TITLES.map((post) => (
              <li key={post.slug}>
                <Link
                  href="/blog"
                  className="group flex items-baseline justify-between gap-8 py-7 sm:py-9"
                >
                  <h2 className="font-headline text-2xl font-semibold leading-tight tracking-tight text-white/85 transition-colors group-hover:text-white sm:text-3xl lg:text-4xl">
                    {post.title}
                  </h2>
                  <span
                    aria-hidden="true"
                    className="hidden shrink-0 font-headline text-xs font-medium uppercase tracking-[0.3em] text-on-surface-variant/40 transition-colors group-hover:text-white sm:inline-block"
                  >
                    Read &rarr;
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/blog"
            className="mt-16 inline-block font-headline text-xs font-medium uppercase tracking-[0.3em] text-on-surface-variant/60 transition-colors hover:text-white"
          >
            All writing &rarr;
          </Link>
        </div>
      </section>

      {/* Contact — one line */}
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
