import Link from "next/link";
import Image from "next/image";
import { services } from "@/data/services";
import { ServiceCard } from "@/components/service-card";
import { ClientLogos } from "@/components/client-logos";
import { caseStudies } from "@/data/case-studies";
import { siteConfig } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-glow relative overflow-hidden bg-bg pt-44 pb-0">
        {/* Accent line — left edge */}
        <div className="absolute top-0 left-0 h-full w-[2px] bg-gradient-to-b from-transparent via-primary-container to-transparent opacity-40" />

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
                We build, scale, and maintain web products for tech companies — and integrate AI where it actually makes a difference. One senior dev, zero layers, full ownership.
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
                className="border border-white/10 px-8 py-4 font-headline text-sm font-semibold uppercase tracking-widest text-white/70 transition-all hover:border-secondary/40 hover:text-secondary"
              >
                VIEW WORK
              </Link>
            </div>
          </div>
        </div>

        {/* Wave transition */}
        <div className="relative mt-10 h-36 sm:h-44">
          <p className="absolute inset-x-0 top-1 z-20 text-center font-headline text-[10px] font-medium uppercase tracking-[0.3em] text-secondary sm:text-xs">
            Keeping you above the waterline
          </p>
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 1500 100"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Deep water base */}
            <path className="wave-3" d="M0,50 C180,72 320,28 500,50 C680,72 820,28 1000,50 C1180,72 1320,28 1500,50 L1500,100 L0,100 Z" fill="#062430" />
            {/* Teal mid wave */}
            <path className="wave-2" d="M0,42 C200,68 300,16 500,42 C700,68 800,16 1000,42 C1200,68 1300,16 1500,42 L1500,100 L0,100 Z" fill="rgba(1, 182, 211, 0.20)" />
            {/* Cyan glow layer */}
            <path className="wave-1" d="M0,34 C150,56 350,12 500,34 C650,56 850,12 1000,34 C1150,56 1350,12 1500,34 L1500,100 L0,100 Z" fill="rgba(75, 215, 245, 0.08)" />
            {/* Surface wave */}
            <path className="wave-1" d="M0,30 C150,52 350,8 500,30 C650,52 850,8 1000,30 C1150,52 1350,8 1500,30 L1500,100 L0,100 Z" fill="#1b1b1f" />
            {/* Bright cyan crest line */}
            <path className="wave-1" d="M0,30 C150,52 350,8 500,30 C650,52 850,8 1000,30 C1150,52 1350,8 1500,30" fill="none" stroke="#4bd7f5" strokeWidth="2.5" strokeOpacity="0.6" />
            {/* Secondary glow behind crest */}
            <path className="wave-1" d="M0,30 C150,52 350,8 500,30 C650,52 850,8 1000,30 C1150,52 1350,8 1500,30" fill="none" stroke="#4bd7f5" strokeWidth="12" strokeOpacity="0.08" />
          </svg>
        </div>
      </section>

      {/* Client Logos — full-width infinite ticker */}
      <section className="bg-surface-low py-8">
        <ClientLogos />
      </section>

      {/* Services */}
      <section className="relative bg-bg py-32">
        {/* Subtle colored accent */}
        <div className="pointer-events-none absolute top-0 right-0 h-[400px] w-[400px] bg-primary-container/5 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-headline text-6xl font-bold uppercase tracking-tighter text-white sm:text-7xl lg:text-8xl">
                &lt; SERVICES /&gt;
              </h2>
              <div className="mt-4 h-1 w-24 bg-primary-container" />
            </div>
            <Link
              href="/services"
              className="group hidden items-center gap-2 font-headline text-sm font-semibold uppercase tracking-widest text-primary transition-colors hover:text-primary-container sm:inline-flex"
            >
              All Services
              <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
            </Link>
          </div>

          <div className="mt-16 grid gap-[1px] bg-white/5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, i) => (
              <ServiceCard key={service.slug} service={service} index={i} />
            ))}
          </div>

          <Link
            href="/services"
            className="group mt-8 inline-flex items-center gap-2 font-headline text-sm font-semibold uppercase tracking-widest text-primary transition-colors hover:text-primary-container sm:hidden"
          >
            All Services
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </Link>
        </div>
      </section>

      {/* Featured Work — SELECTED ARTIFACTS */}
      <section className="relative bg-surface-low py-32">
        <div className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[500px] bg-secondary-container/5 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl px-8">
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
              {caseStudies[0].image && (
                <Image
                  src={caseStudies[0].image}
                  alt={caseStudies[0].client}
                  fill
                  className="object-cover object-top opacity-30 transition-opacity duration-700 group-hover:opacity-50"
                />
              )}
              <div className="absolute inset-0 bg-surface-high/60 transition-colors duration-700 group-hover:bg-surface-highest/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              {/* Color accent on hover */}
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary-container transition-all duration-700 group-hover:w-full" />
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
              {caseStudies[2].image && (
                <Image
                  src={caseStudies[2].image}
                  alt={caseStudies[2].client}
                  fill
                  className="object-cover object-top opacity-25 transition-opacity duration-700 group-hover:opacity-45"
                />
              )}
              <div className="absolute inset-0 bg-surface/60 transition-colors duration-700 group-hover:bg-surface-high/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-secondary-container transition-all duration-700 group-hover:w-full" />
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

            {/* Card 3 — AppsFlyer (wide) */}
            <div className="group relative h-[400px] overflow-hidden lg:col-span-12">
              {caseStudies[1].image && (
                <Image
                  src={caseStudies[1].image}
                  alt={caseStudies[1].client}
                  fill
                  className="object-cover object-top opacity-20 transition-opacity duration-700 group-hover:opacity-40"
                />
              )}
              <div className="absolute inset-0 bg-surface-high/60 transition-colors duration-700 group-hover:bg-surface-highest/40" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute bottom-0 left-0 h-1 w-0 bg-primary-container transition-all duration-700 group-hover:w-full" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8 lg:p-12">
                <p className="font-headline text-sm font-medium uppercase tracking-widest text-primary">
                  03 / MOBILE ATTRIBUTION LEADER
                </p>
                <h3 className="mt-3 font-headline text-3xl font-bold uppercase tracking-tight text-white lg:text-5xl">
                  APPSFLYER
                </h3>
                <p className="mt-3 max-w-lg text-sm text-on-surface-variant/60">
                  {caseStudies[1].summary}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {caseStudies[1].stack.map((tech) => (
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
        {/* Color glow behind CTA */}
        <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[600px] bg-primary-container/8 blur-[120px]" />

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
