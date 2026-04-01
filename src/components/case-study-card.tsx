import { CaseStudy } from "@/data/case-studies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <div className="rounded-lg border border-border bg-white p-8">
      <p className="text-sm font-medium text-accent">{study.client}</p>
      <h3 className="mt-2 text-xl font-semibold text-brand">{study.title}</h3>
      <p className="mt-3 text-text-muted">{study.summary}</p>
      <div className="mt-6">
        <h4 className="text-sm font-medium text-brand">Challenge</h4>
        <p className="mt-1 text-sm text-text-muted">{study.challenge}</p>
      </div>
      <div className="mt-4">
        <h4 className="text-sm font-medium text-brand">Solution</h4>
        <p className="mt-1 text-sm text-text-muted">{study.solution}</p>
      </div>
      <div className="mt-4">
        <h4 className="text-sm font-medium text-brand">Results</h4>
        <ul className="mt-1 space-y-1">
          {study.results.map((result) => (
            <li key={result} className="flex items-start gap-2 text-sm text-text-muted">
              <span className="text-accent">-</span>
              {result}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-6 flex flex-wrap gap-2">
        {study.stack.map((tech) => (
          <span key={tech} className="rounded-full bg-surface-alt px-3 py-1 text-xs font-medium text-text-muted">{tech}</span>
        ))}
      </div>
    </div>
  );
}
