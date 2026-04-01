import Link from "next/link";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/service-card";
import { ClientLogos } from "@/components/client-logos";
import { caseStudies } from "@/data/case-studies";
import { siteConfig } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen overflow-hidden bg-bg pt-48 pb-32">
        {/* Background glow */}
        <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[800px] bg-primary-container/5 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-8">
          <div className="grid grid-cols-12 gap-4">
            {/* Tag line */}
            <div className="col-span-12">
              <p className="font-headline text-sm font-medium tracking-widest text-secondary">
                &lt; &gt; Architectural Engineering
              </p>
            </div>

            {/* Headline */}
            <div className="col-span-12 lg:col-span-10 mt-6">
              <h1 className="font-headline text-[clamp(3.5rem,10vw,8rem)] font-bold leading-[0.9] tracking-tighter">
                <span className="text-white">WEB DEV</span>
                <br />
                <span className="text-stroke text-[clamp(3.5rem,10vw,8rem)]">&amp;</span>{" "}
                <span className="text-primary">AI SOLUTIONS</span>
              </h1>
            </div>

            {/* Description — offset right */}
            <div className="col-span-12 sm:col-span-5 sm:col-start-8 mt-10">
              <p className="text-lg font-light leading-relaxed text-on-surface-variant">
                Web development and AI solutions for international tech companies.
                Trusted by teams at Freightos, AppsFlyer, and Datarails since 2018.
              </p>
            </div>

            {/* Buttons */}
            <div className="col-span-12 mt-10 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="bg-primary-container px-8 py-4 font-headline text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-brand-red"
              >
                START A PROJECT
              </Link>
              <Link
                href="/work"
                className="px-8 py-4 font-headline text-sm font-semibold uppercase tracking-widest text-white/70 transition-colors hover:text-white"
              >
                [ VIEW WORK ]
              </Link>
            </div>

            {/* Stats row */}
            <div className="col-span-12 mt-20 flex flex-wrap gap-14">
              <div>
                <p className="font-headline text-4xl font-bold text-white">8+</p>
                <p className="mt-1 font-headline text-xs uppercase tracking-widest text-on-surface-variant/60">Years in Business</p>
              </div>
              <div>
                <p className="font-headline text-4xl font-bold text-white">50+</p>
                <p className="mt-1 font-headline text-xs uppercase tracking-widest text-on-surface-variant/60">Projects Delivered</p>
              </div>
              <div>
                <p className="font-headline text-4xl font-bold text-white">6</p>
                <p className="mt-1 font-headline text-xs uppercase tracking-widest text-on-surface-variant/60">Active Clients</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="bg-surface-low py-20">
        <div className="mx-auto max-w-7xl px-8">
          <ClientLogos />
        </div>
      </section>

      {/* Services */}
      <section className="bg-bg py-32">
        <div className="mx-auto max-w-7xl px-8">
          <h2 className="font-headline text-6xl font-bold uppercase tracking-tighter text-white sm:text-7xl lg:text-8xl">
            &lt; SERVICES /&gt;
          </h2>
          <div className="mt-4 h-1 w-24 bg-primary-container" />

          <div className="mt-16 grid gap-0 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>

          <div className="mt-12">
            <Link
              href="/services"
              className="group inline-flex items-center gap-2 font-headline text-sm font-semibold uppercase tracking-widest text-primary transition-colors hover:text-primary-container"
            >
              All Services
              <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Work — SELECTED ARTIFACTS */}
      <section className="bg-surface-low py-32">
        <div className="mx-auto max-w-7xl px-8">
          <div className="flex items-end justify-between mb-16">
            <h2 className="font-headline text-6xl font-bold uppercase tracking-tighter text-white sm:text-7xl lg:text-8xl">
              SELECTED<br />ARTIFACTS
            </h2>
            <Link
              href="/work"
              className="hidden sm:inline-flex items-center gap-2 font-headline text-sm font-semibold uppercase tracking-widest text-primary transition-colors hover:text-primary-container"
            >
              View Portfolio &rarr;
            </Link>
          </div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Card 1 — Freightos (large) */}
            <div className="group relative h-[500px] overflow-hidden lg:col-span-8 lg:h-[600px]">
              <div className="absolute inset-0 bg-surface-high transition-colors duration-700 group-hover:bg-surface-highest" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8 lg:p-12">
                <p className="font-headline text-sm font-medium uppercase tracking-widest text-primary">
                  01 / GLOBAL FREIGHT PLATFORM
                </p>
                <h3 className="mt-3 font-headline text-3xl font-bold uppercase tracking-tight text-white lg:text-5xl">
                  FREIGHTOS<br />WEBCARGO
                </h3>
                <p className="mt-3 max-w-md text-sm text-on-surface-variant/60">
                  {caseStudies[0].summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {caseStudies[0].stack.map((tech) => (
                    <span key={tech} className="bg-white/5 px-3 py-1 font-headline text-[10px] uppercase tracking-widest text-secondary">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Card 2 — Datarails */}
            <div className="group relative h-[500px] overflow-hidden lg:col-span-4 lg:h-[600px]">
              <div className="absolute inset-0 bg-surface transition-colors duration-700 group-hover:bg-surface-high" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8">
                <p className="font-headline text-sm font-medium uppercase tracking-widest text-secondary">
                  02 / FINTECH AUTOMATION
                </p>
                <h3 className="mt-3 font-headline text-3xl font-bold uppercase tracking-tight text-white lg:text-4xl">
                  DATARAILS<br />FP&amp;A
                </h3>
                <p className="mt-3 text-sm text-on-surface-variant/60">
                  {caseStudies[2].summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {caseStudies[2].stack.map((tech) => (
                    <span key={tech} className="bg-white/5 px-3 py-1 font-headline text-[10px] uppercase tracking-widest text-secondary">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/work"
            className="mt-8 inline-flex items-center gap-2 font-headline text-sm font-semibold uppercase tracking-widest text-primary transition-colors hover:text-primary-container sm:hidden"
          >
            View Portfolio &rarr;
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-bg py-40">
        {/* Bracket watermarks */}
        <div className="pointer-events-none absolute top-1/2 left-8 -translate-y-1/2 font-headline text-[20rem] font-bold text-white/[0.03] leading-none select-none" aria-hidden="true">
          {"{"}
        </div>
        <div className="pointer-events-none absolute top-1/2 right-8 -translate-y-1/2 font-headline text-[20rem] font-bold text-white/[0.03] leading-none select-none" aria-hidden="true">
          {"}"}
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-8 text-center">
          <h2 className="font-headline text-5xl font-bold uppercase tracking-tighter text-white sm:text-7xl lg:text-[10rem] lg:leading-[0.9]">
            READY TO<br />
            <span className="italic text-primary">COMPILE?</span>
          </h2>

          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-12 inline-block font-headline text-xl font-medium tracking-wide text-secondary transition-colors hover:text-white sm:text-2xl"
          >
            &lt; {siteConfig.email} &gt;
          </a>

          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-block bg-primary-container px-10 py-5 font-headline text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-brand-red"
            >
              START A PROJECT
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
