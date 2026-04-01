"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="border-b border-border bg-surface">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        {/* Logo with bracket motif */}
        <Link href="/" className="flex items-center gap-0.5 font-display text-xl font-bold tracking-tight">
          <span className="text-brand-red">&lt;</span>
          <span className="text-text">AK</span>
          <span className="text-brand-blue">Studio</span>
          <span className="text-brand-red">&gt;</span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-text-muted transition-colors hover:text-brand-red"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="rounded-md bg-brand-red px-5 py-2.5 text-sm font-semibold text-text-light transition-colors hover:bg-brand-red-light"
          >
            Let&apos;s Talk
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="text-text md:hidden"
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
        <div className="border-t border-border px-6 pb-6 pt-2 md:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-3 text-sm font-medium text-text-muted hover:text-brand-red"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-3 block rounded-md bg-brand-red px-4 py-2.5 text-center text-sm font-semibold text-text-light hover:bg-brand-red-light"
          >
            Let&apos;s Talk
          </Link>
        </div>
      )}
    </header>
  );
}
