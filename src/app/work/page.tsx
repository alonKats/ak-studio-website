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
    <div className="mx-auto max-w-6xl px-6 py-20">
      <p className="font-display text-sm font-bold tracking-widest text-brand-blue">
        &lt; Work /&gt;
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold text-text">Our Work</h1>
      <p className="mt-3 max-w-2xl text-lg text-text-muted leading-relaxed">
        We&apos;ve been building web products for international tech companies since 2018. Here are some of the teams we&apos;ve worked with.
      </p>
      <div className="mt-8"><ClientLogos /></div>
      <div className="mt-12 grid gap-6">
        {caseStudies.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
      </div>
      <div className="mt-16 rounded-lg bg-brand-red p-8 sm:p-10">
        <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold text-text-light">Want to be our next success story?</h2>
            <p className="mt-2 text-text-light/70">Let&apos;s talk about what we can build together.</p>
          </div>
          <Link href="/contact" className="shrink-0 rounded-md bg-surface px-6 py-2.5 font-display font-semibold text-text transition-colors hover:bg-surface-alt">
            Start a Project
          </Link>
        </div>
      </div>
    </div>
  );
}
