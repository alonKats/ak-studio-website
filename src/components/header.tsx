"use client";

import { useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/data/site";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-border">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight text-brand">{siteConfig.name}</Link>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-text-muted transition-colors hover:text-brand">{link.label}</Link>
          ))}
          <Link href="/contact" className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-light">Let&apos;s Talk</Link>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden text-brand" aria-label="Toggle menu">
          {mobileOpen ? <span className="text-2xl">&times;</span> : <span className="text-2xl">&#9776;</span>}
        </button>
      </nav>
      {mobileOpen && (
        <div className="border-t border-border px-6 pb-4 md:hidden">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="block py-2 text-sm text-text-muted hover:text-brand">{link.label}</Link>
          ))}
          <Link href="/contact" onClick={() => setMobileOpen(false)} className="mt-2 block rounded-md bg-brand px-4 py-2 text-center text-sm font-medium text-white hover:bg-brand-light">Let&apos;s Talk</Link>
        </div>
      )}
    </header>
  );
}
