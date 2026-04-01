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
      <h1 className="text-3xl font-bold text-brand">About AK Studio</h1>

      <div className="mt-8 space-y-6 text-text-muted leading-relaxed">
        <p>
          AK Studio is a web development and AI integration studio run by Alon
          Katziri. Based in Costa Rica, working with tech companies around the
          world — primarily in Israel, where the studio has deep roots in the
          startup ecosystem.
        </p>

        <p>
          Since 2018, we've been building and maintaining web products for
          companies like Freightos, AppsFlyer, Datarails, and ZenGo. The work
          ranges from marketing sites and web applications to full-stack
          platforms and server infrastructure.
        </p>

        <p>
          As AI reshapes what's possible, we're expanding into AI integration —
          helping businesses move past the hype and into real, working
          implementations. Chatbots, workflow automation, AI-powered tools — the
          kind of stuff that actually saves time and money.
        </p>

        <h2 className="text-xl font-semibold text-brand pt-4">How We Work</h2>

        <p>
          We're deliberately small. One senior developer, no layers, no account
          managers. When you work with us, you work directly with the person
          building your product. That means faster communication, better
          understanding of your needs, and higher quality output.
        </p>

        <p>
          Most of our clients stay with us for years — not because they're
          locked in, but because the work is good and the relationship is easy.
        </p>
      </div>

      <div className="mt-12 rounded-lg bg-surface-alt p-8">
        <h2 className="text-xl font-semibold text-brand">Want to work together?</h2>
        <p className="mt-2 text-text-muted">
          I'm always open to hearing about interesting projects.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-light"
        >
          Get in Touch
        </Link>
      </div>
    </div>
  );
}
