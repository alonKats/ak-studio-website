import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "AK Studio — web development and AI solutions, run by Alon Katziri from Costa Rica.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p className="font-display text-sm font-bold tracking-widest text-brand-blue">
        &lt; About /&gt;
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold text-text">About AK Studio</h1>

      <div className="mt-8 space-y-6 text-text-muted leading-relaxed">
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

        <h2 className="font-display text-xl font-semibold text-text pt-4">
          <span className="text-brand-red">&lt;</span> How We Work <span className="text-brand-red">/&gt;</span>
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

      <div className="mt-12 rounded-lg border border-brand-blue/20 bg-surface-alt p-8">
        <h2 className="font-display text-xl font-semibold text-text">Want to work together?</h2>
        <p className="mt-2 text-text-muted">
          I&apos;m always open to hearing about interesting projects.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-block rounded-md bg-brand-red px-6 py-2.5 font-display text-sm font-semibold text-text-light hover:bg-brand-red-light"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  );
}
