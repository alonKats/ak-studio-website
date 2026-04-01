import { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  variant?: "compact" | "full";
  index?: number;
}

export function ServiceCard({ service, variant = "compact", index = 0 }: ServiceCardProps) {
  const number = String(index + 1).padStart(2, "0");
  const isEven = index % 2 === 0;

  if (variant === "compact") {
    return (
      <div className={`group relative ${isEven ? "" : "sm:translate-y-6"}`}>
        <div className="rounded-lg border border-border bg-surface p-6 transition-colors hover:border-brand-blue/40">
          {/* Number + bracket accent */}
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold text-brand-red/20">{number}</span>
            <span className="font-display text-lg font-bold text-brand-red">&lt;</span>
            <span className="font-display text-lg font-bold text-brand-red">/&gt;</span>
          </div>
          <h3 className="mt-4 font-display text-lg font-semibold text-text">{service.title}</h3>
          <p className="mt-2 text-sm text-text-muted leading-relaxed">{service.summary}</p>
        </div>
      </div>
    );
  }

  // Full variant -- alternating layout for visual rhythm
  return (
    <div className={`flex flex-col gap-6 rounded-lg border border-border bg-surface p-8 sm:flex-row sm:items-start ${isEven ? "" : "sm:flex-row-reverse"}`}>
      {/* Left: number and bracket */}
      <div className="flex shrink-0 flex-col items-center sm:w-20">
        <span className="font-display text-4xl font-bold text-brand-red/15">{number}</span>
        <span className="mt-1 font-display text-xl font-bold text-brand-blue">&lt;/&gt;</span>
      </div>

      {/* Right: content */}
      <div className="flex-1">
        <h3 className="font-display text-xl font-semibold text-text">{service.title}</h3>
        <p className="mt-3 text-text-muted leading-relaxed">{service.description}</p>
        <ul className="mt-5 space-y-2">
          {service.includes.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-text-muted">
              <span className="mt-0.5 font-display font-bold text-brand-red">&gt;</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
