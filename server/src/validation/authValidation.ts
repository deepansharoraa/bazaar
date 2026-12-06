import { z } from "zod";
export const registerSchema = z.object({
    fullName: z.string()
        .trim()
        .min(1, "Full name is required")
        .max(100, "Full name cannot exceed 100 characters"),
    email: z.string()
        .trim()
        .email("Please enter a valid email address"),
    password: z.string()
        .min(8, "Password must contain at least 8 characters"),
    phoneNumber: z.string()
    .trim()
    .regex(
        /^[6-9]\d{9}$/,
        "Please enter a valid 10-digit Indian mobile number"
    ),
    address: z.string()
        .trim()
        .min(1, "Address is required")
        .max(250, "Address cannot exceed 250 characters")
});
export const loginSchema = z.object({
    email: z.string()
        .trim()
        .email("Please enter a valid email address"),
    password: z.string()
        .min(8, "Password must contain at least 8 characters")
});
