import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-surface-dark text-text-light">
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex flex-col justify-between gap-12 sm:flex-row">
          {/* Brand */}
          <div>
            <p className="flex items-center gap-0.5 font-display text-xl font-bold tracking-tight">
              <span className="text-brand-red">&lt;</span>
              <span className="text-text-light">AK</span>
              <span className="text-brand-blue">Studio</span>
              <span className="text-brand-red">&gt;</span>
            </p>
            <p className="mt-2 text-sm text-text-light/60">{siteConfig.tagline}</p>
            {/* Decorative brackets */}
            <p className="mt-6 font-display text-4xl font-bold tracking-widest text-brand-red/10 select-none" aria-hidden="true">
              &lt; / &gt;
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div>
              <p className="text-sm font-semibold text-brand-blue">Pages</p>
              <div className="mt-3 flex flex-col gap-2">
                <Link href="/services" className="text-sm text-text-light/60 transition-colors hover:text-brand-red">Services</Link>
                <Link href="/work" className="text-sm text-text-light/60 transition-colors hover:text-brand-red">Work</Link>
                <Link href="/blog" className="text-sm text-text-light/60 transition-colors hover:text-brand-red">Blog</Link>
                <Link href="/about" className="text-sm text-text-light/60 transition-colors hover:text-brand-red">About</Link>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-brand-blue">Connect</p>
              <div className="mt-3 flex flex-col gap-2">
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-text-light/60 transition-colors hover:text-brand-red">LinkedIn</a>
                <a href={siteConfig.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-sm text-text-light/60 transition-colors hover:text-brand-red">X / Twitter</a>
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="text-sm text-text-light/60 transition-colors hover:text-brand-red">GitHub</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-text-light/10 pt-8">
          <p className="text-sm text-text-light/40">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
