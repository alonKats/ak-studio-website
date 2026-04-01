import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer className="bg-bg border-t border-white/5">
      <div className="mx-auto max-w-7xl px-8 py-16">
        <div className="flex flex-col justify-between gap-12 sm:flex-row">
          {/* Brand */}
          <div>
            <Image
              src="/images/logo.svg"
              alt="AK Studio"
              width={100}
              height={26}
              className="brightness-0 invert opacity-70"
            />
            <p className="mt-4 max-w-xs font-headline text-[10px] uppercase tracking-widest text-on-surface-variant/40">
              {siteConfig.tagline}
            </p>
          </div>

          {/* Links */}
          <div className="flex gap-16">
            <div>
              <p className="font-headline text-[10px] font-semibold uppercase tracking-widest text-secondary">Pages</p>
              <div className="mt-4 flex flex-col gap-3">
                <Link href="/services" className="font-headline text-[10px] uppercase tracking-widest text-white/40 transition-colors hover:text-brand-red">Services</Link>
                <Link href="/work" className="font-headline text-[10px] uppercase tracking-widest text-white/40 transition-colors hover:text-brand-red">Work</Link>
                <Link href="/blog" className="font-headline text-[10px] uppercase tracking-widest text-white/40 transition-colors hover:text-brand-red">Blog</Link>
                <Link href="/about" className="font-headline text-[10px] uppercase tracking-widest text-white/40 transition-colors hover:text-brand-red">About</Link>
              </div>
            </div>
            <div>
              <p className="font-headline text-[10px] font-semibold uppercase tracking-widest text-secondary">Connect</p>
              <div className="mt-4 flex flex-col gap-3">
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="font-headline text-[10px] uppercase tracking-widest text-white/40 transition-colors hover:text-brand-red">LinkedIn</a>
                <a href={siteConfig.socials.twitter} target="_blank" rel="noopener noreferrer" className="font-headline text-[10px] uppercase tracking-widest text-white/40 transition-colors hover:text-brand-red">X / Twitter</a>
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="font-headline text-[10px] uppercase tracking-widest text-white/40 transition-colors hover:text-brand-red">GitHub</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-headline text-[10px] uppercase tracking-widest text-white/20">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <a href="#" className="group inline-flex items-center gap-2 font-headline text-[10px] uppercase tracking-widest text-white/20 transition-colors hover:text-primary">
            Back to Top
            <span className="transition-transform group-hover:-translate-y-0.5">&uarr;</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
