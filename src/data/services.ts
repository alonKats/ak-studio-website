export interface Service {
  title: string;
  slug: string;
  summary: string;
  description: string;
  includes: string[];
  icon: string;
}

export const services: Service[] = [
  {
    title: "Web Development",
    slug: "web-development",
    summary: "Full-stack builds for tech companies",
    description:
      "Custom WordPress, Next.js, and Vue development. Marketing sites, web apps, headless architectures — built to perform and scale.",
    includes: [
      "Custom website builds from scratch",
      "Headless CMS architectures",
      "Web application development",
      "Performance optimization",
      "Migration & platform upgrades",
    ],
    icon: "{}",
  },
  {
    title: "AI Integration",
    slug: "ai-integration",
    summary: "Make AI actually work for your business",
    description:
      "We help businesses move past the AI hype into real, working implementations. Chatbots, workflow automation, AI-powered internal tools — things that save time and money.",
    includes: [
      "Custom AI chatbots & assistants",
      "Workflow automation with AI",
      "AI-powered internal tools",
      "LLM integration into existing products",
      "AI readiness assessments",
    ],
    icon: "AI",
  },
  {
    title: "Ongoing Support",
    slug: "ongoing-support",
    summary: "Retainer-based dev support you can count on",
    description:
      "Dedicated development support on a retainer basis. Bug fixes, updates, performance work, server management — we keep things running so you can focus on your product.",
    includes: [
      "Monthly retainer packages",
      "Bug fixes & troubleshooting",
      "Security updates & patches",
      "Performance monitoring",
      "Server management & DevOps",
    ],
    icon: ">>",
  },
  {
    title: "Consulting",
    slug: "consulting",
    summary: "Technical strategy for what's next",
    description:
      "Architecture reviews, AI readiness assessments, technology selection guidance. Get expert input before making big technical decisions.",
    includes: [
      "Architecture reviews",
      "AI readiness assessments",
      "Technology selection guidance",
      "Technical due diligence",
      "Team augmentation strategy",
    ],
    icon: "?!",
  },
];
