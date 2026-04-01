import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies } from "@/data/case-studies";
import { CaseStudyCard } from "@/components/case-study-card";
import { ClientLogos } from "@/components/client-logos";

export const metadata: Metadata = {
  title: "Work",
  description: "Case studies and client work from AK Studio — web development and AI integration.",
};

export default function WorkPage() {
  return (
    <div className="bg-bg pt-32 pb-20">
      <div className="mx-auto max-w-7xl px-8">
        <p className="font-headline text-sm font-medium uppercase tracking-widest text-secondary">
          &lt; Work /&gt;
        </p>
        <h1 className="mt-4 font-headline text-5xl font-bold uppercase tracking-tighter text-white sm:text-6xl lg:text-7xl">
          OUR WORK
        </h1>
        <p className="mt-6 max-w-2xl text-lg font-light leading-relaxed text-on-surface-variant">
          We&apos;ve been building web products for international tech companies since 2018. Here are some of the teams we&apos;ve worked with.
        </p>

        <div className="mt-12">
          <ClientLogos />
        </div>

        <div className="mt-16 grid gap-4">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>

        <div className="mt-20 bg-primary-container p-10 sm:p-14">
          <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-headline text-3xl font-bold uppercase tracking-tight text-white">Want to be our next success story?</h2>
              <p className="mt-3 text-white/70">Let&apos;s talk about what we can build together.</p>
            </div>
            <Link
              href="/contact"
              className="shrink-0 bg-white px-8 py-3.5 font-headline text-sm font-semibold uppercase tracking-widest text-[#131317] transition-colors hover:bg-on-surface"
            >
              START A PROJECT
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
