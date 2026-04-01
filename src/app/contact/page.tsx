import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with AK Studio about your next project.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <p className="font-display text-sm font-bold tracking-widest text-brand-blue">
        &lt; Contact /&gt;
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold text-text">Let&apos;s Talk</h1>
      <p className="mt-3 text-lg text-text-muted leading-relaxed">
        Have a project in mind? Tell us about it and we&apos;ll get back to you
        within 24 hours.
      </p>

      <div className="mt-8">
        <ContactForm />
      </div>

      <div className="mt-12 text-sm text-text-muted">
        <p>
          Prefer email? Reach us at{" "}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-medium text-brand-red underline underline-offset-4 hover:text-brand-red-light"
          >
            {siteConfig.email}
          </a>
        </p>
      </div>
    </div>
  );
}
