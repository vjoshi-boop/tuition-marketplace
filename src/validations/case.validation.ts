// src/validations/case.validation.ts

import { z } from "zod";

export const CreateCaseSchema =
  z.object({
    title: z
      .string()
      .trim()
      .min(3, "Title is required"),

    subject: z
      .string()
      .min(1, "Subject is required"),

    level: z
      .string()
      .min(1, "Level is required"),

    location: z
      .string()
      .trim()
      .min(3, "Location is required"),

    budgetPerHour: z.coerce
      .number()
      .min(1, "Budget is required"),

   
  });

export type CreateCaseInput =
  z.infer<typeof CreateCaseSchema>;