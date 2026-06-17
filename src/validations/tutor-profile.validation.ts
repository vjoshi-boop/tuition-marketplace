import { z } from "zod";

export const TutorProfileSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(
      3,
      "Display name must be at least 3 characters"
    )
    .max(
      100,
      "Display name is too long"
    ),

  qualifications: z
    .array(
      z
        .string()
        .trim()
        .min(
          1,
          "Qualification cannot be empty"
        )
    )
    .min(
      1,
      "At least one qualification is required"
    ),

  experiences: z
    .array(
      z
        .string()
        .trim()
        .min(
          1,
          "Experience cannot be empty"
        )
    )
    .min(
      1,
      "At least one experience is required"
    ),
});

export type TutorProfileInput =
  z.infer<typeof TutorProfileSchema>;