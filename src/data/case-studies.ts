export interface CaseStudy {
  slug: string;
  client: string;
  title: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  stack: string[];
  logo: string;
  image?: string;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "freightos",
    client: "Freightos",
    title: "Multi-Brand Web Platform for Global Freight",
    summary: "Ongoing development and maintenance of web properties across ClearIT and WebCargo brands.",
    challenge: "Freightos operates multiple web brands (ClearIT, WebCargo) that need consistent quality, fast iteration, and reliable infrastructure across marketing sites and web applications.",
    solution: "Dedicated development support covering WordPress builds, custom web applications in Next.js and Vue, server management, and continuous improvements. Working as an embedded extension of their team.",
    results: ["5+ years of continuous collaboration", "Multiple brand websites built and maintained", "Seamless support across WordPress, Next.js, and Vue stacks"],
    stack: ["WordPress", "Next.js", "Vue", "DevOps"],
    logo: "/images/clients/freightos.svg",
    image: "/images/portfolio/freightos.png",
  },
  {
    slug: "appsflyer",
    client: "AppsFlyer",
    title: "Marketing Site Development for Mobile Attribution Leader",
    summary: "Web development support for one of the world's leading mobile attribution platforms.",
    challenge: "AppsFlyer's web presence needs to match the quality and scale of their product — fast, polished, and always up to date.",
    solution: "Ongoing web development support handling site updates, new page builds, and technical improvements across their marketing web stack.",
    results: ["Consistent delivery across multiple projects", "Fast turnaround on time-sensitive marketing pages", "Reliable partnership spanning multiple years"],
    stack: ["WordPress", "Next.js"],
    logo: "/images/clients/appsflyer.svg",
    image: "/images/portfolio/appsflyer.png",
  },
  {
    slug: "datarails",
    client: "Datarails",
    title: "Web Development for FP&A Automation Platform",
    summary: "Long-term web development partnership with a leading financial planning platform.",
    challenge: "Datarails needed reliable, senior-level web development to support their growing online presence as they scaled.",
    solution: "Multi-year development engagement covering their marketing site, landing pages, and web infrastructure — adapting as their needs evolved.",
    results: ["6+ years of continuous collaboration", "Adapted to evolving tech stack requirements", "Supported growth from startup to established platform"],
    stack: ["WordPress", "Next.js", "Vue"],
    logo: "/images/clients/datarails.svg",
    image: "/images/portfolio/datarails.png",
  },
];
