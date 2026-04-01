import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-alt">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-col justify-between gap-8 sm:flex-row">
          <div>
            <p className="text-lg font-bold text-brand">{siteConfig.name}</p>
            <p className="mt-1 text-sm text-text-muted">{siteConfig.tagline}</p>
          </div>
          <div className="flex gap-12">
            <div>
              <p className="text-sm font-medium text-brand">Pages</p>
              <div className="mt-2 flex flex-col gap-1">
                <Link href="/services" className="text-sm text-text-muted hover:text-brand">Services</Link>
                <Link href="/work" className="text-sm text-text-muted hover:text-brand">Work</Link>
                <Link href="/blog" className="text-sm text-text-muted hover:text-brand">Blog</Link>
                <Link href="/about" className="text-sm text-text-muted hover:text-brand">About</Link>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-brand">Connect</p>
              <div className="mt-2 flex flex-col gap-1">
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-brand">LinkedIn</a>
                <a href={siteConfig.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-brand">X / Twitter</a>
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-brand">GitHub</a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-border pt-8">
          <p className="text-sm text-text-muted">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
