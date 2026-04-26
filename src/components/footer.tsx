import { siteConfig } from "@/data/site";

export function Footer() {
  return (
    <footer
      className="flex items-baseline justify-between border-t border-ink py-10 text-[14px]"
      style={{ paddingLeft: "var(--margin-page)", paddingRight: "var(--margin-page)" }}
    >
      <span className="font-display text-[22px] tracking-[-0.02em] text-ink">
        AK Studio
      </span>
      <div className="flex gap-7 text-stone uppercase tracking-[0.12em] text-[12px]">
        <span>Costa Rica · Remote</span>
        <a
          href={`mailto:${siteConfig.email}`}
          className="text-stone no-underline hover:underline hover:underline-offset-[0.2em] hover:decoration-1"
        >
          {siteConfig.email}
        </a>
        <span>© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
