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
      <h1 className="text-3xl font-bold text-brand">Let's Talk</h1>
      <p className="mt-3 text-lg text-text-muted">
        Have a project in mind? Tell us about it and we'll get back to you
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
            className="text-brand underline underline-offset-4"
          >
            {siteConfig.email}
          </a>
        </p>
      </div>
    </div>
  );
}
