import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .max(20, "Please enter a valid phone number.")
    .optional()
    .or(z.literal("")),
  service: z.string().trim().optional().or(z.literal("")),
  message: z.string().trim().min(10, "Please provide a few details about your project."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
