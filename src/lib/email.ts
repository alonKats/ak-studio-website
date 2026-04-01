import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

interface ContactEmailParams {
  name: string;
  email: string;
  company: string;
  message: string;
}

export async function sendContactEmail(params: ContactEmailParams) {
  const { name, email, company, message } = params;

  await resend.emails.send({
    from: "AK Studio Website <website@akstudio.dev>",
    to: "hello@akstudio.dev",
    replyTo: email,
    subject: `New inquiry from ${name}${company ? ` (${company})` : ""}`,
    text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "N/A"}\n\nMessage:\n${message}`,
  });
}
