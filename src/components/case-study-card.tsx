import { CaseStudy } from "@/data/case-studies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-8">
      <p className="font-display text-sm font-semibold text-brand-blue">{study.client}</p>
      <h3 className="mt-2 font-display text-xl font-semibold text-text">{study.title}</h3>
      <p className="mt-3 text-text-muted leading-relaxed">{study.summary}</p>
      <div className="mt-6">
        <h4 className="font-display text-sm font-semibold text-text">
          <span className="text-brand-red">&lt;</span> Challenge <span className="text-brand-red">/&gt;</span>
        </h4>
        <p className="mt-1 text-sm text-text-muted">{study.challenge}</p>
      </div>
      <div className="mt-4">
        <h4 className="font-display text-sm font-semibold text-text">
          <span className="text-brand-red">&lt;</span> Solution <span className="text-brand-red">/&gt;</span>
        </h4>
        <p className="mt-1 text-sm text-text-muted">{study.solution}</p>
      </div>
      <div className="mt-4">
        <h4 className="font-display text-sm font-semibold text-text">
          <span className="text-brand-red">&lt;</span> Results <span className="text-brand-red">/&gt;</span>
        </h4>
        <ul className="mt-1 space-y-1">
          {study.results.map((result) => (
            <li key={result} className="flex items-start gap-2.5 text-sm text-text-muted">
              <span className="mt-0.5 font-display font-bold text-brand-red">&gt;</span>
              {result}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {study.stack.map((tech) => (
          <span key={tech} className="rounded-full border border-brand-blue/20 bg-brand-blue/5 px-3 py-1 text-xs font-medium text-brand-blue-dark">{tech}</span>
        ))}
      </div>
    </div>
  );
}
