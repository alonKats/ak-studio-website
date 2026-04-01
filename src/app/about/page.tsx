import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "AK Studio — web development and AI solutions, run by Alon Katziri from Costa Rica.",
};

export default function AboutPage() {
  return (
    <div className="bg-bg pt-32 pb-20">
      <div className="mx-auto max-w-4xl px-8">
        <p className="font-headline text-sm font-medium uppercase tracking-widest text-secondary">
          &lt; About /&gt;
        </p>
        <h1 className="mt-4 font-headline text-5xl font-bold uppercase tracking-tighter text-white sm:text-6xl lg:text-7xl">
          ABOUT AK STUDIO
        </h1>

        {/* Stats row */}
        <div className="mt-14 flex flex-wrap gap-14 bg-surface-high py-10 px-8">
          <div>
            <p className="font-headline text-4xl font-bold text-primary-container">8+</p>
            <p className="mt-1 font-headline text-xs uppercase tracking-widest text-on-surface-variant/60">Years in Business</p>
          </div>
          <div>
            <p className="font-headline text-4xl font-bold text-primary-container">50+</p>
            <p className="mt-1 font-headline text-xs uppercase tracking-widest text-on-surface-variant/60">Projects Delivered</p>
          </div>
          <div>
            <p className="font-headline text-4xl font-bold text-primary-container">6</p>
            <p className="mt-1 font-headline text-xs uppercase tracking-widest text-on-surface-variant/60">Active Clients</p>
          </div>
        </div>

        <div className="mt-14 space-y-6 text-on-surface-variant leading-relaxed">
          <p>
            AK Studio is a web development and AI integration studio run by Alon
            Katziri. Based in Costa Rica, working with tech companies around the
            world — primarily in Israel, where the studio has deep roots in the
            startup ecosystem.
          </p>

          <p>
            Since 2018, we&apos;ve been building and maintaining web products for
            companies like Freightos, AppsFlyer, Datarails, and ZenGo. The work
            ranges from marketing sites and web applications to full-stack
            platforms and server infrastructure.
          </p>

          <p>
            As AI reshapes what&apos;s possible, we&apos;re expanding into AI integration —
            helping businesses move past the hype and into real, working
            implementations. Chatbots, workflow automation, AI-powered tools — the
            kind of stuff that actually saves time and money.
          </p>

          {/* Visual divider */}
          <div className="py-6">
            <div className="h-1 w-16 bg-primary-container" />
          </div>

          <h2 className="font-headline text-3xl font-bold uppercase tracking-tight text-white">
            HOW WE WORK
          </h2>

          <p>
            We&apos;re deliberately small. One senior developer, no layers, no account
            managers. When you work with us, you work directly with the person
            building your product. That means faster communication, better
            understanding of your needs, and higher quality output.
          </p>

          <p>
            Most of our clients stay with us for years — not because they&apos;re
            locked in, but because the work is good and the relationship is easy.
          </p>
        </div>

        <div className="mt-16 bg-surface-high p-10 transition-all duration-500 hover:bg-surface-highest">
          <h2 className="font-headline text-2xl font-bold uppercase tracking-tight text-white">Want to work together?</h2>
          <p className="mt-3 text-on-surface-variant">
            I&apos;m always open to hearing about interesting projects.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block bg-primary-container px-8 py-3.5 font-headline text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-brand-red"
          >
            GET IN TOUCH
          </Link>
        </div>
      </div>
    </div>
  );
}
