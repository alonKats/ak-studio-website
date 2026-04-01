import { Service } from "@/data/services";

interface ServiceCardProps {
  service: Service;
  variant?: "compact" | "full";
  index?: number;
}

const hoverColors = [
  "hover:bg-primary-container",
  "hover:bg-secondary-container",
  "hover:bg-white hover:text-[#131317]",
  "hover:bg-surface-highest",
];

const baseBgColors = [
  "bg-surface",
  "bg-surface-high",
  "bg-surface-low",
  "bg-surface-highest",
];

const accentColors = [
  "bg-primary-container",
  "bg-secondary-container",
  "bg-primary",
  "bg-secondary",
];

export function ServiceCard({ service, variant = "compact", index = 0 }: ServiceCardProps) {
  const num = String(index + 1).padStart(2, "0");
  const hoverColor = hoverColors[index % hoverColors.length];
  const baseBg = baseBgColors[index % baseBgColors.length];
  const accent = accentColors[index % accentColors.length];

  if (variant === "compact") {
    return (
      <div className={`group relative aspect-square ${baseBg} p-8 transition-all duration-500 ${hoverColor} flex flex-col justify-between overflow-hidden`}>
        {/* Top accent line */}
        <div className={`absolute top-0 left-0 h-[3px] w-12 ${accent} transition-all duration-500 group-hover:w-full`} />

        {/* Number watermark */}
        <span className="font-headline text-5xl font-bold text-white/10 transition-colors duration-500 group-hover:text-white/20">
          {num}
        </span>

        {/* Content */}
        <div>
          <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-white sm:text-3xl">
            {service.title.split(" ").map((word, i) => (
              <span key={i}>
                {word}
                {i < service.title.split(" ").length - 1 && <br />}
              </span>
            ))}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-white/60 transition-colors duration-500 group-hover:text-white/80">
            {service.summary}
          </p>
        </div>

        {/* Bracket watermark */}
        <span className="pointer-events-none absolute top-4 right-4 font-headline text-6xl font-bold text-white/[0.04] select-none" aria-hidden="true">
          /&gt;
        </span>
      </div>
    );
  }

  // Full variant — for services page
  return (
    <div className={`group ${baseBg} p-8 sm:p-10 transition-all duration-500 ${hoverColor} overflow-hidden`}>
      <div className="flex items-start gap-6">
        <span className="font-headline text-5xl font-bold text-white/10 transition-colors duration-500 group-hover:text-white/20">
          {num}
        </span>
        <div className="flex-1">
          <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-white">
            {service.title}
          </h3>
          <p className="mt-3 text-on-surface-variant leading-relaxed">{service.description}</p>
          <ul className="mt-5 space-y-2">
            {service.includes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-on-surface-variant/70">
                <span className="mt-0.5 font-headline font-bold text-primary-container">&gt;</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
