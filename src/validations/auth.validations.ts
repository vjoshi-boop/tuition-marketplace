import { z } from "zod";
import { UserRole } from "@/constants/roles";

import { PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH } from "@/constants/auth.constants";

export const RegisterSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email"),

  password: z
    .string()
    .trim()
    .min(
      PASSWORD_MIN_LENGTH,
      "Password must be at least 8 characters"
    )
    .max(
      PASSWORD_MAX_LENGTH,
      "Password cannot exceed 16 characters"
    )
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
      "Password must contain uppercase, lowercase and a number"
    ),

  role: z.nativeEnum(UserRole),
});

export const LoginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email("Please enter a valid email"),

  password: z
    .string()
    .trim()
    .min(1, "Password is required")
    .max(
      PASSWORD_MAX_LENGTH,
      "Password cannot exceed 16 characters"
    ),
});

export type RegisterInput = z.infer<
  typeof RegisterSchema
>;

export type LoginInput = z.infer<
  typeof LoginSchema
>;