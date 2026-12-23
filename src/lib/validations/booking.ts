import { z } from "zod";

export const createBookingSchema = z.object({
  startAt: z.string().min(1, "Please select a date and time"),
  address: z
    .string()
    .trim()
    .min(5, "Address must be at least 5 characters")
    .max(255, "Address is too long"),
  notes: z
    .string()
    .trim()
    .max(500, "Notes cannot exceed 500 characters")
    .optional()
    .or(z.literal("")),
});

export type CreateBookingFormValues = z.infer<typeof createBookingSchema>;
