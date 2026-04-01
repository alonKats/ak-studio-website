import { CaseStudy } from "@/data/case-studies";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <div className="bg-surface-high p-8 sm:p-10 transition-all duration-500 hover:bg-surface-highest">
      <p className="font-headline text-sm font-medium uppercase tracking-widest text-secondary">{study.client}</p>
      <h3 className="mt-3 font-headline text-2xl font-bold uppercase tracking-tight text-white">{study.title}</h3>
      <p className="mt-4 text-on-surface-variant leading-relaxed">{study.summary}</p>

      <div className="mt-8">
        <h4 className="font-headline text-xs font-semibold uppercase tracking-widest text-primary">
          Challenge
        </h4>
        <p className="mt-2 text-sm text-on-surface-variant/70">{study.challenge}</p>
      </div>

      <div className="mt-6">
        <h4 className="font-headline text-xs font-semibold uppercase tracking-widest text-primary">
          Solution
        </h4>
        <p className="mt-2 text-sm text-on-surface-variant/70">{study.solution}</p>
      </div>

      <div className="mt-6">
        <h4 className="font-headline text-xs font-semibold uppercase tracking-widest text-primary">
          Results
        </h4>
        <ul className="mt-2 space-y-1.5">
          {study.results.map((result) => (
            <li key={result} className="flex items-start gap-2.5 text-sm text-on-surface-variant/70">
              <span className="mt-0.5 font-headline font-bold text-primary-container">&gt;</span>
              {result}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 flex flex-wrap gap-2">
        {study.stack.map((tech) => (
          <span key={tech} className="bg-white/5 px-3 py-1 font-headline text-[10px] uppercase tracking-widest text-secondary">
            {tech}
          </span>
        ))}
      </div>
    </div>
  );
}
