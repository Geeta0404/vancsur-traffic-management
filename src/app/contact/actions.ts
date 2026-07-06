"use server";

import { Resend } from "resend";
import { contactFormSchema, type ContactFormValues } from "@/lib/schemas/contact";
import { ContactNotification } from "@/emails/ContactNotification";

export type ContactActionResult = { success: true } | { success: false; error: string };

export async function submitContactForm(values: ContactFormValues): Promise<ContactActionResult> {
  const parsed = contactFormSchema.safeParse(values);
  if (!parsed.success) {
    return { success: false, error: "Please check the form for errors and try again." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // TODO: set RESEND_API_KEY in .env.local (see .env.example) to enable live email delivery.
    console.error("submitContactForm: RESEND_API_KEY is not configured.");
    return {
      success: false,
      error: "This form isn't fully configured yet — please call or WhatsApp us directly.",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: process.env.CONTACT_FROM_EMAIL ?? "onboarding@resend.dev",
      to: process.env.CONTACT_TO_EMAIL ?? "info@vancsurtraffic.com",
      replyTo: parsed.data.email || undefined,
      subject:
        parsed.data.urgency === "48h"
          ? `URGENT (48h) — New quote request from ${parsed.data.name}`
          : `New quote request from ${parsed.data.name}`,
      react: ContactNotification(parsed.data),
    });

    if (error) {
      console.error("submitContactForm: Resend error", error);
      return { success: false, error: "Something went wrong sending your message. Please try again." };
    }

    return { success: true };
  } catch (err) {
    console.error("submitContactForm: unexpected error", err);
    return { success: false, error: "Something went wrong sending your message. Please try again." };
  }
}
