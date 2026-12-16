import emailjs from "@emailjs/browser";
import type { ContactValues } from "../components/contact/contactValidation";
import { profile } from "../data/profile";

const GENERIC_SEND_ERROR =
  "Unable to send your message right now. Please try again or email directly.";

export async function sendContactEmail(values: ContactValues): Promise<void> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

  if (!serviceId || !templateId || !publicKey) {
    if (import.meta.env.DEV) {
      console.error("Email service environment variables are missing.");
    }
    throw new Error(GENERIC_SEND_ERROR);
  }

  const name = values.name.trim();
  const email = values.email.trim();
  const message = values.message.trim();

  try {
    await emailjs.send(
      serviceId,
      templateId,
      {
        name,
        email,
        title: `Portfolio enquiry from ${name}`,
        from_name: name,
        from_email: email,
        reply_to: email,
        to_name: profile.name,
        to_email: profile.email,
        message,
      },
      { publicKey },
    );
  } catch (error) {
    if (import.meta.env.DEV) {
      console.error("Contact email failed:", error);
    }
    throw new Error(GENERIC_SEND_ERROR, { cause: error });
  }
}
