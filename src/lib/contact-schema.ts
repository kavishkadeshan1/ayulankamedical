import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z.string().trim().max(50).optional().or(z.literal("")),
  country: z.string().trim().max(100).optional().or(z.literal("")),
  branch: z.string().trim().max(100).optional().or(z.literal("")),
  interest: z.string().trim().max(200).optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please add a little more detail so we can help.")
    .max(5000, "Please keep your message under 5,000 characters."),
  consent: z.literal("on", {
    message: "Please confirm you agree to the privacy policy.",
  }),
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
