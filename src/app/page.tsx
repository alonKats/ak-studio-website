import Link from "next/link";
import { ClientLogos } from "@/components/client-logos";
import { siteConfig } from "@/data/site";

// Selected work — abstracted (no client names; logos above carry attribution).
// Italic in the display face is part of the brand voice; alternate visually.
const WORK_ROWS: { year: string; title: string; kind: string; italic?: boolean }[] = [
  { year: "2024", title: "Tariff Simulator + multi-domain SEO", kind: "Series B · LegalTech" },
  { year: "2024", title: "Blog system rewrite + accessibility", kind: "Public · Fintech", italic: true },
  { year: "2023", title: "Smart-app banner + cache hardening", kind: "Series C · Crypto" },
  { year: "2023", title: "Multi-brand Vue + WordPress platform", kind: "Public · Logistics", italic: true },
  { year: "2022", title: "ROI calculator + marketing site", kind: "Public · MarTech" },
  { year: "2021", title: "Sponsor microsites + LPs", kind: "Public · AdTech", italic: true },
];

// Writing — Pen drafts, planned for May 2026 publication.
const WRITING_ROWS: { title: string; date: string; italic?: boolean }[] = [
  { title: "Why we chose to stay small (and why our clients love it)", date: "May 2026" },
  { title: "Five things you can automate today with AI", date: "May 2026", italic: true },
  { title: "People are asking to buy my AI assistant. There's no product yet.", date: "May 2026" },
  { title: "Seven CLI tools that save me hours every week", date: "May 2026", italic: true },
  { title: "AI isn't magic — it's plumbing", date: "May 2026" },
];

export default function Home() {
  return (
    <>
      {/* Hero — type-driven. One-liner spans the grid, paragraph offset right. */}
      <section
        className="grid items-end gap-12"
        style={{
          gridTemplateColumns: "1fr 1fr",
          paddingLeft: "var(--margin-page)",
          paddingRight: "var(--margin-page)",
          paddingTop: 80,
          paddingBottom: 120,
        }}
      >
        <h1
          className="font-display text-ink"
          style={{
            gridColumn: "1 / span 2",
            fontSize: "clamp(72px, 11vw, 156px)",
            lineHeight: 0.92,
            letterSpacing: "-0.03em",
            margin: 0,
            fontWeight: 400,
            textWrap: "balance",
          }}
        >
          Not a vendor.{" "}
          <em className="italic" style={{ color: "var(--color-signal)", fontWeight: "inherit" }}>
            A team member.
          </em>
        </h1>
        <div />
        <div>
          <p className="text-ink" style={{ fontSize: 22, lineHeight: 1.4, maxWidth: "40ch", margin: 0 }}>
            AK Studio has spent six years building software inside hi-tech companies. We don&apos;t pitch. We don&apos;t hand off. We sit with the team, write the code, and stay through the next thing.
          </p>
          <div className="mt-8 text-[18px]">
            <a
              href="#contact"
              className="text-ink underline underline-offset-[0.2em] decoration-1 hover:decoration-2"
            >
              Start a conversation →
            </a>
          </div>
        </div>
      </section>

      {/* Client logos — quiet horizontal marquee. Industries shown via logos, not copy. */}
      <section className="py-10">
        <ClientLogos />
      </section>

      {/* Manifesto — single full-bleed signal-orange section. The brand's compositional anchor. */}
      <section
        id="studio"
        className="bg-signal text-bone"
        style={{
          paddingLeft: "var(--margin-page)",
          paddingRight: "var(--margin-page)",
          paddingTop: 160,
          paddingBottom: 160,
        }}
      >
        <div className="grid gap-12" style={{ gridTemplateColumns: "1fr 1fr" }}>
          <div />
          <span
            className="font-body uppercase"
            style={{
              fontSize: 13,
              letterSpacing: "0.12em",
              color: "rgba(242,239,233,0.7)",
              fontWeight: 500,
            }}
          >
            The studio
          </span>
        </div>
        <p
          className="font-display"
          style={{
            fontSize: "clamp(56px, 7.5vw, 112px)",
            lineHeight: 1.0,
            letterSpacing: "-0.02em",
            margin: "32px 0 0",
            fontWeight: 400,
            maxWidth: "18ch",
            textWrap: "balance",
          }}
        >
          Most software gets built <em className="italic">twice</em> — once badly, then again by the team that should have been there from the start. We&apos;re there from the start.
        </p>
        <div className="mt-16 grid gap-12" style={{ gridTemplateColumns: "1fr 1fr 1fr" }}>
          <div>
            <span className="font-body uppercase" style={{ fontSize: 13, letterSpacing: "0.12em" }}>
              Six years
            </span>
            <p className="mt-3" style={{ fontSize: 16, lineHeight: 1.5 }}>
              One operator. Long engagements only.
            </p>
          </div>
          <div>
            <span className="font-body uppercase" style={{ fontSize: 13, letterSpacing: "0.12em" }}>
              Embedded
            </span>
            <p className="mt-3" style={{ fontSize: 16, lineHeight: 1.5 }}>
              In your Slack, in standups, on the roadmap.
            </p>
          </div>
          <div>
            <span className="font-body uppercase" style={{ fontSize: 13, letterSpacing: "0.12em" }}>
              Hi-tech, mostly
            </span>
            <p className="mt-3" style={{ fontSize: 16, lineHeight: 1.5 }}>
              Series A through public. Engineering teams of 8–80.
            </p>
          </div>
        </div>
      </section>

      {/* Selected work — typographic rows with year / title / kind. Hairline above + below. */}
      <section
        id="work"
        style={{
          paddingLeft: "var(--margin-page)",
          paddingRight: "var(--margin-page)",
          paddingTop: 120,
          paddingBottom: 120,
        }}
      >
        <div className="mb-12 flex items-baseline justify-between">
          <span
            className="font-body uppercase text-ink"
            style={{ fontSize: 13, letterSpacing: "0.12em", fontWeight: 500 }}
          >
            Selected work · 2021—2026
          </span>
          <span
            className="font-body uppercase text-stone"
            style={{ fontSize: 13, letterSpacing: "0.12em" }}
          >
            6 of many
          </span>
        </div>
        <div className="border-t border-ink">
          {WORK_ROWS.map((row, i) => (
            <a
              key={i}
              href="#"
              className="row-hover grid items-baseline border-b border-ink no-underline"
              style={{
                gridTemplateColumns: "120px 1fr 280px",
                gap: 24,
                padding: "36px 0",
                color: "var(--color-ink)",
              }}
            >
              <span
                className="font-body uppercase"
                style={{ fontSize: 13, letterSpacing: "0.12em", fontWeight: 500 }}
              >
                {row.year}
              </span>
              <span
                className="font-display"
                style={{
                  fontSize: "clamp(40px, 5vw, 64px)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.02em",
                  fontStyle: row.italic ? "italic" : "normal",
                }}
              >
                {row.title}
              </span>
              <span
                className="font-body uppercase text-stone text-right"
                style={{ fontSize: 13, letterSpacing: "0.12em" }}
              >
                {row.kind}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* Writing — typographic gallery. Just titles + dates. No images, no excerpts. */}
      <section
        id="writing"
        style={{
          paddingLeft: "var(--margin-page)",
          paddingRight: "var(--margin-page)",
          paddingTop: 120,
          paddingBottom: 120,
        }}
      >
        <div className="mb-12 flex items-baseline justify-between">
          <span
            className="font-body uppercase text-ink"
            style={{ fontSize: 13, letterSpacing: "0.12em", fontWeight: 500 }}
          >
            Writing
          </span>
          <Link
            href="/blog"
            className="text-ink underline underline-offset-[0.2em] decoration-1 hover:decoration-2"
            style={{ fontSize: 15 }}
          >
            All posts →
          </Link>
        </div>
        <div className="border-t border-ink">
          {WRITING_ROWS.map((post, i) => (
            <Link
              key={i}
              href="/blog"
              className="flex items-baseline justify-between border-b border-ink no-underline"
              style={{ padding: "28px 0", color: "var(--color-ink)" }}
            >
              <span
                className="font-display"
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  fontStyle: post.italic ? "italic" : "normal",
                }}
              >
                {post.title}
              </span>
              <span
                className="font-body uppercase text-stone shrink-0 ml-8"
                style={{ fontSize: 13, letterSpacing: "0.12em" }}
              >
                {post.date}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Contact — full-bleed ink, single email line. No form (form lives at /contact route). */}
      <section
        id="contact"
        className="bg-ink text-bone"
        style={{
          paddingLeft: "var(--margin-page)",
          paddingRight: "var(--margin-page)",
          paddingTop: 160,
          paddingBottom: 160,
        }}
      >
        <div className="grid items-start gap-16" style={{ gridTemplateColumns: "5fr 7fr" }}>
          <div>
            <span
              className="font-body uppercase"
              style={{ fontSize: 13, letterSpacing: "0.12em" }}
            >
              Contact
            </span>
            <h2
              className="font-display"
              style={{
                fontSize: "clamp(56px, 6.5vw, 96px)",
                lineHeight: 0.96,
                letterSpacing: "-0.03em",
                margin: "24px 0 0",
                fontWeight: 400,
              }}
            >
              Start a{" "}
              <em className="italic" style={{ color: "var(--color-signal)" }}>
                conversation.
              </em>
            </h2>
            <p
              className="text-bone"
              style={{ marginTop: 28, fontSize: 17, lineHeight: 1.5, maxWidth: "32ch" }}
            >
              Tell me about the work. I reply within two business days. No forms, no funnels.
            </p>
          </div>
          <div className="self-end">
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-display text-bone no-underline hover:underline hover:underline-offset-[0.2em] hover:decoration-1"
              style={{
                fontSize: "clamp(40px, 5vw, 64px)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
                fontWeight: 400,
              }}
            >
              {siteConfig.email}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
