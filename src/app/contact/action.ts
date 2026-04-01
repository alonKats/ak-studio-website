"use server";

import { sendContactEmail } from "@/lib/email";

interface FormState {
  success: boolean;
  error: string | null;
}

export async function submitContactForm(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const company = formData.get("company") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { success: false, error: "Please fill in all required fields." };
  }

  try {
    await sendContactEmail({ name, email, company, message });
    return { success: true, error: null };
  } catch {
    return {
      success: false,
      error: "Something went wrong. Please email us directly.",
    };
  }
}
