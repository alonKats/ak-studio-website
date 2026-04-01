const clients = [
  { name: "Freightos" },
  { name: "AppsFlyer" },
  { name: "Datarails" },
  { name: "ZenGo" },
  { name: "Start.io" },
];

export function ClientLogos() {
  return (
    <div className="flex flex-wrap items-center justify-start gap-x-12 gap-y-6">
      {clients.map((client) => (
        <span
          key={client.name}
          className="font-headline text-xl font-bold tracking-tighter text-white opacity-40 grayscale transition-all duration-700 hover:opacity-100 hover:grayscale-0 cursor-default sm:text-2xl"
        >
          {client.name}
        </span>
      ))}
    </div>
  );
}
