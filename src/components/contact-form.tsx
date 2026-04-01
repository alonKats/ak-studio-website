"use client";

import { useActionState } from "react";
import { submitContactForm } from "@/app/contact/action";

const initialState = { success: false, error: null };

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContactForm,
    initialState
  );

  if (state.success) {
    return (
      <div className="rounded-lg border border-brand-blue/20 bg-surface-alt p-8 text-center">
        <h3 className="font-display text-xl font-semibold text-text">Thanks for reaching out!</h3>
        <p className="mt-2 text-text-muted">
          We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-5">
      {state.error && (
        <p className="rounded-md bg-brand-red/5 border border-brand-red/20 px-4 py-2 text-sm text-brand-red">
          {state.error}
        </p>
      )}

      <div>
        <label htmlFor="name" className="block font-display text-sm font-semibold text-text">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-text focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
        />
      </div>

      <div>
        <label htmlFor="email" className="block font-display text-sm font-semibold text-text">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-text focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
        />
      </div>

      <div>
        <label htmlFor="company" className="block font-display text-sm font-semibold text-text">
          Company
        </label>
        <input
          type="text"
          id="company"
          name="company"
          className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-text focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
        />
      </div>

      <div>
        <label htmlFor="message" className="block font-display text-sm font-semibold text-text">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-1.5 w-full rounded-md border border-border bg-surface px-3 py-2.5 text-sm text-text focus:border-brand-blue focus:outline-none focus:ring-1 focus:ring-brand-blue"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-brand-red px-6 py-2.5 font-display text-sm font-semibold text-text-light transition-colors hover:bg-brand-red-light disabled:opacity-50"
      >
        {isPending ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}
