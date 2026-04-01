import { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  variant?: "compact" | "full";
}

export function ServiceCard({ service, variant = "compact" }: ServiceCardProps) {
  if (variant === "compact") {
    return (
      <div className="rounded-lg border border-border bg-white p-6">
        <span className="text-lg font-mono font-bold text-accent">{service.icon}</span>
        <h3 className="mt-3 text-lg font-semibold text-brand">{service.title}</h3>
        <p className="mt-2 text-sm text-text-muted">{service.summary}</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-white p-8">
      <span className="text-lg font-mono font-bold text-accent">{service.icon}</span>
      <h3 className="mt-3 text-xl font-semibold text-brand">{service.title}</h3>
      <p className="mt-3 text-text-muted">{service.description}</p>
      <ul className="mt-4 space-y-2">
        {service.includes.map((item) => (
          <li key={item} className="flex items-start gap-2 text-sm text-text-muted">
            <span className="mt-1 text-accent">-</span>
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
