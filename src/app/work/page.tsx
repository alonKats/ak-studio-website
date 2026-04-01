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
    <div className="mx-auto max-w-5xl px-6 py-20">
      <h1 className="text-3xl font-bold text-brand">Our Work</h1>
      <p className="mt-3 max-w-2xl text-lg text-text-muted">
        We've been building web products for international tech companies since 2018. Here are some of the teams we've worked with.
      </p>
      <div className="mt-8"><ClientLogos /></div>
      <div className="mt-12 grid gap-6">
        {caseStudies.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
      </div>
      <div className="mt-16 rounded-lg bg-brand p-8 text-center">
        <h2 className="text-xl font-semibold text-white">Want to be our next success story?</h2>
        <p className="mt-2 text-white/70">Let's talk about what we can build together.</p>
        <Link href="/contact" className="mt-4 inline-block rounded-md bg-accent px-5 py-2.5 font-medium text-brand hover:bg-accent-hover">Start a Project</Link>
      </div>
    </div>
  );
}
