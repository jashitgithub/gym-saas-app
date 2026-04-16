import { z } from "zod";

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
  role: z.enum(["ADMIN", "TRAINER", "MEMBER"] as const, {
    error: "Please select a role",
  }),
});

export type LoginInput = z.infer<typeof loginSchema>;
