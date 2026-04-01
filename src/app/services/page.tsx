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
    <div className="bg-bg pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-8">
        <p className="font-headline text-sm font-medium uppercase tracking-widest text-secondary">
          &lt; Services /&gt;
        </p>
        <h1 className="mt-4 font-headline text-5xl font-bold uppercase tracking-tighter text-white sm:text-6xl lg:text-7xl">
          SERVICES
        </h1>
        <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-on-surface-variant">
          We work with tech companies at every stage — from building your first
          marketing site to integrating AI into your product. Here&apos;s how we can
          help.
        </p>

        <div className="mt-16 grid gap-4">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} variant="full" index={i} />
          ))}
        </div>

        <div className="mt-20 bg-surface-high p-10 sm:p-14">
          <h2 className="font-headline text-3xl font-bold uppercase tracking-tight text-white">Not sure what you need?</h2>
          <p className="mt-3 text-on-surface-variant">
            Let&apos;s talk. We&apos;ll figure out the right approach together.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block bg-primary-container px-8 py-3.5 font-headline text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-brand-red"
          >
            START A CONVERSATION
          </Link>
        </div>
      </div>
    </div>
  );
}
