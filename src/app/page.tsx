import Link from "next/link";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/service-card";
import { ClientLogos } from "@/components/client-logos";

export default function Home() {
  return (
    <>
      {/* Hero — full-width typographic impact */}
      <section className="mx-auto max-w-6xl px-6 py-28 sm:py-36">
        {/* Decorative bracket tag */}
        <p className="font-display text-sm font-bold tracking-widest text-brand-blue">
          &lt; AK Studio /&gt;
        </p>

        <h1 className="mt-5 max-w-4xl font-display text-5xl font-bold tracking-tight text-text sm:text-6xl lg:text-7xl leading-[1.08]">
          We build web products
          <br />
          <span className="text-brand-red">that actually work.</span>
        </h1>

        {/* Animated red accent line */}
        <div className="mt-6 h-[3px] w-24 bg-brand-red rounded-full" />

        <p className="mt-6 max-w-lg text-lg text-text-muted leading-relaxed">
          Web development and AI solutions for international tech companies.
          Trusted by teams at Freightos, AppsFlyer, and Datarails since 2018.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/contact"
            className="rounded-md bg-brand-red px-6 py-3 font-display text-sm font-semibold text-text-light transition-all hover:bg-brand-red-light hover:shadow-lg hover:shadow-brand-red/20"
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

        {/* Stats row */}
        <div className="mt-14 flex flex-wrap gap-10 sm:gap-16">
          <div>
            <p className="font-display text-3xl font-bold text-text">8+</p>
            <p className="mt-1 text-sm text-text-muted">Years in Business</p>
          </div>
          <div className="hidden sm:block w-px bg-border" />
          <div>
            <p className="font-display text-3xl font-bold text-text">50+</p>
            <p className="mt-1 text-sm text-text-muted">Projects Delivered</p>
          </div>
          <div className="hidden sm:block w-px bg-border" />
          <div>
            <p className="font-display text-3xl font-bold text-text">6</p>
            <p className="mt-1 text-sm text-text-muted">Active Clients</p>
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

      {/* Services Overview */}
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

      {/* Our Approach — value props */}
      <section className="border-y border-border bg-surface-alt py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-14">
            <p className="font-display text-sm font-bold tracking-widest text-brand-blue">
              &lt; Approach /&gt;
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-text">Why Teams Choose Us</h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-3">
            {/* Direct Access */}
            <div className="group rounded-lg border border-border bg-surface p-8 transition-all duration-200 hover:border-brand-red/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-red/5">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-display text-3xl font-bold text-brand-red/20">01</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <h3 className="font-display text-lg font-semibold text-text">Direct Access</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                Work directly with a senior developer. No layers, no account managers, no telephone game.
              </p>
            </div>

            {/* Battle-Tested */}
            <div className="group rounded-lg border border-border bg-surface p-8 transition-all duration-200 hover:border-brand-blue/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-blue/5">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-display text-3xl font-bold text-brand-blue/20">02</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <h3 className="font-display text-lg font-semibold text-text">Battle-Tested</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                8+ years building for companies like Freightos, AppsFlyer, and Datarails. We&apos;ve seen it all.
              </p>
            </div>

            {/* AI-Forward */}
            <div className="group rounded-lg border border-border bg-surface p-8 transition-all duration-200 hover:border-brand-red/40 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-red/5">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-display text-3xl font-bold text-brand-red/20">03</span>
                <div className="h-px flex-1 bg-border" />
              </div>
              <h3 className="font-display text-lg font-semibold text-text">AI-Forward</h3>
              <p className="mt-2 text-sm text-text-muted leading-relaxed">
                We don&apos;t just build sites. We integrate AI that actually works — chatbots, automation, intelligent tools.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA — angled top, richer design */}
      <section className="relative bg-brand-red py-24 overflow-hidden">
        {/* Angled top edge */}
        <div className="absolute top-0 left-0 right-0 h-12 bg-surface-alt" style={{ clipPath: "polygon(0 0, 100% 0, 100% 0%, 0 100%)" }} />

        <div className="mx-auto max-w-6xl px-6 relative z-10">
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold text-text-light sm:text-4xl">
                Ready to build something?
              </h2>
              <p className="mt-3 max-w-md text-text-light/70">
                Tell us about your project. We&apos;ll get back to you within 24 hours.
              </p>
              {/* Social proof */}
              <p className="mt-5 text-sm text-text-light/50 italic">
                &ldquo;AK Studio has been our go-to dev partner for 3+ years. Fast, reliable, no surprises.&rdquo;
              </p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 rounded-md bg-white px-8 py-3.5 font-display font-semibold text-brand-red transition-all hover:bg-surface-alt hover:shadow-lg"
            >
              Get in Touch
            </Link>
          </div>
        </div>

        {/* Subtle background bracket watermark */}
        <div className="absolute bottom-4 right-8 font-display text-7xl font-bold text-text-light/[0.04] select-none" aria-hidden="true">
          &lt;/&gt;
        </div>
      </section>
    </>
  );
}
