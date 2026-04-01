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
    <div className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-3xl font-bold text-brand">Services</h1>
      <p className="mt-3 max-w-2xl text-lg text-text-muted">
        We work with tech companies at every stage — from building your first
        marketing site to integrating AI into your product. Here's how we can
        help.
      </p>

      <div className="mt-12 grid gap-6">
        {services.map((service) => (
          <ServiceCard key={service.slug} service={service} variant="full" />
        ))}
      </div>

      <div className="mt-16 rounded-lg bg-surface-alt p-8 text-center">
        <h2 className="text-xl font-semibold text-brand">Not sure what you need?</h2>
        <p className="mt-2 text-text-muted">
          Let's talk. We'll figure out the right approach together.
        </p>
        <Link
          href="/contact"
          className="mt-4 inline-block rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-light"
        >
          Start a Conversation
        </Link>
      </div>
    </div>
  );
}
