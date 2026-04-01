import Link from "next/link";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/service-card";
import { ClientLogos } from "@/components/client-logos";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 py-24 sm:py-32">
        <h1 className="max-w-2xl text-4xl font-bold tracking-tight text-brand sm:text-5xl">
          Web Development &amp; AI Solutions for Tech Companies
        </h1>
        <p className="mt-6 max-w-xl text-lg text-text-muted">
          We help international tech companies build, scale, and integrate AI into
          their web products. Trusted by teams at Freightos, AppsFlyer, and Datarails.
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            href="/contact"
            className="rounded-md bg-brand px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-brand-light"
          >
            Let's Talk
          </Link>
          <Link
            href="/work"
            className="rounded-md border border-border px-5 py-2.5 text-sm font-medium text-brand transition-colors hover:bg-surface-alt"
          >
            See Our Work
          </Link>
        </div>
      </section>

      {/* Client Logos */}
      <section className="border-y border-border bg-surface-alt py-12">
        <div className="mx-auto max-w-5xl px-6">
          <p className="mb-8 text-center text-sm font-medium text-text-muted">
            Trusted by engineering teams at
          </p>
          <ClientLogos />
        </div>
      </section>

      {/* Services Overview */}
      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-2xl font-bold text-brand">What We Do</h2>
        <p className="mt-2 text-text-muted">
          Four ways we help tech companies ship better products.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
        <div className="mt-8">
          <Link
            href="/services"
            className="text-sm font-medium text-brand underline underline-offset-4 hover:text-brand-light"
          >
            Learn more about our services
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border bg-brand py-20">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <h2 className="text-2xl font-bold text-white">Ready to build something?</h2>
          <p className="mt-3 text-white/70">
            Tell us about your project. We'll get back to you within 24 hours.
          </p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-md bg-accent px-6 py-3 font-medium text-brand transition-colors hover:bg-accent-hover"
          >
            Get in Touch
          </Link>
        </div>
      </section>
    </>
  );
}
