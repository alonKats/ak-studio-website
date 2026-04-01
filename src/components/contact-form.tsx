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
      <div className="bg-surface-high p-10">
        <h3 className="font-headline text-2xl font-bold uppercase tracking-tight text-white">Thanks for reaching out!</h3>
        <p className="mt-3 text-on-surface-variant">
          We&apos;ll get back to you within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <p className="bg-primary-container/10 px-4 py-3 text-sm text-primary-container">
          {state.error}
        </p>
      )}

      <div>
        <label htmlFor="name" className="block font-headline text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
          Name *
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="mt-2 w-full bg-surface-high px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-1 focus:ring-secondary"
        />
      </div>

      <div>
        <label htmlFor="email" className="block font-headline text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
          Email *
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="mt-2 w-full bg-surface-high px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-1 focus:ring-secondary"
        />
      </div>

      <div>
        <label htmlFor="company" className="block font-headline text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
          Company
        </label>
        <input
          type="text"
          id="company"
          name="company"
          className="mt-2 w-full bg-surface-high px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-1 focus:ring-secondary"
        />
      </div>

      <div>
        <label htmlFor="message" className="block font-headline text-[10px] font-semibold uppercase tracking-widest text-on-surface-variant">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="mt-2 w-full bg-surface-high px-4 py-3 text-sm text-on-surface placeholder:text-on-surface-variant/40 focus:outline-none focus:ring-1 focus:ring-secondary"
        />
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="bg-primary-container px-8 py-3.5 font-headline text-sm font-semibold uppercase tracking-widest text-white transition-colors hover:bg-brand-red disabled:opacity-50"
      >
        {isPending ? "Sending..." : "SEND MESSAGE"}
      </button>
    </form>
  );
}
