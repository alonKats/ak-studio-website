"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#131317]/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-5">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-0.5">
          <Image src="/images/logo.svg" alt="AK Studio" width={120} height={52} priority className="brightness-0 invert" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-headline text-xs font-medium uppercase tracking-widest text-white/70 transition-colors hover:text-brand-red"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="bg-primary-container px-6 py-2.5 font-headline text-xs font-semibold uppercase tracking-widest text-white transition-colors hover:bg-brand-red"
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-white md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? (
            <span className="text-2xl font-light">&times;</span>
          ) : (
            <span className="text-2xl">&#9776;</span>
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="bg-surface px-8 pb-8 pt-4 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 font-headline text-xs font-medium uppercase tracking-widest text-white/70 hover:text-brand-red"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 block bg-primary-container px-6 py-2.5 text-center font-headline text-xs font-semibold uppercase tracking-widest text-white hover:bg-brand-red"
          >
            Let&apos;s Talk
          </Link>
        </div>
      )}
    </header>
  );
}
