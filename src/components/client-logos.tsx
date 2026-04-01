const clients = [
  { name: "Freightos", logo: "/images/clients/freightos.svg" },
  { name: "AppsFlyer", logo: "/images/clients/appsflyer.svg" },
  { name: "Datarails", logo: "/images/clients/datarails.svg" },
  { name: "ZenGo", logo: "/images/clients/zengo.svg" },
  { name: "Start.io", logo: "/images/clients/startio.svg" },
];

export function ClientLogos() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-14">
      {clients.map((client) => (
        <div key={client.name} className="text-text-muted/50 transition-colors hover:text-text-muted">
          <span className="font-display text-lg font-semibold tracking-tight">{client.name}</span>
        </div>
      ))}
    </div>
  );
}
