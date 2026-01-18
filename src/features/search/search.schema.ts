import { z } from "zod";

export const searchSchema = z.object({
  origin: z.string().min(3),
  destination: z.string().min(3),
  date: z.date(),
});
export type SearchParams = z.infer<typeof searchSchema>;
