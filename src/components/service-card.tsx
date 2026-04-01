import { Service } from "@/data/services";
import { serviceIcons } from "@/components/icons";

interface ServiceCardProps {
  service: Service;
  variant?: "compact" | "full";
  index?: number;
}

export function ServiceCard({ service, variant = "compact", index = 0 }: ServiceCardProps) {
  const IconComponent = serviceIcons[service.slug];

  if (variant === "compact") {
    return (
      <div className="group relative">
        <div className="flex items-start gap-5 rounded-lg border border-border bg-surface p-6 transition-all duration-200 hover:border-brand-blue/50 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-blue/5">
          {/* Icon */}
          <div className="shrink-0 mt-0.5">
            {IconComponent && <IconComponent size={48} />}
          </div>
          {/* Text */}
          <div>
            <h3 className="font-display text-lg font-semibold text-text">{service.title}</h3>
            <p className="mt-1.5 text-sm text-text-muted leading-relaxed">{service.summary}</p>
          </div>
        </div>
      </div>
    );
  }

  // Full variant — icon top, colored left border, content below
  return (
    <div className="group rounded-lg border border-border bg-surface p-8 border-l-[3px] border-l-brand-red transition-all duration-200 hover:border-l-brand-blue hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-blue/5">
      {/* Icon */}
      <div className="mb-5">
        {IconComponent && <IconComponent size={56} />}
      </div>

      {/* Content */}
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
  );
}
