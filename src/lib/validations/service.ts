import { z } from "zod";

export const serviceFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters")
    .max(120, "Title cannot exceed 120 characters"),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters")
    .max(2000, "Description cannot exceed 2000 characters"),
  category: z
    .string()
    .trim()
    .min(2, "Category is required")
    .max(60, "Category cannot exceed 60 characters"),
  price: z.coerce.number().positive("Price must be greater than zero"),
  durationMinutes: z.coerce
    .number()
    .int("Duration must be a whole number")
    .min(15, "Minimum duration is 15 minutes")
    .max(480, "Maximum duration is 480 minutes"),
});

export type ServiceFormValues = z.infer<typeof serviceFormSchema>;
