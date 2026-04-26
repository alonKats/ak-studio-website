import Image from "next/image";

const clients = [
  { name: "Freightos", logo: "/images/clients/freightos.svg" },
  { name: "AppsFlyer", logo: "/images/clients/appsflyer.svg" },
  { name: "Datarails", logo: "/images/clients/datarails.svg" },
  { name: "ZenGo", logo: "/images/clients/zengo.svg" },
  { name: "Start.io", logo: "/images/clients/startio.svg" },
  { name: "Lumigo", logo: "/images/clients/lumigo.svg" },
  { name: "Living Optics", logo: "/images/clients/living-optics.svg" },
  { name: "InfiniGrow", logo: "/images/clients/infinigrow.svg" },
  { name: "Studio Saxe", logo: "/images/clients/studio-saxe.png" },
  { name: "Europe Luxury Cars", logo: "/images/clients/europe-luxury-cars.png" },
  { name: "SpotitEarly", logo: "/images/clients/spotitearly.svg" },
  { name: "Maoz", logo: "/images/clients/maoz.svg" },
];

export function ClientLogos() {
  const doubled = [...clients, ...clients];

  return (
    <div className="relative w-full overflow-hidden">
      {/* Edge fade — bone bg → transparent so the marquee dissolves into the page */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 sm:w-32"
        style={{ background: "linear-gradient(to right, var(--color-bone), transparent)" }}
      />
      <div
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 sm:w-32"
        style={{ background: "linear-gradient(to left, var(--color-bone), transparent)" }}
      />

      <div className="marquee-track flex items-center gap-14 whitespace-nowrap sm:gap-20">
        {doubled.map((client, i) => (
          <div
            key={`${client.name}-${i}`}
            className="flex h-8 shrink-0 items-center justify-center sm:h-9"
            title={client.name}
          >
            <Image
              src={client.logo}
              alt={client.name}
              width={160}
              height={36}
              className="h-full w-auto object-contain opacity-30 grayscale transition-opacity duration-300 hover:opacity-90"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
