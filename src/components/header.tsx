import Link from "next/link";

export function Header() {
  const linkClass =
    "text-[15px] text-ink no-underline hover:underline hover:underline-offset-[0.2em] hover:decoration-1";

  return (
    <header
      className="flex items-center justify-between py-8"
      style={{ paddingLeft: "var(--margin-page)", paddingRight: "var(--margin-page)" }}
    >
      <Link
        href="/"
        className="font-display text-[26px] tracking-[-0.02em] text-ink no-underline"
      >
        AK Studio
      </Link>
      <nav className="flex items-baseline gap-9">
        <Link href="/work" className={linkClass}>Work</Link>
        <Link href="/about" className={linkClass}>Studio</Link>
        <Link href="/blog" className={linkClass}>Writing</Link>
        <Link
          href="#contact"
          className="text-[15px] text-ink underline underline-offset-[0.2em] decoration-1"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}
