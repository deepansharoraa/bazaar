import { z } from "zod";

export const registerSchema = z.object({
    fullName: z.string().trim().min(1),
    email: z.string().email(),
    password: z.string().min(8),
    phoneNumber: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone number"),
    address: z.string().trim().min(1)
});

export const loginSchema = z.object({
    email: z.string().trim().email(),
    password: z.string().min(8)
});