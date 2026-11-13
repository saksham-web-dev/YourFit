import { z } from "zod";

export const fitPreferenceSchema = z.object({
  default_fit: z.enum(["slim", "regular", "relaxed", "oversized"]),
  category_preferences: z.record(z.enum(["slim", "regular", "relaxed", "oversized"])).optional(),
});

export const categoryFitPreferenceSchema = z.object({
  category: z.string(),
  fit: z.enum(["slim", "regular", "relaxed", "oversized"]),
});

export type FitPreferenceFormData = z.infer<typeof fitPreferenceSchema>;
export type CategoryFitPreferenceFormData = z.infer<typeof categoryFitPreferenceSchema>;