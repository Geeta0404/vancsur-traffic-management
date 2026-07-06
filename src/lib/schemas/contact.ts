import { z } from "zod";

export const urgencyOptions = [
  { value: "48h", label: "Crew needed within 48h — call dispatch" },
  { value: "week", label: "This week" },
  { value: "planning", label: "Planning ahead" },
] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number so we can reach you.")
    .max(20, "Please enter a valid phone number."),
  email: z.email("Please enter a valid email address.").optional().or(z.literal("")),
  urgency: z.enum(["48h", "week", "planning"]),
  service: z.string().trim().optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please provide a few details about your project."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
