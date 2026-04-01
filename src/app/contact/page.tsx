import type { Metadata } from "next";
import { siteConfig } from "@/data/site";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with AK Studio about your next project.",
};

export default function ContactPage() {
  return (
    <div className="bg-bg pt-32 pb-20">
      <div className="mx-auto max-w-3xl px-8">
        <p className="font-headline text-sm font-medium uppercase tracking-widest text-secondary">
          &lt; Contact /&gt;
        </p>
        <h1 className="mt-4 font-headline text-5xl font-bold uppercase tracking-tighter text-white sm:text-6xl">
          LET&apos;S TALK
        </h1>
        <p className="mt-6 text-lg font-light leading-relaxed text-on-surface-variant">
          Have a project in mind? Tell us about it and we&apos;ll get back to you
          within 24 hours.
        </p>

        <div className="mt-12">
          <ContactForm />
        </div>

        <div className="mt-12 text-sm text-on-surface-variant/60">
          <p>
            Prefer email? Reach us at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-headline font-medium text-secondary underline underline-offset-4 transition-colors hover:text-white"
            >
              {siteConfig.email}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
