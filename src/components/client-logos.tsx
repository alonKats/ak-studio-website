const clients = [
  { name: "Freightos", logo: "/images/clients/freightos.svg" },
  { name: "AppsFlyer", logo: "/images/clients/appsflyer.svg" },
  { name: "Datarails", logo: "/images/clients/datarails.svg" },
  { name: "ZenGo", logo: "/images/clients/zengo.svg" },
  { name: "Start.io", logo: "/images/clients/startio.svg" },
];

export function ClientLogos() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 sm:gap-x-4">
      {clients.map((client, i) => (
        <div key={client.name} className="flex items-center gap-x-6 sm:gap-x-4">
          {/* Separator dot (not before first item) */}
          {i > 0 && (
            <span className="hidden sm:block w-1 h-1 rounded-full bg-text-muted/30" />
          )}
          <span className="font-display text-xl font-bold tracking-tight text-text-muted/40 transition-all duration-200 hover:text-text cursor-default sm:text-2xl">
            {client.name}
          </span>
        </div>
      ))}
    </div>
  );
}
