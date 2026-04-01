import type { Metadata } from "next";
import Link from "next/link";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/service-card";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web development, AI integration, ongoing support, and consulting for tech companies.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-display text-sm font-bold tracking-widest text-brand-blue">
        &lt; Services /&gt;
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold text-text">Services</h1>
      <p className="mt-3 max-w-2xl text-lg text-text-muted leading-relaxed">
        We work with tech companies at every stage — from building your first
        marketing site to integrating AI into your product. Here&apos;s how we can
        help.
      </p>

      <div className="mt-12 grid gap-6">
        {services.map((service, i) => (
          <ServiceCard key={service.slug} service={service} variant="full" index={i} />
        ))}
      </div>

      <div className="mt-16 rounded-lg border border-brand-blue/20 bg-surface-alt p-8 text-center">
        <h2 className="font-display text-xl font-semibold text-text">Not sure what you need?</h2>
        <p className="mt-2 text-text-muted">
          Let&apos;s talk. We&apos;ll figure out the right approach together.
        </p>
        <Link
          href="/contact"
          className="mt-5 inline-block rounded-md bg-brand-red px-6 py-2.5 font-display text-sm font-semibold text-text-light hover:bg-brand-red-light"
        >
          Start a Conversation
        </Link>
      </div>
    </div>
  );
}
