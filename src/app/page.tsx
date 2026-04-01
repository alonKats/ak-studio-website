import Link from "next/link";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/service-card";
import { ClientLogos } from "@/components/client-logos";

export default function Home() {
  return (
    <>
      {/* Hero — asymmetric, editorial layout */}
      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <div className="grid gap-12 sm:grid-cols-12">
          {/* Main headline area — takes 8 columns */}
          <div className="sm:col-span-8">
            {/* Decorative bracket above headline */}
            <p className="font-display text-sm font-bold tracking-widest text-brand-blue">
              &lt; AK Studio /&gt;
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight text-text sm:text-5xl lg:text-6xl">
              We build web products
              <br />
              <span className="text-brand-red">that actually work.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-text-muted leading-relaxed">
              Web development and AI solutions for international tech companies.
              Trusted by teams at Freightos, AppsFlyer, and Datarails since 2018.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="rounded-md bg-brand-red px-6 py-3 font-display text-sm font-semibold text-text-light transition-colors hover:bg-brand-red-light"
              >
                Let&apos;s Talk
              </Link>
              <Link
                href="/work"
                className="rounded-md border border-border px-6 py-3 font-display text-sm font-semibold text-text transition-colors hover:border-brand-blue hover:text-brand-blue"
              >
                See Our Work
              </Link>
            </div>
          </div>

          {/* Right side — decorative bracket element */}
          <div className="hidden items-end justify-end sm:col-span-4 sm:flex">
            <div className="select-none text-right" aria-hidden="true">
              <p className="font-display text-8xl font-bold leading-none text-brand-red/8">&lt;</p>
              <p className="font-display text-8xl font-bold leading-none text-brand-blue/8">/&gt;</p>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="border-y border-border bg-surface-alt py-14">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-8 text-center font-display text-xs font-semibold tracking-widest text-text-muted uppercase">
            Trusted by engineering teams at
          </p>
          <ClientLogos />
        </div>
      </section>

      {/* Services Overview — staggered grid, not uniform */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl">
          <p className="font-display text-sm font-bold tracking-widest text-brand-blue">
            &lt; Services /&gt;
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold text-text">What We Do</h2>
          <p className="mt-3 text-text-muted leading-relaxed">
            Four ways we help tech companies ship better products.
          </p>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
        <div className="mt-10">
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-brand-red transition-colors hover:text-brand-red-light"
          >
            Learn more about our services
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
      </section>

      {/* CTA — bold brand-red background */}
      <section className="bg-brand-red py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold text-text-light">
                Ready to build something?
              </h2>
              <p className="mt-3 max-w-md text-text-light/70">
                Tell us about your project. We&apos;ll get back to you within 24 hours.
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-md bg-surface px-8 py-3.5 font-display font-semibold text-text transition-colors hover:bg-surface-alt"
            >
              Get in Touch
            </Link>
          </div>
          {/* Decorative bracket */}
          <p className="mt-12 select-none font-display text-5xl font-bold text-text-light/8" aria-hidden="true">
            &lt; / &gt;
          </p>
        </div>
      </section>
    </>
  );
}
