import { z } from "zod";

export const LeadSchema = z.object({
    name: z.string().min(1, "Name is required"),
    phone: z.string().trim().regex(
      /^(?:\+91|91)?[6-9]\d{9}$/,
      "Enter a valid mobile number"
    ),
    course: z.string().min(1, "course is required"),
})

export type LeadInput = z.infer<typeof LeadSchema>;